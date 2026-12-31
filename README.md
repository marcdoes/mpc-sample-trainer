# Akai MPC Sample Studio

Touch-first, browser-based interactive beatmaking, sampling, and music theory trainer built specifically for mastering the **Akai MPC Sample** and its complete factory sound library—with a dedicated focus on **Hip-Hop & Boom Bap** production.

Optimized for **MIDIWeb Browser on iPad mini (8.3", 744×1133 portrait & 1133×744 landscape)** as well as desktop browsers.

## Features
- **Bidirectional USB-C Web MIDI Engine:** `navigator.requestMIDIAccess({ sysex: false })` on tap, real-time incoming Note/Velocity/Aftertouch pad highlighting, incoming CC sync + MIDI Learn for **K1–K3** & **Legacy Fader**, and outgoing Notes, CCs, and **MIDI Clock (`0xF8` / Start `0xFA` / Stop `0xFC`)**.
- **Complete Factory Library Explorer:** Searchable catalog of all **104 Factory `.xpj` Kits & Projects**, all **15 Factory Sample Categories (1,900+ samples)** with layering recipes, `SHIFT + Pad 16 → Load Kit` vs. encoder workflow guide, and custom 8-bank kit & template drills.
- **Hip-Hop & Boom Bap Mastery Labs:**
  - **Lab 1:** Golden-Era Boom Bap (80–95 BPM) — MPC Swing (56%–64%), Pocket & interactive Lazy-Chop slicer with Mute Group 2 & vinyl RePitch.
  - **Lab 2:** 90s East Coast & MPC60/SP-1200 Grit — Vinyl Emulator, 12-bit saturation, Master Color Compressor & Resample-With-FX simulator.
  - **Lab 3:** Melodic Hip-Hop & 16 Levels Music Theory — 4×4 pad grid Minor Pentatonic, Dorian, Minor Blues, `m7` & `m9` chord stabs, Note Repeat rolls, and Legacy Fader cutoff automation.
- **Real-Time Boom Bap Pocket & Velocity Grader + Flip Challenges:** Evaluates touch pads and incoming USB-C MIDI hits in ms and 960 PPQN ticks against live MPC Swing, with 6 "Flip This Factory Kit" challenges and `localStorage` mastery tracking.
- **Complete Hardware Reference:** Interactive checklists for all **6 MPC Sample Subsystems**, `SHIFT + Pad 1–16` shortcuts, and all **4 FX Engines** (16 Pad FX, 28 Knob FX, 16 Flex Beat, Master Color Compressor).

## Run Locally / Over LAN for iPad mini
```bash
python3 serve.py --host 0.0.0.0 --port 8780
```
Open the printed LAN URL directly in **MIDIWeb Browser** on your iPad mini.
