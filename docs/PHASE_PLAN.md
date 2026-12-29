# Development Phase Plan

## Phase 1 — Initial Project Structure & Core Foundation (Completed)
- Establish clean repository layout (`index.html`, `styles.css`, `audio.js`, `sprites.js`, `game.js`, `docs/`, `assets/`).
- Set up fixed logical `960×540` Canvas viewport with responsive scaling.
- Implement core `requestAnimationFrame` loop with clamped delta time.
- Define player movement, ladder climbing, AABB sprite collisions, and interactive hotspot bounds.
- Wire live **HUD State Tracer** (`POS`, `ZONE`, `STATE`, `TARGET`, `EQUIPPED`, world state flags, and event log).

## Phase 2 — Game Canvas & Environment (Completed)
- Build cohesive single-screen 2D attic adventure environment.
- Add layered background elements: sloped roof beams, diagonal braces, hanging pennant bunting, corner cobwebs, flickering wall sconces, moonlit window, and ambient dust motes.
- Enhance floor platforms, wooden loft railings, ladder, and solid stone/timber boundary walls with brass rivets marking playable player limits.
- Add environmental storytelling objects: adventure bookshelf with potions & scrolls, stacked wooden crates, coiled rope, armchair, and brass telescope.

## Phase 3 — Player Creation & Boundary Enforcement (Completed)
- Render procedural animated 2D adventurer sprite with idle breathing, walking leg/arm swings, movement lean, trailing scarf, leather belt, and glowing brass cap lamp cone.
- Implement responsive keyboard movement (`WASD` / `Arrow Keys`) and ladder climbing (`W/S` or `ArrowUp/ArrowDown`).
- Strictly clamp player position inside the ground floor walls (`x: 32..928`) and upper loft edges (`x: 158..832`) with visual wall-bump glow, dust puff, and HUD tracer boundary logging.

## Phase 4 — Player Animation (Completed)
- Added full procedural animation state machine: `IDLE` (breathing + periodic eye blink), `WALK` (swaying arms/legs, forward lean, scarf flutter, footstep dust puffs), `CLIMB` (alternating high-reach rhythm + torso sway), `HOLD`, `INTERACT` (0.38s reach & sparkle ring), and `VICTORY` (celebratory jump & raised arms).
- Synced every animation state live with the **HUD State Tracer**.

## Phase 5 — Collectible Objects (Completed)
- Introduced five additional collectible world objects rendered procedurally on the canvas and in the inventory bar: **Brass Key**, **Climbing Rope**, **Clockwork Gear**, **Old Battery**, and **Smooth Stone**.
- Expanded inventory bar to **9 slots** (`1`–`9` hotkeys or click-to-equip) while keeping all existing unexpected-context puzzles playable.
- Players can approach any collectible and press **`E` / `Space` / Click** to collect it with the `INTERACT` arm-reach animation, sparkle burst, pickup audio, and live **HUD State Tracer** logging.

## Phase 6 — Inventory System (Completed)
- Stores all collected objects cleanly in a 9-slot HUD inventory bar with a live `count / 9` indicator and bounce pop animation on newly picked-up slots.
- Supports **select** (`1`–`9` or click slot), **deselect to empty hands** (click active slot again, `Esc` / `0`, or the `Hands` button), and **switch/cycle** (`Q` / `[` / `]`, or mouse wheel over the canvas/bar).
- Live **HUD State Tracer** displays the equipped slot number and item ID (e.g., `[2] DUCK`).

## Phase 7 — Environmental Interaction (Completed)
- Added four interactive environmental systems tied to the Phase 5 collectibles:
  - **Locked Door (`lockedDoor`):** Unlocked with the **Brass Key** (`DOOR_OPEN`).
  - **Broken Machine (`brokenMachine`):** Repaired with **Clockwork Gear** + **Old Battery** (`MACHINE_FIXED`).
  - **Blocked Passage (`blockedPassage`):** Cleared by hauling with **Climbing Rope** (`PASSAGE_OPEN`).
  - **Wall Switch (`wallSwitch`):** Toggled with `E` / Click or flipped by tossing the **Smooth Stone**, lighting up overhead attic string bulbs (`SWITCH_ON`).
- Added live `DOOR_OPEN`, `MACHINE_FIXED`, `PASSAGE_OPEN`, and `SWITCH_ON` flag pills in the **HUD State Tracer**.

## Phase 8 — Core Inventory Puzzle Mechanic (Completed)
- Enabled **distant rope-pull interaction**: equip the **Climbing Rope** and click the **Wall Switch** from anywhere in the attic to fire an animated rope-lasso arc and yank the lever ON/OFF (`ROPE_PULL -> wallSwitch`).
- Kept the **Climbing Rope** reusable after clearing the **Blocked Passage** so players can enjoy both creative uses with zero soft-locks.
- Verified **Old Battery** + **Clockwork Gear** activation on the **Broken Machine** (`MACHINE_FIXED`).
- Unified HUD puzzle progress tracking to **`8 / 8`** (4 core escape puzzles + 4 environmental interactions).

## Phase 9 — Puzzle Feedback System (Completed)
- Added animated **`★ PUZZLE SOLVED! • X / 8`** top ribbon banner with elastic pop/spin CSS keyframes.
- Added floating in-world Canvas text popups (`★ PUZZLE SOLVED!`, `+ BRASS KEY`, etc.) with elastic scale bounce and fade.
- Added crisp micro screen shake and celebratory golden flash pulse whenever a puzzle is solved.

## Phase 10 — UX, Testing & Release
- Cross-browser layout checks (desktop and narrow viewports).
- Keyboard/mouse accessibility review and GitHub Pages deployment.
