/**
 * Akai MPC Sample — Complete Hardware & Firmware Reference
 * All 6 Subsystems, 4 FX Engines, Shift + Pad Subfunctions & MIDI Mapping
 */

export const HARDWARE_SUBSYSTEMS = [
  {
    id: 'sub-1',
    num: 1,
    title: 'Sampling & Capture',
    badge: 'Audio & USB-C In',
    summary: 'Capture vinyl, synths, vocals, or iPad apps directly onto pads with zero computer friction.',
    items: [
      { id: 's1-1', label: 'Internal Built-in Mic Capture', shortcut: 'Input Config → Internal Mic', detail: 'Record instant foley, beatbox perc, claps, or room ambience directly to any pad.' },
      { id: 's1-2', label: '1/4" TRS Stereo Line / Mic Sampling', shortcut: 'Rear 1/4" L/R + Gain Trim', detail: 'Sample turntables (via phono preamp), hardware synths, or external drum machines cleanly.' },
      { id: 's1-3', label: 'USB-C iPad Audio/MIDI Sampling', shortcut: 'Shift + Input Config → USB; Shift + Pad 8 → USB', detail: 'Stream bidirectional 2-channel audio & MIDI over a single USB-C cable from iPad mini (Koala, YouTube, synths, MIDIWeb Browser) directly into the MPC Sample sampler.' },
      { id: 's1-4', label: 'Threshold & Fixed-Length Capture', shortcut: 'Sampler → Threshold / Bars (1–8)', detail: 'Arm recording so sampling begins the exact millisecond audio crosses threshold and stops cleanly on a 1, 2, or 4-bar loop.' },
      { id: 's1-5', label: 'Sample & Sequence Recall (Retrospective)', shortcut: 'Shift + Sample Recall', detail: 'Never lose a happy accident—recover recently auditioned audio takes or improvised pad performances.' }
    ]
  },
  {
    id: 'sub-2',
    num: 2,
    title: 'Sample Edit & Sound Design',
    badge: 'Waveform & Pad Params',
    summary: 'Shape raw one-shots and vinyl breaks into punchy, mix-ready Hip-Hop instruments.',
    items: [
      { id: 's2-1', label: 'Trim, Start/End & Zero-Crossing Snap', shortcut: 'Sample Edit → K1 Start / K2 End', detail: 'Tighten kick/snare transients right to the waveform attack so finger-drumming feels razor sharp.' },
      { id: 's2-2', label: 'Loop & Reverse Playback', shortcut: 'Sample Edit → Loop / Reverse', detail: 'Loop sustained bass/pad tails seamlessly or reverse cymbals/chords for dramatic pre-hook swells.' },
      { id: 's2-3', label: 'Timestretch & Vintage RePitch', shortcut: 'Sample Edit → Warp / Tune (-12 to +12 st)', detail: 'Use RePitch (-2 to -5 st) for classic vinyl slowdown grit, or Timestretch to lock break loops to project BPM.' },
      { id: 's2-4', label: 'Amp ADSR Envelope', shortcut: 'Pad Edit → Attack / Decay / Sustain / Release', detail: 'Add 15–30 ms release to chops to eliminate clicks, or shorten decay on booming kicks for tight punch.' },
      { id: 's2-5', label: 'Multi-Mode Filter (LPF / BPF / HPF)', shortcut: 'Pad Edit → Filter Cutoff & Resonance', detail: 'Roll off harsh highs on dusty breaks (LPF ~3.5 kHz) or high-pass sample phrases (~140 Hz) to make room for 808/Bass.' },
      { id: 's2-6', label: 'Pad Link & Mute Groups', shortcut: 'Pad Edit → Link / Mute Group (1–32)', detail: 'Link Kick + Sub or Snare + Clap to fire together; assign Closed/Open Hats to Group 1 and Sample Chops to Group 2.' }
    ]
  },
  {
    id: 'sub-3',
    num: 3,
    title: 'Performance Modes',
    badge: 'Expressive Play',
    summary: 'Turn the 4×4 velocity & pressure pad grid into a melodic, rhythmic, and mixing powerhouse.',
    items: [
      { id: 's3-1', label: '16 Levels (Pitch, Velocity, Filter, Tune)', shortcut: '16 LEVELS button → Mode Select', detail: 'Spread 1 pad across all 16 pads: Chromatic Pitch for basslines/melodies, Velocity for ghost-note programming, Filter for progressive sweeps.' },
      { id: 's3-2', label: 'Note Repeat + MPC Swing', shortcut: 'Hold NOTE REPEAT + Pad (1/4 to 1/32T)', detail: 'Hold any hat or snare pad for locked rhythmic rolls that inherit your active MPC Swing (50%–75%) and velocity pressure.' },
      { id: 's3-3', label: 'Polyphonic Aftertouch', shortcut: 'Press & hold pad pressure', detail: 'Modulate filter cutoff, vibrato, or Pad FX intensity individually per finger while holding pads down.' },
      { id: 's3-4', label: 'Pad Mute Mode', shortcut: 'PAD MUTE button → tap pads', detail: 'Perform live beat drop-outs (drop drums for 1 bar before the hook) and record mutes directly into sequences.' },
      { id: 's3-5', label: 'Legacy Fader Automation', shortcut: 'Assign Fader → Cutoff / Level / Tune / FX', detail: 'Classic MPC physical slider for tactile filter sweeps, pitch dives, and live mix rides with recordable automation.' }
    ]
  },
  {
    id: 'sub-4',
    num: 4,
    title: 'All 4 FX Engines',
    badge: 'Pad • Knob • Flex • Master',
    summary: 'Four dedicated hardware effects processors for grit, stutter performance, and bus glue.',
    items: [
      { id: 's4-1', label: 'Pad FX (16 Pressure-Sensitive FX)', shortcut: 'Pad FX Mode → press pad harder for depth', detail: '16 tactile performance FX (Vinyl Brake, Beat Repeat, Dub Delay, Tape Stop, Lo-Fi Filter, Wash Reverb, etc.) modulated by pad pressure.' },
      { id: 's4-2', label: 'Knob FX (28 K1–K3 FX)', shortcut: 'Knob FX → K1 / K2 / K3 real-time tweak', detail: '28 sound-design FX including Vinyl Emulator, Soft Clipper, SP-12 Bit-Crusher, Cassette Flutter, Multi-Filter, Chorus, and Tape Delay.' },
      { id: 's4-3', label: 'Flex Beat (16 DJ Stutter/Filter FX)', shortcut: 'Shift + Flex Beat → Pads 1–16 trigger patterns', detail: '16 rhythmic beat-mangling patterns: Half-Speed, Scratch Backspin, 1/8 & 1/16 Stutter, Gate Chop, Tape Stop, and Reverse Roll.' },
      { id: 's4-4', label: 'Master Color Compressor', shortcut: 'Master Bus → Color Comp (Amount, Attack, Release, In-Boost)', detail: 'Analog-flavored bus compressor that glues raw drums and vinyl chops together with warm harmonic punch.' }
    ]
  },
  {
    id: 'sub-5',
    num: 5,
    title: '960 PPQN Sequencer & Arrangement',
    badge: '16 Seq × 8 Banks',
    summary: 'Ultra-high-resolution Akai sequencer capturing micro-timing feel up to 128 bars per sequence.',
    items: [
      { id: 's5-1', label: '960 PPQN Resolution & 16 Seq × 8 Banks', shortcut: 'Seq Select (1–16) • Up to 128 Bars', detail: '960 pulses per quarter note captures raw human unquantized Dilla feel; build Intro, Verse, Hook, Bridge across 16 sequences.' },
      { id: 's5-2', label: 'Time Correct / Quantize & MPC Swing', shortcut: 'TC / Quantize → Off, 1/8, 1/16, 1/16T + Swing 50–75%', detail: 'Apply percentage strength or turn TC OFF completely for loose perc/chops while keeping kicks locked.' },
      { id: 's5-3', label: 'Step Edit & Micro-Nudge', shortcut: 'Step Edit → select step → edit Velocity / Nudge ticks', detail: 'Surgical control over individual notes: nudge claps -8 ticks early or drop ghost snare velocities to 42.' },
      { id: 's5-4', label: 'Shift + Pad Subfunctions', shortcut: 'Hold SHIFT + Pads 1–16', detail: 'Instant hardware shortcuts: Full Level, Half/Double Sequence Length, Half/Double Speed, Erase, Copy, Undo, USB Input (Pad 8), Project Menu (Pad 16).' },
      { id: 's5-5', label: 'Song Mode & MPC 3.8+ / MPC3 .xpj Compatibility', shortcut: 'Song Mode → chain Sequences → Export .xpj', detail: 'Chain your sequences into full beats and open .xpj projects seamlessly on MPC One+, Live II/III, X SE, and MPC3 software.' }
    ]
  },
  {
    id: 'sub-6',
    num: 6,
    title: 'External Connectivity & Storage',
    badge: 'USB-C • TRS MIDI • CV • SD',
    summary: 'Centerpiece studio hub connecting seamlessly to iPad mini, synths, modular gear, and SD libraries.',
    items: [
      { id: 's6-1', label: 'USB-C 2-Channel Audio & MIDI Host/Device Mode', shortcut: 'USB-C ↔ iPad mini (MIDIWeb Browser)', detail: 'Class-compliant 2-in/2-out audio interface + bidirectional MIDI Notes, CC, Aftertouch & MIDI Clock (0xF8/FA/FC).' },
      { id: 's6-2', label: '3.5mm TRS Type-A MIDI In & Out', shortcut: 'Rear 3.5mm TRS Type-A Jacks', detail: 'Sequence external desktop synths or receive clock/notes from hardware keyboards using standard Type-A TRS MIDI adapters.' },
      { id: 's6-3', label: '3.5mm CV / Gate Sync Out', shortcut: 'CV/Gate Out → Analog / Pocket / Eurorack Gear', detail: 'Clock pocket synths, semi-modular bass boxes, or Eurorack rigs directly from the MPC Sample master tempo.' },
      { id: 's6-4', label: 'Internal 2GB Library & microSD Card Management', shortcut: 'Shift + Pad 16 → Internal / microSD', detail: 'Keep the 104 factory .xpj kits & 1,900+ samples on Internal storage while expanding with custom crate-dig packs and user templates on microSD.' }
    ]
  }
];

export const SHIFT_PAD_MAP = [
  { pad: 1, label: 'Full Level', desc: 'Force all pad hits to 127 velocity' },
  { pad: 2, label: 'Half Level', desc: 'Play pads at soft velocity for ghost notes' },
  { pad: 3, label: 'Double Seq', desc: 'Double current sequence length (e.g. 2 → 4 bars)' },
  { pad: 4, label: 'Half Seq', desc: 'Halve current sequence length' },
  { pad: 5, label: 'Double Speed', desc: '2× playback speed for halftime flips' },
  { pad: 6, label: 'Half Speed', desc: '0.5× playback speed for heavy chopped feel' },
  { pad: 7, label: 'Step Edit', desc: 'Edit step velocity & micro-timing ticks' },
  { pad: 8, label: 'MIDI Config', desc: 'MIDI Port=USB, Pad MIDI In=On, Pad MIDI Out=Always, Sync=Clock' },
  { pad: 9, label: 'Pad Link', desc: 'Link two or more pads to trigger together' },
  { pad: 10, label: 'Mute Group', desc: 'Assign choke groups (Hats = 1, Chops = 2)' },
  { pad: 11, label: 'Copy Pad/Seq', desc: 'Duplicate pad settings or sequences' },
  { pad: 12, label: 'Erase', desc: 'Hold + Pad during playback to erase notes' },
  { pad: 13, label: 'Flex Beat', desc: 'Open 16 DJ stutter/filter performance FX' },
  { pad: 14, label: 'Knob FX', desc: 'Select from 28 K1–K3 real-time FX' },
  { pad: 15, label: 'Color Comp', desc: 'Open Master Color Compressor settings' },
  { pad: 16, label: 'PROJECT', desc: 'Load Project / Load Kit / Save Template' }
];

export const FX_ENGINES_DATA = {
  padFx: [
    'Vinyl Brake', 'Beat Repeat 1/8', 'Beat Repeat 1/16', 'Beat Repeat 1/32',
    'Tape Stop', 'Dub Delay', 'LPF Sweep', 'HPF Sweep',
    'Wash Reverb', 'Lo-Fi Crush', 'Flanger Jet', 'Phaser Swirl',
    'Ring Mod', 'Pitch Dive', 'Stutter Gate', 'Reverse Echo'
  ],
  knobFx: [
    'Vinyl Emulator', 'Soft Clipper', 'SP-12 Bit-Crusher', 'MPC60 12-Bit Filter',
    'LPF 24dB Ladder', 'HPF Resonant', 'Bandpass Radio', 'Cassette Flutter',
    'Tape Saturator', 'Tube Drive', 'Analog Chorus', 'Vintage Phaser',
    'Flanger', 'Tape Delay', 'Ping-Pong Delay', 'Dub Echo',
    'Spring Reverb', 'Plate Reverb', 'Hall Space', 'Transient Shaper',
    'Sub Enhancer', 'Stereo Widener', 'Auto-Pan', 'Tremolo',
    'Comb Resonator', 'Decimator', 'Talkbox Formant', 'DJ Isolator EQ'
  ],
  flexBeat: [
    '1/4 Stutter', '1/8 Stutter', '1/16 Stutter', '1/16T Triplet Roll',
    'Half-Speed 0.5x', 'Tape Stop Slow', 'Tape Stop Fast', 'Scratch Backspin',
    'Vinyl Baby Scratch', 'Reverse Bar', 'Reverse Half', 'Gate Chop 1/8',
    'Gate Chop 1/16', 'LPF Drop Sweep', 'HPF Build Sweep', 'Pitch Stutter Up'
  ]
};
