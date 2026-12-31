/**
 * Web Audio MPC Sampler & Vintage Grit Engine
 * - Unlocks AudioContext on first pointerdown (iPadOS Safari / MIDIWeb Browser ready)
 * - 16 Pads × 8 Banks with authentic Hip-Hop / Boom Bap synthesis, Mute Groups & Pad Link
 * - Live FX Chain: Multi-Mode Filter (K1/Fader), Vinyl Emulator / 12-Bit Bit-Crush (K2),
 *   Master Color Compressor + Soft Clipper (K3), Flex Beat FX & Resampling Grit Stacker
 * - 16 Levels (Pitch, Velocity, Filter, Tune) & Lazy-Chop Phrase Player
 */

export const DEFAULT_BANK_A_PADS = [
  { id: 0, label: 'Kick 1', short: 'KICK', cat: 'kick', note: 36, muteGroup: 0, link: -1, color: '#e63946', tune: 0 },
  { id: 1, label: 'Snare 1', short: 'SNARE', cat: 'snare', note: 37, muteGroup: 0, link: -1, color: '#f4a261', tune: 0 },
  { id: 2, label: 'Closed Hat', short: 'CH HAT', cat: 'chat', note: 38, muteGroup: 1, link: -1, color: '#2ec4b6', tune: 0 },
  { id: 3, label: 'Open Hat', short: 'OP HAT', cat: 'ohat', note: 39, muteGroup: 1, link: -1, color: '#2ec4b6', tune: 0 },

  { id: 4, label: 'Kick 2 Sub', short: 'KICK 2', cat: 'kick2', note: 40, muteGroup: 0, link: -1, color: '#e63946', tune: -2 },
  { id: 5, label: 'Rim / Clap', short: 'CLAP', cat: 'clap', note: 41, muteGroup: 0, link: -1, color: '#e76f51', tune: 0 },
  { id: 6, label: 'Perc / Shaker', short: 'PERC', cat: 'perc', note: 42, muteGroup: 0, link: -1, color: '#e9c46a', tune: 0 },
  { id: 7, label: 'Crash / Tom', short: 'TOM', cat: 'tom', note: 43, muteGroup: 0, link: -1, color: '#4ea8de', tune: 0 },

  { id: 8, label: 'Chop 1 (Root)', short: 'CHOP 1', cat: 'chop', note: 44, muteGroup: 2, link: -1, color: '#ffb703', tune: 0, chordOffset: 0 },
  { id: 9, label: 'Chop 2 (b3)', short: 'CHOP 2', cat: 'chop', note: 45, muteGroup: 2, link: -1, color: '#ffb703', tune: 0, chordOffset: 3 },
  { id: 10, label: 'Chop 3 (4th)', short: 'CHOP 3', cat: 'chop', note: 46, muteGroup: 2, link: -1, color: '#ffb703', tune: 0, chordOffset: 5 },
  { id: 11, label: 'Chop 4 (b7)', short: 'CHOP 4', cat: 'chop', note: 47, muteGroup: 2, link: -1, color: '#ffb703', tune: 0, chordOffset: 10 },

  { id: 12, label: 'Bass / 808', short: 'BASS', cat: 'bass', note: 48, muteGroup: 3, link: -1, color: '#9b5de5', tune: 0 },
  { id: 13, label: 'Melodic Stab', short: 'STAB', cat: 'stab', note: 49, muteGroup: 2, link: -1, color: '#f15bb5', tune: 0 },
  { id: 14, label: 'Vocal / FX', short: 'VOX FX', cat: 'vocal', note: 50, muteGroup: 0, link: -1, color: '#00f5d4', tune: 0 },
  { id: 15, label: 'Resample Slot', short: 'BOUNCE', cat: 'resampled', note: 51, muteGroup: 2, link: -1, color: '#ff5d8f', tune: 0, gritStack: 0 }
];

const VOICE_PROFILES = {
  boomBapDusty: { kickHz: 118, kickDecay: 0.24, snareTone: 185, snareSnap: 0.16, hatBright: 6800, chopBase: 220, grit: 0.22, wave: 'triangle' },
  jazzBoomBap: { kickHz: 102, kickDecay: 0.22, snareTone: 210, snareSnap: 0.14, hatBright: 5600, chopBase: 233.08, grit: 0.18, wave: 'sine' },
  boomBapDark: { kickHz: 110, kickDecay: 0.26, snareTone: 170, snareSnap: 0.18, hatBright: 6000, chopBase: 196, grit: 0.30, wave: 'sawtooth' },
  mpc60Grit: { kickHz: 126, kickDecay: 0.21, snareTone: 198, snareSnap: 0.15, hatBright: 5200, chopBase: 220, grit: 0.42, wave: 'triangle' },
  sp12Crunch: { kickHz: 132, kickDecay: 0.19, snareTone: 220, snareSnap: 0.13, hatBright: 4400, chopBase: 220, grit: 0.56, wave: 'sawtooth' },
  acousticBreak: { kickHz: 108, kickDecay: 0.20, snareTone: 205, snareSnap: 0.19, hatBright: 7800, chopBase: 246.94, grit: 0.12, wave: 'triangle' },
  neoSoul: { kickHz: 96, kickDecay: 0.25, snareTone: 240, snareSnap: 0.11, hatBright: 6400, chopBase: 220, grit: 0.10, wave: 'sine' },
  vintage80s: { kickHz: 138, kickDecay: 0.22, snareTone: 195, snareSnap: 0.24, hatBright: 8400, chopBase: 261.63, grit: 0.16, wave: 'sawtooth' },
  trap808: { kickHz: 150, kickDecay: 0.16, snareTone: 230, snareSnap: 0.13, hatBright: 9600, chopBase: 261.63, grit: 0.26, wave: 'sine' },
  lofiHouse: { kickHz: 122, kickDecay: 0.23, snareTone: 215, snareSnap: 0.15, hatBright: 6200, chopBase: 164.81, grit: 0.34, wave: 'triangle' },
  electronic: { kickHz: 144, kickDecay: 0.22, snareTone: 210, snareSnap: 0.17, hatBright: 9200, chopBase: 261.63, grit: 0.15, wave: 'sawtooth' }
};

export class MpcAudioEngine {
  constructor() {
    this.ctx = null;
    this.unlocked = false;
    this.noiseBuffer = null;

    // Master chain nodes
    this.masterInput = null;
    this.filterNode = null;
    this.shaperNode = null;
    this.compNode = null;
    this.masterGain = null;
    this.crackleGain = null;
    this.crackleSource = null;

    // Live hardware parameters (0..1)
    this.params = {
      k1Filter: 0.88,      // Master LPF cutoff
      k2Vinyl: 0.20,       // Vinyl Emulator + 12-bit grit
      k3ColorComp: 0.38,   // Master Color Compressor + Soft Clipper
      fader: 0.88,         // Legacy Fader (default mapped to Filter Cutoff)
      faderTarget: 'filter', // 'filter' | 'volume' | 'tune' | 'vinyl'
      filterType: 'lowpass',
      colorCompOn: true,
      globalPitchShift: 0  // -12 to +12 semitones for chops/phrases
    };

    this.profileName = 'boomBapDusty';
    this.pads = DEFAULT_BANK_A_PADS.map((p) => ({ ...p }));
    this.mutedPads = new Set();

    // Active voices tracked by Mute Group so choke cuts cleanly
    this.activeMuteGroups = new Map();

    // Flex Beat momentary state
    this.activeFlexBeat = null;

    // Lazy-Chop phrase playback state
    this._phraseTimer = null;
    this._phrasePlaying = false;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx({ latencyHint: 'interactive' });
      this._buildMasterChain();
      this._createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.unlocked && this.ctx) {
      try {
        const silent = this.ctx.createBuffer(1, 1, this.ctx.sampleRate);
        const src = this.ctx.createBufferSource();
        src.buffer = silent;
        src.connect(this.ctx.destination);
        src.start(0);
        this.unlocked = true;
      } catch {
        // Ignore
      }
    }
    return true;
  }

  _buildMasterChain() {
    const ctx = this.ctx;
    this.masterInput = ctx.createGain();
    this.masterInput.gain.value = 0.92;

    this.filterNode = ctx.createBiquadFilter();
    this.filterNode.type = this.params.filterType;
    this.filterNode.frequency.value = 14000;
    this.filterNode.Q.value = 1.2;

    this.shaperNode = ctx.createWaveShaper();
    this.shaperNode.oversample = '2x';
    this.shaperNode.curve = this._makeGritCurve(0.2);

    this.compNode = ctx.createDynamicsCompressor();
    this.compNode.threshold.value = -16;
    this.compNode.knee.value = 18;
    this.compNode.ratio.value = 4.5;
    this.compNode.attack.value = 0.022;
    this.compNode.release.value = 0.11;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0.9;

    this.masterInput.connect(this.filterNode);
    this.filterNode.connect(this.shaperNode);
    this.shaperNode.connect(this.compNode);
    this.compNode.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    this._applyMasterParams();
  }

  _createNoiseBuffer() {
    const ctx = this.ctx;
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
  }

  _makeGritCurve(amount) {
    const n = 512;
    const curve = new Float32Array(n);
    const drive = 1 + amount * 14;
    // Bit-crush step quantization blended with warm analog tanh clipping
    const steps = amount > 0.35 ? Math.max(10, Math.round(90 - amount * 72)) : 0;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      let y = Math.tanh(x * drive) / Math.tanh(drive);
      if (steps > 0) {
        const crushed = Math.round(y * steps) / steps;
        y = y * (1 - amount * 0.45) + crushed * (amount * 0.45);
      }
      curve[i] = y;
    }
    return curve;
  }

  setVoiceProfile(profileName) {
    this.profileName = VOICE_PROFILES[profileName] ? profileName : 'boomBapDusty';
  }

  getProfile() {
    return VOICE_PROFILES[this.profileName] || VOICE_PROFILES.boomBapDusty;
  }

  setParam(key, value) {
    this.params[key] = value;
    this._applyMasterParams();
  }

  _applyMasterParams() {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;

    // Combine K1 and Legacy Fader if fader targets filter
    const effFilterNorm =
      this.params.faderTarget === 'filter'
        ? Math.min(this.params.k1Filter, this.params.fader)
        : this.params.k1Filter;

    // Logarithmic cutoff 160 Hz -> 18500 Hz
    const cutoff = 160 * Math.pow(18500 / 160, Math.max(0.01, Math.min(1, effFilterNorm)));
    this.filterNode.type = this.params.filterType;
    this.filterNode.frequency.setTargetAtTime(cutoff, now, 0.018);

    // Vinyl / Grit + Color Comp drive
    const vinylNorm = this.params.faderTarget === 'vinyl' ? this.params.fader : this.params.k2Vinyl;
    const compNorm = this.params.colorCompOn ? this.params.k3ColorComp : 0;
    const totalGrit = Math.min(1, vinylNorm * 0.72 + compNorm * 0.35 + this.getProfile().grit * 0.35);
    this.shaperNode.curve = this._makeGritCurve(totalGrit);

    if (this.params.colorCompOn) {
      this.compNode.threshold.setTargetAtTime(-8 - compNorm * 24, now, 0.02);
      this.compNode.ratio.setTargetAtTime(2 + compNorm * 8, now, 0.02);
    } else {
      this.compNode.threshold.setTargetAtTime(0, now, 0.02);
      this.compNode.ratio.setTargetAtTime(1, now, 0.02);
    }

    const vol = this.params.faderTarget === 'volume' ? this.params.fader : 0.92;
    this.masterGain.gain.setTargetAtTime(Math.max(0.02, vol), now, 0.018);
  }

  applyAftertouch(pressureNorm) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;
    const q = 1.2 + pressureNorm * 9;
    this.filterNode.Q.setTargetAtTime(q, now, 0.02);
  }

  togglePadMute(padIndex) {
    if (this.mutedPads.has(padIndex)) {
      this.mutedPads.delete(padIndex);
      return false;
    }
    this.mutedPads.add(padIndex);
    return true;
  }

  setPadMuteGroup(padIndex, group) {
    if (this.pads[padIndex]) {
      this.pads[padIndex].muteGroup = group;
    }
  }

  /**
   * Resample current FX state onto Pad 16 (Resample Slot) with stacked grit
   */
  resampleCurrentGrit(sourcePadIndex = 8) {
    const target = this.pads[15];
    const source = this.pads[sourcePadIndex] || this.pads[8];
    target.gritStack = Math.min(4, (target.gritStack || 0) + 1);
    target.label = `Resamp ${source.short} (${target.gritStack}x)`;
    target.short = `GRIT ${target.gritStack}x`;
    target.sourceCat = source.cat;
    target.bakedVinyl = Math.min(1, this.params.k2Vinyl + target.gritStack * 0.22);
    target.bakedFilter = this.params.k1Filter;
    return target;
  }

  _chokeMuteGroup(group, now) {
    if (!group || group <= 0) return;
    const prev = this.activeMuteGroups.get(group);
    if (prev) {
      prev.forEach(({ gain, stopFn }) => {
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);
          setTimeout(() => {
            try {
              stopFn();
            } catch {}
          }, 25);
        } catch {}
      });
      this.activeMuteGroups.delete(group);
    }
  }

  _registerMuteVoice(group, gainNode, stopFn) {
    if (!group || group <= 0) return;
    if (!this.activeMuteGroups.has(group)) this.activeMuteGroups.set(group, []);
    this.activeMuteGroups.get(group).push({ gain: gainNode, stopFn });
  }

  /**
   * Trigger a pad sound with optional overrides (for 16 Levels, Theory, or Flex Beat)
   */
  triggerPad(padIndex, velocity = 105, options = {}) {
    if (!this.unlock() || !this.ctx) return;
    if (this.mutedPads.has(padIndex) && !options.ignoreMute) return;

    const pad = this.pads[padIndex] || this.pads[0];
    const now = options.time || this.ctx.currentTime;
    const velNorm = Math.max(0.08, Math.min(1, velocity / 127));
    const profile = this.getProfile();

    // Choke Mute Group before triggering new voice
    const muteGroup = options.muteGroup ?? pad.muteGroup;
    this._chokeMuteGroup(muteGroup, now);

    // Compute pitch shift (semitones)
    let semi = (pad.tune || 0) + (options.semitoneOffset || 0);
    if (this.params.faderTarget === 'tune') {
      semi += Math.round((this.params.fader - 0.5) * 12);
    }
    if (pad.cat === 'chop' || pad.cat === 'stab' || pad.cat === 'resampled') {
      semi += this.params.globalPitchShift;
    }
    const pitchRatio = Math.pow(2, semi / 12);

    // Flex Beat half-speed effect
    const speedMult = this.activeFlexBeat === 'half' ? 0.5 : 1;

    // Optional per-hit filter override (used by 16 Levels Filter mode)
    let dest = this.masterInput;
    if (options.filterCutoff) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(options.filterCutoff, now);
      f.Q.value = 2.4;
      f.connect(this.masterInput);
      dest = f;
    }

    const cat = options.forceCat || pad.cat;
    switch (cat) {
      case 'kick':
        this._playKick(now, velNorm, profile.kickHz * pitchRatio * speedMult, profile.kickDecay, dest, muteGroup);
        break;
      case 'kick2':
        this._playKick(now, velNorm, (profile.kickHz * 0.84) * pitchRatio * speedMult, profile.kickDecay * 1.35, dest, muteGroup);
        break;
      case 'snare':
        this._playSnare(now, velNorm, profile.snareTone * pitchRatio * speedMult, profile.snareSnap, dest, muteGroup);
        break;
      case 'clap':
        this._playClap(now, velNorm, pitchRatio, dest, muteGroup);
        break;
      case 'chat':
        this._playHat(now, velNorm, profile.hatBright * pitchRatio, 0.055, dest, muteGroup);
        break;
      case 'ohat':
        this._playHat(now, velNorm, profile.hatBright * 0.94 * pitchRatio, 0.34, dest, muteGroup);
        break;
      case 'perc':
        this._playPerc(now, velNorm, 520 * pitchRatio, dest, muteGroup);
        break;
      case 'tom':
        this._playTom(now, velNorm, 165 * pitchRatio, dest, muteGroup);
        break;
      case 'bass':
        this._playBass(now, velNorm, (options.baseHz || 55) * pitchRatio * speedMult, dest, muteGroup);
        break;
      case 'stab':
        this._playChordStab(now, velNorm, (options.baseHz || profile.chopBase) * pitchRatio * speedMult, options.chordIntervals || [0, 3, 7, 10], profile.wave, dest, muteGroup);
        break;
      case 'chop': {
        const chopHz = profile.chopBase * Math.pow(2, (pad.chordOffset || 0) / 12) * pitchRatio * speedMult;
        this._playVinylChop(now, velNorm, chopHz, profile.wave, dest, muteGroup, 0.72);
        break;
      }
      case 'vocal':
        this._playVocalFormant(now, velNorm, 310 * pitchRatio * speedMult, dest, muteGroup);
        break;
      case 'resampled': {
        const stack = pad.gritStack || 1;
        const rHz = profile.chopBase * 0.89 * pitchRatio * speedMult;
        this._playResampledPad(now, velNorm, rHz, stack, dest, muteGroup);
        break;
      }
      default:
        this._playKick(now, velNorm, 115, 0.22, dest, muteGroup);
    }

    // Trigger Pad Link partner if assigned
    if (pad.link >= 0 && pad.link !== padIndex && !options._isLinked) {
      this.triggerPad(pad.link, Math.round(velocity * 0.88), { ...options, _isLinked: true });
    }
  }

  /**
   * Play a pure chord or single pitched note for Lab 3 16-Levels Music Theory
   */
  playTheoryNotes(midiNotes, velocity = 104, mode = 'rhodes') {
    if (!this.unlock() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const velNorm = Math.max(0.1, Math.min(1, velocity / 127));
    const notes = Array.isArray(midiNotes) ? midiNotes : [midiNotes];

    if (mode === 'bass') {
      const hz = 440 * Math.pow(2, (notes[0] - 69) / 12);
      this._chokeMuteGroup(3, now);
      this._playBass(now, velNorm, hz, this.masterInput, 3);
    } else {
      this._chokeMuteGroup(2, now);
      notes.forEach((m, i) => {
        const hz = 440 * Math.pow(2, (m - 69) / 12);
        this._playRhodesVoice(now + i * 0.008, velNorm * (0.72 / Math.sqrt(notes.length)), hz, this.masterInput, 2, 0.85);
      });
    }
  }

  playMetronomeClick(accent = false, time = null) {
    if (!this.unlock() || !this.ctx) return;
    const now = time || this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(accent ? 1520 : 1020, now);
    g.gain.setValueAtTime(accent ? 0.24 : 0.14, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.038);
  }

  /**
   * Play a 4-bar soulful jazz phrase for Lab 1 Lazy-Chop exercise
   */
  playDemoPhrase(bpm = 86, onBeatCallback = null, onEndCallback = null) {
    this.stopDemoPhrase();
    if (!this.unlock() || !this.ctx) return;
    this._phrasePlaying = true;
    const chords = [
      [57, 60, 64, 67, 71], // Am9
      [53, 57, 60, 64, 67], // Fmaj9
      [50, 53, 57, 60, 64], // Dm9
      [52, 55, 59, 62, 67]  // Em7
    ];
    const barMs = (60000 / bpm) * 4;
    let step = 0;

    const triggerStep = () => {
      if (!this._phrasePlaying) return;
      if (step >= 8) {
        this._phrasePlaying = false;
        onEndCallback?.();
        return;
      }
      const chord = chords[Math.floor(step / 2)];
      const accent = step % 2 === 0;
      this.playTheoryNotes(chord, accent ? 105 : 74, 'rhodes');
      onBeatCallback?.(step, 8);
      step++;
      this._phraseTimer = setTimeout(triggerStep, barMs / 2);
    };
    triggerStep();
  }

  stopDemoPhrase() {
    this._phrasePlaying = false;
    if (this._phraseTimer) {
      clearTimeout(this._phraseTimer);
      this._phraseTimer = null;
    }
  }

  // === Synthesis Voice Primitives ===
  _playKick(now, vel, startHz, decay, dest, mg) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startHz, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.065);
    osc.frequency.exponentialRampToValueAtTime(32, now + decay);

    g.gain.setValueAtTime(0.95 * vel, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay + 0.06);

    // Punch transient click
    const click = ctx.createOscillator();
    const cg = ctx.createGain();
    click.type = 'triangle';
    click.frequency.setValueAtTime(360, now);
    click.frequency.exponentialRampToValueAtTime(80, now + 0.018);
    cg.gain.setValueAtTime(0.42 * vel, now);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

    osc.connect(g);
    g.connect(dest);
    click.connect(cg);
    cg.connect(dest);

    osc.start(now);
    osc.stop(now + decay + 0.08);
    click.start(now);
    click.stop(now + 0.025);
    this._registerMuteVoice(mg, g, () => { osc.stop(); click.stop(); });
  }

  _playSnare(now, vel, toneHz, snapDecay, dest, mg) {
    const ctx = this.ctx;
    // Body tone
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(toneHz, now);
    osc.frequency.exponentialRampToValueAtTime(toneHz * 0.62, now + 0.07);
    og.gain.setValueAtTime(0.55 * vel, now);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(og);
    og.connect(dest);
    osc.start(now);
    osc.stop(now + 0.13);

    // Crispy snare wires noise
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, now);
    bp.Q.value = 0.85;

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.76 * vel, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + snapDecay);

    noise.connect(bp);
    bp.connect(ng);
    ng.connect(dest);
    noise.start(now);
    noise.stop(now + snapDecay + 0.03);
    this._registerMuteVoice(mg, ng, () => { osc.stop(); noise.stop(); });
  }

  _playClap(now, vel, pitchRatio, dest, mg) {
    const ctx = this.ctx;
    const delays = [0, 0.011, 0.022, 0.034];
    delays.forEach((d, idx) => {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1450 * pitchRatio, now + d);
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      const dur = idx === delays.length - 1 ? 0.16 : 0.025;
      g.gain.setValueAtTime((idx === delays.length - 1 ? 0.62 : 0.45) * vel, now + d);
      g.gain.exponentialRampToValueAtTime(0.0001, now + d + dur);
      noise.connect(bp);
      bp.connect(g);
      g.connect(dest);
      noise.start(now + d);
      noise.stop(now + d + dur + 0.02);
      if (idx === delays.length - 1) {
        this._registerMuteVoice(mg, g, () => noise.stop());
      }
    });
  }

  _playHat(now, vel, freq, decay, dest, mg) {
    const ctx = this.ctx;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(Math.min(13000, freq), now);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(Math.min(14000, freq * 1.25), now);
    bp.Q.value = 1.1;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.46 * vel, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    noise.connect(hp);
    hp.connect(bp);
    bp.connect(g);
    g.connect(dest);
    noise.start(now);
    noise.stop(now + decay + 0.02);
    this._registerMuteVoice(mg, g, () => noise.stop());
  }

  _playPerc(now, vel, freq, dest, mg) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.48, now + 0.075);
    g.gain.setValueAtTime(0.5 * vel, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.11);
    this._registerMuteVoice(mg, g, () => osc.stop());
  }

  _playTom(now, vel, freq, dest, mg) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.35, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.18);
    g.gain.setValueAtTime(0.68 * vel, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.27);
    this._registerMuteVoice(mg, g, () => osc.stop());
  }

  _playBass(now, vel, freq, dest, mg) {
    const ctx = this.ctx;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lpf = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(480, now);
    lpf.frequency.exponentialRampToValueAtTime(190, now + 0.35);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.75 * vel, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);

    const g2 = ctx.createGain();
    g2.gain.value = 0.25;

    osc1.connect(lpf);
    osc2.connect(g2);
    g2.connect(lpf);
    lpf.connect(g);
    g.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.72);
    osc2.stop(now + 0.72);
    this._registerMuteVoice(mg, g, () => { osc1.stop(); osc2.stop(); });
  }

  _playVinylChop(now, vel, baseHz, wave, dest, mg, dur = 0.72) {
    // Rich jazz-soul minor 9th Rhodes chop with subtle vinyl dust
    const ratios = [1, 1.1892, 1.4983, 1.7818, 2.2449];
    const groupGain = this.ctx.createGain();
    groupGain.gain.setValueAtTime(0.001, now);
    groupGain.gain.linearRampToValueAtTime(0.55 * vel, now + 0.012);
    groupGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const lpf = this.ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(2200, now);
    lpf.frequency.exponentialRampToValueAtTime(720, now + dur);

    groupGain.connect(lpf);
    lpf.connect(dest);

    const oscs = ratios.map((r, i) => {
      const o = this.ctx.createOscillator();
      o.type = i === 0 ? 'triangle' : wave;
      o.frequency.setValueAtTime(baseHz * r, now);
      // Slight vintage tape detune
      o.detune.setValueAtTime((i - 2) * 5.5, now);
      const og = this.ctx.createGain();
      og.gain.value = 0.24 / (i === 4 ? 1.4 : 1);
      o.connect(og);
      og.connect(groupGain);
      o.start(now);
      o.stop(now + dur + 0.04);
      return o;
    });

    // Subtle dust crackle layer
    if (this.params.k2Vinyl > 0.12 && this.noiseBuffer) {
      const dust = this.ctx.createBufferSource();
      dust.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 3400;
      const dg = this.ctx.createGain();
      dg.gain.value = 0.07 * this.params.k2Vinyl;
      dust.connect(bp);
      bp.connect(dg);
      dg.connect(groupGain);
      dust.start(now);
      dust.stop(now + dur);
    }

    this._registerMuteVoice(mg, groupGain, () => oscs.forEach((o) => { try { o.stop(); } catch {} }));
  }

  _playChordStab(now, vel, baseHz, intervals, wave, dest, mg) {
    const groupGain = this.ctx.createGain();
    groupGain.gain.setValueAtTime(0.001, now);
    groupGain.gain.linearRampToValueAtTime(0.58 * vel, now + 0.008);
    groupGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    groupGain.connect(dest);

    const oscs = intervals.map((semi, i) => {
      const o = this.ctx.createOscillator();
      o.type = i % 2 === 0 ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(baseHz * Math.pow(2, semi / 12), now);
      o.detune.setValueAtTime((i - 1.5) * 6, now);
      const lpf = this.ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(2600, now);
      lpf.frequency.exponentialRampToValueAtTime(850, now + 0.36);
      const og = this.ctx.createGain();
      og.gain.value = 0.25;
      o.connect(lpf);
      lpf.connect(og);
      og.connect(groupGain);
      o.start(now);
      o.stop(now + 0.46);
      return o;
    });
    this._registerMuteVoice(mg, groupGain, () => oscs.forEach((o) => { try { o.stop(); } catch {} }));
  }

  _playRhodesVoice(now, vel, hz, dest, mg, dur = 0.78) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const tine = ctx.createOscillator();
    const g = ctx.createGain();
    const tg = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(hz, now);
    tine.type = 'triangle';
    tine.frequency.setValueAtTime(hz * 3.004, now);

    tg.gain.setValueAtTime(0.14 * vel, now);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.65 * vel, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(g);
    tine.connect(tg);
    tg.connect(g);
    g.connect(dest);

    osc.start(now);
    tine.start(now);
    osc.stop(now + dur + 0.03);
    tine.stop(now + 0.12);
    this._registerMuteVoice(mg, g, () => { try { osc.stop(); tine.stop(); } catch {} });
  }

  _playVocalFormant(now, vel, hz, dest, mg) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(hz, now);
    osc.frequency.exponentialRampToValueAtTime(hz * 1.12, now + 0.14);

    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.setValueAtTime(750, now);
    f1.Q.value = 4.2;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.62 * vel, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    osc.connect(f1);
    f1.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.4);
    this._registerMuteVoice(mg, g, () => osc.stop());
  }

  _playResampledPad(now, vel, baseHz, stack, dest, mg) {
    // Extra baked-in SP-1200 / MPC60 lo-fi saturation per resample generation
    const ctx = this.ctx;
    const shaper = ctx.createWaveShaper();
    shaper.curve = this._makeGritCurve(Math.min(1, 0.35 + stack * 0.2));
    const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(Math.max(1100, 3600 - stack * 550), now);
    shaper.connect(lpf);
    lpf.connect(dest);
    this._playVinylChop(now, vel, baseHz, 'sawtooth', shaper, mg, 0.8);
  }
}
