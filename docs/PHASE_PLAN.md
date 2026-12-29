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

## Phase 3 — Visual Polish & Animation
- Refine procedural sprites, lighting shafts, idle animations, and transition particles.
- Optionally swap in custom PNG sprite sheets in `assets/sprites/`.

## Phase 4 — UX, Testing & Release
- Cross-browser layout checks (desktop and narrow viewports).
- Keyboard/mouse accessibility review and GitHub Pages deployment.
