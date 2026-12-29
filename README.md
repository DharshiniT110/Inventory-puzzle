# Clockwork Attic — 2D Inventory Puzzle Adventure

A single-screen **2D Adventure** game where you collect ordinary objects and use them in **unexpected environmental contexts** to unlock the attic skylight and escape.

Built with **HTML5, CSS3, JavaScript, and the Canvas API** — zero external frameworks, zero build step.

---

## Project Structure (Phase 1)

```text
2D(Inventory Puzzle)/
├── index.html          # Main HTML shell, Canvas viewport, HUD & State Tracer layout
├── styles.css          # Theme styling, responsive layout, inventory bar & overlays
├── audio.js            # Zero-dependency Web Audio API sound effects synthesizer
├── sprites.js          # Procedural 2D Canvas sprites, props, lighting & item icons
├── game.js             # Game loop, AABB sprite collisions, puzzle logic & HUD tracer
├── .gitignore          # Editor, OS, and temp file ignores
├── README.md           # Project overview, structure, controls & run instructions
├── docs/
│   └── PHASE_PLAN.md   # Multi-phase development roadmap
└── assets/
    ├── sprites/        # Optional future sprite sheets (currently procedural)
    └── audio/          # Optional future audio assets (currently Web Audio)
```

---

## Core Gameplay Mechanism

Collect everyday items and use them in surprising ways around the attic:

| Item | Found At | Unexpected Use | Result |
| --- | --- | --- | --- |
| **Rubber Duck** | Leaky Bucket | **Steam Pipe** | Plugs the valve and clears the steam cloud on the loft |
| **Ice Block** | Cold Crate | **Sunbeam Stand** | Refracts moonlight into a beam to melt the wax-sealed box |
| **Dinner Fork** | Waxed Box | **Chime Bell** | Rings like a tuning fork to wake the cat and expose the floor hatch |
| **Copper Coin** | Floor Hatch | **Blown Fuse Box** | Bridges the blown fuse to power and open the Vault Skylight |

---

## Controls

- **Move & Climb:** `WASD` / `Arrow Keys`, or click anywhere on the floor/loft (click a hotspot to walk/climb and auto-interact)
- **Interact:** `E` / `Space` / Click
- **Equip Item:** `1`–`6` or click an inventory slot
- **Utility Toggles:** `H` Hint · `B` Show collision boxes · `Tab` Toggle HUD State Tracer · `M` Audio · `R` Reset

---

## Run Locally

Open `index.html` directly in any modern browser — no server or install required.
