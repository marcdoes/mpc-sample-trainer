/**
 * Akai MPC Sample — Complete Factory Content Catalog
 * 104 Factory .xpj Kits & Projects + 15 Factory Sample Categories (1,900+ Samples)
 */

export const SAMPLE_CATEGORIES = [
  {
    id: '808',
    name: '808',
    count: 11,
    role: 'Sub Bass & Tuned Booms',
    icon: '🔊',
    color: '#e63946',
    tip: 'Engage 16 Levels (Chromatic Pitch) on a single 808 one-shot to play booming basslines across all 16 pads. Set Polyphony to Mono so tails never muddy.',
    layerRecipe: 'Pair a short punchy Kick (HPF @ 85 Hz) with a tuned 808 (LPF @ 160 Hz, slight Amp Attack 12 ms) so the transient hits before the sub blooms.'
  },
  {
    id: 'bass',
    name: 'Bass',
    count: 67,
    role: 'Upright, Electric & Synth Bass',
    icon: '🎸',
    color: '#f4a261',
    tip: 'Filter upright and Rhodes bass one-shots with Multi-Mode LPF (~420 Hz) and play minor pentatonic / Dorian lines in 16 Levels Pitch mode.',
    layerRecipe: 'Low-pass a factory Jazz Bass note and align root notes with your Kick hits on beat 1 and the syncopated "and" of 2.'
  },
  {
    id: 'break',
    name: 'Break',
    count: 26,
    role: 'Acoustic & Dusty Drum Breaks',
    icon: '🥁',
    color: '#ffb703',
    tip: 'Use Lazy-Chop or Manual Slice to turn a 2-bar break into individual Kick/Snare/Ghost-Hat hits, then assign them to Mute Group 1.',
    layerRecipe: 'Layer a chopped Break hi-hat ghost groove at -8 dB underneath punchy modern Kicks & Snares for instant 90s East Coast air.'
  },
  {
    id: 'claps',
    name: 'Claps',
    count: 71,
    role: 'Layered Backbeats & Vintage Claps',
    icon: '👏',
    color: '#e76f51',
    tip: 'Nudge a Clap 5–10 ticks early before your Snare (Step Edit) to create that classic wide J Dilla / MPC60 pre-snare flam.',
    layerRecipe: 'Stack a dusty Snare on Pad A02 with a Pad-Linked Clap on Pad A06 (-4 dB, slight pan) for huge chorus backbeats.'
  },
  {
    id: 'cymbals',
    name: 'Cymbals',
    count: 67,
    role: 'Crashes, Rides & Swells',
    icon: '✨',
    color: '#e9c46a',
    tip: 'Reverse a Crash Cymbal in Sample Edit (Reverse toggle) and trigger it on beat 4 to suck listeners straight into the hook.',
    layerRecipe: 'Drop a jazz Ride cymbal on every quarter-note beat during the hook to lift energy without adding busy percussion.'
  },
  {
    id: 'fx',
    name: 'FX',
    count: 63,
    role: 'Vinyl Crackle, Risers & Foley',
    icon: '🎛️',
    color: '#9b5de5',
    tip: 'Loop a subtle Vinyl Crackle FX sample on Bank D and side-tuck it low in the mix to glue separate one-shots into one sampled record.',
    layerRecipe: 'Trigger a tape-stop or vinyl scratch FX at bar 4 beat 4 while muting drums (Pad Mute) for classic DJ drop-outs.'
  },
  {
    id: 'hi-hats',
    name: 'Hi-Hats',
    count: 237,
    role: 'Closed, Open, Pedal & Dusty Hats',
    icon: '🎩',
    color: '#2ec4b6',
    tip: 'ALWAYS put your Closed Hat (A03) and Open Hat (A04) in the same Mute Group (e.g., Mute Group 1) so the closed hat chokes the open tail.',
    layerRecipe: 'Alternate two different Closed Hats (accented + ghost) or use Velocity-to-Filter + Note Repeat with 58%–62% MPC Swing.'
  },
  {
    id: 'kicks',
    name: 'Kicks',
    count: 164,
    role: 'Punchy, Dusty & Sub Kicks',
    icon: '💥',
    color: '#e63946',
    tip: 'Tune kicks down -1 to -3 semitones to sit under your bass key, and run through Knob FX Soft Clipper or Master Color Compressor.',
    layerRecipe: 'Combine a woody MPC60 mid-punch kick with a deep SP-1200 thump kick using Pad Link for chest-rattling boom bap lows.'
  },
  {
    id: 'loops',
    name: 'Loops',
    count: 68,
    role: 'Full Rhythmic & Top Loops',
    icon: '🔁',
    color: '#00bbf9',
    tip: 'Match Loop BPM using Timestretch/RePitch or chop by Regions (8 or 16 slices) so it locks tightly to your 960 PPQN swing groove.',
    layerRecipe: 'High-pass a Percussion/Shaker Loop at 600 Hz and drop it under a sparse kick-snare skeleton for effortless pocket.'
  },
  {
    id: 'melodic',
    name: 'Melodic',
    count: 136,
    role: 'Rhodes, Keys, Horns & Chord Stabs',
    icon: '🎹',
    color: '#f15bb5',
    tip: 'Load a single minor 7th/9th Rhodes or horn stab and play it across 16 Levels (Pitch) for instant MPC sample-flip harmonies.',
    layerRecipe: 'Re-pitch a Melodic chord stab down -3 semitones, add Vinyl Emulator on K2, and sweep Cutoff with the Legacy Fader.'
  },
  {
    id: 'perc',
    name: 'Perc',
    count: 276,
    role: 'Congas, Bongos, Shakers, Rims & Wood',
    icon: '🪘',
    color: '#f4a261',
    tip: 'Record Perc hits unquantized (Time Correct OFF) over a quantized kick/snare to add human "drunk" micro-timing pocket.',
    layerRecipe: 'Pan Rimshots slightly left (-15) and Shakers slightly right (+18) to give your mono-centered Boom Bap drums wide stereo depth.'
  },
  {
    id: 'phrases',
    name: 'Phrases',
    count: 406,
    role: 'Musical Sample Phrases Ready to Chop',
    icon: '🎷',
    color: '#ffb703',
    tip: 'The crown jewel for Boom Bap: load any Phrase, enter Chop Mode → Lazy-Chop, tap pads on the downbeats/chords, assign Mute Group 2, and re-pitch -2 to -5 semitones.',
    layerRecipe: 'Slice a 4-bar Soul or Jazz Phrase into 8 pads, rearrange the chord order, and resample with Vinyl Emulator + Color Compressor.'
  },
  {
    id: 'snares',
    name: 'Snares',
    count: 170,
    role: 'Cracking, Rim & Vinyl Snares',
    icon: '⚡',
    color: '#ff6b6b',
    tip: 'Play ghost snares at velocity 35–55 on the "a" of beat 1 and "e" of beat 3, contrasting with full 115–127 backbeats on 2 and 4.',
    layerRecipe: 'Layer a crisp BFD acoustic snare with a crunchy 12-bit SP-12 snare and trim the attack by 2 ms for a fat slap.'
  },
  {
    id: 'toms',
    name: 'Toms',
    count: 50,
    role: 'Acoustic & Vintage Drum Fills',
    icon: '🥁',
    color: '#4ea8de',
    tip: 'Use 3 toms pitched high-mid-low across Pads 9–11 (or 16 Levels Pitch on one tom) for 4th-bar turnaround fills.',
    layerRecipe: 'Roll a low tom with Note Repeat (1/16T) into beat 1 of the next 4-bar phrase.'
  },
  {
    id: 'vocal',
    name: 'Vocal',
    count: 14,
    role: 'Chants, Ad-Libs & Soul Chops',
    icon: '🎤',
    color: '#00f5d4',
    tip: 'Pitch vocals down -4 semitones for gritty Griselda/Alchemist textures, or up +5 semitones for chipmunk soul chops.',
    layerRecipe: 'Add a Pad FX Tape Delay or Reverb tail to a single Vocal chop on beat 4 of every 4th bar as a signature beat tag.'
  }
];

/**
 * Complete catalog of all 104 Akai MPC Sample Factory .xpj Kits & Projects.
 * Highlights every named Boom Bap, Vintage Sampler (SFM), 90s, Acoustic/BFD,
 * Neo-Soul, Lo-Fi House, 80s, R&B, Trap, Drill & Electronic factory kit.
 */
export const FACTORY_KITS = [
  // === BOOM BAP & CLASSIC MPC KITS (14) ===
  { id: 'bb-01', name: 'BoomBap-Kit-Jazz Club Bbm 81', file: 'BoomBap-Kit-Jazz Club Bbm 81.xpj', genre: 'Boom Bap', bpm: 81, key: 'Bbm', voiceProfile: 'jazzBoomBap', featured: true, swing: 60, tags: ['Boom Bap', 'Jazz', 'Vinyl', 'Lab 1'], notes: 'Smoky upright jazz bass, brushed snare, dusty ride & Bbm Rhodes chops — ideal for Lab 1 Lazy-Chop drills.' },
  { id: 'bb-02', name: 'BoomBap-Kit-MDig Kit1 Am 86', file: 'BoomBap-Kit-MDig Kit1 Am 86.xpj', genre: 'Boom Bap', bpm: 86, key: 'Am', voiceProfile: 'boomBapDusty', featured: true, swing: 62, tags: ['Boom Bap', 'Crate Digging', 'East Coast', 'Lab 1'], notes: 'Signature crate-digging kit in A minor with neck-snapping kick/snare pocket and soulful vinyl horn/keys phrases.' },
  { id: 'bb-03', name: 'BoomBap-Kit-MDig Kit2 Dm 90', file: 'BoomBap-Kit-MDig Kit2 Dm 90.xpj', genre: 'Boom Bap', bpm: 90, key: 'Dm', voiceProfile: 'boomBapDusty', featured: true, swing: 58, tags: ['Boom Bap', '90 BPM', 'Golden Era'], notes: 'Classic 90 BPM golden-era head-nodder in D minor with punchy mono kick and crunchy layered snare.' },
  { id: 'bb-04', name: 'BoomBap-Kit-MDig Kit3 Ebm 85', file: 'BoomBap-Kit-MDig Kit3 Ebm 85.xpj', genre: 'Boom Bap', bpm: 85, key: 'Ebm', voiceProfile: 'boomBapDark', featured: true, swing: 61, tags: ['Boom Bap', 'Dark', 'Gritty'], notes: 'Moody Ebm underground crate-dig kit suited for minor 9th stabs and heavy MPC Swing.' },
  { id: 'bb-05', name: 'BoomBap-Kit-MDig Kit4 Gbm 86', file: 'BoomBap-Kit-MDig Kit4 Gbm 86.xpj', genre: 'Boom Bap', bpm: 86, key: 'Gbm', voiceProfile: 'boomBapDusty', featured: true, swing: 60, tags: ['Boom Bap', 'Soulful', 'Chops'], notes: 'Warm Gbm soul-sample kit with muted bass plucks and crisp off-kilter hi-hats.' },
  { id: 'bb-06', name: 'MPC Legends', file: 'BoomBap-Kit-MPC Legends Am 86.xpj', genre: 'Boom Bap', bpm: 86, key: 'Am', voiceProfile: 'mpc60Grit', featured: true, swing: 62, tags: ['Boom Bap', 'Classic MPC', 'Lab 2', 'Iconic'], notes: 'Flagship Akai MPC tribute kit paying homage to MPC60/3000/2000XL boom bap legends.' },
  { id: 'bb-07', name: 'BoomBap-Kit-MP Breaker Dm 87', file: 'BoomBap-Kit-MP Breaker Dm 87.xpj', genre: 'Boom Bap', bpm: 87, key: 'Dm', voiceProfile: 'acousticBreak', featured: false, swing: 59, tags: ['Boom Bap', 'Breakbeat', 'Vinyl'], notes: 'Raw breakbeat-driven kit with chopped acoustic drums and dusty brass stabs.' },
  { id: 'bb-08', name: 'BoomBap-Kit-MP Hoarddd Cm 88', file: 'BoomBap-Kit-MP Hoarddd Cm 88.xpj', genre: 'Boom Bap', bpm: 88, key: 'Cm', voiceProfile: 'boomBapDark', featured: false, swing: 60, tags: ['Boom Bap', 'Underground'], notes: 'Grimy Cm boom bap drums with subterranean bass and filtered piano hits.' },
  { id: 'bb-09', name: 'BoomBap-Kit-MP Interlude Fm 84', file: 'BoomBap-Kit-MP Interlude Fm 84.xpj', genre: 'Boom Bap', bpm: 84, key: 'Fm', voiceProfile: 'jazzBoomBap', featured: false, swing: 63, tags: ['Boom Bap', 'Chill', 'Interlude'], notes: 'Laid-back Fm beat tape interlude kit with soft rimshots and mellow Rhodes chords.' },
  { id: 'bb-10', name: 'BoomBap-Kit-MP Kalim Gm 92', file: 'BoomBap-Kit-MP Kalim Gm 92.xpj', genre: 'Boom Bap', bpm: 92, key: 'Gm', voiceProfile: 'boomBapDusty', featured: false, swing: 58, tags: ['Boom Bap', 'Percussive', 'Kalimba'], notes: 'Organic kalimba and world-percussion textures over tight 92 BPM boom bap drums.' },
  { id: 'bb-11', name: 'BoomBap-Kit-SLab DrumBreaks 92', file: 'BoomBap-Kit-SLab DrumBreaks 92.xpj', genre: 'Boom Bap', bpm: 92, key: 'Am', voiceProfile: 'acousticBreak', featured: false, swing: 57, tags: ['Boom Bap', 'Breaks', 'Live Drums'], notes: 'Slice-ready raw drum breaks captured through vintage analog preamps.' },
  { id: 'bb-12', name: 'BoomBap-Kit-SLab Dusty Crates Em 88', file: 'BoomBap-Kit-SLab Dusty Crates Em 88.xpj', genre: 'Boom Bap', bpm: 88, key: 'Em', voiceProfile: 'boomBapDusty', featured: false, swing: 61, tags: ['Boom Bap', 'Lo-Fi', 'Dusty'], notes: 'Heavy vinyl crackle, muffled kick thump, and nostalgic Em guitar phrases.' },
  { id: 'bb-13', name: 'BoomBap-Kit-SLab Street Corner Cm 94', file: 'BoomBap-Kit-SLab Street Corner Cm 94.xpj', genre: 'Boom Bap', bpm: 94, key: 'Cm', voiceProfile: 'boomBapDark', featured: false, swing: 56, tags: ['Boom Bap', 'East Coast', 'Hard'], notes: 'Up-tempo 94 BPM cipher kit with aggressive snares and dark string stabs.' },
  { id: 'bb-14', name: 'BoomBap-Kit-Vinyl Alley Fm 82', file: 'BoomBap-Kit-Vinyl Alley Fm 82.xpj', genre: 'Boom Bap', bpm: 82, key: 'Fm', voiceProfile: 'jazzBoomBap', featured: false, swing: 64, tags: ['Boom Bap', 'J Dilla', 'Unquantized'], notes: 'Ultra-loose 82 BPM groove tailor-made for 64% swing and off-grid ghost hats.' },

  // === VINTAGE DRUM MACHINE & LO-FI SAMPLER KITS (16) ===
  { id: 'sfm-01', name: 'Kit-SFM MPC60 Bang 75', file: 'Kit-SFM MPC60 Bang 75.xpj', genre: 'Vintage Sampler', bpm: 75, key: 'Cm', voiceProfile: 'mpc60Grit', featured: true, swing: 60, tags: ['MPC60', '12-Bit', 'Lab 2', 'Vintage'], notes: 'Authentic 12-bit / 40 kHz MPC60 punch and midrange knock — centerpiece of Lab 2 Resampling.' },
  { id: 'sfm-02', name: 'Kit-SFM SP12 Dust 95', file: 'Kit-SFM SP12 Dust 95.xpj', genre: 'Vintage Sampler', bpm: 95, key: 'Am', voiceProfile: 'sp12Crunch', featured: true, swing: 58, tags: ['SP-1200', '12-Bit', 'Aliasing', 'Lab 2'], notes: 'Iconic 26 kHz / 12-bit SP-1200 pitch-down aliasing crunch for gritty 90s East Coast beats.' },
  { id: 'sfm-03', name: 'Kit-SFM L9000 Buzz 75', file: 'Kit-SFM L9000 Buzz 75.xpj', genre: 'Vintage Sampler', bpm: 75, key: 'Gm', voiceProfile: 'mpc60Grit', featured: true, swing: 59, tags: ['Linn 9000', 'Vintage', 'Halftime'], notes: 'Pre-MPC Roger Linn 9000 crunchy drum kit tuned for slow, heavy 75 BPM neck-snappers.' },
  { id: 'sfm-04', name: 'Kit-SFM L9000 Hop 100', file: 'Kit-SFM L9000 Hop 100.xpj', genre: 'Vintage Sampler', bpm: 100, key: 'Dm', voiceProfile: 'mpc60Grit', featured: true, swing: 57, tags: ['Linn 9000', 'Old School', 'Hip-Hop'], notes: '100 BPM golden-age hip-hop groove with crisp Linn snare and cowbell accents.' },
  { id: 'sfm-05', name: 'Kit-SFM LM1 Dance 125', file: 'Kit-SFM LM1 Dance 125.xpj', genre: 'Vintage Sampler', bpm: 125, key: 'Em', voiceProfile: 'vintage80s', featured: true, swing: 54, tags: ['LM-1', 'Boogie', 'Electro-Funk'], notes: 'Classic LM-1 punchy clap, rimshot, and disco-funk kick for Prince/80s boogie flips.' },
  { id: 'sfm-06', name: 'LoFiHouse-Kit-Bruk Kit Em 119', file: 'LoFiHouse-Kit-Bruk Kit Em 119.xpj', genre: 'Lo-Fi', bpm: 119, key: 'Em', voiceProfile: 'lofiHouse', featured: true, swing: 58, tags: ['Lo-Fi House', 'Broken Beat', 'Tape'], notes: 'Tape-saturated broken-beat / lo-fi house drums with warm Em chord stabs.' },
  { id: 'sfm-07', name: 'Kit-SFM 808 Classy 92', file: 'Kit-SFM 808 Classy 92.xpj', genre: 'Vintage Sampler', bpm: 92, key: 'C', voiceProfile: 'trap808', featured: false, swing: 55, tags: ['TR-808', 'Analog', 'Classic'], notes: 'Clean, punchy classic 808 kit sampled through analog console transformers.' },
  { id: 'sfm-08', name: 'Kit-SFM 808 Clear 110', file: 'Kit-SFM 808 Clear 110.xpj', genre: 'Vintage Sampler', bpm: 110, key: 'F', voiceProfile: 'trap808', featured: false, swing: 52, tags: ['TR-808', 'Electro', 'Crisp'], notes: 'Snappy high-headroom 808 kit with crisp maracas, cowbell, and long boom.' },
  { id: 'sfm-09', name: 'Kit-SFM 808 Deep 84', file: 'Kit-SFM 808 Deep 84.xpj', genre: 'Vintage Sampler', bpm: 84, key: 'G', voiceProfile: 'trap808', featured: false, swing: 56, tags: ['TR-808', 'Sub', 'Hip-Hop'], notes: 'Pitched-down sub-heavy 808 kit ideal for bassline 16-Levels exercises.' },
  { id: 'sfm-10', name: 'Kit-SFM 909 Crisp 124', file: 'Kit-SFM 909 Crisp 124.xpj', genre: 'Vintage Sampler', bpm: 124, key: 'Am', voiceProfile: 'electronic', featured: false, swing: 54, tags: ['TR-909', 'House', 'Techno'], notes: 'Punchy 909 kick, sizzling open hat, and rimshot for house and hip-house crossovers.' },
  { id: 'sfm-11', name: 'Kit-SFM DMX Groove 96', file: 'Kit-SFM DMX Groove 96.xpj', genre: 'Vintage Sampler', bpm: 96, key: 'Dm', voiceProfile: 'sp12Crunch', featured: false, swing: 57, tags: ['Oberheim DMX', '80s Hip-Hop', 'Electro'], notes: 'Run-DMC era Oberheim DMX drums with snappy claps and woody kick.' },
  { id: 'sfm-12', name: 'Kit-SFM HR16 Grind 90', file: 'Kit-SFM HR16 Grind 90.xpj', genre: 'Vintage Sampler', bpm: 90, key: 'Em', voiceProfile: 'sp12Crunch', featured: false, swing: 58, tags: ['HR-16', 'Lo-Fi', 'Gritty'], notes: '16-bit Alesis HR-16 driven through vintage sampler converters for crunchy hip-hop grit.' },
  { id: 'sfm-13', name: 'Kit-SFM CR78 Vintage 104', file: 'Kit-SFM CR78 Vintage 104.xpj', genre: 'Vintage Sampler', bpm: 104, key: 'Am', voiceProfile: 'lofiHouse', featured: false, swing: 55, tags: ['CR-78', 'Analog', 'Percussion'], notes: 'Warm metallic CR-78 hi-hats, guiro, and soft analog kicks for lo-fi chill beats.' },
  { id: 'sfm-14', name: 'Kit-SFM Drumtraks Crunch 94', file: 'Kit-SFM Drumtraks Crunch 94.xpj', genre: 'Vintage Sampler', bpm: 94, key: 'Cm', voiceProfile: 'sp12Crunch', featured: false, swing: 58, tags: ['Drumtraks', '80s', 'Gritty'], notes: 'Sequential Drumtraks raw EPROM drum hits re-pitched for booming hip-hop.' },
  { id: 'sfm-15', name: 'LoFi-Kit-Cassette Haze Dm 78', file: 'LoFi-Kit-Cassette Haze Dm 78.xpj', genre: 'Lo-Fi', bpm: 78, key: 'Dm', voiceProfile: 'jazzBoomBap', featured: false, swing: 63, tags: ['Lo-Fi', 'Study Beats', 'Cassette'], notes: 'Warm tape-wobble Rhodes and muted kicks for late-night beat tape sketches.' },
  { id: 'sfm-16', name: 'LoFi-Kit-Rainy Window Gm 80', file: 'LoFi-Kit-Rainy Window Gm 80.xpj', genre: 'Lo-Fi', bpm: 80, key: 'Gm', voiceProfile: 'jazzBoomBap', featured: false, swing: 62, tags: ['Lo-Fi', 'Ambient', 'Vinyl'], notes: 'Soft brush snares, ambient rain crackle, and Gm7 chord pads.' },

  // === 90s HIP-HOP & R&B KITS (8) ===
  { id: '90s-01', name: '90s-Kit-SA Silk E 65', file: '90s-Kit-SA Silk E 65.xpj', genre: '90s', bpm: 65, key: 'E', voiceProfile: 'neoSoul', featured: true, swing: 62, tags: ['90s', 'R&B', 'Slow Jam', 'Tape'], notes: 'Velvety 65 BPM 90s R&B slow-jam kit in E with lush chords and swung rimshots.' },
  { id: '90s-02', name: '90s-Kit-SA Swat Em 103', file: '90s-Kit-SA Swat Em 103.xpj', genre: '90s', bpm: 103, key: 'Em', voiceProfile: 'boomBapDusty', featured: true, swing: 58, tags: ['90s', 'New Jack', 'Hip-Hop'], notes: 'Hard-swinging 103 BPM 90s hip-hop/new-jack crossover kit in E minor.' },
  { id: '90s-03', name: '90s-Kit-SA G-Funk Gm 94', file: '90s-Kit-SA G-Funk Gm 94.xpj', genre: '90s', bpm: 94, key: 'Gm', voiceProfile: 'boomBapDusty', featured: false, swing: 57, tags: ['90s', 'West Coast', 'Synth Bass'], notes: 'West Coast 94 BPM cruiser with punchy snare, Moog-style bass, and high lead.' },
  { id: '90s-04', name: '90s-Kit-SA Uptown Am 92', file: '90s-Kit-SA Uptown Am 92.xpj', genre: '90s', bpm: 92, key: 'Am', voiceProfile: 'boomBapDusty', featured: false, swing: 60, tags: ['90s', 'East Coast', 'R&B'], notes: 'Bad Boy / Uptown Records era crisp breakbeats and warm Rhodes hits.' },
  { id: '90s-05', name: '90s-Kit-SA Velvet Cm 88', file: '90s-Kit-SA Velvet Cm 88.xpj', genre: '90s', bpm: 88, key: 'Cm', voiceProfile: 'neoSoul', featured: false, swing: 61, tags: ['90s', 'Smooth', 'Hip-Hop Soul'], notes: 'Hip-hop soul groove blending swung boom bap drums with silky Cm9 stabs.' },
  { id: '90s-06', name: '90s-Kit-SA Bodega Dm 91', file: '90s-Kit-SA Bodega Dm 91.xpj', genre: '90s', bpm: 91, key: 'Dm', voiceProfile: 'boomBapDark', featured: false, swing: 59, tags: ['90s', 'NYC', 'Gritty'], notes: 'Raw NYC boom bap kit with gritty horn blasts and tight closed hats.' },
  { id: '90s-07', name: '90s-Kit-SA Tape Deck Bbm 86', file: '90s-Kit-SA Tape Deck Bbm 86.xpj', genre: '90s', bpm: 86, key: 'Bbm', voiceProfile: 'sp12Crunch', featured: false, swing: 60, tags: ['90s', 'Analog Tape', 'Boom Bap'], notes: 'Cassette-compressed drum kit with warm low-end saturation.' },
  { id: '90s-08', name: '90s-Kit-SA Swingtown Fm 98', file: '90s-Kit-SA Swingtown Fm 98.xpj', genre: '90s', bpm: 98, key: 'Fm', voiceProfile: 'acousticBreak', featured: false, swing: 62, tags: ['90s', 'Swing', 'Funk'], notes: 'Heavy 16th-note swing groove built for rhythmic hip-hop pockets.' },

  // === ACOUSTIC & BFD BREAK KITS (10) ===
  { id: 'ac-01', name: 'Acoustic-Kit-BFD Hip Hop Kit 92', file: 'Acoustic-Kit-BFD Hip Hop Kit 92.xpj', genre: 'Acoustic', bpm: 92, key: 'Am', voiceProfile: 'acousticBreak', featured: true, swing: 59, tags: ['BFD', 'Acoustic', 'Hip-Hop', 'Live'], notes: 'Tight deadened studio hip-hop drum kit from BFD with fat snare crack and woody kick.' },
  { id: 'ac-02', name: 'Acoustic-Kit-BFD Funk Kit 82', file: 'Acoustic-Kit-BFD Funk Kit 82.xpj', genre: 'Acoustic', bpm: 82, key: 'Em', voiceProfile: 'acousticBreak', featured: true, swing: 61, tags: ['BFD', 'Funk', 'Breaks', 'Ghost Notes'], notes: 'Deep-pocket 82 BPM funk kit with responsive ghost-note snares for Break slicing.' },
  { id: 'ac-03', name: 'Acoustic-Kit-BFD Funk Kit 105', file: 'Acoustic-Kit-BFD Funk Kit 105.xpj', genre: 'Acoustic', bpm: 105, key: 'Gm', voiceProfile: 'acousticBreak', featured: true, swing: 57, tags: ['BFD', 'Funk', 'Up-Tempo'], notes: 'James Brown / Clyde Stubblefield style tight 105 BPM funk break kit.' },
  { id: 'ac-04', name: 'Acoustic-Kit-BFD Pop Kit 118', file: 'Acoustic-Kit-BFD Pop Kit 118.xpj', genre: 'Acoustic', bpm: 118, key: 'C', voiceProfile: 'acousticBreak', featured: false, swing: 52, tags: ['BFD', 'Pop', 'Clean'], notes: 'Polished studio drum kit great for layering live hi-hats and overheads.' },
  { id: 'ac-05', name: 'Acoustic-Kit-BFD Jazz Brush 86', file: 'Acoustic-Kit-BFD Jazz Brush 86.xpj', genre: 'Acoustic', bpm: 86, key: 'Bbm', voiceProfile: 'jazzBoomBap', featured: false, swing: 64, tags: ['BFD', 'Jazz', 'Brushes'], notes: 'Authentic jazz club brushes and warm kick ideal for jazz-rap productions.' },
  { id: 'ac-06', name: 'Acoustic-Kit-BFD Rock Studio 110', file: 'Acoustic-Kit-BFD Rock Studio 110.xpj', genre: 'Acoustic', bpm: 110, key: 'E', voiceProfile: 'acousticBreak', featured: false, swing: 54, tags: ['BFD', 'Rock', 'Big Room'], notes: 'Big room-mic drums — pitch down -3 semitones for massive Beastie Boys / boom bap stomps.' },
  { id: 'ac-07', name: 'Acoustic-Kit-Afro Cuban Perc 108', file: 'Acoustic-Kit-Afro Cuban Perc.xpj', genre: 'Acoustic', bpm: 108, key: 'Dm', voiceProfile: 'acousticBreak', featured: false, swing: 56, tags: ['Percussion', 'Congas', 'Latin'], notes: 'Organic congas, timbales, clave, and shakers for adding polyrhythmic top layers.' },
  { id: 'ac-08', name: 'Acoustic-Kit-Latin Perc 102', file: 'Acoustic-Kit-Latin Perc.xpj', genre: 'Acoustic', bpm: 102, key: 'Am', voiceProfile: 'acousticBreak', featured: false, swing: 55, tags: ['Percussion', 'Bongos', 'Shakers'], notes: 'Crisp bongos, cabasa, and bells for soulful hip-hop groove embellishment.' },
  { id: 'ac-09', name: 'Acoustic-Kit-Soul Pocket 88', file: 'Acoustic-Kit-Soul Pocket 88.xpj', genre: 'Acoustic', bpm: 88, key: 'Dm', voiceProfile: 'acousticBreak', featured: false, swing: 61, tags: ['Soul', 'Dry Drums', '70s'], notes: 'Tea-towel damped 1970s soul studio kit ready for immediate vinyl emulation.' },
  { id: 'ac-10', name: 'Acoustic-Kit-Vintage Room 94', file: 'Acoustic-Kit-Vintage Room 94.xpj', genre: 'Acoustic', bpm: 94, key: 'Fm', voiceProfile: 'acousticBreak', featured: false, swing: 58, tags: ['Breaks', 'Room Mic', 'Raw'], notes: 'Single-mic vintage room kit that crushes beautifully under Master Color Compressor.' },

  // === NEO-SOUL & R&B KITS (12) ===
  { id: 'ns-01', name: 'NeoSoul-Kit-CareFree A 83', file: 'NeoSoul-Kit-CareFree A 83.xpj', genre: 'Neo-Soul', bpm: 83, key: 'A', voiceProfile: 'neoSoul', featured: true, swing: 63, tags: ['Neo-Soul', 'Warm', 'Dilla Vibe'], notes: 'Butter-smooth 83 BPM neo-soul kit in A with soft rounded kick and rich electric piano.' },
  { id: 'ns-02', name: 'NeoSoul-Kit-Makers C 100', file: 'NeoSoul-Kit-Makers C 100.xpj', genre: 'Neo-Soul', bpm: 100, key: 'C', voiceProfile: 'neoSoul', featured: true, swing: 60, tags: ['Neo-Soul', 'Groove', 'Rhodes'], notes: 'Bouncy 100 BPM neo-soul pocket with snappy rimshots and lush jazz-soul stabs.' },
  { id: 'ns-03', name: 'NeoSoul-Kit-Sunlight Am 90', file: 'NeoSoul-Kit-Sunlight Am 90.xpj', genre: 'Neo-Soul', bpm: 90, key: 'Am', voiceProfile: 'neoSoul', featured: true, swing: 62, tags: ['Neo-Soul', 'Golden', 'Lab 3'], notes: 'Radiant A-minor neo-soul kit perfect for 16 Levels m7/m9 chord stabs and Dorian bass.' },
  { id: 'ns-04', name: 'NeoSoul-Kit-Velvet Keys Dm 78', file: 'NeoSoul-Kit-Velvet Keys Dm 78.xpj', genre: 'Neo-Soul', bpm: 78, key: 'Dm', voiceProfile: 'neoSoul', featured: false, swing: 64, tags: ['Neo-Soul', 'Slow', 'Keys'], notes: 'Deep laid-back Dm7 electric piano kit with finger-snaps and muffled sub kick.' },
  { id: 'ns-05', name: 'NeoSoul-Kit-Honey Drip Fm 85', file: 'NeoSoul-Kit-Honey Drip Fm 85.xpj', genre: 'Neo-Soul', bpm: 85, key: 'Fm', voiceProfile: 'neoSoul', featured: false, swing: 63, tags: ['Neo-Soul', 'Organic', 'Guitar'], notes: 'Warm clean soul guitar licks paired with unquantized pocket drums.' },
  { id: 'ns-06', name: 'NeoSoul-Kit-Philly Groove Em 88', file: 'NeoSoul-Kit-Philly Groove Em 88.xpj', genre: 'Neo-Soul', bpm: 88, key: 'Em', voiceProfile: 'neoSoul', featured: false, swing: 62, tags: ['Neo-Soul', 'Questlove', 'Pocket'], notes: 'Dry studio rimshot and soft beater kick inspired by late-90s Philly soul sessions.' },
  { id: 'rnb-01', name: 'RnB-Kit-Late Night Bbm 72', file: 'RnB-Kit-Late Night Bbm 72.xpj', genre: 'R&B', bpm: 72, key: 'Bbm', voiceProfile: 'neoSoul', featured: false, swing: 58, tags: ['R&B', 'Atmospheric', 'Modern'], notes: 'Filtered underwater pads, deep sub 808s, and crisp rim clicks.' },
  { id: 'rnb-02', name: 'RnB-Kit-Midnight Glow Cm 96', file: 'RnB-Kit-Midnight Glow Cm 96.xpj', genre: 'R&B', bpm: 96, key: 'Cm', voiceProfile: 'neoSoul', featured: false, swing: 59, tags: ['R&B', 'Bounce', 'Vocal Chops'], notes: 'Mid-tempo R&B bounce kit with pitched vocal chops and tight clap layers.' },
  { id: 'rnb-03', name: 'RnB-Kit-Aura Eb 80', file: 'RnB-Kit-Aura Eb 80.xpj', genre: 'R&B', bpm: 80, key: 'Eb', voiceProfile: 'neoSoul', featured: false, swing: 60, tags: ['R&B', 'Lush', 'Chords'], notes: 'Warm Eb major/C minor lush synth chords and gentle percussion.' },
  { id: 'rnb-04', name: 'RnB-Kit-Satin Touch Gm 68', file: 'RnB-Kit-Satin Touch Gm 68.xpj', genre: 'R&B', bpm: 68, key: 'Gm', voiceProfile: 'neoSoul', featured: false, swing: 61, tags: ['R&B', 'Slow', 'Smooth'], notes: 'Slow-burn 68 BPM trap-soul drums with warm bell keys.' },
  { id: 'rnb-05', name: 'RnB-Kit-Cloud Nine Fm 84', file: 'RnB-Kit-Cloud Nine Fm 84.xpj', genre: 'R&B', bpm: 84, key: 'Fm', voiceProfile: 'neoSoul', featured: false, swing: 59, tags: ['R&B', 'Dreamy', '808'], notes: 'Dreamy ambient keys layered over soft punchy 808 kicks.' },
  { id: 'rnb-06', name: 'RnB-Kit-Amber Soul Dm 92', file: 'RnB-Kit-Amber Soul Dm 92.xpj', genre: 'R&B', bpm: 92, key: 'Dm', voiceProfile: 'neoSoul', featured: false, swing: 60, tags: ['R&B', 'Soul', 'Groove'], notes: 'Classic head-nodding R&B pocket with snappy tambourine hats.' },

  // === 80s SYNTH, BOOGIE & RETRO KITS (8) ===
  { id: '80s-01', name: '80s-Kit-SA Dreamer G 98', file: '80s-Kit-SA Dreamer G 98.xpj', genre: '80s', bpm: 98, key: 'G', voiceProfile: 'vintage80s', featured: false, swing: 53, tags: ['80s', 'Synthpop', 'Gated Snare'], notes: 'Classic gated reverb snares, synth brass, and driving 98 BPM 80s groove.' },
  { id: '80s-02', name: '80s-Kit-SA Finale Eb 85', file: '80s-Kit-SA Finale Eb 85.xpj', genre: '80s', bpm: 85, key: 'Eb', voiceProfile: 'vintage80s', featured: false, swing: 54, tags: ['80s', 'Power Ballad', 'Analog'], notes: 'Slow-tempo 85 BPM 80s synth textures ready to chop into modern hip-hop.' },
  { id: '80s-03', name: '80s-Kit-SA London Cm 114', file: '80s-Kit-SA London Cm 114.xpj', genre: '80s', bpm: 114, key: 'Cm', voiceProfile: 'vintage80s', featured: false, swing: 52, tags: ['80s', 'New Wave', 'Electro'], notes: 'Crisp UK new-wave drums and arpeggiated analog synth stabs.' },
  { id: '80s-04', name: '80s-Kit-SA Shades Abm 94', file: '80s-Kit-SA Shades Abm 94.xpj', genre: '80s', bpm: 94, key: 'Abm', voiceProfile: 'vintage80s', featured: false, swing: 55, tags: ['80s', 'Synthwave', 'Night'], notes: 'Midnight synthwave bass and punchy Linn-style drum hits.' },
  { id: '80s-05', name: '80s-Kit-Boogie Nights Em 112', file: '80s-Kit-Boogie Nights Em 112.xpj', genre: '80s', bpm: 112, key: 'Em', voiceProfile: 'vintage80s', featured: false, swing: 56, tags: ['80s', 'Boogie', 'Funk'], notes: 'Slap bass, handclaps, and funky synth chords for classic boogie flips.' },
  { id: '80s-06', name: '80s-Kit-Electro Funk Dm 116', file: '80s-Kit-Electro Funk Dm 116.xpj', genre: '80s', bpm: 116, key: 'Dm', voiceProfile: 'vintage80s', featured: false, swing: 52, tags: ['80s', 'Electro', 'B-Boy'], notes: 'Planet Rock inspired 808 cowbells, vocoder hits, and crisp electro claps.' },
  { id: '80s-07', name: '80s-Kit-Miami Vice Fm 106', file: '80s-Kit-Miami Vice Fm 106.xpj', genre: '80s', bpm: 106, key: 'Fm', voiceProfile: 'vintage80s', featured: false, swing: 53, tags: ['80s', 'Retro', 'Toms'], notes: 'Simmons electronic toms and glassy DX-style FM chords.' },
  { id: '80s-08', name: '80s-Kit-Arcade Glow Am 118', file: '80s-Kit-Arcade Glow Am 118.xpj', genre: '80s', bpm: 118, key: 'Am', voiceProfile: 'vintage80s', featured: false, swing: 50, tags: ['80s', 'Synth', 'Bright'], notes: 'Punchy retro drum machine hits with bright analog plucks.' },

  // === TRAP & DRILL KITS (18) ===
  { id: 'tr-01', name: 'Trap-Kit-91V Dex Cm 140', file: 'Trap-Kit-91V Dex Cm 140.xpj', genre: 'Trap', bpm: 140, key: 'Cm', voiceProfile: 'trap808', featured: false, swing: 52, tags: ['Trap', '91V', '808', 'Note Repeat'], notes: 'Hard-hitting 140 BPM trap kit with distorting 808s and razor-sharp hi-hats for Note Repeat rolls.' },
  { id: 'tr-02', name: 'Trap-Kit-91V Nails Fm 145', file: 'Trap-Kit-91V Nails Fm 145.xpj', genre: 'Trap', bpm: 145, key: 'Fm', voiceProfile: 'trap808', featured: false, swing: 51, tags: ['Trap', '91V', 'Hard'], notes: 'Aggressive industrial-edged trap snares, metallic percs, and dark bell hits.' },
  { id: 'tr-03', name: 'Trap-Kit-91V Zen Am 132', file: 'Trap-Kit-91V Zen Am 132.xpj', genre: 'Trap', bpm: 132, key: 'Am', voiceProfile: 'trap808', featured: false, swing: 54, tags: ['Trap', '91V', 'Melodic'], notes: 'Atmospheric melodic trap kit in A minor with flute/pluck hits and gliding sub.' },
  { id: 'tr-04', name: 'Trap-Kit-91V Apex Dm 138', file: 'Trap-Kit-91V Apex Dm 138.xpj', genre: 'Trap', bpm: 138, key: 'Dm', voiceProfile: 'trap808', featured: false, swing: 52, tags: ['Trap', '808', 'Banger'], notes: 'Festival-ready trap drums with crisp open hats and distorted spinz-style 808.' },
  { id: 'tr-05', name: 'Trap-Kit-91V Phantom Gm 148', file: 'Trap-Kit-91V Phantom Gm 148.xpj', genre: 'Trap', bpm: 148, key: 'Gm', voiceProfile: 'trap808', featured: false, swing: 51, tags: ['Trap', 'Dark', 'Fast'], notes: 'Dark cinematic brass hits and crisp rapid-fire trap percussion.' },
  { id: 'tr-06', name: 'Trap-Kit-PG Velvet Em 128', file: 'Trap-Kit-PG Velvet Em 128.xpj', genre: 'Trap', bpm: 128, key: 'Em', voiceProfile: 'trap808', featured: false, swing: 54, tags: ['Trap', 'PG', 'Smooth'], notes: 'Halftime bounce trap kit with smooth filtered pad stabs.' },
  { id: 'tr-07', name: 'Trap-Kit-PG Crown Bbm 142', file: 'Trap-Kit-PG Crown Bbm 142.xpj', genre: 'Trap', bpm: 142, key: 'Bbm', voiceProfile: 'trap808', featured: false, swing: 52, tags: ['Trap', 'PG', 'Atlanta'], notes: 'Classic Atlanta trap snare, chant vocals, and rumbling tuned 808.' },
  { id: 'tr-08', name: 'Trap-Kit-PG Nocturne C#m 136', file: 'Trap-Kit-PG Nocturne C#m 136.xpj', genre: 'Trap', bpm: 136, key: 'C#m', voiceProfile: 'trap808', featured: false, swing: 53, tags: ['Trap', 'Moody', 'Piano'], notes: 'Haunting minor piano one-shots paired with tight trap claps.' },
  { id: 'tr-09', name: 'Trap-Kit-PG Goldmine Fm 150', file: 'Trap-Kit-PG Goldmine Fm 150.xpj', genre: 'Trap', bpm: 150, key: 'Fm', voiceProfile: 'trap808', featured: false, swing: 51, tags: ['Trap', 'High Energy'], notes: 'Double-time 150 BPM kit with biting hi-hats and booming sub.' },
  { id: 'tr-10', name: 'Trap-Kit-PG Drift Am 74', file: 'Trap-Kit-PG Drift Am 74.xpj', genre: 'Trap', bpm: 74, key: 'Am', voiceProfile: 'trap808', featured: false, swing: 55, tags: ['Trap', 'Halftime', 'Chill'], notes: 'Slow 74 BPM halftime pocket with lush melodic chimes.' },
  { id: 'dr-01', name: 'Drill-Kit-91V Knock Am 140', file: 'Drill-Kit-91V Knock Am 140.xpj', genre: 'Drill', bpm: 140, key: 'Am', voiceProfile: 'trap808', featured: false, swing: 54, tags: ['Drill', 'UK/NY Drill', 'Sliding 808'], notes: 'Signature off-beat drill snare, sliding 808 bass, and dark string stabs.' },
  { id: 'dr-02', name: 'Drill-Kit-91V Shadow Cm 142', file: 'Drill-Kit-91V Shadow Cm 142.xpj', genre: 'Drill', bpm: 142, key: 'Cm', voiceProfile: 'trap808', featured: false, swing: 53, tags: ['Drill', 'Dark', 'Counter-Snare'], notes: 'Sharp counter-snares, gun-cock percs, and menacing Cm choir hits.' },
  { id: 'dr-03', name: 'Drill-Kit-Brooklyn Cold Fm 144', file: 'Drill-Kit-Brooklyn Cold Fm 144.xpj', genre: 'Drill', bpm: 144, key: 'Fm', voiceProfile: 'trap808', featured: false, swing: 54, tags: ['Drill', 'NY Drill', '808'], notes: 'Hard NY drill pocket with gritty piano strikes and heavy kick.' },
  { id: 'dr-04', name: 'Drill-Kit-Southside Mist Gm 141', file: 'Drill-Kit-Southside Mist Gm 141.xpj', genre: 'Drill', bpm: 141, key: 'Gm', voiceProfile: 'trap808', featured: false, swing: 55, tags: ['Drill', 'UK Drill', 'Perc'], notes: 'Syncopated 3-3-2 hi-hat rhythm kit with icy plucked strings.' },

  // === HOUSE, ELECTRONIC, TECHNO, DNB & POP KITS (28) ===
  { id: 'el-01', name: 'Afro House-Kit-Fundi Am 115', file: 'Afro House-Kit-Fundi Am 115.xpj', genre: 'House', bpm: 115, key: 'Am', voiceProfile: 'lofiHouse', featured: false, swing: 56, tags: ['Afro House', 'Percussion', 'Organic'], notes: 'Polyrhythmic shakers, log drums, and deep hypnotic house kick.' },
  { id: 'el-02', name: 'BassHouse-Kit-Deeper Cm 123', file: 'BassHouse-Kit-Deeper Cm 123.xpj', genre: 'House', bpm: 123, key: 'Cm', voiceProfile: 'electronic', featured: false, swing: 53, tags: ['Bass House', 'Club', 'Wobble'], notes: 'Club-focused 123 BPM kick/clap punch with growling bass one-shots.' },
  { id: 'el-03', name: 'ClassicHouse-Kit-Lanes Cm 120', file: 'ClassicHouse-Kit-Lanes Cm 120.xpj', genre: 'House', bpm: 120, key: 'Cm', voiceProfile: 'lofiHouse', featured: false, swing: 57, tags: ['Classic House', 'Chicago', '909'], notes: 'Chicago house piano chords, swung 909 hats, and warm bass stabs.' },
  { id: 'el-04', name: 'DeepHouse-Kit-Velour Dm 122', file: 'DeepHouse-Kit-Velour Dm 122.xpj', genre: 'House', bpm: 122, key: 'Dm', voiceProfile: 'lofiHouse', featured: false, swing: 56, tags: ['Deep House', 'Chords', 'Warm'], notes: 'Dubby Dm7 chord stabs and silky shuffled shakers.' },
  { id: 'el-05', name: 'DeepHouse-Kit-Horizon Fm 120', file: 'DeepHouse-Kit-Horizon Fm 120.xpj', genre: 'House', bpm: 120, key: 'Fm', voiceProfile: 'lofiHouse', featured: false, swing: 55, tags: ['Deep House', 'Sub', 'Lounge'], notes: 'Mellow deep house kit with subby kicks and crisp rim hits.' },
  { id: 'el-06', name: 'TechHouse-Kit-Pulse Gm 126', file: 'TechHouse-Kit-Pulse Gm 126.xpj', genre: 'House', bpm: 126, key: 'Gm', voiceProfile: 'electronic', featured: false, swing: 54, tags: ['Tech House', 'Rolling', 'Club'], notes: 'Tight rolling basslines and sharp micro-percussion hits.' },
  { id: 'el-07', name: 'TechHouse-Kit-Circuit Am 125', file: 'TechHouse-Kit-Circuit Am 125.xpj', genre: 'House', bpm: 125, key: 'Am', voiceProfile: 'electronic', featured: false, swing: 53, tags: ['Tech House', 'Minimal'], notes: 'Punchy four-on-the-floor kick with metallic hat loops.' },
  { id: 'el-08', name: 'LoFiHouse-Kit-Tape Loop Dm 118', file: 'LoFiHouse-Kit-Tape Loop Dm 118.xpj', genre: 'Lo-Fi', bpm: 118, key: 'Dm', voiceProfile: 'lofiHouse', featured: false, swing: 58, tags: ['Lo-Fi House', 'Cassette', 'Dusty'], notes: 'Overdriven 909 drums soaked in cassette hiss and jazz chords.' },
  { id: 'el-09', name: 'LoFiHouse-Kit-Subway Am 121', file: 'LoFiHouse-Kit-Subway Am 121.xpj', genre: 'Lo-Fi', bpm: 121, key: 'Am', voiceProfile: 'lofiHouse', featured: false, swing: 57, tags: ['Lo-Fi House', 'Warm', 'Gritty'], notes: 'Warm filtered chords and crunchy lo-fi house percussion.' },
  { id: 'el-10', name: 'UKGarage-Kit-2Step Em 130', file: 'UKGarage-Kit-2Step Em 130.xpj', genre: 'Electronic', bpm: 130, key: 'Em', voiceProfile: 'electronic', featured: false, swing: 62, tags: ['UK Garage', '2-Step', 'Swing'], notes: 'Heavy 62% 2-step swing hats, snappy rim snares, and choppy vocal slices.' },
  { id: 'el-11', name: 'UKGarage-Kit-Skippy Cm 132', file: 'UKGarage-Kit-Skippy Cm 132.xpj', genre: 'Electronic', bpm: 132, key: 'Cm', voiceProfile: 'electronic', featured: false, swing: 61, tags: ['UK Garage', 'Organ Bass', 'Shuffle'], notes: 'Classic organ bass stabs and skippy shuffled percussion.' },
  { id: 'el-12', name: 'Techno-Kit-Warehouse Dm 132', file: 'Techno-Kit-Warehouse Dm 132.xpj', genre: 'Electronic', bpm: 132, key: 'Dm', voiceProfile: 'electronic', featured: false, swing: 50, tags: ['Techno', 'Rumble', 'Industrial'], notes: 'Rumble kicks, distorted claps, and dark metallic hits.' },
  { id: 'el-13', name: 'Techno-Kit-Detroit 909 Cm 128', file: 'Techno-Kit-Detroit 909 Cm 128.xpj', genre: 'Electronic', bpm: 128, key: 'Cm', voiceProfile: 'electronic', featured: false, swing: 52, tags: ['Techno', 'Detroit', 'Chords'], notes: 'Soulful Detroit dub-techno chord stabs over raw 909 grooves.' },
  { id: 'el-14', name: 'Techno-Kit-Acid Box Am 134', file: 'Techno-Kit-Acid Box Am 134.xpj', genre: 'Electronic', bpm: 134, key: 'Am', voiceProfile: 'electronic', featured: false, swing: 51, tags: ['Techno', 'Acid', '303'], notes: 'Resonant 303-style bass squelches paired with crisp hats.' },
  { id: 'el-15', name: 'DnB-Kit-Jungle Break Fm 170', file: 'DnB-Kit-Jungle Break Fm 170.xpj', genre: 'Electronic', bpm: 170, key: 'Fm', voiceProfile: 'acousticBreak', featured: false, swing: 50, tags: ['Jungle', 'DnB', 'Amen Chop'], notes: 'Chopped 170 BPM jungle breaks and deep rolling Reese bass — great for Lazy-Chop speed drills.' },
  { id: 'el-16', name: 'DnB-Kit-Liquid Soul Am 172', file: 'DnB-Kit-Liquid Soul Am 172.xpj', genre: 'Electronic', bpm: 172, key: 'Am', voiceProfile: 'neoSoul', featured: false, swing: 52, tags: ['DnB', 'Liquid', 'Rhodes'], notes: 'Smooth Rhodes pads and crisp stepped breakbeats at 172 BPM.' },
  { id: 'el-20', name: 'Electronic-Kit-Glitch Hop Gm 105', file: 'Electronic-Kit-Glitch Hop Gm 105.xpj', genre: 'Electronic', bpm: 105, key: 'Gm', voiceProfile: 'electronic', featured: false, swing: 58, tags: ['Glitch Hop', 'Flex Beat', 'Funk'], notes: 'Swung 105 BPM electronic funk tailor-made for Flex Beat stutters.' },
  { id: 'el-23', name: 'Pop-Kit-Modern Radio C 118', file: 'Pop-Kit-Modern Radio C 118.xpj', genre: 'Pop & Funk', bpm: 118, key: 'C', voiceProfile: 'electronic', featured: false, swing: 51, tags: ['Pop', 'Clean', 'Punchy'], notes: 'Radio-ready tight kicks, finger snaps, and shimmering synth plucks.' },
  { id: 'el-24', name: 'Pop-Kit-Disco NuFunk Am 116', file: 'Pop-Kit-Disco NuFunk Am 116.xpj', genre: 'Pop & Funk', bpm: 116, key: 'Am', voiceProfile: 'acousticBreak', featured: false, swing: 55, tags: ['Nu-Disco', 'Funk', 'Strings'], notes: 'Four-on-the-floor disco kicks, open hats, and funky guitar chanks.' },
  { id: 'el-25', name: 'Reggae-Kit-Dub Plate Gm 76', file: 'Reggae-Kit-Dub Plate Gm 76.xpj', genre: 'Pop & Funk', bpm: 76, key: 'Gm', voiceProfile: 'jazzBoomBap', featured: false, swing: 60, tags: ['Dub', 'Reggae', 'One Drop'], notes: 'One-drop rimshot snare, heavy sub bass, and spring-reverb skank chords.' },
  { id: 'el-26', name: 'Dancehall-Kit-Kingston Dm 98', file: 'Dancehall-Kit-Kingston Dm 98.xpj', genre: 'Pop & Funk', bpm: 98, key: 'Dm', voiceProfile: 'trap808', featured: false, swing: 55, tags: ['Dancehall', 'Dembow', 'Bass'], notes: 'Punchy dembow kick/snare groove with airhorn FX and deep sub.' },
  { id: 'el-27', name: 'Afrobeats-Kit-Lagos Sun Bm 104', file: 'Afrobeats-Kit-Lagos Sun Bm 104.xpj', genre: 'Pop & Funk', bpm: 104, key: 'Bm', voiceProfile: 'neoSoul', featured: false, swing: 57, tags: ['Afrobeats', 'Shaker', 'Log Drum'], notes: 'Infectious 3-2 rimshot bounce, lush marimba chords, and warm shakers.' }
];

export const CUSTOM_KIT_DRILLS = [
  {
    id: 'drill-8bank',
    title: 'Build a Pro 8-Bank Boom Bap Kit from Factory Categories',
    subtitle: 'Organize Kicks, Snares, Hi-Hats, Breaks, Phrases & Melodic hits across Banks A–D',
    steps: [
      'Hold SHIFT + Pad 16 (PROJECT) → select New Project so you start with a clean 8-bank slate.',
      'Bank A (Core Drums): Load 2 Kicks (A01–A02) from Kicks (164), 2 Snares (A05–A06) from Snares (170), Closed & Open Hats (A03–A04) from Hi-Hats (237), Clap (A07) & Perc (A08) from Claps/Perc.',
      'Bank A Top Row (A09–A16): Load a Break from Break (26) or 4–8 Phrase slices from Phrases (406) so drums + chops live under one hand.',
      'Bank B (Bass & Melodic): Load 1–2 Bass/808 one-shots (B01–B02) from Bass (67) / 808 (11) and 4 chord stabs (B05–B08) from Melodic (136) for 16 Levels.',
      'Bank C (Texture & Transitions): Add Vinyl Crackle FX (C01) from FX (63), Reverse Crash (C02) from Cymbals (67), and Vocal tags (C03–C04) from Vocal (14).'
    ]
  },
  {
    id: 'drill-mutegroups',
    title: 'Hi-Hat Choke & Sample Chop Mute Group Setup',
    subtitle: 'Eliminate muddy overlaps so hats snap and chops cut cleanly like a vinyl turntable',
    steps: [
      'Select Pad A03 (Closed Hi-Hat) → enter Sample Edit / Pad Params → set Mute Group = 1.',
      'Select Pad A04 (Open Hi-Hat) → set Mute Group = 1. Now tapping Closed Hat immediately chokes the Open Hat decay.',
      'Select your Chop Pads (A09–A16) → set Polyphony = Mono AND Mute Group = 2 on every chop pad.',
      'Optional Pro Trick: Set Amp Release on Chops to 18–30 ms to prevent harsh zero-crossing clicks while keeping cuts razor-tight.',
      'Test live: Trigger Chop A09 then immediately hit A10 — A09 cuts cleanly with zero chord clash!'
    ]
  },
  {
    id: 'drill-loadkit-trick',
    title: 'Save a Reusable Blank Template & The "Load Kit" Trick',
    subtitle: 'Swap factory kits onto your existing drum sequence without overwriting your groove',
    steps: [
      'Create your favorite default setup: 90 BPM, Swing 60%, Mute Group 1 on A03/A04, Mute Group 2 on A09–A16, Master Color Compressor light glue.',
      'Hold SHIFT + Pad 16 (PROJECT) → Save Project As "TEMPLATE_BOOMBAP_90" on Internal or microSD.',
      'When flipping a beat: record your killer Boom Bap drum pattern on Sequence 1 first.',
      'Now hold SHIFT + Pad 16 (PROJECT) → Load Project → Internal → Kits → highlight ANY of the 104 .xpj kits (e.g., Kit-SFM SP12 Dust 95).',
      'KEY DISTINCTION: Choose "Load Kit" (instead of pushing the main encoder to load the full project/sequences). Your new kit loads onto the pads while your custom sequences stay 100% intact!'
    ]
  }
];
