/**
 * Akai MPC Sample Studio — Main Application Controller
 * Touch-first zero-latency multi-touch + Bidirectional USB-C MIDI + Full Curriculum
 */

import { SAMPLE_CATEGORIES, FACTORY_KITS, CUSTOM_KIT_DRILLS } from './data/factory-kits.js';
import { MASTERY_LABS, THEORY_SHAPES, ROOT_NOTES, POCKET_PATTERNS, FLIP_CHALLENGES } from './data/curriculum.js';
import { HARDWARE_SUBSYSTEMS, SHIFT_PAD_MAP, FX_ENGINES_DATA } from './data/hardware-ref.js';
import { MpcMidiEngine, midiNoteToName } from './midi-engine.js';
import { MpcAudioEngine } from './audio-engine.js';
import { MpcSequencer } from './sequencer.js';
import { loadProgress, saveProgress, resetProgress } from './storage.js';

// === Core Engines & State ===
const midi = new MpcMidiEngine();
const audio = new MpcAudioEngine();
const seq = new MpcSequencer(audio, midi);
let progress = loadProgress();

const state = {
  activeTab: 'deck',
  activeBank: 0, // 0=A .. 7=H
  selectedPad: 0,
  mode16Levels: false,
  mode16LevelType: 'pitch',
  modeNoteRepeat: false,
  modeFullLevel: false,
  modePadMute: false,
  modeShift: false,
  padScale: 'none',
  padRootMidi: 45, // A2
  activeLabId: 'lab-1',
  activeKit: FACTORY_KITS.find((k) => k.id === progress.activeKitId) || FACTORY_KITS[1],
  kitGenreFilter: 'All',
  kitSearch: '',
  kitFeaturedOnly: false,
  activeFxCatalog: 'padFx',
  lazyChopSlices: [0, 14, 28, 42, 56, 70, 82, 92], // percentages along waveform
  lazyChopRecording: false,
  lazyChopPlayhead: 0
};

const BANK_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
// MPC Physical Pad Layout: Top row = Pads 13..16 (indices 12..15), Bottom row = Pads 1..4 (indices 0..3)
const MPC_PAD_VISUAL_ORDER = [
  12, 13, 14, 15,
   8,  9, 10, 11,
   4,  5,  6,  7,
   0,  1,  2,  3
];

// Restore persisted CC mappings if customized
if (progress.customCcMap) {
  midi.ccMap = { ...midi.ccMap, ...progress.customCcMap };
}

// === Utility Helpers ===
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function persist() {
  progress.activeKitId = state.activeKit.id;
  progress.bpm = seq.bpm;
  progress.swing = seq.swing;
  progress.customCcMap = midi.ccMap;
  saveProgress(progress);
  updateGlobalProgressBadge();
}

function pulseLed(el) {
  if (!el) return;
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('on'), 120);
}

function computeTouchVelocity(ev, targetEl) {
  if (state.modeFullLevel) return 127;
  // Use pointer pressure if real Apple Pencil/pressure, otherwise vertical position on pad (bottom=soft, top/center=hard)
  if (ev.pressure && ev.pressure > 0 && ev.pressure !== 0.5) {
    return Math.max(35, Math.min(127, Math.round(ev.pressure * 127)));
  }
  const rect = targetEl.getBoundingClientRect();
  const relY = 1 - Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height));
  // Range 68..126 so taps always feel punchy while letting users play ghost notes near the bottom edge
  return Math.round(64 + relY * 62);
}

// === Unlock Web Audio on First PointerDown (iPadOS Safari & MIDIWeb Browser) ===
function setupAudioUnlock() {
  const unlockOnce = () => {
    const ok = audio.unlock();
    if (ok) {
      const pill = $('#audioStatusPill');
      if (pill) {
        pill.textContent = 'Audio: Unlocked (Low Latency)';
        pill.classList.add('tag-good');
      }
      window.removeEventListener('pointerdown', unlockOnce, true);
    }
  };
  window.addEventListener('pointerdown', unlockOnce, { capture: true, passive: true });
}

// === Safari / Web MIDI Fallback Check ===
function initSafariNotice() {
  const banner = $('#safariNotice');
  if (!midi.isSupported && banner) {
    banner.classList.remove('hidden');
  }
  $('#dismissSafariNotice')?.addEventListener('click', () => {
    banner?.classList.add('hidden');
  });
}

// === Kit Loading (updates audio voice profile, BPM, swing, header) ===
function loadFactoryKit(kit, applyTempo = true) {
  state.activeKit = kit;
  audio.setVoiceProfile(kit.voiceProfile);
  $('#headerKitName').textContent = kit.name;

  if (applyTempo) {
    seq.setBpm(kit.bpm);
    seq.setSwing(kit.swing || 60);
    $('#inputBpm').value = seq.bpm;
    $('#inputSwing').value = seq.swing;
    $('#seqSwingBadge').textContent = `Swing ${seq.swing}%`;
  }

  // Update active highlight in catalog if rendered
  $$('.kit-card').forEach((card) => {
    card.classList.toggle('active-kit', card.dataset.kitId === kit.id);
  });

  // Update K2 vinyl grit subtly to match vintage kits
  if (kit.voiceProfile === 'sp12Crunch' || kit.voiceProfile === 'mpc60Grit') {
    setControlValue('k2', 0.52, false);
    setControlValue('k3', 0.55, false);
  } else if (kit.voiceProfile === 'jazzBoomBap' || kit.voiceProfile === 'boomBapDusty') {
    setControlValue('k2', 0.28, false);
    setControlValue('k3', 0.42, false);
  }

  $('#lastPadReadout').textContent = `Loaded Kit: ${kit.name} (${kit.bpm} BPM • ${kit.key})`;
  persist();
}

// === Pad Triggering (Unified Touch + Incoming MIDI) ===
function getPadMidiNote(padIndex) {
  const bankOffset = state.activeBank * 16;
  return Math.min(127, 36 + bankOffset + padIndex);
}

function flashPadVisual(padIndex, velocity = 100, isRemoteMidi = false) {
  const padEl = document.querySelector(`#padGrid .mpc-pad[data-pad="${padIndex}"]`);
  if (padEl) {
    padEl.classList.add('active');
    if (isRemoteMidi) padEl.classList.add('midi-hit');
    padEl.style.setProperty('--vel', (velocity / 127).toFixed(2));
    clearTimeout(padEl._flashTimer);
    padEl._flashTimer = setTimeout(() => {
      padEl.classList.remove('active', 'midi-hit');
    }, 150);
  }

  // Also flash Grader pad if visible
  const gPad = document.querySelector(`#graderPadRow .grader-pad[data-pad="${padIndex}"]`);
  if (gPad) {
    gPad.classList.add('active');
    clearTimeout(gPad._flashTimer);
    gPad._flashTimer = setTimeout(() => gPad.classList.remove('active'), 140);
  }
}

function triggerPadAction(padIndex, velocity = 105, source = 'touch', skipMidiOut = false) {
  audio.unlock();

  // If SHIFT mode is engaged on touch, show Shift + Pad shortcut feedback
  if (state.modeShift && source === 'touch') {
    const info = SHIFT_PAD_MAP[padIndex];
    if (info) {
      $('#lastPadReadout').textContent = `SHIFT + Pad ${padIndex + 1} (${info.label}): ${info.desc}`;
      if (padIndex === 0) toggleFullLevel();
      if (padIndex === 15) switchTab('library');
      if (padIndex === 7) switchTab('hardware');
      if (padIndex === 14) toggleColorComp();
    }
    flashPadVisual(padIndex, 127);
    return;
  }

  // If PAD MUTE mode is engaged on touch, toggle mute
  if (state.modePadMute && source === 'touch') {
    const muted = audio.togglePadMute(padIndex);
    renderPadGrid();
    $('#lastPadReadout').textContent = `${audio.pads[padIndex].label} ${muted ? 'MUTED' : 'UNMUTED'}`;
    return;
  }

  // Track selected pad (unless in 16 Levels where selectedPad is the source instrument)
  if (!state.mode16Levels) {
    state.selectedPad = padIndex;
    updatePadInspector();
  }

  // Evaluate in Pocket Grader if active
  if (seq.graderActive) {
    seq.evaluateHit(padIndex, velocity, source);
  }

  // Play audio depending on 16 Levels mode
  if (state.mode16Levels) {
    const srcPadIdx = state.selectedPad;
    const srcPad = audio.pads[srcPadIdx];
    if (state.mode16LevelType === 'pitch') {
      // Chromatic Pitch across 16 pads using Root Note or Bass/Stab
      const midiNote = state.padRootMidi + padIndex;
      const playMode = srcPad.cat === 'bass' || srcPad.cat === 'kick2' ? 'bass' : 'rhodes';
      audio.playTheoryNotes([midiNote], velocity, playMode);
      $('#lastPadReadout').textContent = `16L Pitch: Pad ${padIndex + 1} = ${midiNoteToName(midiNote)} (+${padIndex} st) • Vel ${velocity}`;
    } else if (state.mode16LevelType === 'velocity') {
      const scaledVel = Math.max(18, Math.round(((padIndex + 1) / 16) * 127));
      audio.triggerPad(srcPadIdx, scaledVel);
      $('#lastPadReadout').textContent = `16L Velocity: ${srcPad.label} @ Vel ${scaledVel}`;
    } else if (state.mode16LevelType === 'filter') {
      const cutoff = Math.round(240 * Math.pow(16000 / 240, padIndex / 15));
      audio.triggerPad(srcPadIdx, velocity, { filterCutoff: cutoff });
      $('#lastPadReadout').textContent = `16L Filter: ${srcPad.label} @ ${cutoff} Hz`;
    } else if (state.mode16LevelType === 'tune') {
      const semi = padIndex - 7;
      audio.triggerPad(srcPadIdx, velocity, { semitoneOffset: semi });
      $('#lastPadReadout').textContent = `16L Tune: ${srcPad.label} (${semi >= 0 ? '+' : ''}${semi} st)`;
    }
  } else {
    audio.triggerPad(padIndex, velocity);
    const p = audio.pads[padIndex];
    const mgTxt = p.muteGroup ? ` • MG${p.muteGroup}` : '';
    $('#lastPadReadout').textContent = `${BANK_LETTERS[state.activeBank]}${String(padIndex + 1).padStart(2, '0')} ${p.label} • Vel ${velocity}${mgTxt}${source === 'midi' ? ' [USB-C MIDI]' : ''}`;
  }

  flashPadVisual(padIndex, velocity, source === 'midi');

  // Transmit MIDI Out if triggered locally
  if (!skipMidiOut) {
    const outNote = state.mode16Levels && state.mode16LevelType === 'pitch'
      ? state.padRootMidi + padIndex
      : getPadMidiNote(padIndex);
    midi.sendNoteOn(outNote, velocity);
  }
}

function releasePadAction(padIndex, skipMidiOut = false) {
  const padEl = document.querySelector(`#padGrid .mpc-pad[data-pad="${padIndex}"]`);
  padEl?.classList.remove('held');
  if (!skipMidiOut) {
    const outNote = state.mode16Levels && state.mode16LevelType === 'pitch'
      ? state.padRootMidi + padIndex
      : getPadMidiNote(padIndex);
    midi.sendNoteOff(outNote);
  }
}

// === Render 4x4 MPC Pad Grid ===
function renderPadGrid() {
  const grid = $('#padGrid');
  if (!grid) return;

  const shape = state.padScale !== 'none' ? THEORY_SHAPES[state.padScale] : null;
  const bankChar = BANK_LETTERS[state.activeBank];

  grid.innerHTML = MPC_PAD_VISUAL_ORDER.map((idx) => {
    const pad = audio.pads[idx];
    const midiNote = state.mode16Levels && state.mode16LevelType === 'pitch'
      ? state.padRootMidi + idx
      : getPadMidiNote(idx);
    const isMuted = audio.mutedPads.has(idx);
    const isSelected = state.selectedPad === idx;
    const inScale = shape ? shape.intervals.includes(idx) : false;
    const isRoot = shape && idx === 0;
    const scaleLbl = shape && shape.labels[idx] ? shape.labels[idx] : '';
    const shiftInfo = SHIFT_PAD_MAP[idx];

    let titleText = pad.short;
    let subText = pad.label;
    if (state.modeShift) {
      titleText = shiftInfo.label;
      subText = `SHIFT + P${idx + 1}`;
    } else if (state.mode16Levels) {
      if (state.mode16LevelType === 'pitch') {
        titleText = midiNoteToName(midiNote);
        subText = `+${idx} st${scaleLbl ? ` (${scaleLbl})` : ''}`;
      } else if (state.mode16LevelType === 'velocity') {
        titleText = `V ${Math.max(18, Math.round(((idx + 1) / 16) * 127))}`;
        subText = audio.pads[state.selectedPad].short;
      } else if (state.mode16LevelType === 'filter') {
        const hz = Math.round(240 * Math.pow(16000 / 240, idx / 15));
        titleText = hz >= 1000 ? `${(hz / 1000).toFixed(1)}k` : `${hz}Hz`;
        subText = 'LPF';
      } else {
        const s = idx - 7;
        titleText = `${s >= 0 ? '+' : ''}${s} st`;
        subText = audio.pads[state.selectedPad].short;
      }
    }

    const classes = [
      'mpc-pad',
      isSelected ? 'selected' : '',
      isMuted ? 'muted' : '',
      state.modeShift ? 'shift-active' : '',
      inScale ? 'scale-highlight' : '',
      isRoot ? 'scale-root' : ''
    ].filter(Boolean).join(' ');

    return `
      <button
        type="button"
        class="${classes}"
        data-pad="${idx}"
        style="--pad-accent:${pad.color}"
        aria-label="Pad ${bankChar}${String(idx + 1).padStart(2, '0')} ${pad.label}"
      >
        <div class="pad-top-row">
          <span class="pad-id">${bankChar}${String(idx + 1).padStart(2, '0')}</span>
          <span class="pad-note">${midiNoteToName(midiNote)}</span>
        </div>
        <div class="pad-center">
          <span class="pad-title">${titleText}</span>
          <span class="pad-sub">${subText}</span>
        </div>
        <div class="pad-bottom-row">
          ${pad.muteGroup ? `<span class="pad-chip">MG${pad.muteGroup}</span>` : '<span></span>'}
          ${scaleLbl ? `<span class="pad-chip chip-scale">${scaleLbl}</span>` : ''}
          ${isMuted ? `<span class="pad-chip chip-mute">MUTE</span>` : ''}
        </div>
      </button>
    `;
  }).join('');

  // Bind zero-latency multi-touch pointer events
  grid.querySelectorAll('.mpc-pad').forEach((el) => {
    const idx = Number(el.dataset.pad);
    const activePointers = new Set();

    el.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      activePointers.add(ev.pointerId);
      el.classList.add('held');
      const vel = computeTouchVelocity(ev, el);

      if (state.modeNoteRepeat && !state.modeShift && !state.modePadMute) {
        seq.startNoteRepeat(idx, vel, (pIdx, v) => triggerPadAction(pIdx, v, 'touch'));
      } else {
        triggerPadAction(idx, vel, 'touch');
      }
    });

    // Poly Aftertouch simulation via vertical drag while holding pad
    el.addEventListener('pointermove', (ev) => {
      if (!activePointers.has(ev.pointerId)) return;
      const rect = el.getBoundingClientRect();
      const pressure = Math.max(0, Math.min(1, 1 - (ev.clientY - rect.top) / rect.height));
      audio.applyAftertouch(pressure * 0.65);
    });

    const endTouch = (ev) => {
      if (!activePointers.has(ev.pointerId)) return;
      activePointers.delete(ev.pointerId);
      if (activePointers.size === 0) {
        seq.stopNoteRepeat(idx);
        audio.applyAftertouch(0);
        releasePadAction(idx);
      }
    };
    el.addEventListener('pointerup', endTouch);
    el.addEventListener('pointercancel', endTouch);
    el.addEventListener('pointerleave', endTouch);
  });
}

function renderBankSelector() {
  const wrap = $('#bankSelector');
  if (!wrap) return;
  wrap.innerHTML = BANK_LETTERS.map(
    (b, i) => `<button type="button" class="bank-btn ${i === state.activeBank ? 'active' : ''}" data-bank="${i}">${b}</button>`
  ).join('');
  wrap.querySelectorAll('.bank-btn').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      state.activeBank = Number(btn.dataset.bank);
      renderBankSelector();
      renderPadGrid();
      updatePadInspector();
    });
  });
}

function updatePadInspector() {
  const p = audio.pads[state.selectedPad];
  if (!p) return;
  const bankChar = BANK_LETTERS[state.activeBank];
  const note = getPadMidiNote(state.selectedPad);
  $('#inspectPadTitle').textContent = `${bankChar}${String(state.selectedPad + 1).padStart(2, '0')} ${p.label}`;
  $('#inspectPadMidi').textContent = `Note ${note} (${midiNoteToName(note)})`;
  $('#inspectMuteGroup').value = String(p.muteGroup || 0);
  $('#inspectPadLink').value = String(p.link ?? -1);
  $('#inspectPadTune').value = String(p.tune || 0);
  $('#inspectPadTuneVal').textContent = `${p.tune > 0 ? '+' : ''}${p.tune || 0} st`;
}

// === K1-K3 Knobs & Legacy Fader (Touch + Bidirectional MIDI CC) ===
const controlValues = {
  k1: 0.88,
  k2: 0.20,
  k3: 0.38,
  fader: 0.88
};

function setControlValue(ctrl, norm, emitMidi = true) {
  const v = Math.max(0, Math.min(1, norm));
  controlValues[ctrl] = v;
  const pct = Math.round(v * 100);
  const angle = -135 + v * 270;

  if (ctrl === 'k1') {
    audio.setParam('k1Filter', v);
    $('#knobK1')?.style.setProperty('--angle', `${angle}deg`);
    $('#knobK1')?.setAttribute('aria-valuenow', String(Math.round(v * 127)));
    $('#valK1').textContent = `${pct}%`;
  } else if (ctrl === 'k2') {
    audio.setParam('k2Vinyl', v);
    $('#knobK2')?.style.setProperty('--angle', `${angle}deg`);
    $('#knobK2')?.setAttribute('aria-valuenow', String(Math.round(v * 127)));
    $('#valK2').textContent = `${pct}%`;
  } else if (ctrl === 'k3') {
    audio.setParam('k3ColorComp', v);
    $('#knobK3')?.style.setProperty('--angle', `${angle}deg`);
    $('#knobK3')?.setAttribute('aria-valuenow', String(Math.round(v * 127)));
    $('#valK3').textContent = `${pct}%`;
  } else if (ctrl === 'fader') {
    audio.setParam('fader', v);
    const fill = $('#legacyFaderFill');
    const cap = $('#legacyFaderCap');
    if (fill) fill.style.height = `${pct}%`;
    if (cap) cap.style.bottom = `calc(${pct}% - 10px)`;
    $('#legacyFaderTrack')?.setAttribute('aria-valuenow', String(Math.round(v * 127)));
    $('#valFader').textContent = `${pct}%`;
  }

  if (emitMidi) {
    midi.sendControlChange(ctrl, v);
  }
}

function initKnobsAndFader() {
  // Rotary Knobs (vertical pointer drag)
  ['k1', 'k2', 'k3'].forEach((ctrl) => {
    const id = ctrl === 'k1' ? '#knobK1' : ctrl === 'k2' ? '#knobK2' : '#knobK3';
    const el = $(id);
    if (!el) return;

    let dragging = false;
    let startY = 0;
    let startVal = controlValues[ctrl];

    el.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      audio.unlock();
      el.setPointerCapture(ev.pointerId);
      dragging = true;
      startY = ev.clientY;
      startVal = controlValues[ctrl];
      el.classList.add('active');
    });

    el.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      const dy = startY - ev.clientY;
      setControlValue(ctrl, startVal + dy / 140, true);
    });

    const endDrag = () => {
      dragging = false;
      el.classList.remove('active');
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
  });

  // Legacy Fader (direct vertical track touch + drag)
  const track = $('#legacyFaderTrack');
  if (track) {
    let dragging = false;
    const updateFromPointer = (ev) => {
      const rect = track.getBoundingClientRect();
      const norm = 1 - (ev.clientY - rect.top) / rect.height;
      setControlValue('fader', norm, true);
    };
    track.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      audio.unlock();
      track.setPointerCapture(ev.pointerId);
      dragging = true;
      updateFromPointer(ev);
    });
    track.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      updateFromPointer(ev);
    });
    track.addEventListener('pointerup', () => { dragging = false; });
    track.addEventListener('pointercancel', () => { dragging = false; });
  }

  // Initialize visuals
  setControlValue('k1', controlValues.k1, false);
  setControlValue('k2', controlValues.k2, false);
  setControlValue('k3', controlValues.k3, false);
  setControlValue('fader', controlValues.fader, false);
}

// === Step Sequencer UI ===
const SEQ_ROWS = [
  { pad: 0, label: 'KICK', color: '#e63946' },
  { pad: 1, label: 'SNARE', color: '#f4a261' },
  { pad: 2, label: 'C-HAT', color: '#2ec4b6' },
  { pad: 3, label: 'O-HAT', color: '#00bbf9' },
  { pad: 8, label: 'CHOP', color: '#ffb703' }
];

function renderStepSequencer() {
  const wrap = $('#stepSequencerGrid');
  if (!wrap) return;
  wrap.innerHTML = SEQ_ROWS.map((row) => {
    const steps = seq.grid[row.pad] || new Array(16).fill(0);
    return `
      <div class="seq-row" data-pad="${row.pad}">
        <span class="seq-row-lbl" style="color:${row.color}">${row.label}</span>
        <div class="seq-steps">
          ${steps.map((on, s) => `
            <button
              type="button"
              class="seq-step ${on ? 'on' : ''} ${s % 4 === 0 ? 'beat-start' : ''} ${seq.currentStep === s ? 'playing' : ''}"
              data-pad="${row.pad}"
              data-step="${s}"
              style="--step-color:${row.color}"
              aria-label="${row.label} step ${s + 1}"
            ></button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('.seq-step').forEach((btn) => {
    btn.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      audio.unlock();
      const pad = Number(btn.dataset.pad);
      const step = Number(btn.dataset.step);
      seq.grid[pad][step] = seq.grid[pad][step] ? 0 : 1;
      btn.classList.toggle('on', Boolean(seq.grid[pad][step]));
    });
  });
}

function updateSequencerPlayhead(step) {
  $$('#stepSequencerGrid .seq-step').forEach((el) => {
    el.classList.toggle('playing', Number(el.dataset.step) === step);
  });
  $$('#graderPatternStrip .g-step-cell').forEach((el) => {
    el.classList.toggle('playing', Number(el.dataset.step) === step);
  });
}

// === TAB 2: Factory Library (104 Kits + 15 Categories + Custom Drills) ===
function initFactoryLibrary() {
  // Genre filter pills
  const genres = ['All', 'Boom Bap', 'Vintage Sampler', '90s', 'Acoustic', 'Neo-Soul', 'Lo-Fi', 'R&B', '80s', 'Trap', 'Drill', 'House', 'Electronic', 'Pop & Funk'];
  const pillWrap = $('#kitGenreFilters');
  pillWrap.innerHTML = genres.map(
    (g) => `<button type="button" class="filter-pill ${g === 'All' ? 'active' : ''}" data-genre="${g}">${g}</button>`
  ).join('');

  pillWrap.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.kitGenreFilter = btn.dataset.genre;
      pillWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderKitsCatalog();
    });
  });

  $('#kitSearchInput').addEventListener('input', (e) => {
    state.kitSearch = e.target.value.trim().toLowerCase();
    renderKitsCatalog();
  });

  $('#filterFeaturedOnly').addEventListener('change', (e) => {
    state.kitFeaturedOnly = e.target.checked;
    renderKitsCatalog();
  });

  // Sub-tabs
  $$('[data-libview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.libview;
      $$('[data-libview]').forEach((b) => b.classList.toggle('active', b === btn));
      $$('.lib-subview').forEach((v) => v.classList.toggle('active', v.id === `libView-${target}`));
    });
  });

  renderKitsCatalog();
  renderSampleCategories();
  renderCustomKitDrills();
}

function renderKitsCatalog() {
  const grid = $('#kitsCatalogGrid');
  if (!grid) return;

  const filtered = FACTORY_KITS.filter((k) => {
    if (state.kitGenreFilter !== 'All' && k.genre !== state.kitGenreFilter) return false;
    if (state.kitFeaturedOnly && !k.featured) return false;
    if (state.kitSearch) {
      const hay = `${k.name} ${k.genre} ${k.key} ${k.bpm} ${k.tags.join(' ')} ${k.notes}`.toLowerCase();
      if (!hay.includes(state.kitSearch)) return false;
    }
    return true;
  });

  $('#kitCountReadout').textContent = `${filtered.length} / ${FACTORY_KITS.length} Kits`;

  grid.innerHTML = filtered.map((kit) => {
    const isActive = state.activeKit.id === kit.id;
    return `
      <article class="kit-card ${isActive ? 'active-kit' : ''} ${kit.featured ? 'kit-featured' : ''}" data-kit-id="${kit.id}">
        <div class="kit-card-top">
          <span class="badge ${kit.featured ? 'badge-red' : ''}">${kit.genre}</span>
          <span class="kit-specs">${kit.bpm} BPM • ${kit.key}</span>
        </div>
        <h4 class="kit-title">${kit.name}</h4>
        <p class="kit-notes">${kit.notes}</p>
        <div class="kit-tags">${kit.tags.map((t) => `<span>${t}</span>`).join('')}</div>
        <div class="kit-actions">
          <button type="button" class="btn-xs btn-load-kit" data-kit-id="${kit.id}">Load Kit on Pads</button>
          <button type="button" class="btn-xs btn-audition-kit" data-kit-id="${kit.id}">▶ Audition</button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.btn-load-kit').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kit = FACTORY_KITS.find((k) => k.id === btn.dataset.kitId);
      if (kit) {
        loadFactoryKit(kit, true);
        switchTab('deck');
      }
    });
  });

  grid.querySelectorAll('.btn-audition-kit').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kit = FACTORY_KITS.find((k) => k.id === btn.dataset.kitId);
      if (!kit) return;
      loadFactoryKit(kit, true);
      // Audition 4-hit boom bap preview (Kick -> Hat -> Snare -> Chop)
      audio.unlock();
      audio.triggerPad(0, 120);
      setTimeout(() => audio.triggerPad(2, 84), 170);
      setTimeout(() => audio.triggerPad(1, 122), 340);
      setTimeout(() => audio.triggerPad(8, 102), 510);
    });
  });
}

function renderSampleCategories() {
  const grid = $('#sampleCategoriesGrid');
  if (!grid) return;
  const total = SAMPLE_CATEGORIES.reduce((acc, c) => acc + c.count, 0);

  grid.innerHTML = `
    <div class="cat-summary-bar">
      <strong>15 Factory Sample Folders</strong> — <span>${total.toLocaleString()} indexed one-shots &amp; loops (1,900+ including kit variations across 2GB internal storage)</span>
    </div>
    ${SAMPLE_CATEGORIES.map((cat) => `
      <div class="cat-card" style="--cat-accent:${cat.color}">
        <div class="cat-head">
          <span class="cat-icon">${cat.icon}</span>
          <div>
            <h4>${cat.name}</h4>
            <span class="cat-role">${cat.role}</span>
          </div>
          <span class="cat-count">${cat.count}</span>
        </div>
        <p class="cat-tip"><strong>MPC Workflow:</strong> ${cat.tip}</p>
        <p class="cat-recipe"><strong>Boom Bap Layering:</strong> ${cat.layerRecipe}</p>
      </div>
    `).join('')}
  `;
}

function renderCustomKitDrills() {
  const wrap = $('#customKitDrillsContainer');
  if (!wrap) return;
  wrap.innerHTML = CUSTOM_KIT_DRILLS.map((drill) => {
    const done = progress.completedKitDrills.includes(drill.id);
    return `
      <div class="panel drill-card ${done ? 'completed' : ''}">
        <div class="panel-head">
          <div>
            <h3>${drill.title}</h3>
            <p class="muted">${drill.subtitle}</p>
          </div>
          <button type="button" class="btn-sm ${done ? 'btn-good' : 'btn-accent'} btn-toggle-drill" data-drill-id="${drill.id}">
            ${done ? '✓ Drill Completed' : 'Mark Completed'}
          </button>
        </div>
        <ol class="drill-steps">
          ${drill.steps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('.btn-toggle-drill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.drillId;
      if (progress.completedKitDrills.includes(id)) {
        progress.completedKitDrills = progress.completedKitDrills.filter((x) => x !== id);
      } else {
        progress.completedKitDrills.push(id);
      }
      persist();
      renderCustomKitDrills();
    });
  });
}

// === TAB 3: Hip-Hop & Boom Bap Mastery Labs ===
function initLabs() {
  $$('[data-labid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeLabId = btn.dataset.labid;
      $$('[data-labid]').forEach((b) => b.classList.toggle('active', b === btn));
      renderActiveLab();
    });
  });
  renderActiveLab();
}

function renderActiveLab() {
  const lab = MASTERY_LABS.find((l) => l.id === state.activeLabId) || MASTERY_LABS[0];
  const wf = $('#labWorkflowContent');
  const wb = $('#labWorkbenchContent');
  if (!wf || !wb) return;

  const doneCount = lab.workflowSteps.filter((s) => progress.completedLabSteps.includes(s.id)).length;

  wf.innerHTML = `
    <div class="panel-head">
      <div>
        <span class="badge badge-red">${lab.number} • ${lab.bpmRange}</span>
        <h2>${lab.title}</h2>
      </div>
      <button type="button" id="btnLoadLabDeck" class="btn-accent btn-sm">Load Lab Into Pads →</button>
    </div>
    <p class="lab-goal">${lab.goal}</p>
    <div class="lab-meta-box">
      <div><strong>Factory Kits:</strong> ${lab.recommendedKits.join(' • ')}</div>
      <div><strong>Groove Pocket:</strong> ${lab.padPatternTip}</div>
    </div>
    <div class="lab-progress-row">
      <span>Step-by-Step Hardware Workflow</span>
      <strong>${doneCount} / ${lab.workflowSteps.length} Complete</strong>
    </div>
    <div class="workflow-checklist">
      ${lab.workflowSteps.map((step, i) => {
        const checked = progress.completedLabSteps.includes(step.id);
        return `
          <label class="wf-step ${checked ? 'done' : ''}">
            <input type="checkbox" data-step-id="${step.id}" ${checked ? 'checked' : ''} />
            <div class="wf-body">
              <div class="wf-title">${i + 1}. ${step.title}</div>
              <div class="wf-hw"><code>${step.hardware}</code></div>
              <div class="wf-detail">${step.detail}</div>
            </div>
          </label>
        `;
      }).join('')}
    </div>
  `;

  wf.querySelector('#btnLoadLabDeck')?.addEventListener('click', () => {
    const kit = FACTORY_KITS.find((k) => k.id === lab.recommendedKitId) || FACTORY_KITS[1];
    loadFactoryKit(kit, true);
    seq.setBpm(lab.defaultBpm);
    seq.setSwing(lab.defaultSwing);
    $('#inputBpm').value = seq.bpm;
    $('#inputSwing').value = seq.swing;
    $('#seqSwingBadge').textContent = `Swing ${seq.swing}%`;
    if (lab.id === 'lab-3') {
      state.mode16Levels = true;
      state.mode16LevelType = 'pitch';
      state.padScale = 'minorPentatonic';
      $('#btn16Levels').classList.add('active');
      $('#selectPadScale').value = 'minorPentatonic';
      renderPadGrid();
    }
    switchTab('deck');
  });

  wf.querySelectorAll('input[data-step-id]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.stepId;
      if (cb.checked) {
        if (!progress.completedLabSteps.includes(id)) progress.completedLabSteps.push(id);
      } else {
        progress.completedLabSteps = progress.completedLabSteps.filter((x) => x !== id);
      }
      persist();
      renderActiveLab();
    });
  });

  // Render specialized Interactive Workbench per Lab
  if (lab.interactiveMode === 'lazy-chop') {
    renderLazyChopWorkbench(wb);
  } else if (lab.interactiveMode === 'resample-grit') {
    renderResampleWorkbench(wb);
  } else {
    renderTheory16LevelsWorkbench(wb);
  }
}

function renderLazyChopWorkbench(wb) {
  wb.innerHTML = `
    <div class="panel-head">
      <h3>Interactive Lazy-Chop &amp; RePitch Lab</h3>
      <span class="badge badge-amber">Mute Group 2 Active</span>
    </div>
    <p class="muted">Play the 4-bar dusty vinyl phrase, tap <strong>Drop Lazy-Chop</strong> in real time, then audition your chops pitched down <strong>-2 to -5 semitones</strong>.</p>

    <div class="waveform-box" id="lazyWaveformBox">
      <div class="waveform-bars">
        ${Array.from({ length: 48 }, (_, i) => {
          const h = 25 + Math.round(Math.abs(Math.sin(i * 0.55) * 58 + Math.cos(i * 1.3) * 18));
          return `<span class="wf-bar" style="height:${Math.min(96, h)}%"></span>`;
        }).join('')}
      </div>
      <div class="slice-markers" id="sliceMarkersLayer">
        ${state.lazyChopSlices.map((pct, i) => `<div class="slice-pin" style="left:${pct}%"><span>S${i + 1}</span></div>`).join('')}
      </div>
      <div class="wf-playhead" id="lazyPlayhead"></div>
    </div>

    <div class="lab-btn-row">
      <button type="button" id="btnPlayPhrase" class="btn-accent">▶ Play 4-Bar Vinyl Phrase</button>
      <button type="button" id="btnDropSlice" class="btn-sm">✂ Drop Lazy-Chop Slice</button>
      <button type="button" id="btnResetSlices" class="btn-sm">Reset 8 Slices</button>
    </div>

    <div class="repitch-box">
      <label class="inline-slider full-w">
        <span>Vinyl RePitch (-5 to +2 semitones):</span>
        <input id="labRePitchSlider" type="range" min="-5" max="2" step="1" value="${audio.params.globalPitchShift}" />
        <strong id="labRePitchVal">${audio.params.globalPitchShift} st</strong>
      </label>
    </div>

    <div class="mini-chop-pads" id="labChopPads">
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `
        <button type="button" class="mini-pad" data-chop="${i}">
          <strong>CHOP ${i + 1}</strong>
          <span>A${String(9 + i).padStart(2, '0')} • MG2</span>
        </button>
      `).join('')}
    </div>
  `;

  let phraseStep = 0;
  wb.querySelector('#btnPlayPhrase')?.addEventListener('click', () => {
    audio.unlock();
    const head = wb.querySelector('#lazyPlayhead');
    audio.playDemoPhrase(
      seq.bpm,
      (step, total) => {
        phraseStep = step;
        state.lazyChopPlayhead = Math.round(((step + 0.5) / total) * 100);
        if (head) head.style.left = `${state.lazyChopPlayhead}%`;
      },
      () => {
        if (head) head.style.left = '0%';
      }
    );
  });

  wb.querySelector('#btnDropSlice')?.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const pct = state.lazyChopPlayhead || Math.min(95, (phraseStep * 12) + 6);
    if (state.lazyChopSlices.length >= 8) state.lazyChopSlices.shift();
    state.lazyChopSlices.push(pct);
    state.lazyChopSlices.sort((a, b) => a - b);
    audio.triggerPad(8 + (state.lazyChopSlices.length % 4), 112);
    renderLazyChopWorkbench(wb);
  });

  wb.querySelector('#btnResetSlices')?.addEventListener('click', () => {
    state.lazyChopSlices = [0, 14, 28, 42, 56, 70, 82, 92];
    renderLazyChopWorkbench(wb);
  });

  wb.querySelector('#labRePitchSlider')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    audio.setParam('globalPitchShift', val);
    $('#sliderChopPitch').value = String(val);
    $('#valChopPitch').textContent = `${val > 0 ? '+' : ''}${val} st`;
    wb.querySelector('#labRePitchVal').textContent = `${val > 0 ? '+' : ''}${val} st`;
  });

  const chopOffsets = [0, 3, 5, 7, 10, 12, 5, 3];
  wb.querySelectorAll('.mini-pad').forEach((btn) => {
    const idx = Number(btn.dataset.chop);
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.unlock();
      btn.classList.add('active');
      setTimeout(() => btn.classList.remove('active'), 150);
      audio.triggerPad(8 + (idx % 4), 110, { semitoneOffset: chopOffsets[idx] - (idx % 4 === 0 ? 0 : 0) });
    });
  });
}

function renderResampleWorkbench(wb) {
  const stack = audio.pads[15].gritStack || 0;
  wb.innerHTML = `
    <div class="panel-head">
      <h3>MPC60 / SP-1200 Grit &amp; Resampling Simulator</h3>
      <span class="badge badge-red">Grit Stack: ${stack}x</span>
    </div>
    <p class="muted">Dial Vinyl Emulator (K2), Low-Pass Filter (K1), and Master Color Compressor (K3), then click <strong>Resample With FX</strong> to print stacked 12-bit grit onto Pad 16!</p>

    <div class="preset-grit-row">
      <button type="button" class="btn-sm" data-grit-preset="mpc60">Preset: MPC60 12-Bit Punch</button>
      <button type="button" class="btn-sm" data-grit-preset="sp12">Preset: SP-1200 26kHz Dust</button>
      <button type="button" class="btn-sm" data-grit-preset="clean">Reset Clean</button>
    </div>

    <div class="grit-sliders">
      <label class="inline-slider full-w">
        <span>K1 Low-Pass Filter</span>
        <input id="labK1" type="range" min="10" max="100" value="${Math.round(controlValues.k1 * 100)}" />
        <strong id="labK1Val">${Math.round(controlValues.k1 * 100)}%</strong>
      </label>
      <label class="inline-slider full-w">
        <span>K2 Vinyl Emulator / Bit-Crush</span>
        <input id="labK2" type="range" min="0" max="100" value="${Math.round(controlValues.k2 * 100)}" />
        <strong id="labK2Val">${Math.round(controlValues.k2 * 100)}%</strong>
      </label>
      <label class="inline-slider full-w">
        <span>K3 Master Color Compressor</span>
        <input id="labK3" type="range" min="0" max="100" value="${Math.round(controlValues.k3 * 100)}" />
        <strong id="labK3Val">${Math.round(controlValues.k3 * 100)}%</strong>
      </label>
    </div>

    <div class="lab-btn-row">
      <button type="button" id="btnAuditionRaw" class="btn-sm">Audition Source Chop (A09)</button>
      <button type="button" id="btnLabResample" class="btn-accent">● Resample With FX → Pad 16</button>
      <button type="button" id="btnAuditionResampled" class="btn-sm btn-good">▶ Play Resampled Pad 16 (${stack}x)</button>
    </div>

    <div class="resample-meter">
      <span>Generational Grit Stack:</span>
      <div class="stack-bars">
        ${[1, 2, 3, 4].map((n) => `<span class="stack-pip ${stack >= n ? 'lit' : ''}">GEN ${n}</span>`).join('')}
      </div>
    </div>
  `;

  wb.querySelectorAll('[data-grit-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.gritPreset;
      if (p === 'mpc60') {
        audio.setVoiceProfile('mpc60Grit');
        setControlValue('k1', 0.68, true);
        setControlValue('k2', 0.48, true);
        setControlValue('k3', 0.64, true);
      } else if (p === 'sp12') {
        audio.setVoiceProfile('sp12Crunch');
        setControlValue('k1', 0.52, true);
        setControlValue('k2', 0.78, true);
        setControlValue('k3', 0.72, true);
      } else {
        setControlValue('k1', 0.92, true);
        setControlValue('k2', 0.12, true);
        setControlValue('k3', 0.30, true);
      }
      renderResampleWorkbench(wb);
    });
  });

  ['k1', 'k2', 'k3'].forEach((k) => {
    const inp = wb.querySelector(`#lab${k.toUpperCase()}`);
    inp?.addEventListener('input', (e) => {
      const norm = Number(e.target.value) / 100;
      setControlValue(k, norm, true);
      wb.querySelector(`#lab${k.toUpperCase()}Val`).textContent = `${e.target.value}%`;
    });
  });

  wb.querySelector('#btnAuditionRaw')?.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.triggerPad(8, 114);
  });

  wb.querySelector('#btnLabResample')?.addEventListener('click', () => {
    audio.resampleCurrentGrit(8);
    audio.triggerPad(15, 118);
    renderPadGrid();
    renderResampleWorkbench(wb);
  });

  wb.querySelector('#btnAuditionResampled')?.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.triggerPad(15, 118);
  });
}

function renderTheory16LevelsWorkbench(wb) {
  const activeKey = state.padScale !== 'none' ? state.padScale : 'minorPentatonic';
  const shape = THEORY_SHAPES[activeKey] || THEORY_SHAPES.minorPentatonic;

  wb.innerHTML = `
    <div class="panel-head">
      <h3>16 Levels 4×4 Grid Music Theory Explorer</h3>
      <span class="badge badge-cyan">Zero Sheet Music</span>
    </div>

    <div class="theory-controls">
      <label class="insp-item">
        <span>Scale / Chord Shape</span>
        <select id="labTheoryShape" class="mini-select">
          ${Object.values(THEORY_SHAPES).map((s) => `<option value="${s.id}" ${s.id === activeKey ? 'selected' : ''}>${s.name}</option>`).join('')}
        </select>
      </label>
      <label class="insp-item">
        <span>Root Note (Pad 1)</span>
        <select id="labTheoryRoot" class="mini-select">
          ${ROOT_NOTES.map((r) => `<option value="${r.midi}" ${r.midi === state.padRootMidi ? 'selected' : ''}>${r.name}</option>`).join('')}
        </select>
      </label>
      <label class="insp-item">
        <span>Sound</span>
        <select id="labTheorySound" class="mini-select">
          <option value="rhodes">Neo-Soul Rhodes / Stab</option>
          <option value="bass">Boom Bap Sub / Bass</option>
        </select>
      </label>
    </div>

    <p class="theory-desc">${shape.description} <em>${shape.riffTip}</em></p>

    <div class="theory-pad-grid" id="theoryPadGrid">
      ${MPC_PAD_VISUAL_ORDER.map((idx) => {
        const inScale = shape.intervals.includes(idx);
        const isRoot = idx === 0;
        const noteNum = state.padRootMidi + idx;
        const deg = shape.labels[idx] || '';
        return `
          <button
            type="button"
            class="theory-pad ${inScale ? 'in-scale' : ''} ${isRoot ? 'is-root' : ''}"
            data-semi="${idx}"
          >
            <span class="tp-num">P${idx + 1}</span>
            <strong>${midiNoteToName(noteNum)}</strong>
            <span class="tp-deg">${deg || `+${idx}`}</span>
          </button>
        `;
      }).join('')}
    </div>

    <div class="lab-btn-row">
      <button type="button" id="btnPlayTheoryChord" class="btn-accent">🎹 Audition ${shape.isChord ? 'Chord Stab' : 'Scale Run'}</button>
      <button type="button" id="btnApplyTheoryToDeck" class="btn-sm">Sync Overlay to Main 16 Pads</button>
    </div>
  `;

  const getSoundMode = () => wb.querySelector('#labTheorySound')?.value || 'rhodes';

  wb.querySelector('#labTheoryShape')?.addEventListener('change', (e) => {
    state.padScale = e.target.value;
    $('#selectPadScale').value = state.padScale;
    renderTheory16LevelsWorkbench(wb);
    renderPadGrid();
  });

  wb.querySelector('#labTheoryRoot')?.addEventListener('change', (e) => {
    state.padRootMidi = Number(e.target.value);
    $('#selectPadRoot').value = String(state.padRootMidi);
    renderTheory16LevelsWorkbench(wb);
    renderPadGrid();
  });

  wb.querySelectorAll('.theory-pad').forEach((btn) => {
    const semi = Number(btn.dataset.semi);
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.unlock();
      btn.classList.add('active');
      setTimeout(() => btn.classList.remove('active'), 160);
      const mNote = state.padRootMidi + semi;
      audio.playTheoryNotes([mNote], 108, getSoundMode());
      midi.sendNoteOn(mNote, 108);
      setTimeout(() => midi.sendNoteOff(mNote), 180);
    });
  });

  wb.querySelector('#btnPlayTheoryChord')?.addEventListener('click', () => {
    audio.unlock();
    const notes = shape.intervals.map((i) => state.padRootMidi + i);
    if (shape.isChord) {
      audio.playTheoryNotes(notes, 110, 'rhodes');
      notes.forEach((n) => {
        midi.sendNoteOn(n, 104);
        setTimeout(() => midi.sendNoteOff(n), 320);
      });
    } else {
      notes.forEach((n, idx) => {
        setTimeout(() => {
          audio.playTheoryNotes([n], 106, getSoundMode());
          const p = wb.querySelector(`.theory-pad[data-semi="${shape.intervals[idx]}"]`);
          p?.classList.add('active');
          setTimeout(() => p?.classList.remove('active'), 150);
        }, idx * 185);
      });
    }
  });

  wb.querySelector('#btnApplyTheoryToDeck')?.addEventListener('click', () => {
    state.mode16Levels = true;
    state.mode16LevelType = 'pitch';
    state.padScale = activeKey;
    $('#btn16Levels').classList.add('active');
    $('#select16LevelMode').value = 'pitch';
    $('#selectPadScale').value = activeKey;
    renderPadGrid();
    switchTab('deck');
  });
}

// === TAB 4: Pocket Grader & "Flip This Factory Kit" Challenges ===
function initGraderAndFlips() {
  const patSel = $('#selectGraderPattern');
  patSel.innerHTML = POCKET_PATTERNS.map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
  seq.setGraderPattern(POCKET_PATTERNS[0]);

  patSel.addEventListener('change', () => {
    const pat = POCKET_PATTERNS.find((p) => p.id === patSel.value) || POCKET_PATTERNS[0];
    seq.setGraderPattern(pat);
    seq.setBpm(pat.bpm);
    seq.setSwing(pat.swing);
    $('#inputBpm').value = pat.bpm;
    $('#inputSwing').value = pat.swing;
    seq.loadPatternToGrid(pat);
    renderStepSequencer();
    renderGraderPatternStrip(pat);
  });

  $('#btnStartGrader').addEventListener('click', () => {
    const pat = POCKET_PATTERNS.find((p) => p.id === patSel.value) || POCKET_PATTERNS[0];
    if (!seq.graderActive) {
      seq.graderActive = true;
      seq.setGraderPattern(pat);
      seq.setBpm(pat.bpm);
      seq.setSwing(pat.swing);
      $('#inputBpm').value = pat.bpm;
      $('#inputSwing').value = pat.swing;
      seq.loadPatternToGrid(pat);
      renderStepSequencer();
      seq.start();
      updateTransportButtons();
      $('#btnStartGrader').textContent = '■ Stop Pocket Drill';
      $('#btnStartGrader').classList.add('active');
    } else {
      seq.graderActive = false;
      seq.stop();
      updateTransportButtons();
      $('#btnStartGrader').textContent = '▶ Start Pocket Drill';
      $('#btnStartGrader').classList.remove('active');
    }
  });

  $('#btnMuteGuide').addEventListener('click', () => {
    seq.graderBackingMute = !seq.graderBackingMute;
    const btn = $('#btnMuteGuide');
    btn.textContent = seq.graderBackingMute ? 'Backing Guide: OFF (Solo)' : 'Backing Guide: ON';
    btn.classList.toggle('active', !seq.graderBackingMute);
  });

  // Render 4 big touch-first Boom Bap pads inside Grader tab
  const gPads = [
    { pad: 0, title: 'KICK', sub: 'Pad A01 • C1', color: '#e63946' },
    { pad: 1, title: 'SNARE', sub: 'Pad A02 • C#1', color: '#f4a261' },
    { pad: 2, title: 'CLOSED HAT', sub: 'Pad A03 • D1 (MG1)', color: '#2ec4b6' },
    { pad: 3, title: 'OPEN HAT', sub: 'Pad A04 • D#1 (MG1)', color: '#00bbf9' }
  ];
  const row = $('#graderPadRow');
  row.innerHTML = gPads.map((gp) => `
    <button type="button" class="grader-pad" data-pad="${gp.pad}" style="--pad-accent:${gp.color}">
      <strong>${gp.title}</strong>
      <span>${gp.sub}</span>
      <em>Tap top = Accent • Bottom = Ghost</em>
    </button>
  `).join('');

  row.querySelectorAll('.grader-pad').forEach((el) => {
    const padIdx = Number(el.dataset.pad);
    el.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      const vel = computeTouchVelocity(ev, el);
      triggerPadAction(padIdx, vel, 'touch');
    });
    el.addEventListener('pointerup', () => releasePadAction(padIdx));
    el.addEventListener('pointercancel', () => releasePadAction(padIdx));
  });

  renderGraderPatternStrip(POCKET_PATTERNS[0]);
  renderFlipChallenges();

  // Grader result listener
  seq.onGraderResult = (res, stats) => {
    $('#graderScoreVal').textContent = `${stats.score}%`;
    $('#graderStreakVal').textContent = `${stats.streak} (Best ${Math.max(stats.bestStreak, progress.graderBestStreak)})`;
    $('#graderOffsetVal').textContent = `${res.deltaMs >= 0 ? '+' : ''}${res.deltaMs} ms`;
    $('#graderTicksVal').textContent = `${res.ticks960 >= 0 ? '+' : ''}${res.ticks960} ticks (960 PPQN)`;
    $('#graderRatingVal').textContent = res.rating;
    $('#graderRatingVal').className = res.inPocket ? 'text-good' : 'text-amber';
    $('#graderVelVal').textContent = `Vel ${res.velocity} / Target ${res.targetVel} (${res.source.toUpperCase()})`;

    // Move pocket needle (-80ms..+80ms mapped to 5%..95%)
    const clamped = Math.max(-80, Math.min(80, res.deltaMs));
    const pct = 50 + (clamped / 80) * 45;
    const needle = $('#pocketNeedle');
    if (needle) {
      needle.style.left = `${pct}%`;
      needle.className = `pocket-needle ${res.inPocket ? 'good' : 'warn'}`;
    }

    // History chips
    $('#graderHistory').innerHTML = stats.history.slice(0, 10).map((h) => `
      <span class="hist-chip ${h.inPocket ? 'good' : 'warn'}">
        ${h.targetLabel}: ${h.deltaMs >= 0 ? '+' : ''}${h.deltaMs}ms • V${h.velocity}
      </span>
    `).join('');

    // Save high score
    if (stats.hits >= 6 && stats.score > progress.graderBestScore) {
      progress.graderBestScore = stats.score;
    }
    if (stats.bestStreak > progress.graderBestStreak) {
      progress.graderBestStreak = stats.bestStreak;
    }
    progress.graderTotalHits = (progress.graderTotalHits || 0) + 1;
    persist();
  };
}

function renderGraderPatternStrip(pattern) {
  const wrap = $('#graderPatternStrip');
  if (!wrap) return;
  const byStep = Array.from({ length: 16 }, () => []);
  pattern.hits.forEach((h) => byStep[h.step].push(h));
  const labels = { 0: 'K', 1: 'S', 2: 'H', 3: 'O' };

  wrap.innerHTML = byStep.map((hits, s) => `
    <div class="g-step-cell ${s % 4 === 0 ? 'beat' : ''} ${s % 2 === 1 ? 'swung' : ''}" data-step="${s}">
      <span class="g-step-num">${s + 1}</span>
      <div class="g-step-badges">
        ${hits.map((h) => `<i class="g-dot pad-${h.pad}">${labels[h.pad] || '•'}</i>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderFlipChallenges() {
  const list = $('#flipChallengesList');
  if (!list) return;

  let completedFlips = 0;
  list.innerHTML = FLIP_CHALLENGES.map((ch) => {
    const doneObjs = ch.objectives.filter((_, i) => progress.completedFlipObjectives.includes(`${ch.id}-${i}`)).length;
    const isComplete = doneObjs === ch.objectives.length;
    if (isComplete) completedFlips++;

    return `
      <article class="flip-card ${isComplete ? 'completed' : ''}">
        <div class="flip-head">
          <div>
            <span class="badge ${ch.difficulty === 'Pro' ? 'badge-red' : 'badge-amber'}">${ch.difficulty}</span>
            <h4>${ch.title}</h4>
          </div>
          <button type="button" class="btn-xs btn-load-flip" data-kit-id="${ch.kitId}" data-bpm="${ch.bpm}" data-swing="${ch.swing}">
            Load Kit
          </button>
        </div>
        <div class="flip-meta">${ch.kitName} • ${ch.bpm} BPM • Swing ${ch.swing}%</div>
        <p class="flip-brief">${ch.brief}</p>
        <div class="flip-objectives">
          ${ch.objectives.map((obj, i) => {
            const key = `${ch.id}-${i}`;
            const checked = progress.completedFlipObjectives.includes(key);
            return `
              <label class="flip-obj ${checked ? 'done' : ''}">
                <input type="checkbox" data-flip-key="${key}" ${checked ? 'checked' : ''} />
                <span>${obj}</span>
              </label>
            `;
          }).join('')}
        </div>
      </article>
    `;
  }).join('');

  $('#flipProgressBadge').textContent = `${completedFlips} / ${FLIP_CHALLENGES.length} Completed`;

  list.querySelectorAll('.btn-load-flip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kit = FACTORY_KITS.find((k) => k.id === btn.dataset.kitId);
      if (kit) {
        loadFactoryKit(kit, false);
        seq.setBpm(Number(btn.dataset.bpm));
        seq.setSwing(Number(btn.dataset.swing));
        $('#inputBpm').value = seq.bpm;
        $('#inputSwing').value = seq.swing;
        $('#seqSwingBadge').textContent = `Swing ${seq.swing}%`;
        switchTab('deck');
      }
    });
  });

  list.querySelectorAll('input[data-flip-key]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const key = cb.dataset.flipKey;
      if (cb.checked) {
        if (!progress.completedFlipObjectives.includes(key)) progress.completedFlipObjectives.push(key);
      } else {
        progress.completedFlipObjectives = progress.completedFlipObjectives.filter((x) => x !== key);
      }
      persist();
      renderFlipChallenges();
    });
  });
}

// === TAB 5: Hardware Reference (All 6 Subsystems) & MIDI Console ===
function initHardwareAndMidiUI() {
  // Channel select 1..16
  const chSel = $('#selectMidiChannel');
  chSel.innerHTML = Array.from({ length: 16 }, (_, i) => `<option value="${i}">Channel ${i + 1}</option>`).join('');
  chSel.addEventListener('change', () => {
    midi.channel = Number(chSel.value);
  });

  // Knob FX dropdown on Deck
  const kfxSel = $('#selectKnobFx');
  kfxSel.innerHTML = FX_ENGINES_DATA.knobFx.map((fx) => `<option value="${fx}">${fx}</option>`).join('');
  kfxSel.addEventListener('change', () => {
    const name = kfxSel.value;
    $('#lastPadReadout').textContent = `Knob FX Selected: ${name}`;
    if (/LPF/i.test(name)) audio.setParam('filterType', 'lowpass');
    else if (/HPF/i.test(name)) audio.setParam('filterType', 'highpass');
    else if (/Bandpass/i.test(name)) audio.setParam('filterType', 'bandpass');
    else audio.setParam('filterType', 'lowpass');
  });

  // Shift + Pad Reference Matrix
  $('#shiftRefGrid').innerHTML = SHIFT_PAD_MAP.map((item) => `
    <div class="shift-cell">
      <span class="shift-pad-num">P${item.pad}</span>
      <strong>${item.label}</strong>
      <small>${item.desc}</small>
    </div>
  `).join('');

  // FX Catalog switcher
  $$('[data-fxcat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeFxCatalog = btn.dataset.fxcat;
      $$('[data-fxcat]').forEach((b) => b.classList.toggle('active', b === btn));
      renderFxCatalog();
    });
  });
  renderFxCatalog();
  renderSubsystems();
  updateCcLearnLabels();

  // CC Learn buttons
  $$('.cc-learn-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.learn;
      if (midi.learnTarget === target) {
        midi.cancelMidiLearn();
      } else {
        midi.startMidiLearn(target);
      }
    });
  });

  // Test MIDI Out buttons
  $('#btnMidiTestNote').addEventListener('click', () => {
    const ok = midi.sendTestNote();
    if (!ok) appendMidiLogRow({ ts: '--:--', dir: 'SYS', hex: '90 24 76', summary: 'Connect an MPC Sample MIDI Output port first to transmit Note 36.' });
  });
  $('#btnMidiTestClock').addEventListener('click', () => {
    const ok = midi.sendTestClockBurst();
    if (!ok) appendMidiLogRow({ ts: '--:--', dir: 'SYS', hex: 'FA F8 FC', summary: 'Connect an MPC Sample MIDI Output port first to transmit MIDI Clock.' });
  });
  $('#btnClearMidiLog').addEventListener('click', () => {
    midi.logBuffer = [];
    $('#midiLogMonitor').innerHTML = '<div class="midi-log-empty">MIDI log cleared.</div>';
  });
  $('#btnResetProgress').addEventListener('click', () => {
    progress = resetProgress();
    renderSubsystems();
    renderActiveLab();
    renderFlipChallenges();
    renderCustomKitDrills();
    updateGlobalProgressBadge();
  });
}

function renderFxCatalog() {
  const wrap = $('#fxCatalogContent');
  if (!wrap) return;
  if (state.activeFxCatalog === 'colorComp') {
    wrap.innerHTML = `
      <div class="color-comp-card">
        <strong>Master Color Compressor</strong>
        <p>Analog-modeled glue compressor at the end of the MPC Sample master bus. Controls: <code>Amount</code>, <code>Attack (slow 25–35ms for Boom Bap punch)</code>, <code>Release (fast 80–110ms for breathing pump)</code>, and <code>In-Boost</code> for warm harmonic saturation.</p>
      </div>
    `;
    return;
  }
  const items = FX_ENGINES_DATA[state.activeFxCatalog] || [];
  wrap.innerHTML = items.map((name, i) => `<span class="fx-chip"><em>${i + 1}</em> ${name}</span>`).join('');
}

function renderSubsystems() {
  const grid = $('#subsystemsGrid');
  if (!grid) return;

  const totalItems = HARDWARE_SUBSYSTEMS.reduce((sum, s) => sum + s.items.length, 0);
  const checkedCount = progress.completedHardwareItems.length;
  $('#hwChecklistBadge').textContent = `${checkedCount} / ${totalItems} Mastered`;

  grid.innerHTML = HARDWARE_SUBSYSTEMS.map((sub) => {
    const subDone = sub.items.filter((it) => progress.completedHardwareItems.includes(it.id)).length;
    return `
      <article class="subsystem-card">
        <div class="sub-head">
          <span class="sub-num">0${sub.num}</span>
          <div>
            <h4>${sub.title}</h4>
            <span class="muted">${sub.summary}</span>
          </div>
          <span class="badge">${subDone}/${sub.items.length}</span>
        </div>
        <div class="sub-items">
          ${sub.items.map((item) => {
            const checked = progress.completedHardwareItems.includes(item.id);
            return `
              <label class="sub-check ${checked ? 'done' : ''}">
                <input type="checkbox" data-hw-id="${item.id}" ${checked ? 'checked' : ''} />
                <div>
                  <div class="sub-item-title">${item.label} <code>${item.shortcut}</code></div>
                  <div class="sub-item-detail">${item.detail}</div>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('input[data-hw-id]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.hwId;
      if (cb.checked) {
        if (!progress.completedHardwareItems.includes(id)) progress.completedHardwareItems.push(id);
      } else {
        progress.completedHardwareItems = progress.completedHardwareItems.filter((x) => x !== id);
      }
      persist();
      renderSubsystems();
    });
  });
}

function updateCcLearnLabels() {
  $('#ccLblK1').textContent = `CC ${midi.ccMap.k1.join('/')}`;
  $('#ccLblK2').textContent = `CC ${midi.ccMap.k2.join('/')}`;
  $('#ccLblK3').textContent = `CC ${midi.ccMap.k3.join('/')}`;
  $('#ccLblFader').textContent = `CC ${midi.ccMap.fader.join('/')}`;
}

function appendMidiLogRow(entry) {
  const box = $('#midiLogMonitor');
  if (!box) return;
  const empty = box.querySelector('.midi-log-empty');
  if (empty) empty.remove();

  const row = document.createElement('div');
  row.className = `midi-log-row dir-${entry.dir.toLowerCase()}`;
  row.innerHTML = `<span class="ml-ts">${entry.ts}</span><span class="ml-dir">${entry.dir}</span><code class="ml-hex">${entry.hex || '—'}</code><span class="ml-msg">${entry.summary}</span>`;
  box.prepend(row);
  while (box.children.length > 50) box.lastElementChild?.remove();
}

// === Wire Bidirectional Web MIDI Listeners ===
function initMidiBindings() {
  $('#btnConnectMidi').addEventListener('click', async () => {
    audio.unlock();
    const res = await midi.connect();
    const btn = $('#btnConnectMidi');
    const badge = $('#midiStatusBadge');
    if (res.ok) {
      btn.classList.add('connected');
      btn.innerHTML = `<span class="midi-icon">●</span> MIDI Connected (${res.inputs.length}I/${res.outputs.length}O)`;
      badge.textContent = `Connected (${res.inputs.length} IN / ${res.outputs.length} OUT)`;
      badge.className = 'badge badge-cyan';
    } else if (res.reason === 'unsupported') {
      $('#safariNotice')?.classList.remove('hidden');
      badge.textContent = 'Web MIDI Unavailable (Use MIDIWeb Browser)';
      badge.className = 'badge badge-amber';
    } else {
      badge.textContent = 'Permission Denied';
      badge.className = 'badge badge-red';
    }
  });

  midi.on('ports', ({ inputs, outputs, selectedInputId, selectedOutputId }) => {
    const inSel = $('#selectMidiIn');
    const outSel = $('#selectMidiOut');
    inSel.innerHTML = `<option value="all">All Connected Inputs (${inputs.length})</option>` +
      inputs.map((p) => `<option value="${p.id}" ${p.id === selectedInputId ? 'selected' : ''}>${p.name || 'USB MIDI In'}</option>`).join('');

    outSel.innerHTML = outputs.length === 0
      ? '<option value="">No MIDI Output Connected</option>'
      : outputs.map((p) => `<option value="${p.id}" ${p.id === selectedOutputId ? 'selected' : ''}>${p.name || 'USB MIDI Out'}</option>`).join('');

    if (midi.access) {
      $('#btnConnectMidi').innerHTML = `<span class="midi-icon">●</span> MIDI (${inputs.length}I/${outputs.length}O)`;
      $('#midiStatusBadge').textContent = `Connected (${inputs.length} IN / ${outputs.length} OUT)`;
    }
  });

  $('#selectMidiIn').addEventListener('change', (e) => midi.setInputPort(e.target.value));
  $('#selectMidiOut').addEventListener('change', (e) => midi.setOutputPort(e.target.value));

  midi.on('activity', ({ dir }) => {
    if (dir === 'IN') pulseLed($('#ledMidiIn'));
    if (dir === 'OUT') pulseLed($('#ledMidiOut'));
  });

  midi.on('log', (entry) => appendMidiLogRow(entry));

  // MIDI In -> Trigger & Highlight 16 Pads + Grade Pocket
  midi.on('noteOn', ({ padIndex, velocity }) => {
    triggerPadAction(padIndex, velocity, 'midi', true);
  });

  midi.on('noteOff', ({ padIndex }) => {
    releasePadAction(padIndex, true);
  });

  // Poly / Channel Aftertouch -> Filter Resonance & Pad Glow
  midi.on('aftertouch', ({ padIndex, pressure }) => {
    audio.applyAftertouch(pressure / 127);
    if (padIndex >= 0) {
      const el = document.querySelector(`#padGrid .mpc-pad[data-pad="${padIndex}"]`);
      if (el) el.style.setProperty('--at', (pressure / 127).toFixed(2));
    }
  });

  // Incoming CC -> Move on-screen K1, K2, K3, or Legacy Fader
  midi.on('cc', ({ control, norm }) => {
    if (control) {
      setControlValue(control, norm, false);
    }
  });

  midi.on('learn', ({ target, mapped }) => {
    $$('.cc-learn-btn').forEach((b) => b.classList.toggle('learning', b.dataset.learn === target));
    if (mapped) {
      updateCcLearnLabels();
      persist();
    }
  });
}

// === Global Controls, Navigation & Performance Mode Toggles ===
function switchTab(tabId) {
  state.activeTab = tabId;
  $$('.nav-tab').forEach((b) => {
    const active = b.dataset.tab === tabId;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  $$('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabId}`);
  });
}

function updateTransportButtons() {
  $('#btnPlay').classList.toggle('active', seq.isPlaying);
  $('#btnMetro').classList.toggle('active', seq.metronomeOn);
  $('#btnMetro').setAttribute('aria-pressed', String(seq.metronomeOn));
}

function toggleFullLevel() {
  state.modeFullLevel = !state.modeFullLevel;
  $('#btnFullLevel').classList.toggle('active', state.modeFullLevel);
}

function toggleColorComp() {
  const next = !audio.params.colorCompOn;
  audio.setParam('colorCompOn', next);
  const btn = $('#btnToggleColorComp');
  btn.classList.toggle('active', next);
  btn.textContent = `Color Comp: ${next ? 'ON' : 'BYPASS'}`;
}

function updateGlobalProgressBadge() {
  const totalLab = MASTERY_LABS.reduce((s, l) => s + l.workflowSteps.length, 0);
  const totalHw = HARDWARE_SUBSYSTEMS.reduce((s, h) => s + h.items.length, 0);
  const totalDrills = CUSTOM_KIT_DRILLS.length;
  const totalFlips = FLIP_CHALLENGES.reduce((s, f) => s + f.objectives.length, 0);
  const total = totalLab + totalHw + totalDrills + totalFlips;
  const done =
    progress.completedLabSteps.length +
    progress.completedHardwareItems.length +
    progress.completedKitDrills.length +
    progress.completedFlipObjectives.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  $('#globalProgressChip').textContent = `${pct}% Mastery`;
}

function initGlobalControls() {
  // Tabs
  $$('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Transport
  $('#btnPlay').addEventListener('click', () => {
    if (seq.isPlaying) {
      seq.stop();
    } else {
      seq.start();
    }
    updateTransportButtons();
  });

  $('#btnStop').addEventListener('click', () => {
    seq.graderActive = false;
    seq.stop();
    audio.stopDemoPhrase();
    seq.stopAllNoteRepeats();
    $('#btnStartGrader').textContent = '▶ Start Pocket Drill';
    $('#btnStartGrader').classList.remove('active');
    updateTransportButtons();
  });

  $('#btnMetro').addEventListener('click', () => {
    seq.metronomeOn = !seq.metronomeOn;
    updateTransportButtons();
  });

  $('#btnClockOut').addEventListener('click', () => {
    midi.clockOutEnabled = !midi.clockOutEnabled;
    const btn = $('#btnClockOut');
    btn.classList.toggle('active', midi.clockOutEnabled);
    btn.setAttribute('aria-pressed', String(midi.clockOutEnabled));
  });

  // BPM & Swing
  $('#inputBpm').addEventListener('change', (e) => {
    seq.setBpm(Number(e.target.value));
    e.target.value = String(seq.bpm);
    persist();
  });
  $('#inputSwing').addEventListener('change', (e) => {
    seq.setSwing(Number(e.target.value));
    e.target.value = String(seq.swing);
    $('#seqSwingBadge').textContent = `Swing ${seq.swing}%`;
    persist();
  });

  // Performance mode switches
  $('#btn16Levels').addEventListener('click', () => {
    state.mode16Levels = !state.mode16Levels;
    $('#btn16Levels').classList.toggle('active', state.mode16Levels);
    renderPadGrid();
  });
  $('#btnNoteRepeat').addEventListener('click', () => {
    state.modeNoteRepeat = !state.modeNoteRepeat;
    $('#btnNoteRepeat').classList.toggle('active', state.modeNoteRepeat);
    if (!state.modeNoteRepeat) seq.stopAllNoteRepeats();
  });
  $('#btnFullLevel').addEventListener('click', toggleFullLevel);
  $('#btnPadMute').addEventListener('click', () => {
    state.modePadMute = !state.modePadMute;
    $('#btnPadMute').classList.toggle('active', state.modePadMute);
  });
  $('#btnShiftMode').addEventListener('click', () => {
    state.modeShift = !state.modeShift;
    $('#btnShiftMode').classList.toggle('active', state.modeShift);
    renderPadGrid();
  });

  // 16 Levels & Scale controls
  $('#select16LevelMode').addEventListener('change', (e) => {
    state.mode16LevelType = e.target.value;
    renderPadGrid();
  });
  $('#selectPadScale').addEventListener('change', (e) => {
    state.padScale = e.target.value;
    if (state.padScale !== 'none' && !state.mode16Levels) {
      state.mode16Levels = true;
      $('#btn16Levels').classList.add('active');
    }
    renderPadGrid();
  });
  const rootSel = $('#selectPadRoot');
  rootSel.innerHTML = ROOT_NOTES.map((r) => `<option value="${r.midi}" ${r.midi === state.padRootMidi ? 'selected' : ''}>Root ${r.name}</option>`).join('');
  rootSel.addEventListener('change', (e) => {
    state.padRootMidi = Number(e.target.value);
    renderPadGrid();
  });

  // Note Repeat rate pills
  $$('#noteRepeatRates .rate-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      seq.noteRepeatRate = btn.dataset.rate;
      $$('#noteRepeatRates .rate-pill').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // Fader target & Color Comp toggle
  $('#selectFaderTarget').addEventListener('change', (e) => {
    audio.setParam('faderTarget', e.target.value);
  });
  $('#btnToggleColorComp').addEventListener('click', toggleColorComp);

  // Flex Beat momentary hold buttons
  $$('.flex-btn').forEach((btn) => {
    const mode = btn.dataset.flex;
    let stutterTimer = null;
    const stopFlex = () => {
      btn.classList.remove('active');
      audio.activeFlexBeat = null;
      if (mode === 'lpfdrop') setControlValue('k1', controlValues.k1, false);
      if (stutterTimer) {
        clearInterval(stutterTimer);
        stutterTimer = null;
      }
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.unlock();
      btn.classList.add('active');
      audio.activeFlexBeat = mode;
      if (mode === 'lpfdrop' && audio.filterNode) {
        audio.filterNode.frequency.setTargetAtTime(340, audio.ctx.currentTime, 0.03);
      } else if (mode === 'stutter8' || mode === 'stutter16') {
        const div = mode === 'stutter8' ? 2 : 4;
        const ms = (60000 / seq.bpm) / div;
        audio.triggerPad(state.selectedPad, 112);
        stutterTimer = setInterval(() => audio.triggerPad(state.selectedPad, 104), ms);
      }
    });
    btn.addEventListener('pointerup', stopFlex);
    btn.addEventListener('pointercancel', stopFlex);
    btn.addEventListener('pointerleave', stopFlex);
  });

  // Chop RePitch slider & Quick Resample
  $('#sliderChopPitch').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    audio.setParam('globalPitchShift', v);
    $('#valChopPitch').textContent = `${v > 0 ? '+' : ''}${v} st`;
  });
  $('#btnResampleQuick').addEventListener('click', () => {
    const res = audio.resampleCurrentGrit(8);
    audio.triggerPad(15, 118);
    renderPadGrid();
    $('#lastPadReadout').textContent = `Resampled FX → Pad A16 (${res.label})`;
  });

  // Pad Inspector edits
  $('#inspectMuteGroup').addEventListener('change', (e) => {
    audio.setPadMuteGroup(state.selectedPad, Number(e.target.value));
    renderPadGrid();
  });
  $('#inspectPadLink').addEventListener('change', (e) => {
    audio.pads[state.selectedPad].link = Number(e.target.value);
  });
  $('#inspectPadTune').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    audio.pads[state.selectedPad].tune = v;
    $('#inspectPadTuneVal').textContent = `${v > 0 ? '+' : ''}${v} st`;
  });

  // Step Sequencer Presets
  $$('[data-seq-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.seqPreset;
      if (p === 'clear') {
        Object.keys(seq.grid).forEach((k) => { seq.grid[k] = new Array(16).fill(0); });
      } else if (p === 'dilla') {
        seq.loadPatternToGrid(POCKET_PATTERNS[1]);
        seq.grid[8] = [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0];
        seq.setSwing(64);
        $('#inputSwing').value = '64';
        $('#seqSwingBadge').textContent = 'Swing 64%';
      } else {
        seq.loadPatternToGrid(POCKET_PATTERNS[0]);
        seq.grid[8] = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        seq.setSwing(60);
        $('#inputSwing').value = '60';
        $('#seqSwingBadge').textContent = 'Swing 60%';
      }
      renderStepSequencer();
    });
  });

  // Sequencer step callback
  seq.onStep = (step) => updateSequencerPlayhead(step);

  // Desktop keyboard shortcuts for quick finger drumming (1-4, Q-R, A-F, Z-V)
  const KEY_TO_PAD = {
    z: 0, x: 1, c: 2, v: 3,
    a: 4, s: 5, d: 6, f: 7,
    q: 8, w: 9, e: 10, r: 11,
    '1': 12, '2': 13, '3': 14, '4': 15
  };
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.code === 'Space') {
      e.preventDefault();
      seq.isPlaying ? seq.stop() : seq.start();
      updateTransportButtons();
      return;
    }
    const padIdx = KEY_TO_PAD[e.key.toLowerCase()];
    if (padIdx !== undefined) {
      triggerPadAction(padIdx, state.modeFullLevel ? 127 : 108, 'touch');
    }
  });
}

// === Bootstrap Application ===
function bootstrap() {
  setupAudioUnlock();
  initSafariNotice();
  renderBankSelector();
  renderPadGrid();
  initKnobsAndFader();
  renderStepSequencer();
  initFactoryLibrary();
  initLabs();
  initGraderAndFlips();
  initHardwareAndMidiUI();
  initMidiBindings();
  initGlobalControls();

  // Restore saved kit / BPM / Swing
  loadFactoryKit(state.activeKit, false);
  seq.setBpm(progress.bpm || state.activeKit.bpm);
  seq.setSwing(progress.swing || 60);
  $('#inputBpm').value = seq.bpm;
  $('#inputSwing').value = seq.swing;
  $('#seqSwingBadge').textContent = `Swing ${seq.swing}%`;
  updatePadInspector();
  updateGlobalProgressBadge();
}

bootstrap();
