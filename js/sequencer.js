/**
 * 960 PPQN-Aware 16-Step Sequencer, MPC Swing Engine (50–75%),
 * Note Repeat Engine, and Real-Time Boom Bap Pocket & Velocity Grader
 */

export class MpcSequencer {
  constructor(audioEngine, midiEngine) {
    this.audio = audioEngine;
    this.midi = midiEngine;

    this.bpm = 86;
    this.swing = 60; // 50% = straight, 56–64% = classic MPC Boom Bap swing
    this.isPlaying = false;
    this.metronomeOn = false;
    this.currentStep = -1;

    // 4 main tracks in the quick step sequencer: Kick(0), Snare(1), CHat(2), OHat/Chop(3 or 8)
    // Stored as Map<padIndex, boolean[16]>
    this.grid = {
      0: [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0], // Kick
      1: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], // Snare
      2: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0], // Closed Hat
      3: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0], // Open Hat
      8: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]  // Chop 1
    };

    // High-precision scheduling state
    this._timer = null;
    this._barStartTime = 0;
    this._nextStepTime = 0;
    this._stepIndex = 0;

    // Note Repeat active pads: Map<padIndex, { intervalId, rate, velocity }>
    this.noteRepeatRate = '1/16';
    this._repeatTimers = new Map();

    // Pocket Grader state
    this.graderActive = false;
    this.graderPattern = null;
    this.graderBackingMute = false;
    this.graderStats = {
      hits: 0,
      inPocket: 0,
      streak: 0,
      bestStreak: 0,
      score: 100,
      lastResult: null,
      history: []
    };

    this.onStep = null;
    this.onGraderResult = null;
  }

  setBpm(bpm) {
    this.bpm = Math.max(50, Math.min(200, Math.round(bpm)));
    this.midi.setClockBpm(this.bpm);
  }

  setSwing(swing) {
    this.swing = Math.max(50, Math.min(75, Math.round(swing)));
  }

  /**
   * Calculate exact MPC Swing offset in ms for a given 16th-note step (0..15)
   * Every pair of 16th notes = 1 eighth note (half a beat).
   * Even steps (0,2,4...) land right on the 8th.
   * Odd steps (1,3,5...) land at (swing / 100) of that eighth note!
   */
  getStepOffsetMs(step) {
    const eighthMs = (60000 / this.bpm) / 2;
    const pairIdx = Math.floor(step / 2);
    const isOdd = step % 2 === 1;
    return pairIdx * eighthMs + (isOdd ? eighthMs * (this.swing / 100) : 0);
  }

  getBarDurationMs() {
    return (60000 / this.bpm) * 4;
  }

  loadPatternToGrid(pattern) {
    [0, 1, 2, 3, 8].forEach((p) => {
      this.grid[p] = new Array(16).fill(0);
    });
    if (!pattern?.hits) return;
    pattern.hits.forEach((h) => {
      if (this.grid[h.pad] && h.step >= 0 && h.step < 16) {
        this.grid[h.pad][h.step] = 1;
      }
    });
  }

  start() {
    if (this.isPlaying) return;
    this.audio.unlock();
    this.isPlaying = true;
    this._stepIndex = 0;
    this._barStartTime = performance.now() + 20;
    this._nextStepTime = this._barStartTime;
    this.midi.startClock(this.bpm);
    this._scheduleLoop();
  }

  stop() {
    this.isPlaying = false;
    this.currentStep = -1;
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
    this.midi.stopClock(true);
    this.onStep?.(-1);
  }

  _scheduleLoop() {
    if (!this.isPlaying) return;
    const now = performance.now();

    if (now >= this._nextStepTime - 8) {
      const step = this._stepIndex;
      this.currentStep = step;

      // Trigger metronome on quarter notes (0, 4, 8, 12)
      if (this.metronomeOn || this.graderActive) {
        if (step % 4 === 0) {
          this.audio.playMetronomeClick(step === 0);
        }
      }

      // Play sequencer tracks (unless grader is muting backing drums so user plays solo)
      if (!this.graderActive || !this.graderBackingMute) {
        Object.entries(this.grid).forEach(([padStr, steps]) => {
          if (steps[step]) {
            const padIdx = Number(padStr);
            // Humanize velocity slightly on swung hats
            let vel = 108;
            if (padIdx === 2) vel = step % 4 === 0 ? 94 : step % 2 === 1 ? 62 : 76;
            if (padIdx === 1) vel = 120;
            if (padIdx === 0) vel = step === 0 ? 122 : 108;
            if (this.graderActive) vel = Math.round(vel * 0.45); // softer reference guide during grading
            this.audio.triggerPad(padIdx, vel);
            if (!this.graderActive) {
              const pad = this.audio.pads[padIdx];
              if (pad) {
                this.midi.sendNoteOn(pad.note, vel);
                setTimeout(() => this.midi.sendNoteOff(pad.note), 75);
              }
            }
          }
        });
      }

      this.onStep?.(step);

      // Advance step & compute exact swung timestamp for next step
      this._stepIndex = (step + 1) % 16;
      if (this._stepIndex === 0) {
        this._barStartTime += this.getBarDurationMs();
      }
      this._nextStepTime = this._barStartTime + this.getStepOffsetMs(this._stepIndex);
    }

    const waitMs = Math.max(2, Math.min(25, this._nextStepTime - performance.now() - 4));
    this._timer = setTimeout(() => this._scheduleLoop(), waitMs);
  }

  // === Note Repeat Engine ===
  startNoteRepeat(padIndex, velocity, triggerFn) {
    this.stopNoteRepeat(padIndex);
    triggerFn(padIndex, velocity);

    const rateMap = {
      '1/4': 1,
      '1/8': 0.5,
      '1/8T': 1 / 3,
      '1/16': 0.25,
      '1/16T': 1 / 6,
      '1/32': 0.125
    };
    const beatsPerHit = rateMap[this.noteRepeatRate] || 0.25;
    let stepCount = 0;

    const scheduleNext = () => {
      const beatMs = 60000 / this.bpm;
      let delayMs = beatMs * beatsPerHit;

      // Apply MPC Swing when repeating at 1/16
      if (this.noteRepeatRate === '1/16') {
        const eighthMs = beatMs / 2;
        delayMs = stepCount % 2 === 0
          ? eighthMs * (this.swing / 100)
          : eighthMs * (1 - this.swing / 100);
      }

      const timer = setTimeout(() => {
        if (!this._repeatTimers.has(padIndex)) return;
        stepCount++;
        // Subtle velocity bounce on odd repeats for authentic hip-hop hats
        const dynamicVel = stepCount % 2 === 1 ? Math.max(45, Math.round(velocity * 0.78)) : velocity;
        triggerFn(padIndex, dynamicVel);
        scheduleNext();
      }, Math.max(25, delayMs));

      this._repeatTimers.set(padIndex, timer);
    };

    scheduleNext();
  }

  stopNoteRepeat(padIndex) {
    const t = this._repeatTimers.get(padIndex);
    if (t) {
      clearTimeout(t);
      this._repeatTimers.delete(padIndex);
    }
  }

  stopAllNoteRepeats() {
    this._repeatTimers.forEach((t) => clearTimeout(t));
    this._repeatTimers.clear();
  }

  // === Real-Time Boom Bap Pocket & Velocity Grader ===
  setGraderPattern(pattern) {
    this.graderPattern = pattern;
    this.resetGraderStats();
  }

  resetGraderStats() {
    this.graderStats = {
      hits: 0,
      inPocket: 0,
      streak: 0,
      bestStreak: 0,
      score: 100,
      lastResult: null,
      history: []
    };
  }

  /**
   * Evaluate a live hit (from touch pad OR incoming USB-C MIDI) against active MPC Swing pocket
   */
  evaluateHit(padIndex, velocity, source = 'touch') {
    if (!this.graderActive || !this.isPlaying || !this.graderPattern) return null;

    const now = performance.now();
    const barMs = this.getBarDurationMs();
    // Position in current bar (wrapped cleanly around bar boundary)
    let posInBar = ((now - this._barStartTime) % barMs + barMs) % barMs;

    // Search for closest target hit matching this pad (or any hit if user taps drum pads 0..3)
    const matchingHits = this.graderPattern.hits.filter((h) => h.pad === padIndex);
    const candidates = matchingHits.length > 0 ? matchingHits : this.graderPattern.hits;

    let bestHit = null;
    let bestDeltaMs = Infinity;

    for (const hit of candidates) {
      const targetMs = this.getStepOffsetMs(hit.step);
      let delta = posInBar - targetMs;
      // Wrap across bar boundary (-barMs/2 .. +barMs/2)
      if (delta > barMs / 2) delta -= barMs;
      if (delta < -barMs / 2) delta += barMs;

      if (Math.abs(delta) < Math.abs(bestDeltaMs)) {
        bestDeltaMs = delta;
        bestHit = hit;
      }
    }

    if (!bestHit) return null;

    // Convert ms to 960 PPQN ticks
    const msPerQuarter = 60000 / this.bpm;
    const ticks960 = Math.round((bestDeltaMs / msPerQuarter) * 960);
    const absMs = Math.abs(bestDeltaMs);

    // Timing grade tiers (Boom Bap pocket allows natural human feel!)
    let rating = 'MISS';
    let timingPoints = 20;
    if (absMs <= 22) {
      rating = 'LOCKED IN POCKET';
      timingPoints = 100;
    } else if (absMs <= 45) {
      rating = bestDeltaMs < 0 ? 'SLIGHTLY EARLY' : 'LAID-BACK POCKET';
      timingPoints = 84;
    } else if (absMs <= 78) {
      rating = bestDeltaMs < 0 ? 'RUSHING' : 'DRAGGING';
      timingPoints = 58;
    } else {
      rating = bestDeltaMs < 0 ? 'TOO EARLY' : 'TOO LATE';
      timingPoints = 25;
    }

    // Velocity dynamics grading (accent vs ghost note accuracy)
    const velDiff = Math.abs(velocity - bestHit.vel);
    const velPoints = Math.max(40, Math.round(100 - velDiff * 0.65));
    const padMatch = bestHit.pad === padIndex;
    const hitScore = Math.round((timingPoints * 0.72 + velPoints * 0.28) * (padMatch ? 1 : 0.75));

    const inPocket = absMs <= 45 && padMatch;
    this.graderStats.hits++;
    if (inPocket) {
      this.graderStats.inPocket++;
      this.graderStats.streak++;
      if (this.graderStats.streak > this.graderStats.bestStreak) {
        this.graderStats.bestStreak = this.graderStats.streak;
      }
    } else {
      this.graderStats.streak = 0;
    }

    const result = {
      padIndex,
      velocity,
      targetVel: bestHit.vel,
      targetLabel: bestHit.label,
      deltaMs: Math.round(bestDeltaMs),
      ticks960,
      rating,
      inPocket,
      hitScore,
      source
    };

    this.graderStats.lastResult = result;
    this.graderStats.history.unshift(result);
    if (this.graderStats.history.length > 16) this.graderStats.history.pop();

    const avg = this.graderStats.history.reduce((s, r) => s + r.hitScore, 0) / this.graderStats.history.length;
    this.graderStats.score = Math.round(avg);

    this.onGraderResult?.(result, this.graderStats);
    return result;
  }
}
