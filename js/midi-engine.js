/**
 * Bidirectional USB-C Web MIDI Engine for Akai MPC Sample + iPad mini MIDIWeb Browser
 * - navigator.requestMIDIAccess({ sysex: false }) on user tap
 * - Live MIDI In: Note On/Off, Velocity, Poly/Channel Aftertouch, CC -> K1/K2/K3/Legacy Fader
 * - Live MIDI Out: Note On/Off, CC, MIDI Clock (0xF8), Start (0xFA), Stop (0xFC)
 */

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function midiNoteToName(note) {
  const n = Math.max(0, Math.min(127, Math.round(note)));
  const octave = Math.floor(n / 12) - 1;
  return `${NOTE_NAMES[n % 12]}${octave}`;
}

export class MpcMidiEngine {
  constructor() {
    this.isSupported = typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
    this.access = null;
    this.inputs = [];
    this.outputs = [];
    this.selectedInputId = 'all';
    this.selectedOutputId = '';
    this.channel = 0; // 0 = Ch 1 (0-15)
    this.omniIn = true;
    this.clockOutEnabled = true;
    this.sendNotesEnabled = true;
    this.sendCcEnabled = true;

    // Default CC mappings for K1, K2, K3, Legacy Fader (supports both MPC Q-Link & standard synth CCs)
    this.ccMap = {
      k1: [16, 74],      // Knob 1 (Filter / Param 1)
      k2: [17, 71],      // Knob 2 (Vinyl / Grit / Resonance)
      k3: [18, 73],      // Knob 3 (Color Comp / Drive)
      fader: [7, 1, 19]  // Legacy Fader
    };
    this.learnTarget = null; // 'k1' | 'k2' | 'k3' | 'fader' | null

    // MIDI Clock generator state (24 PPQN)
    this._clockTimer = null;
    this._clockNextTime = 0;
    this._clockRunning = false;
    this._clockBpm = 86;

    // Activity callbacks
    this.listeners = {
      ports: new Set(),
      noteOn: new Set(),
      noteOff: new Set(),
      aftertouch: new Set(),
      cc: new Set(),
      log: new Set(),
      activity: new Set(),
      learn: new Set()
    };

    this.logBuffer = [];
    this.maxLogs = 80;
  }

  on(event, fn) {
    if (this.listeners[event]) this.listeners[event].add(fn);
    return () => this.listeners[event]?.delete(fn);
  }

  _emit(event, payload) {
    this.listeners[event]?.forEach((fn) => {
      try {
        fn(payload);
      } catch (err) {
        console.error('[MIDI listener error]', err);
      }
    });
  }

  _pushLog(dir, bytes, summary) {
    const now = new Date();
    const ts = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;
    const hex = Array.from(bytes)
      .map((b) => b.toString(16).toUpperCase().padStart(2, '0'))
      .join(' ');
    const entry = { ts, dir, hex, summary };
    this.logBuffer.unshift(entry);
    if (this.logBuffer.length > this.maxLogs) this.logBuffer.pop();
    this._emit('log', entry);
    this._emit('activity', { dir, ts: performance.now() });
  }

  async connect() {
    if (!this.isSupported) {
      return { ok: false, reason: 'unsupported' };
    }
    try {
      this.access = await navigator.requestMIDIAccess({ sysex: false });
      this.access.onstatechange = () => this._refreshPorts();
      this._refreshPorts();
      this._pushLog('SYS', [], `Web MIDI ready (${this.inputs.length} IN / ${this.outputs.length} OUT)`);
      return { ok: true, inputs: this.inputs, outputs: this.outputs };
    } catch (err) {
      this._pushLog('ERR', [], `MIDI Access denied: ${err.message || err}`);
      return { ok: false, reason: 'denied', error: err };
    }
  }

  _refreshPorts() {
    if (!this.access) return;

    // Detach previous listeners
    this.inputs.forEach((p) => {
      p.onmidimessage = null;
    });

    this.inputs = Array.from(this.access.inputs.values());
    this.outputs = Array.from(this.access.outputs.values());

    // Auto-select MPC / Akai output if nothing selected or port vanished
    const isMpcPort = (p) => /mpc|akai|sample/i.test(`${p.name} ${p.manufacturer}`);

    if (this.selectedInputId !== 'all' && !this.inputs.some((i) => i.id === this.selectedInputId)) {
      const mpcIn = this.inputs.find(isMpcPort);
      this.selectedInputId = mpcIn ? mpcIn.id : 'all';
    }

    if (!this.selectedOutputId || !this.outputs.some((o) => o.id === this.selectedOutputId)) {
      const mpcOut = this.outputs.find(isMpcPort) || this.outputs[0];
      this.selectedOutputId = mpcOut ? mpcOut.id : '';
    }

    this._bindInputs();
    this._emit('ports', {
      inputs: this.inputs,
      outputs: this.outputs,
      selectedInputId: this.selectedInputId,
      selectedOutputId: this.selectedOutputId
    });
  }

  setInputPort(id) {
    this.selectedInputId = id;
    this._bindInputs();
    this._emit('ports', {
      inputs: this.inputs,
      outputs: this.outputs,
      selectedInputId: this.selectedInputId,
      selectedOutputId: this.selectedOutputId
    });
  }

  setOutputPort(id) {
    this.selectedOutputId = id;
    const out = this._getActiveOutput();
    if (out && typeof out.open === 'function' && out.connection !== 'open') {
      out.open().catch((err) => {
        this._pushLog('ERR', [], `Could not open OUT "${out.name}": ${err.message || err}`);
      });
    }
    this._emit('ports', {
      inputs: this.inputs,
      outputs: this.outputs,
      selectedInputId: this.selectedInputId,
      selectedOutputId: this.selectedOutputId
    });
  }

  _bindInputs() {
    this.inputs.forEach((input) => {
      const active = this.selectedInputId === 'all' || input.id === this.selectedInputId;
      if (active) {
        input.onmidimessage = (ev) => this._handleMessage(ev, input);
        if (typeof input.open === 'function' && input.connection !== 'open') {
          input.open().catch((err) => {
            this._pushLog('ERR', [], `Could not open IN "${input.name}": ${err.message || err}`);
          });
        }
      } else {
        input.onmidimessage = null;
      }
    });
    const out = this._getActiveOutput();
    if (out && typeof out.open === 'function' && out.connection !== 'open') {
      out.open().catch((err) => {
        this._pushLog('ERR', [], `Could not open OUT "${out.name}": ${err.message || err}`);
      });
    }
  }

  startMidiLearn(target) {
    this.learnTarget = target;
    this._emit('learn', { target });
  }

  cancelMidiLearn() {
    this.learnTarget = null;
    this._emit('learn', { target: null });
  }

  _handleMessage(ev, port) {
    const data = ev.data;
    if (!data || data.length === 0) return;

    const status = data[0];
    // Ignore incoming realtime clock spam in monitor log unless needed
    if (status === 0xf8 || status === 0xfe) return;

    if (status === 0xfa) {
      this._pushLog('IN', data, `${port.name}: MIDI Start (0xFA)`);
      return;
    }
    if (status === 0xfc) {
      this._pushLog('IN', data, `${port.name}: MIDI Stop (0xFC)`);
      return;
    }

    const type = status & 0xf0;
    const ch = status & 0x0f;
    if (!this.omniIn && ch !== this.channel) return;

    const d1 = data[1] ?? 0;
    const d2 = data[2] ?? 0;

    if (type === 0x90 && d2 > 0) {
      const padIndex = this._noteToPadIndex(d1);
      this._pushLog('IN', data, `Note On ${midiNoteToName(d1)} (${d1}) Vel ${d2} → Pad ${padIndex + 1} [Ch ${ch + 1}]`);
      this._emit('noteOn', { note: d1, velocity: d2, channel: ch, padIndex, timeStamp: ev.timeStamp });
    } else if (type === 0x80 || (type === 0x90 && d2 === 0)) {
      const padIndex = this._noteToPadIndex(d1);
      this._pushLog('IN', data, `Note Off ${midiNoteToName(d1)} (${d1}) → Pad ${padIndex + 1}`);
      this._emit('noteOff', { note: d1, channel: ch, padIndex });
    } else if (type === 0xa0) {
      // Polyphonic Aftertouch
      const padIndex = this._noteToPadIndex(d1);
      this._emit('aftertouch', { poly: true, note: d1, pressure: d2, padIndex });
      if (d2 % 16 === 0 || d2 > 115) {
        this._pushLog('IN', data, `Poly AT ${midiNoteToName(d1)} Pressure ${d2}`);
      }
    } else if (type === 0xd0) {
      // Channel Aftertouch
      this._emit('aftertouch', { poly: false, pressure: d1, padIndex: -1 });
    } else if (type === 0xb0) {
      // Control Change
      const norm = d2 / 127;
      if (this.learnTarget) {
        const target = this.learnTarget;
        this.ccMap[target] = [d1];
        this.learnTarget = null;
        this._pushLog('IN', data, `MIDI Learn: ${target.toUpperCase()} mapped to CC ${d1}`);
        this._emit('learn', { target: null, mapped: { control: target, cc: d1 } });
      }
      const matchedControl = this._ccToControl(d1);
      this._pushLog('IN', data, `CC ${d1} = ${d2}${matchedControl ? ` → ${matchedControl.toUpperCase()}` : ''}`);
      this._emit('cc', { cc: d1, value: d2, norm, control: matchedControl, channel: ch });
    } else {
      // Log any other incoming MIDI message (Program Change, Pitch Bend, System, etc.)
      this._pushLog('IN', data, `${port.name}: MIDI 0x${status.toString(16).toUpperCase()} [Ch ${ch + 1}]`);
    }
  }

  /**
   * Standard Akai MPC Pad Map: Bank A starts at Note 36 (C1) -> Pad 1..16 (36..51)
   * Higher/lower notes wrap cleanly across the 16-pad grid.
   */
  _noteToPadIndex(note) {
    if (note >= 36 && note <= 51) return note - 36;
    if (note >= 52 && note <= 67) return note - 52;
    return ((note - 36) % 16 + 16) % 16;
  }

  _ccToControl(cc) {
    for (const [ctrl, list] of Object.entries(this.ccMap)) {
      if (list.includes(cc)) return ctrl;
    }
    return null;
  }

  _getActiveOutput() {
    if (!this.selectedOutputId) return null;
    return this.outputs.find((o) => o.id === this.selectedOutputId) || null;
  }

  sendRaw(bytes, logLabel = null) {
    const out = this._getActiveOutput();
    if (!out) return false;
    try {
      out.send(bytes);
      if (logLabel) {
        this._pushLog('OUT', bytes, logLabel);
      } else {
        this._emit('activity', { dir: 'OUT', ts: performance.now() });
      }
      return true;
    } catch (err) {
      this._pushLog('ERR', bytes, `Send failed: ${err.message || err}`);
      return false;
    }
  }

  sendNoteOn(note, velocity = 100) {
    if (!this.sendNotesEnabled) return false;
    const status = 0x90 | (this.channel & 0x0f);
    const n = Math.max(0, Math.min(127, Math.round(note)));
    const v = Math.max(1, Math.min(127, Math.round(velocity)));
    return this.sendRaw([status, n, v], `Note On ${midiNoteToName(n)} (${n}) Vel ${v} [Ch ${this.channel + 1}]`);
  }

  sendNoteOff(note) {
    if (!this.sendNotesEnabled) return false;
    const status = 0x80 | (this.channel & 0x0f);
    const n = Math.max(0, Math.min(127, Math.round(note)));
    return this.sendRaw([status, n, 0]);
  }

  sendControlChange(control, normValue) {
    if (!this.sendCcEnabled) return false;
    const ccList = this.ccMap[control];
    if (!ccList || ccList.length === 0) return false;
    const cc = ccList[0];
    const val = Math.max(0, Math.min(127, Math.round(normValue * 127)));
    const status = 0xb0 | (this.channel & 0x0f);
    return this.sendRaw([status, cc, val], `CC ${cc} = ${val} (${control.toUpperCase()})`);
  }

  // === MIDI Clock Out (0xF8 @ 24 PPQN, Start 0xFA, Stop 0xFC) ===
  setClockBpm(bpm) {
    this._clockBpm = Math.max(40, Math.min(220, Number(bpm) || 86));
  }

  startClock(bpm) {
    if (bpm) this.setClockBpm(bpm);
    this.stopClock(false);
    this._clockRunning = true;

    if (this.clockOutEnabled) {
      this.sendRaw([0xfa], `MIDI Start (0xFA) @ ${this._clockBpm} BPM`);
    }

    this._clockNextTime = performance.now();
    const tick = () => {
      if (!this._clockRunning) return;
      const now = performance.now();
      const pulseMs = 60000 / (this._clockBpm * 24);
      let pulses = 0;
      while (this._clockNextTime <= now + 4 && pulses < 4) {
        if (this.clockOutEnabled) {
          this.sendRaw([0xf8]);
        }
        this._clockNextTime += pulseMs;
        pulses++;
      }
      const delay = Math.max(1, this._clockNextTime - performance.now() - 2);
      this._clockTimer = setTimeout(tick, delay);
    };
    tick();
  }

  stopClock(sendStopByte = true) {
    const wasRunning = this._clockRunning;
    this._clockRunning = false;
    if (this._clockTimer) {
      clearTimeout(this._clockTimer);
      this._clockTimer = null;
    }
    if (sendStopByte && wasRunning && this.clockOutEnabled) {
      this.sendRaw([0xfc], 'MIDI Stop (0xFC)');
    }
  }

  sendTestNote() {
    const sent = this.sendNoteOn(36, 118);
    if (sent) {
      setTimeout(() => this.sendNoteOff(36), 140);
    }
    return sent;
  }

  sendTestClockBurst() {
    const out = this._getActiveOutput();
    if (!out) return false;
    this.sendRaw([0xfa], 'Test MIDI Start (0xFA)');
    for (let i = 0; i < 6; i++) {
      setTimeout(() => this.sendRaw([0xf8]), i * 25);
    }
    setTimeout(() => this.sendRaw([0xfc], 'Test MIDI Stop (0xFC)'), 170);
    return true;
  }
}
