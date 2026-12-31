/**
 * Hip-Hop & Boom Bap Mastery Curriculum, 16-Levels Music Theory,
 * Pocket Grader Patterns & "Flip This Factory Kit" Challenges
 */

export const MASTERY_LABS = [
  {
    id: 'lab-1',
    number: 'Lab 1',
    title: 'Golden-Era Boom Bap (80–95 BPM) — Swing, Pocket & Lazy-Chopping',
    bpmRange: '80–95 BPM',
    defaultBpm: 86,
    defaultSwing: 60,
    recommendedKitId: 'bb-02',
    recommendedKits: ['BoomBap-Kit-MDig Kit1 Am 86', 'BoomBap-Kit-Jazz Club Bbm 81', '26 Factory Breaks & 406 Phrases'],
    goal: 'Lock in an authentic neck-snapping Boom Bap pocket using MPC Swing (56%–64%), Lazy-Chop a factory vinyl phrase in real time, isolate chops with Mute Groups, and re-pitch samples down for dusty warmth.',
    padPatternTip: 'Heavy Kick on 1 and syncopated "ands" (1, 2&, 3&), cracking Snare on 2 and 4, off-kilter 8th/16th Hi-Hats with MPC Swing @ 58%–62%.',
    workflowSteps: [
      {
        id: 'l1-s1',
        title: 'Load a Golden-Era Factory Kit (or Break/Phrase)',
        hardware: 'Hold SHIFT + Pad 16 (PROJECT) → Load Project → Internal → Kits → BoomBap-Kit-MDig Kit1 Am 86 → select Load Kit.',
        detail: 'Or pull any phrase from the 406 Phrases or 26 Break folders to start completely from raw vinyl textures.'
      },
      {
        id: 'l1-s2',
        title: 'Dial MPC Swing to 58%–62% & Tempo 86 BPM',
        hardware: 'Press TEMPO / Timing Correct → set Division to 1/16 and Swing between 56% and 64% (sweet spot: 60%).',
        detail: 'MPC Swing delays every even 16th note ("e" and "a"), creating the unmistakable J Dilla / Pete Rock head-nod.'
      },
      {
        id: 'l1-s3',
        title: 'Finger-Drum the Boom Bap Skeleton',
        hardware: 'Pad A01 (Kick) on 1, 2&, 3& • Pad A02 (Snare) on 2 & 4 • Pad A03 (Closed Hat) riding 8ths with soft ghost hits on the swung 16ths.',
        detail: 'Keep Closed Hat (A03) and Open Hat (A04) in Mute Group 1 so your open hat on the "&" of 4 chokes cleanly on beat 1.'
      },
      {
        id: 'l1-s4',
        title: 'Lazy-Chop a Factory Phrase Live',
        hardware: 'Load a Phrase onto Pad A09 → enter CHOP MODE → choose Lazy-Chop → press Play and tap Pads A09–A16 in time with chord changes.',
        detail: 'Fine-tune slice start points with the data encoder (Manual Slice) so transients snap right on the pad hit with zero lag.'
      },
      {
        id: 'l1-s5',
        title: 'Assign Mute Group 2 & Re-Pitch Down (-2 to -5 st)',
        hardware: 'Convert slices to Pads → set Mute Group = 2 on Pads A09–A16 → Sample Edit → Tune / RePitch to -3 semitones.',
        detail: 'Pitching down -2 to -5 semitones darkens the high end, slows down the sample pocket, and unlocks deep dusty vinyl warmth.'
      }
    ],
    interactiveMode: 'lazy-chop'
  },
  {
    id: 'lab-2',
    number: 'Lab 2',
    title: '90s East Coast & MPC60/SP-1200 Grit (75–100 BPM) — Resampling & Lo-Fi FX',
    bpmRange: '75–100 BPM',
    defaultBpm: 88,
    defaultSwing: 58,
    recommendedKitId: 'sfm-02',
    recommendedKits: ['Kit-SFM MPC60 Bang 75', 'Kit-SFM SP12 Dust 95', 'MPC Legends'],
    goal: 'Recreate the legendary 12-bit hardware crunch of the Akai MPC60 and E-mu SP-1200 using Knob FX, Master Color Compressor, and Resampling with FX onto fresh pads to stack analog grit.',
    padPatternTip: 'Hard-hitting halftime/90s drums: Kick punch on 1 & 3&, ghost snare on 2a, gritty SP-12 snare on 2 & 4, filtered horn/piano stabs resampled through Vinyl Emulator.',
    workflowSteps: [
      {
        id: 'l2-s1',
        title: 'Load Vintage Sampler Kit (MPC60 or SP-1200)',
        hardware: 'SHIFT + Pad 16 → Load Project → Internal → Kits → Kit-SFM SP12 Dust 95 or Kit-SFM MPC60 Bang 75 (or MPC Legends).',
        detail: 'Notice how 12-bit kits occupy the midrange with crunchy transients rather than hi-fi modern sub brightness.'
      },
      {
        id: 'l2-s2',
        title: 'Dial Knob FX: Vinyl Emulator, Bit-Crush & LPF',
        hardware: 'Engage KNOB FX → assign K1 = Low-Pass Filter (2.4–5 kHz), K2 = Vinyl Emulator / Lo-Fi Bit-Crush (12-bit / 26 kHz), K3 = Soft Clipper / Saturation.',
        detail: 'Rolling off harsh highs above 4.5 kHz while boosting bit-crush aliasing recreates the classic SP-1200 "pitch-up, sample, pitch-down" grit.'
      },
      {
        id: 'l2-s3',
        title: 'Glue the Bus with Master Color Compressor',
        hardware: 'Open Master FX → Color Compressor → set Attack slow (25–35 ms) so drum transients poke through, Release fast (80–110 ms) to pump with the BPM.',
        detail: 'Watch the gain reduction kiss -3 to -5 dB on kick/snare hits so the vinyl crackle breathes between drums.'
      },
      {
        id: 'l2-s4',
        title: 'Resample With FX Onto a Fresh Pad',
        hardware: 'Set Sampling Source to Internal Resample (Main Out) → Arm Threshold → hit a drum break or filtered chord pad → save bounce to Pad B01.',
        detail: 'Resampling prints the Vinyl Emulator, LPF, and Color Compressor directly into the waveform—freeing up your live Knob FX for a SECOND stage of grit!'
      },
      {
        id: 'l2-s5',
        title: 'Stack Second-Generation Grit & Chop the Bounce',
        hardware: 'Re-pitch your resampled Pad B01 down -2 semitones, add a gentle Pad FX Tap Delay or Flex Beat Half-Speed trigger on bar 4.',
        detail: 'This exact generational resampling trick is how 90s East Coast legends achieved thick, cohesive beats that hit hard on any speaker.'
      }
    ],
    interactiveMode: 'resample-grit'
  },
  {
    id: 'lab-3',
    number: 'Lab 3',
    title: 'Melodic Hip-Hop, Basslines & Chord Stabs (16 Levels Music Theory)',
    bpmRange: '82–100 BPM',
    defaultBpm: 90,
    defaultSwing: 60,
    recommendedKitId: 'ns-03',
    recommendedKits: ['NeoSoul-Kit-Sunlight Am 90', 'Factory Bass (67) / 808 (11) / Melodic (136)'],
    goal: 'Play soulful minor pentatonic, Dorian, and blues basslines plus lush minor 7th (m7) and minor 9th (m9) chord stabs directly on the 4×4 pad grid using 16 Levels—zero sheet music required—paired with Note Repeat fills and Legacy Fader cutoff sweeps.',
    padPatternTip: 'Lock your root bass note on Pad 1 (beat 1), walk up the Minor Pentatonic (Pads 1 → 4 → 6 → 8 → 11 → 13), and punctuate beat 2& with m7/m9 stabs.',
    workflowSteps: [
      {
        id: 'l3-s1',
        title: 'Load a Bass/808 & Melodic Stab One-Shot',
        hardware: 'Load NeoSoul-Kit-Sunlight Am 90 or pick a tuned C/A Bass from Bass (67) / 808 (11) and a Rhodes stab from Melodic (136).',
        detail: 'Set Bass Polyphony to Mono so overlapping bass notes glide cleanly without clashing low frequencies.'
      },
      {
        id: 'l3-s2',
        title: 'Engage 16 Levels → Chromatic Pitch Mode',
        hardware: 'Select your Bass pad → press 16 LEVELS → set Mode = Tune/Pitch (Chromatic). Pad 1 = Root (0 st), stepping +1 semitone per pad up to Pad 16 (+15 st).',
        detail: 'Use our 4×4 Scale Overlay below! Every highlighted pad is guaranteed in-key—you literally cannot hit a wrong note.'
      },
      {
        id: 'l3-s3',
        title: 'Play Minor Pentatonic, Dorian & Blues Basslines',
        hardware: 'Minor Pentatonic Pad Pattern: Pads 1 (Root), 4 (b3), 6 (4th), 8 (5th), 11 (b7), 13 (Octave). Add Pad 7 (b5) for Blues grit or Pad 10 (nat 6) for soulful Dorian.',
        detail: 'Notice the geometric shape on the 4×4 grid! Because the grid is chromatic, this exact finger shape works in EVERY musical key.'
      },
      {
        id: 'l3-s4',
        title: 'Trigger Minor 7th (m7) & Minor 9th (m9) Chord Stabs',
        hardware: 'Switch to your Melodic one-shot (Polyphony = 4+) → press Pads 1 + 4 + 8 + 11 simultaneously for m7, or add Pad 3 (+2 st / 9th) for lush m9 neo-soul stabs.',
        detail: 'Even faster MPC hack: sample a single m7 chord stab and trigger it in 16 Levels on Pads 1, 6 (+5 st / iv7), and 8 (+7 st / v7) for classic parallel-chord house & boom bap!'
      },
      {
        id: 'l3-s5',
        title: 'Note Repeat Fills & Legacy Fader Cutoff Transitions',
        hardware: 'Hold NOTE REPEAT (1/16 or 1/16T) on Closed Hat/Snare for turnaround rolls. Map LEGACY FADER → Filter Cutoff, pull down to 25% for the verse, and sweep open to 95% into the hook!',
        detail: 'Record the Legacy Fader sweep live with Automation Write enabled so your 8-bar loop instantly feels like a finished arrangement.'
      }
    ],
    interactiveMode: 'theory-16levels'
  }
];

/**
 * 16 Levels Chromatic Pad Grid Theory Shapes (0-indexed offsets from Pad 1 = semitone 0)
 * Pad indices 0..15 correspond to Pads 1..16 (semitones 0..15)
 */
export const THEORY_SHAPES = {
  minorPentatonic: {
    id: 'minorPentatonic',
    name: 'Minor Pentatonic (Boom Bap Essential)',
    intervals: [0, 3, 5, 7, 10, 12, 15],
    labels: { 0: 'R', 3: 'b3', 5: '4', 7: '5', 10: 'b7', 12: '8va', 15: 'b10' },
    padNumbers: [1, 4, 6, 8, 11, 13, 16],
    description: 'The #1 Hip-Hop & Boom Bap bassline scale. Zero tension notes—every highlighted pad sounds soulful over minor chords.',
    riffTip: 'Try playing Pads 1 → 1 → 11 → 13 → 8 → 6 on a syncopated 2-bar loop.'
  },
  dorian: {
    id: 'dorian',
    name: 'Dorian Mode (Jazz-Rap & Neo-Soul)',
    intervals: [0, 2, 3, 5, 7, 9, 10, 12, 14, 15],
    labels: { 0: 'R', 2: '2', 3: 'b3', 5: '4', 7: '5', 9: '6', 10: 'b7', 12: '8va', 14: '9', 15: 'b10' },
    padNumbers: [1, 3, 4, 6, 8, 10, 11, 13, 15, 16],
    description: 'The signature Jazz-Rap & A Tribe Called Quest sound. The bright natural 6th (Pad 10) lifts minor grooves.',
    riffTip: 'Bounce between Pad 8 (5th), Pad 10 (nat 6th), and Pad 11 (b7) for instant J Dilla / Robert Glasper bass movement.'
  },
  blues: {
    id: 'blues',
    name: 'Minor Blues (Gritty 90s East Coast)',
    intervals: [0, 3, 5, 6, 7, 10, 12, 15],
    labels: { 0: 'R', 3: 'b3', 5: '4', 6: 'b5!', 7: '5', 10: 'b7', 12: '8va', 15: 'b10' },
    padNumbers: [1, 4, 6, 7, 8, 11, 13, 16],
    description: 'Adds the blue note (flat 5th on Pad 7) for dark Mobb Deep / Wu-Tang tension and chromatic bass walk-downs.',
    riffTip: 'Slide chromatically down Pads 8 → 7 → 6 → 4 → 1 at the end of bar 4.'
  },
  m7Chord: {
    id: 'm7Chord',
    name: 'Minor 7th (m7) Chord Stab',
    intervals: [0, 3, 7, 10],
    labels: { 0: 'R', 3: 'b3', 7: '5', 10: 'b7' },
    padNumbers: [1, 4, 8, 11],
    isChord: true,
    description: 'Classic warm 4-note hip-hop & jazz chord stab. Hit Pads 1 + 4 + 8 + 11 together, or tap the "Audition Chord" button.',
    riffTip: 'Move this exact 4-pad finger shape up +5 pads (starting on Pad 6) for the iv7 chord!'
  },
  m9Chord: {
    id: 'm9Chord',
    name: 'Minor 9th (m9) Neo-Soul Stab',
    intervals: [0, 3, 7, 10, 14],
    labels: { 0: 'R', 3: 'b3', 7: '5', 10: 'b7', 14: '9' },
    padNumbers: [1, 4, 8, 11, 15],
    isChord: true,
    description: 'Ultra-lush Neo-Soul & Lo-Fi Boom Bap chord voicing. Adds the dreamy 9th (Pad 15) on top of a minor 7th.',
    riffTip: 'Apply Vinyl Emulator + Legacy Fader LPF sweep around 1.2 kHz for instant Rhodes butter.'
  }
};

export const ROOT_NOTES = [
  { name: 'C', midi: 48 },
  { name: 'C# / Db', midi: 49 },
  { name: 'D', midi: 50 },
  { name: 'Eb', midi: 51 },
  { name: 'E', midi: 52 },
  { name: 'F', midi: 53 },
  { name: 'F# / Gb', midi: 54 },
  { name: 'G', midi: 55 },
  { name: 'Ab', midi: 56 },
  { name: 'A', midi: 45 },
  { name: 'Bb', midi: 46 },
  { name: 'B', midi: 47 }
];

/**
 * Pocket & Velocity Grader Patterns (16-step grid, step 0..15)
 * Each hit: { step, padIndex (0=Kick,1=Snare,2=CHat,3=OHat), targetVel, role }
 */
export const POCKET_PATTERNS = [
  {
    id: 'classic-boombap',
    name: 'Classic 90s Boom Bap (86 BPM)',
    bpm: 86,
    swing: 60,
    kitId: 'bb-02',
    description: 'Heavy kick on 1, 2&, 3&; cracking snare on 2 & 4; steady swung 8th hi-hats with open hat lift on 4&.',
    hits: [
      { step: 0, pad: 0, vel: 118, label: 'Kick' },
      { step: 0, pad: 2, vel: 90, label: 'Hat' },
      { step: 2, pad: 2, vel: 72, label: 'Hat' },
      { step: 4, pad: 1, vel: 122, label: 'Snare' },
      { step: 4, pad: 2, vel: 92, label: 'Hat' },
      { step: 6, pad: 2, vel: 70, label: 'Hat' },
      { step: 7, pad: 0, vel: 105, label: 'Kick (Swung a)' },
      { step: 8, pad: 2, vel: 90, label: 'Hat' },
      { step: 10, pad: 0, vel: 114, label: 'Kick (&)' },
      { step: 10, pad: 2, vel: 75, label: 'Hat' },
      { step: 12, pad: 1, vel: 124, label: 'Snare' },
      { step: 12, pad: 2, vel: 92, label: 'Hat' },
      { step: 14, pad: 3, vel: 95, label: 'Open Hat' }
    ]
  },
  {
    id: 'dilla-pocket',
    name: 'Dilla Loose Ghost-Hat Pocket (82 BPM)',
    bpm: 82,
    swing: 64,
    kitId: 'bb-01',
    description: 'Deep 64% swing with low-velocity ghost snares and off-kilter kick syncopation.',
    hits: [
      { step: 0, pad: 0, vel: 115, label: 'Kick' },
      { step: 0, pad: 2, vel: 85, label: 'Hat' },
      { step: 3, pad: 1, vel: 48, label: 'Ghost Snare' },
      { step: 4, pad: 1, vel: 118, label: 'Snare' },
      { step: 6, pad: 2, vel: 68, label: 'Hat' },
      { step: 8, pad: 0, vel: 100, label: 'Kick' },
      { step: 9, pad: 0, vel: 112, label: 'Double Kick' },
      { step: 11, pad: 2, vel: 64, label: 'Swung Hat' },
      { step: 12, pad: 1, vel: 120, label: 'Snare' },
      { step: 14, pad: 2, vel: 74, label: 'Hat' },
      { step: 15, pad: 1, vel: 45, label: 'Ghost Snare' }
    ]
  },
  {
    id: 'east-coast-shuffle',
    name: 'SP-1200 East Coast 16th Shuffle (94 BPM)',
    bpm: 94,
    swing: 58,
    kitId: 'sfm-02',
    description: 'Relentless swung 16th hats with punchy alternating kick/snare accents.',
    hits: [
      { step: 0, pad: 0, vel: 122, label: 'Kick' },
      { step: 0, pad: 2, vel: 95, label: 'Hat' },
      { step: 2, pad: 2, vel: 78, label: 'Hat' },
      { step: 3, pad: 2, vel: 60, label: 'Swung 16th' },
      { step: 4, pad: 1, vel: 125, label: 'Snare' },
      { step: 6, pad: 2, vel: 82, label: 'Hat' },
      { step: 7, pad: 0, vel: 108, label: 'Kick' },
      { step: 8, pad: 0, vel: 116, label: 'Kick' },
      { step: 10, pad: 2, vel: 80, label: 'Hat' },
      { step: 11, pad: 2, vel: 58, label: 'Swung 16th' },
      { step: 12, pad: 1, vel: 125, label: 'Snare' },
      { step: 14, pad: 0, vel: 104, label: 'Pickup Kick' },
      { step: 14, pad: 3, vel: 90, label: 'Open Hat' }
    ]
  },
  {
    id: 'halftime-mpc60',
    name: 'MPC60 Heavy Halftime Knock (75 BPM)',
    bpm: 75,
    swing: 60,
    kitId: 'sfm-01',
    description: 'Massive 75 BPM space with weighty kicks, dynamic velocity hats, and deep backbeat snares.',
    hits: [
      { step: 0, pad: 0, vel: 124, label: 'Heavy Kick' },
      { step: 2, pad: 2, vel: 72, label: 'Hat' },
      { step: 4, pad: 1, vel: 122, label: 'Crack Snare' },
      { step: 6, pad: 0, vel: 98, label: 'Kick' },
      { step: 8, pad: 2, vel: 88, label: 'Hat' },
      { step: 10, pad: 0, vel: 118, label: 'Kick' },
      { step: 12, pad: 1, vel: 124, label: 'Crack Snare' },
      { step: 15, pad: 0, vel: 90, label: 'Ghost Kick' }
    ]
  }
];

/**
 * "Flip This Factory Kit" Beat Challenges
 */
export const FLIP_CHALLENGES = [
  {
    id: 'flip-mdig1',
    title: 'Crate-Dig Flip: MDig Kit 1',
    kitId: 'bb-02',
    kitName: 'BoomBap-Kit-MDig Kit1 Am 86',
    bpm: 86,
    swing: 61,
    difficulty: 'Core',
    brief: 'Build a dusty 4-bar A-minor Boom Bap loop using Lazy-Chops pitched -3 semitones and Mute Group 1 choked hats.',
    objectives: [
      'Load BoomBap-Kit-MDig Kit1 Am 86 via Load Kit (preserving your sequence)',
      'Dial MPC Swing to 60%–62% and lay down a syncopated Kick/Snare/Hat groove',
      'Trigger at least 4 chops in Mute Group 2 re-pitched -3 semitones',
      'Add a 4th-bar drum drop using Pad Mute'
    ]
  },
  {
    id: 'flip-sp12',
    title: '12-Bit Grit Challenge: SP12 Dust',
    kitId: 'sfm-02',
    kitName: 'Kit-SFM SP12 Dust 95',
    bpm: 95,
    swing: 58,
    difficulty: 'Intermediate',
    brief: 'Channel 1994 NYC grime: crush drums with Vinyl Emulator + Color Compressor, then resample a chord chop with stacked FX.',
    objectives: [
      'Load Kit-SFM SP12 Dust 95 at 95 BPM',
      'Engage Vinyl Emulator (K2 ≥ 50%) and LPF (K1 around 3–5 kHz)',
      'Resample a grit-processed stab onto a fresh pad',
      'Automate a Legacy Fader filter sweep into the hook'
    ]
  },
  {
    id: 'flip-sunlight',
    title: '16-Levels Neo-Soul Pocket: Sunlight',
    kitId: 'ns-03',
    kitName: 'NeoSoul-Kit-Sunlight Am 90',
    bpm: 90,
    swing: 63,
    difficulty: 'Intermediate',
    brief: 'Compose an original Dorian bassline and m9 chord stab progression directly on the 4×4 grid in 16 Levels.',
    objectives: [
      'Load NeoSoul-Kit-Sunlight Am 90 with 63% swing',
      'Engage 16 Levels Pitch mode and play an A Dorian bassline (Pads 1, 4, 6, 8, 10, 11)',
      'Stack an Am9 chord stab (Pads 1 + 4 + 8 + 11 + 15) on beat 1 and beat 3&',
      'Use Note Repeat (1/16T) for a crisp snare/hat turnaround on bar 4'
    ]
  },
  {
    id: 'flip-bfd-funk',
    title: 'Live Break Chop: BFD Funk 82',
    kitId: 'ac-02',
    kitName: 'Acoustic-Kit-BFD Funk Kit 82',
    bpm: 82,
    swing: 62,
    difficulty: 'Pro',
    brief: 'Turn a clean acoustic funk kit into a grimy J Dilla breakbeat using ghost velocities, Pad Link layering, and Flex Beat stutters.',
    objectives: [
      'Load Acoustic-Kit-BFD Funk Kit 82 at 82 BPM',
      'Score ≥ 80% on the Pocket Grader with ghost snares under velocity 55',
      'Engage Master Color Compressor + Soft Clipper for breakbeat snap',
      'Perform a Flex Beat stutter or tape-stop transition on beat 4'
    ]
  },
  {
    id: 'flip-jazzclub',
    title: 'Midnight Jazz-Rap: Jazz Club Bbm',
    kitId: 'bb-01',
    kitName: 'BoomBap-Kit-Jazz Club Bbm 81',
    bpm: 81,
    swing: 64,
    difficulty: 'Core',
    brief: 'Craft a smoked-out 81 BPM Jazz-Rap beat in Bb minor with brushed snares, upright bass, and heavy 64% swing.',
    objectives: [
      'Load BoomBap-Kit-Jazz Club Bbm 81 at 81 BPM / 64% Swing',
      'Play a Bb Minor Pentatonic bassline on 16 Levels',
      'Filter high hats softly with K1 LPF and add subtle Vinyl crackle',
      'Use Half Speed or Double Sequence (Shift + Pad) to build an 8-bar B-section'
    ]
  },
  {
    id: 'flip-bruk',
    title: 'Broken-Beat Crossover: Bruk Kit Em',
    kitId: 'sfm-06',
    kitName: 'LoFiHouse-Kit-Bruk Kit Em 119',
    bpm: 119,
    swing: 58,
    difficulty: 'Pro',
    brief: 'Flip a 119 BPM Lo-Fi House kit into a West London broken-beat / Kaytranada hip-hop bounce.',
    objectives: [
      'Load LoFiHouse-Kit-Bruk Kit Em 119 (try Halftime feel or 115–119 BPM)',
      'Place off-beat kicks and delayed claps with 58% MPC Swing',
      'Use Poly Aftertouch / Pad FX sweep on the Em chord stabs',
      'Sync MIDI Clock Out (0xF8) to lock external hardware or iPad synth'
    ]
  }
];
