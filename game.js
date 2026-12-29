/**
 * game.js — Single-screen 2D Inventory Puzzle Adventure Engine
 * Core mechanism: use collected objects in unexpected environmental contexts.
 */
(function () {
  "use strict";

  const CANVAS_W = 960;
  const CANVAS_H = 540;
  const GROUND_Y = 468;
  const LOFT_Y = 248;
  const LADDER_X_MIN = 588;
  const LADDER_X_MAX = 646;
  const LADDER_CENTER_X = 617;
  const PLAYER_W = 30;
  const PLAYER_H = 62;
  const MOVE_SPEED = 235;
  const CLIMB_SPEED = 175;
  const MAX_SLOTS = 9;

  const ITEMS = {
    duck: {
      id: "duck",
      name: "Rubber Duck",
      desc: "Squeaky bath toy. Soft, squishy, surprisingly airtight.",
    },
    ice: {
      id: "ice",
      name: "Ice Block",
      desc: "Crystal-clear block of ice. Curves light like a glass lens.",
    },
    fork: {
      id: "fork",
      name: "Dinner Fork",
      desc: "Sturdy silver fork. Pings with a bright tone when flicked.",
    },
    coin: {
      id: "coin",
      name: "Copper Coin",
      desc: "Solid conductive copper coin. Probably not meant for wiring.",
    },
    key: {
      id: "key",
      name: "Brass Key",
      desc: "Ornate attic key. Teeth look freshly oiled and suspiciously sharp.",
    },
    rope: {
      id: "rope",
      name: "Climbing Rope",
      desc: "Sturdy hemp coil. Handy for tying, hauling, or dramatic escapes.",
    },
    gear: {
      id: "gear",
      name: "Clockwork Gear",
      desc: "Precision brass cog. Fits snugly into ticking mechanisms.",
    },
    battery: {
      id: "battery",
      name: "Old Battery",
      desc: "Heavy zinc cell. Still buzzes with a faint spark of charge.",
    },
    stone: {
      id: "stone",
      name: "Smooth Stone",
      desc: "Weighted river stone. Great paperweight — or unlikely projectile.",
    },
  };

  /** Interactive world hotspots with AABB bounding boxes */
  const HOTSPOTS = [
    { id: "bucket", label: "Leaky Bucket", floor: "GROUND", x: 74, y: 398, w: 72, h: 72, useWith: null },
    { id: "coldCrate", label: "Cold Crate", floor: "GROUND", x: 196, y: 406, w: 86, h: 64, useWith: null },
    { id: "cat", label: "Sleeping Cat", floor: "GROUND", x: 334, y: 416, w: 120, h: 54, useWith: null },
    { id: "floorHatch", label: "Floor Hatch", floor: "GROUND", x: 344, y: 432, w: 98, h: 38, useWith: null },
    { id: "chimeBell", label: "Chime Bell", floor: "GROUND", x: 484, y: 322, w: 76, h: 146, useWith: "fork" },
    { id: "steamPipe", label: "Steam Pipe", floor: "GROUND", x: 668, y: 374, w: 82, h: 96, useWith: "duck" },
    { id: "prismStand", label: "Sunbeam Stand", floor: "LOFT", x: 210, y: 174, w: 78, h: 76, useWith: "ice" },
    { id: "waxBox", label: "Waxed Box", floor: "LOFT", x: 374, y: 188, w: 76, h: 62, useWith: null },
    { id: "skylight", label: "Skylight Hatch", floor: "LOFT", x: 492, y: 66, w: 112, h: 182, useWith: null },
    { id: "fuseBox", label: "Blown Fuse Box", floor: "LOFT", x: 724, y: 152, w: 72, h: 96, useWith: "coin" },
    // Phase 5 Collectible World Pickups
    { id: "pickupKey", label: "Take Brass Key", floor: "GROUND", x: 196, y: 336, w: 52, h: 132, useWith: null },
    { id: "pickupRope", label: "Take Climbing Rope", floor: "GROUND", x: 642, y: 422, w: 52, h: 48, useWith: null },
    { id: "pickupGear", label: "Take Clockwork Gear", floor: "GROUND", x: 760, y: 422, w: 52, h: 48, useWith: null },
    { id: "pickupBattery", label: "Take Old Battery", floor: "LOFT", x: 660, y: 202, w: 52, h: 48, useWith: null },
    { id: "pickupStone", label: "Take Smooth Stone", floor: "LOFT", x: 158, y: 206, w: 52, h: 44, useWith: null },
    // Phase 7 Environmental Interactions
    { id: "lockedDoor", label: "Locked Closet", floor: "GROUND", x: 842, y: 290, w: 66, h: 176, useWith: "key" },
    { id: "brokenMachine", label: "Broken Machine", floor: "LOFT", x: 636, y: 150, w: 80, h: 98, useWith: "gear" },
    { id: "blockedPassage", label: "Blocked Passage", floor: "GROUND", x: 288, y: 396, w: 50, h: 72, useWith: "rope" },
    { id: "wallSwitch", label: "Wall Switch", floor: "GROUND", x: 446, y: 336, w: 40, h: 130, useWith: "stone" },
  ];

  // Solid room boundary colliders (for collision visualization & clamping)
  const SOLID_COLLIDERS = [
    { id: "LEFT_WALL", x: 0, y: 0, w: 28, h: CANVAS_H },
    { id: "RIGHT_WALL", x: 932, y: 0, w: 28, h: CANVAS_H },
    { id: "GROUND_FLOOR", x: 0, y: GROUND_Y, w: CANVAS_W, h: 72 },
    { id: "LOFT_FLOOR", x: 150, y: LOFT_Y, w: 690, h: 22 },
  ];

  // DOM References
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const stageGrid = document.getElementById("stage-grid");
  const titleOverlay = document.getElementById("title-overlay");
  const victoryOverlay = document.getElementById("victory-overlay");
  const speechToast = document.getElementById("speech-toast");
  const solvedBanner = document.getElementById("solved-banner");
  const solvedBannerText = document.getElementById("solved-banner-text");
  const invSlotsEl = document.getElementById("inventory-slots");
  const invCountEl = document.getElementById("inv-count");
  const btnDeselect = document.getElementById("btn-deselect");
  const selectedDescEl = document.getElementById("selected-desc");
  const targetHintEl = document.getElementById("target-hint");

  const hudProgressEl = document.getElementById("hud-progress");
  const hudMovesEl = document.getElementById("hud-moves");
  const hudTimeEl = document.getElementById("hud-time");

  const tracePosEl = document.getElementById("trace-pos");
  const traceZoneEl = document.getElementById("trace-zone");
  const traceAnimEl = document.getElementById("trace-anim");
  const traceCollisionEl = document.getElementById("trace-collision");
  const traceEquippedEl = document.getElementById("trace-equipped");
  const traceFpsEl = document.getElementById("trace-fps");
  const traceLogEl = document.getElementById("trace-log");
  const flagPills = Array.from(document.querySelectorAll(".flag-pill"));

  const btnPlay = document.getElementById("btn-play");
  const btnReplay = document.getElementById("btn-replay");
  const btnHint = document.getElementById("btn-hint");
  const btnHitboxes = document.getElementById("btn-hitboxes");
  const btnTracer = document.getElementById("btn-tracer");
  const btnSound = document.getElementById("btn-sound");
  const btnReset = document.getElementById("btn-reset");

  // Mutable state
  let state = createInitialState();
  let keys = {};
  let toastTimer = 0;
  let stepCooldown = 0;
  let lastTime = 0;
  let fpsSamples = [];
  let showHitboxes = false;
  let particles = [];
  let dustMotes = initDustMotes();
  let lastPickedItem = null;
  let ropeEffect = null; // { x1, y1, x2, y2, timer }
  let floatingTexts = [];
  let shakeTimer = 0;
  let shakeStrength = 0;
  let flashAlpha = 0;
  let bannerTimer = 0;
  let prevSolvedCount = 0;
  let lastInteractPos = { x: CANVAS_W / 2, y: CANVAS_H / 2 };

  function createInitialState() {
    return {
      mode: "TITLE", // TITLE | PLAYING | VICTORY
      elapsed: 0,
      moves: 0,
      hintsUsed: 0,
      player: {
        x: 138,
        y: GROUND_Y - PLAYER_H,
        w: PLAYER_W,
        h: PLAYER_H,
        vx: 0,
        vy: 0,
        facing: 1,
        zone: "GROUND_FLOOR",
        anim: "IDLE",
        interactTimer: 0,
        wallHit: null,
      },
      walkTarget: null, // { x, floor, hotspotId }
      inventory: [],
      selectedItem: null,
      activeHotspotId: null,
      flags: {
        duckTaken: false,
        iceTaken: false,
        forkTaken: false,
        coinTaken: false,
        keyTaken: false,
        ropeTaken: false,
        gearTaken: false,
        batteryTaken: false,
        stoneTaken: false,
        steamPlugged: false,
        waxMelted: false,
        catAwake: false,
        coinFound: false,
        powerRestored: false,
        skylightOpen: false,
        doorOpen: false,
        machineGear: false,
        machineBattery: false,
        machineFixed: false,
        passageOpen: false,
        switchOn: false,
      },
      logs: [],
    };
  }

  function initDustMotes() {
    const arr = [];
    for (let i = 0; i < 28; i++) {
      arr.push({
        x: Math.random() * CANVAS_W,
        y: Math.random() * (GROUND_Y - 30),
        r: 1 + Math.random() * 1.6,
        vx: -4 + Math.random() * 8,
        vy: -5 + Math.random() * 10,
        a: 0.15 + Math.random() * 0.35,
      });
    }
    return arr;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function logTrace(msg, kind = "") {
    const ts = formatTime(state.elapsed);
    state.logs.unshift({ ts, msg, kind });
    if (state.logs.length > 26) state.logs.pop();
    renderTraceLog();
  }

  function renderTraceLog() {
    traceLogEl.innerHTML = "";
    for (const entry of state.logs) {
      const li = document.createElement("li");
      if (entry.kind) li.className = entry.kind;
      const t = document.createElement("time");
      t.textContent = entry.ts;
      li.appendChild(t);
      li.appendChild(document.createTextNode(entry.msg));
      traceLogEl.appendChild(li);
    }
  }

  function showToast(text, kind = "", duration = 3.2) {
    speechToast.textContent = text;
    speechToast.className = `speech-toast ${kind}`.trim();
    toastTimer = duration;
  }

  function spawnBurst(cx, cy, color, count, speed = 90) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.85);
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 25,
        life: 0.45 + Math.random() * 0.55,
        maxLife: 1,
        r: 2 + Math.random() * 3.5,
        color,
      });
    }
  }

  function spawnFloatingText(x, y, text, color = "#ffe47a") {
    floatingTexts.push({
      x: Math.max(70, Math.min(CANVAS_W - 70, x)),
      y: Math.max(40, y),
      text,
      color,
      life: 1.45,
      maxLife: 1.45,
    });
  }

  function triggerShake(strength = 4, duration = 0.2) {
    shakeStrength = Math.max(shakeStrength, strength);
    shakeTimer = Math.max(shakeTimer, duration);
  }

  function showSolvedBanner(text) {
    if (!solvedBanner || !solvedBannerText) return;
    solvedBannerText.textContent = text;
    solvedBanner.classList.remove("hidden");
    // Restart CSS keyframe animation cleanly
    void solvedBanner.offsetWidth;
    solvedBanner.style.animation = "none";
    void solvedBanner.offsetWidth;
    solvedBanner.style.animation = "";
    bannerTimer = 2.4;
  }

  const TOTAL_PUZZLES = 8;

  function countSolved() {
    let n = 0;
    if (state.flags.steamPlugged) n++;
    if (state.flags.waxMelted) n++;
    if (state.flags.catAwake) n++;
    if (state.flags.powerRestored) n++;
    if (state.flags.doorOpen) n++;
    if (state.flags.machineFixed) n++;
    if (state.flags.passageOpen) n++;
    if (state.flags.switchOn) n++;
    return n;
  }

  /** Render inventory bar slots with crisp mini-canvas icons */
  function renderInventory() {
    invSlotsEl.innerHTML = "";
    for (let i = 0; i < MAX_SLOTS; i++) {
      const itemId = state.inventory[i];
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "inv-slot";
      slot.setAttribute("role", "listitem");

      const keyTag = document.createElement("span");
      keyTag.className = "slot-key";
      keyTag.textContent = String(i + 1);
      slot.appendChild(keyTag);

      if (itemId && ITEMS[itemId]) {
        const item = ITEMS[itemId];
        slot.classList.add("filled");
        if (state.selectedItem === itemId) slot.classList.add("selected");
        if (lastPickedItem === itemId) slot.classList.add("just-added");
        slot.title = `${item.name}: ${item.desc}`;

        const mini = document.createElement("canvas");
        mini.width = 48;
        mini.height = 40;
        const mctx = mini.getContext("2d");
        window.AtticSprites.drawItemIcon(mctx, itemId, 24, 21, 1.05);
        slot.appendChild(mini);

        const nm = document.createElement("span");
        nm.className = "slot-name";
        nm.textContent = item.name.split(" ").pop();
        slot.appendChild(nm);

        slot.addEventListener("click", () => selectItem(itemId));
      } else {
        slot.disabled = true;
      }

      invSlotsEl.appendChild(slot);
    }

    lastPickedItem = null;
    if (invCountEl) invCountEl.textContent = `${state.inventory.length} / ${MAX_SLOTS}`;
    if (btnDeselect) btnDeselect.disabled = !state.selectedItem;

    if (state.selectedItem && ITEMS[state.selectedItem]) {
      const idx = state.inventory.indexOf(state.selectedItem) + 1;
      selectedDescEl.textContent = `[${idx}] ${ITEMS[state.selectedItem].name} — ${ITEMS[state.selectedItem].desc}`;
    } else {
      selectedDescEl.textContent = state.inventory.length
        ? "Click slot, 1–9, Q/[, ] or wheel to switch"
        : "Collect curios from around the attic";
    }
  }

  function deselectItem() {
    if (!state.selectedItem) return;
    window.AtticAudio.unlock();
    state.selectedItem = null;
    window.AtticAudio.equip();
    logTrace("EQUIP -> HANDS", "info");
    renderInventory();
    updateHud();
  }

  function cycleItem(dir) {
    if (state.mode !== "PLAYING" || !state.inventory.length) return;
    window.AtticAudio.unlock();
    const cur = state.inventory.indexOf(state.selectedItem);
    let next;
    if (cur === -1) next = dir > 0 ? 0 : state.inventory.length - 1;
    else next = (cur + dir + state.inventory.length) % state.inventory.length;
    state.selectedItem = state.inventory[next];
    window.AtticAudio.equip();
    logTrace(`SWITCH -> [${next + 1}] ${state.selectedItem.toUpperCase()}`, "info");
    renderInventory();
    updateHud();
  }

  function selectItem(itemId) {
    if (state.mode !== "PLAYING") return;
    if (!state.inventory.includes(itemId)) return;
    window.AtticAudio.unlock();
    if (state.selectedItem === itemId) {
      state.selectedItem = null;
      logTrace("EQUIP -> HANDS", "info");
    } else {
      state.selectedItem = itemId;
      window.AtticAudio.equip();
      logTrace(`EQUIP -> ${itemId.toUpperCase()}`, "info");
    }
    renderInventory();
    updateHud();
  }

  function addItem(itemId) {
    if (!state.inventory.includes(itemId)) {
      state.inventory.push(itemId);
      state.selectedItem = itemId; // auto-equip for snappy flow
      lastPickedItem = itemId;
      window.AtticAudio.pickup();
      spawnFloatingText(state.player.x + state.player.w / 2, state.player.y - 10, `+ ${ITEMS[itemId].name.toUpperCase()}`, "#7ce8d8");
      logTrace(`PICKUP -> ${ITEMS[itemId].name}`, "good");
      renderInventory();
    }
  }

  function consumeItem(itemId) {
    state.inventory = state.inventory.filter((id) => id !== itemId);
    if (state.selectedItem === itemId) state.selectedItem = null;
    renderInventory();
  }

  function isHotspotAvailable(h) {
    const f = state.flags;
    if (h.id === "cat" && f.catAwake) return false;
    if (h.id === "floorHatch" && !f.catAwake) return false;
    if (h.id === "pickupKey" && f.keyTaken) return false;
    if (h.id === "pickupRope" && f.ropeTaken) return false;
    if (h.id === "pickupGear" && f.gearTaken) return false;
    if (h.id === "pickupBattery" && f.batteryTaken) return false;
    if (h.id === "pickupStone" && f.stoneTaken) return false;
    return true;
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  /** Detect closest overlapping interactive hotspot for the player sprite */
  function detectHotspot() {
    const p = state.player;
    const probe = { x: p.x - 10, y: p.y - 6, w: p.w + 20, h: p.h + 12 };
    let best = null;
    let bestDist = Infinity;
    const pcx = p.x + p.w / 2;
    const pcy = p.y + p.h / 2;

    for (const h of HOTSPOTS) {
      if (!isHotspotAvailable(h)) continue;
      if (rectsOverlap(probe, h)) {
        const d = Math.hypot(h.x + h.w / 2 - pcx, h.y + h.h / 2 - pcy);
        if (d < bestDist) {
          bestDist = d;
          best = h;
        }
      }
    }
    return best;
  }

  function canUseSelectedOn(h) {
    if (!h || !state.selectedItem) return false;
    const f = state.flags;
    if (h.id === "steamPipe" && state.selectedItem === "duck" && !f.steamPlugged) return true;
    if (h.id === "prismStand" && state.selectedItem === "ice" && f.steamPlugged && !f.waxMelted) return true;
    if (h.id === "chimeBell" && state.selectedItem === "fork" && !f.catAwake) return true;
    if (h.id === "fuseBox" && state.selectedItem === "coin" && !f.powerRestored) return true;
    if (h.id === "lockedDoor" && state.selectedItem === "key" && !f.doorOpen) return true;
    if (h.id === "brokenMachine" && state.selectedItem === "gear" && !f.machineGear) return true;
    if (h.id === "brokenMachine" && state.selectedItem === "battery" && !f.machineBattery) return true;
    if (h.id === "blockedPassage" && state.selectedItem === "rope" && !f.passageOpen) return true;
    if (h.id === "wallSwitch" && (state.selectedItem === "stone" || state.selectedItem === "rope") && !f.switchOn) return true;
    return false;
  }

  function funnyWrongUse(h, itemId) {
    const lines = {
      duck: [
        "The Rubber Duck squeaks politely, but nothing happens here.",
        "Cute idea, wrong spot. Where is there pressurized air escaping?",
      ],
      ice: [
        "Too cold for that! Try placing the Ice Block somewhere sunny.",
        "It just leaves a tiny puddle. It needs a beam of light to shine through.",
      ],
      fork: [
        "Poke, poke. Nope — this Dinner Fork wants to ring like a tuning fork.",
        "Not dinner time! What in the attic would chime if struck?",
      ],
      coin: [
        "You toss the Copper Coin and catch it. It'd be great at completing a circuit...",
        "No coin slot here. Check the attic's electrical box!",
      ],
      key: [
        "This Brass Key turns neatly, just not in this lock.",
        "No keyhole here! Keep it handy in your satchel.",
      ],
      rope: [
        "You twirl the Climbing Rope like a lasso. Nothing to tie down here.",
        "Sturdy rope, wrong spot!",
      ],
      gear: [
        "The Clockwork Gear clinks lightly, waiting for a matching axle.",
        "No empty gear shaft right here.",
      ],
      battery: [
        "A faint spark jumps from the Old Battery — maybe save it for a gadget.",
        "No battery compartment here.",
      ],
      stone: [
        "Tap, tap. The Smooth Stone makes a satisfying thud, nothing more.",
        "Heavy and reliable, just not useful right here.",
      ],
    };
    const pool = lines[itemId] || ["That doesn't seem to fit here."];
    return pool[state.moves % pool.length];
  }

  function interactWith(hotspot) {
    if (state.mode !== "PLAYING" || !hotspot) return;
    window.AtticAudio.unlock();
    const f = state.flags;
    const eq = state.selectedItem;
    state.moves++;
    state.player.interactTimer = 0.38;
    lastInteractPos = { x: hotspot.x + hotspot.w / 2, y: hotspot.y };

    // Direct Phase 5 collectible pickups (Key, Rope, Gear, Battery, Stone)
    const directPickups = {
      pickupKey: { flag: "keyTaken", item: "key", x: 222, y: 360, color: "#f0c75e" },
      pickupRope: { flag: "ropeTaken", item: "rope", x: 668, y: 452, color: "#d9a96c" },
      pickupGear: { flag: "gearTaken", item: "gear", x: 786, y: 452, color: "#e3b454" },
      pickupBattery: { flag: "batteryTaken", item: "battery", x: 686, y: 230, color: "#7ad4e6" },
      pickupStone: { flag: "stoneTaken", item: "stone", x: 184, y: 234, color: "#b8c4cf" },
    };
    if (directPickups[hotspot.id]) {
      const pk = directPickups[hotspot.id];
      if (!f[pk.flag]) {
        f[pk.flag] = true;
        addItem(pk.item);
        spawnBurst(pk.x, pk.y, pk.color, 16, 95);
        showToast(`Collected ${ITEMS[pk.item].name}! ${ITEMS[pk.item].desc}`, "success", 3.6);
        updateHud();
      }
      return;
    }

    // Handle unexpected item uses first!
    if (hotspot.id === "steamPipe") {
      if (f.steamPlugged) {
        showToast("The Rubber Duck is heroically plugging the steam valve.", "info");
        return;
      }
      if (eq === "duck") {
        consumeItem("duck");
        f.steamPlugged = true;
        window.AtticAudio.duckSqueak();
        spawnBurst(705, 376, "#f7ca3e", 18, 120);
        spawnBurst(320, 200, "#dce8ed", 20, 95);
        showToast("SQUEEEEAK! The Rubber Duck plugs the valve — steam clears off the loft!", "success", 4.2);
        logTrace("SOLVED: duck -> steamPipe", "good");
        updateHud();
        return;
      }
      if (eq) {
        window.AtticAudio.wrong();
        showToast(funnyWrongUse(hotspot, eq), "error");
        logTrace(`NOPE: ${eq} on steamPipe`, "warn");
        return;
      }
      showToast("A brass steam valve hissing loudly. It's fogging up the loft!", "info");
      return;
    }

    if (hotspot.id === "bucket") {
      if (!f.duckTaken) {
        f.duckTaken = true;
        addItem("duck");
        spawnBurst(109, 416, "#7fd4f5", 14, 75);
        showToast("Picked up a Rubber Duck! Surprisingly squeaky and airtight.", "success");
      } else {
        showToast("Just a leaky bucket catching roof drips.", "info");
      }
      return;
    }

    if (hotspot.id === "coldCrate") {
      if (!f.iceTaken) {
        f.iceTaken = true;
        addItem("ice");
        spawnBurst(239, 416, "#c2f2ff", 16, 85);
        showToast("Picked up a crystal-clear Ice Block! It bends light cleanly.", "success");
      } else {
        showToast("An empty insulated crate. Still faintly chilly.", "info");
      }
      return;
    }

    if (hotspot.id === "prismStand") {
      if (!f.steamPlugged) {
        window.AtticAudio.wrong();
        showToast("Too much hot steam billowing across the loft! Plug the steam pipe first.", "error");
        logTrace("BLOCKED: steam cloud active", "warn");
        return;
      }
      if (f.waxMelted) {
        showToast("The Ice Block focuses moonlight into a crisp beam melting the box seal.", "info");
        return;
      }
      if (eq === "ice") {
        consumeItem("ice");
        f.waxMelted = true;
        window.AtticAudio.iceBeam();
        spawnBurst(249, 184, "#a6f0ff", 20, 110);
        spawnBurst(412, 214, "#e85d4f", 22, 110);
        showToast("BRILLIANT! The Ice Block focuses moonlight and melts the red wax seal!", "success", 4.2);
        logTrace("SOLVED: ice -> prismStand", "good");
        updateHud();
        return;
      }
      if (eq) {
        window.AtticAudio.wrong();
        showToast(funnyWrongUse(hotspot, eq), "error");
        logTrace(`NOPE: ${eq} on prismStand`, "warn");
        return;
      }
      showToast("A moonlight beam hits this empty lens stand. Something clear belongs here!", "info");
      return;
    }

    if (hotspot.id === "waxBox") {
      if (!f.waxMelted) {
        showToast("Sealed shut with thick red wax. Too tough for bare hands!", "info");
        return;
      }
      if (!f.forkTaken) {
        f.forkTaken = true;
        addItem("fork");
        spawnBurst(412, 198, "#e6eef5", 16, 85);
        showToast("Picked up a gleaming Dinner Fork! Wait... why was this locked away?", "success");
      } else {
        showToast("An empty music box dripping warm red wax.", "info");
      }
      return;
    }

    if (hotspot.id === "chimeBell") {
      if (f.catAwake) {
        window.AtticAudio.chimeFork();
        showToast("It rings softly. Mr. Whiskers glares from the armchair.", "info");
        return;
      }
      if (eq === "fork") {
        consumeItem("fork");
        f.catAwake = true;
        f.coinFound = true;
        window.AtticAudio.chimeFork();
        setTimeout(() => window.AtticAudio.catMeow(), 260);
        spawnBurst(522, 360, "#ffe484", 22, 125);
        spawnBurst(394, 446, "#f0a960", 16, 95);
        showToast("DINGGG! The Fork rings like a tuning fork — waking the Cat and exposing a hatch!", "success", 4.4);
        logTrace("SOLVED: fork -> chimeBell", "good");
        updateHud();
        return;
      }
      if (eq) {
        window.AtticAudio.wrong();
        showToast(funnyWrongUse(hotspot, eq), "error");
        logTrace(`NOPE: ${eq} on chimeBell`, "warn");
        return;
      }
      showToast("A delicate chime bell. Bare hands just thud — it needs a metallic tap!", "info");
      return;
    }

    if (hotspot.id === "cat") {
      if (eq) {
        window.AtticAudio.wrong();
        showToast("Brr, Mr. Whiskers refuses to move. Maybe a loud clear chime will wake him.", "error");
        logTrace(`NOPE: ${eq} on cat`, "warn");
        return;
      }
      showToast("Mr. Whiskers is dead asleep on the braided rug. He won't budge.", "info");
      return;
    }

    if (hotspot.id === "floorHatch") {
      if (!f.coinTaken) {
        f.coinTaken = true;
        addItem("coin");
        spawnBurst(393, 448, "#f0a868", 16, 90);
        showToast("Picked up a heavy Copper Coin hidden under the rug!", "success");
      } else {
        showToast("The secret hatch is empty now.", "info");
      }
      return;
    }

    if (hotspot.id === "fuseBox") {
      if (f.powerRestored) {
        showToast("Your makeshift Copper Coin fuse is humming with green power!", "info");
        return;
      }
      if (eq === "coin") {
        consumeItem("coin");
        f.powerRestored = true;
        f.skylightOpen = true;
        window.AtticAudio.coinSpark();
        setTimeout(() => window.AtticAudio.hatchOpen(), 380);
        spawnBurst(761, 194, "#69cf7c", 26, 135);
        spawnBurst(548, 115, "#f7d46c", 24, 120);
        showToast("ZAP! The Copper Coin bridges the blown fuse — the Vault Skylight slides open!", "success", 4.6);
        logTrace("SOLVED: coin -> fuseBox", "good");
        logTrace("EVENT -> SKYLIGHT_OPEN", "good");
        updateHud();
        return;
      }
      if (eq) {
        window.AtticAudio.wrong();
        showToast(funnyWrongUse(hotspot, eq), "error");
        logTrace(`NOPE: ${eq} on fuseBox`, "warn");
        return;
      }
      showToast("A blown glass fuse leaves a gap between two brass contacts. Need something conductive!", "info");
      return;
    }

    if (hotspot.id === "skylight") {
      if (f.skylightOpen) {
        triggerVictory();
      } else {
        showToast("The motorized brass skylight hatch is sealed tight. Power is out!", "info");
      }
      return;
    }

    // Phase 7 Environmental Interactions
    if (hotspot.id === "lockedDoor") {
      if (f.doorOpen) {
        showToast("The brass closet is unlocked — neat blueprints tucked inside.", "info");
        return;
      }
      if (eq === "key") {
        consumeItem("key");
        f.doorOpen = true;
        window.AtticAudio.hatchOpen();
        spawnBurst(875, 342, "#f0c75e", 20, 110);
        showToast("CLICK! The Brass Key unlocked the riveted closet door!", "success", 3.8);
        logTrace("INTERACT: key -> lockedDoor", "good");
        updateHud();
        return;
      }
      if (eq) {
        window.AtticAudio.wrong();
        showToast(funnyWrongUse(hotspot, eq), "error");
        logTrace(`NOPE: ${eq} on lockedDoor`, "warn");
        return;
      }
      showToast("A locked brass closet door. Looks like it needs a Brass Key.", "info");
      return;
    }

    if (hotspot.id === "brokenMachine") {
      if (f.machineFixed) {
        showToast("The Clockwork Generator is humming smoothly!", "info");
        return;
      }
      if (eq === "gear" && !f.machineGear) {
        consumeItem("gear");
        f.machineGear = true;
        f.machineFixed = f.machineGear && f.machineBattery;
        window.AtticAudio.coinSpark();
        spawnBurst(666, 198, "#e3b454", 18, 105);
        showToast(
          f.machineFixed
            ? "WHIRR! Gear + Battery installed — the Clockwork Machine roars back to life!"
            : "Clockwork Gear snapped in! Now it just needs an Old Battery.",
          "success",
          4.0
        );
        logTrace(f.machineFixed ? "SOLVED: machineFixed" : "PART: gear -> brokenMachine", "good");
        updateHud();
        return;
      }
      if (eq === "battery" && !f.machineBattery) {
        consumeItem("battery");
        f.machineBattery = true;
        f.machineFixed = f.machineGear && f.machineBattery;
        window.AtticAudio.coinSpark();
        spawnBurst(695, 194, "#69cf7c", 18, 105);
        showToast(
          f.machineFixed
            ? "WHIRR! Battery + Gear installed — the Clockwork Machine roars back to life!"
            : "Old Battery slotted in! Now it just needs a Clockwork Gear.",
          "success",
          4.0
        );
        logTrace(f.machineFixed ? "SOLVED: machineFixed" : "PART: battery -> brokenMachine", "good");
        updateHud();
        return;
      }
      if (eq) {
        window.AtticAudio.wrong();
        showToast(funnyWrongUse(hotspot, eq), "error");
        logTrace(`NOPE: ${eq} on brokenMachine`, "warn");
        return;
      }
      showToast(
        !f.machineGear && !f.machineBattery
          ? "A broken machine missing a Clockwork Gear and an Old Battery."
          : !f.machineGear
            ? "Almost fixed — it needs a Clockwork Gear."
            : "Almost fixed — it needs an Old Battery.",
        "info"
      );
      return;
    }

    if (hotspot.id === "blockedPassage") {
      if (f.passageOpen) {
        showToast("The barricaded vent passage is hauled wide open!", "info");
        return;
      }
      if (eq === "rope") {
        f.passageOpen = true;
        window.AtticAudio.hatchOpen();
        spawnBurst(314, 432, "#d9a96c", 20, 110);
        showToast("HEAVE! Barricade cleared — and you kept the Climbing Rope for distant levers!", "success", 4.0);
        logTrace("SOLVED: rope -> blockedPassage (kept)", "good");
        updateHud();
        return;
      }
      if (eq) {
        window.AtticAudio.wrong();
        showToast(funnyWrongUse(hotspot, eq), "error");
        logTrace(`NOPE: ${eq} on blockedPassage`, "warn");
        return;
      }
      showToast("A wooden barricade blocks this narrow passage. A sturdy Rope could yank it free!", "info");
      return;
    }

    if (hotspot.id === "wallSwitch") {
      if (eq === "rope") {
        f.switchOn = !f.switchOn;
        ropeEffect = {
          x1: state.player.x + state.player.w / 2,
          y1: state.player.y + 28,
          x2: 466,
          y2: 360,
          timer: 0.48,
        };
        window.AtticAudio.hatchOpen();
        spawnBurst(466, 360, f.switchOn ? "#ffe47a" : "#d9a96c", 22, 120);
        showToast(
          f.switchOn
            ? "YOINK! You lassoed the distant lever with the Climbing Rope — string lights ON!"
            : "YOINK! Rope pulled the lever back OFF!",
          "success",
          4.0
        );
        logTrace(`ROPE_PULL -> wallSwitch ${f.switchOn ? "ON" : "OFF"}`, "good");
        updateHud();
        return;
      }
      if (eq === "stone" && !f.switchOn) {
        consumeItem("stone");
        f.switchOn = true;
        window.AtticAudio.chimeFork();
        spawnBurst(466, 360, "#ffe47a", 20, 115);
        showToast("CLUNK! Nice toss — the Smooth Stone flipped the switch and lit the string lights!", "success", 4.0);
        logTrace("SWITCH: stone -> wallSwitch ON", "good");
        updateHud();
        return;
      }
      f.switchOn = !f.switchOn;
      window.AtticAudio.equip();
      spawnBurst(466, 360, f.switchOn ? "#ffe47a" : "#8a9299", 12, 80);
      showToast(f.switchOn ? "Click! Overhead string lights glow warmly across the attic." : "Click! String lights switched off.", "info");
      logTrace(`SWITCH -> ${f.switchOn ? "ON" : "OFF"}`, "info");
      updateHud();
    }
  }

  function giveHint() {
    if (state.mode !== "PLAYING") return;
    window.AtticAudio.unlock();
    state.hintsUsed++;
    const f = state.flags;
    let msg = "";
    if (!f.duckTaken) msg = "Hint: Check the leaky bucket on the far left for something squeaky.";
    else if (!f.steamPlugged) msg = "Hint: Equip the Rubber Duck and use it on the hissing Steam Pipe!";
    else if (!f.iceTaken) msg = "Hint: Grab the clear Ice Block from the Cold Crate on the ground floor.";
    else if (!f.waxMelted) msg = "Hint: Climb the ladder and place the Ice Block on the Sunbeam Stand.";
    else if (!f.forkTaken) msg = "Hint: Open the melted Waxed Box on the upper loft.";
    else if (!f.catAwake) msg = "Hint: Use the Dinner Fork like a tuning fork on the Chime Bell!";
    else if (!f.coinTaken) msg = "Hint: Grab the Copper Coin from the Floor Hatch under the rug.";
    else if (!f.powerRestored) msg = "Hint: Jam the Copper Coin into the Blown Fuse Box on the upper right!";
    else msg = "Hint: Step up to the open Vault Skylight Hatch and press E to escape!";
    showToast(msg, "hint", 5.0);
    logTrace(`HINT #${state.hintsUsed} displayed`, "info");
  }

  function triggerVictory() {
    state.mode = "VICTORY";
    state.player.anim = "VICTORY";
    window.AtticAudio.victory();
    spawnBurst(548, 115, "#f7d46c", 36, 170);
    spawnBurst(548, 115, "#57c7b6", 26, 150);
    document.getElementById("win-time").textContent = formatTime(state.elapsed);
    document.getElementById("win-moves").textContent = String(state.moves);
    document.getElementById("win-hints").textContent = String(state.hintsUsed);
    document.getElementById("win-solved").textContent = `${countSolved()} / ${TOTAL_PUZZLES}`;
    victoryOverlay.classList.remove("hidden");
    logTrace("VICTORY: Escaped Attic!", "good");
  }

  function resetGame(startImmediately = true) {
    state = createInitialState();
    particles = [];
    floatingTexts = [];
    ropeEffect = null;
    shakeTimer = 0;
    flashAlpha = 0;
    prevSolvedCount = 0;
    toastTimer = 0;
    bannerTimer = 0;
    speechToast.className = "speech-toast hidden";
    if (solvedBanner) solvedBanner.classList.add("hidden");
    victoryOverlay.classList.add("hidden");
    if (startImmediately) {
      state.mode = "PLAYING";
      titleOverlay.classList.add("hidden");
      canvas.focus();
      logTrace("SESSION START", "info");
      showToast("Find odd objects and use them in unexpected places to open the skylight!", "info", 4.0);
    } else {
      state.mode = "TITLE";
      titleOverlay.classList.remove("hidden");
    }
    renderInventory();
    updateHud();
  }

  function updateHud() {
    const solvedNow = countSolved();
    hudProgressEl.textContent = `${solvedNow} / ${TOTAL_PUZZLES}`;
    hudMovesEl.textContent = String(state.moves);
    hudTimeEl.textContent = formatTime(state.elapsed);

    // Phase 9: Celebrate every newly solved puzzle with banner, floating text, shake & flash!
    if (state.mode === "PLAYING" && solvedNow > prevSolvedCount) {
      showSolvedBanner(`PUZZLE SOLVED! • ${solvedNow} / ${TOTAL_PUZZLES}`);
      spawnFloatingText(lastInteractPos.x, lastInteractPos.y - 6, "★ PUZZLE SOLVED!", "#ffe47a");
      triggerShake(5, 0.24);
      flashAlpha = 0.24;
    }
    prevSolvedCount = solvedNow;

    const p = state.player;
    tracePosEl.textContent = `(${Math.round(p.x)}, ${Math.round(p.y)})`;
    traceZoneEl.textContent = p.zone;
    traceAnimEl.textContent = p.anim;
    traceCollisionEl.textContent = state.activeHotspotId ? state.activeHotspotId.toUpperCase() : "NONE";
    if (state.selectedItem) {
      const slotNum = state.inventory.indexOf(state.selectedItem) + 1;
      traceEquippedEl.textContent = `[${slotNum}] ${state.selectedItem.toUpperCase()}`;
    } else {
      traceEquippedEl.textContent = "HANDS";
    }

    const active = HOTSPOTS.find((h) => h.id === state.activeHotspotId);
    if (active) {
      targetHintEl.textContent = canUseSelectedOn(active)
        ? `Ready: Use ${ITEMS[state.selectedItem].name}`
        : active.label;
    } else {
      targetHintEl.textContent = p.zone === "LADDER" ? "Climbing ladder" : "Explore the attic";
    }

    for (const pill of flagPills) {
      const key = pill.dataset.flag;
      if (state.flags[key]) pill.classList.add("on");
      else pill.classList.remove("on");
    }
  }

  /** Click-to-move helper converts screen coords to logical 960x540 */
  function canvasPoint(evt) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    return {
      x: (evt.clientX - rect.left) * scaleX,
      y: (evt.clientY - rect.top) * scaleY,
    };
  }

  canvas.addEventListener("pointerdown", (evt) => {
    if (state.mode !== "PLAYING") return;
    window.AtticAudio.unlock();
    const pt = canvasPoint(evt);

    // Check if clicking directly on a hotspot
    let clickedSpot = null;
    for (const h of HOTSPOTS) {
      if (!isHotspotAvailable(h)) continue;
      if (pt.x >= h.x - 10 && pt.x <= h.x + h.w + 10 && pt.y >= h.y - 14 && pt.y <= h.y + h.h + 10) {
        clickedSpot = h;
        break;
      }
    }

    if (clickedSpot) {
      // Phase 8: Allow distant rope-pull on the wallSwitch from anywhere in the attic!
      if (clickedSpot.id === "wallSwitch" && state.selectedItem === "rope") {
        interactWith(clickedSpot);
        return;
      }
      // If already right next to it, interact immediately!
      if (state.activeHotspotId === clickedSpot.id) {
        interactWith(clickedSpot);
        return;
      }
      state.walkTarget = {
        x: clickedSpot.x + clickedSpot.w / 2 - PLAYER_W / 2,
        floor: clickedSpot.floor,
        hotspotId: clickedSpot.id,
      };
    } else {
      const floor = pt.y < 300 ? "LOFT" : "GROUND";
      state.walkTarget = {
        x: Math.max(36, Math.min(924 - PLAYER_W, pt.x - PLAYER_W / 2)),
        floor,
        hotspotId: null,
      };
    }
  });

  // Keyboard controls
  window.addEventListener("keydown", (evt) => {
    const k = evt.key.toLowerCase();
    keys[k] = true;

    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "tab"].includes(k)) {
      evt.preventDefault();
    }

    if (k === "tab") {
      toggleTracer();
      return;
    }
    if (k === "b") {
      toggleHitboxes();
      return;
    }
    if (k === "m") {
      toggleSound();
      return;
    }
    if (k === "h") {
      giveHint();
      return;
    }
    if (k === "r" && state.mode !== "TITLE") {
      resetGame(true);
      return;
    }

    if (state.mode !== "PLAYING") {
      if (k === "enter" || k === " ") resetGame(true);
      return;
    }

    // Cancel auto-walk if player uses movement keys
    if (["a", "d", "w", "s", "arrowleft", "arrowright", "arrowup", "arrowdown"].includes(k)) {
      state.walkTarget = null;
    }

    if (k === "e" || k === " ") {
      const active = detectHotspot();
      if (active) interactWith(active);
    }

    if (k === "escape" || k === "0") {
      deselectItem();
      return;
    }
    if (k === "q" || k === "[") {
      cycleItem(-1);
      return;
    }
    if (k === "]") {
      cycleItem(1);
      return;
    }

    const num = parseInt(k, 10);
    if (num >= 1 && num <= MAX_SLOTS) {
      const itemId = state.inventory[num - 1];
      if (itemId) selectItem(itemId);
    }
  });

  // Mouse wheel switches smoothly between collected inventory items
  const onWheelCycle = (evt) => {
    if (state.mode !== "PLAYING" || !state.inventory.length) return;
    evt.preventDefault();
    cycleItem(evt.deltaY > 0 ? 1 : -1);
  };
  canvas.addEventListener("wheel", onWheelCycle, { passive: false });
  invSlotsEl.addEventListener("wheel", onWheelCycle, { passive: false });
  if (btnDeselect) btnDeselect.addEventListener("click", deselectItem);

  window.addEventListener("keyup", (evt) => {
    keys[evt.key.toLowerCase()] = false;
  });

  function toggleHitboxes() {
    showHitboxes = !showHitboxes;
    btnHitboxes.classList.toggle("active", showHitboxes);
    btnHitboxes.setAttribute("aria-pressed", String(showHitboxes));
    logTrace(`HITBOXES -> ${showHitboxes ? "ON" : "OFF"}`, "info");
  }

  function toggleTracer() {
    const hidden = stageGrid.classList.toggle("tracer-hidden");
    btnTracer.classList.toggle("active", !hidden);
    btnTracer.setAttribute("aria-pressed", String(!hidden));
  }

  function toggleSound() {
    const next = !window.AtticAudio.isEnabled();
    window.AtticAudio.setEnabled(next);
    btnSound.classList.toggle("active", next);
    btnSound.setAttribute("aria-pressed", String(next));
  }

  btnPlay.addEventListener("click", () => {
    window.AtticAudio.unlock();
    resetGame(true);
  });
  btnReplay.addEventListener("click", () => resetGame(true));
  btnHint.addEventListener("click", giveHint);
  btnHitboxes.addEventListener("click", toggleHitboxes);
  btnTracer.addEventListener("click", toggleTracer);
  btnSound.addEventListener("click", toggleSound);
  btnReset.addEventListener("click", () => resetGame(true));

  /** Update movement, ladder climbing, auto-navigation & sprite collisions */
  function updatePlayer(dt) {
    const p = state.player;
    p.vx = 0;
    p.vy = 0;

    let moveX = 0;
    let moveY = 0;

    if (keys["a"] || keys["arrowleft"]) moveX -= 1;
    if (keys["d"] || keys["arrowright"]) moveX += 1;
    if (keys["w"] || keys["arrowup"]) moveY -= 1;
    if (keys["s"] || keys["arrowdown"]) moveY += 1;

    // Auto-walk state machine (for smooth click-to-move)
    if (moveX === 0 && moveY === 0 && state.walkTarget) {
      const wt = state.walkTarget;
      const curFloor = p.y + p.h <= LOFT_Y + 26 ? "LOFT" : "GROUND";
      const onLadderX = p.x + p.w / 2 >= LADDER_X_MIN && p.x + p.w / 2 <= LADDER_X_MAX;

      if (curFloor !== wt.floor) {
        // Walk to ladder center first
        const targetLX = LADDER_CENTER_X - p.w / 2;
        if (!onLadderX && Math.abs(p.x - targetLX) > 6) {
          moveX = Math.sign(targetLX - p.x);
        } else {
          p.x = targetLX;
          moveY = wt.floor === "LOFT" ? -1 : 1;
        }
      } else {
        const dx = wt.x - p.x;
        if (Math.abs(dx) > 7) {
          moveX = Math.sign(dx);
        } else {
          const spotId = wt.hotspotId;
          state.walkTarget = null;
          if (spotId) {
            const h = HOTSPOTS.find((item) => item.id === spotId);
            if (h) interactWith(h);
          }
        }
      }
    }

    const pcx = p.x + p.w / 2;
    const onLadderX = pcx >= LADDER_X_MIN && pcx <= LADDER_X_MAX;
    const feetY = p.y + p.h;

    if (moveY !== 0 && onLadderX) {
      // Climb vertically along ladder
      p.zone = "LADDER";
      p.x += (LADDER_CENTER_X - p.w / 2 - p.x) * Math.min(1, dt * 14);
      p.vy = moveY * CLIMB_SPEED;
      p.y += p.vy * dt;
      if (p.y + p.h <= LOFT_Y) {
        p.y = LOFT_Y - p.h;
        p.zone = "UPPER_LOFT";
      } else if (p.y + p.h >= GROUND_Y) {
        p.y = GROUND_Y - p.h;
        p.zone = "GROUND_FLOOR";
      }
    } else if (moveX !== 0) {
      // Snap off ladder to nearest floor if moving horizontally
      if (p.zone === "LADDER") {
        if (feetY < (LOFT_Y + GROUND_Y) / 2) {
          p.y = LOFT_Y - p.h;
          p.zone = "UPPER_LOFT";
        } else {
          p.y = GROUND_Y - p.h;
          p.zone = "GROUND_FLOOR";
        }
      }
      p.vx = moveX * MOVE_SPEED;
      p.facing = moveX > 0 ? 1 : -1;
      p.x += p.vx * dt;
    }

    // Clamp to room / loft solid colliders & report boundary hits
    const prevWallHit = p.wallHit || null;
    p.wallHit = null;
    if (p.zone === "UPPER_LOFT") {
      const minX = 158;
      const maxX = 832 - p.w;
      if (p.x <= minX) {
        p.x = minX;
        if (moveX < 0) p.wallHit = "LEFT";
      } else if (p.x >= maxX) {
        p.x = maxX;
        if (moveX > 0) p.wallHit = "RIGHT";
      }
      p.y = LOFT_Y - p.h;
    } else if (p.zone === "GROUND_FLOOR") {
      const minX = 32;
      const maxX = 928 - p.w;
      if (p.x <= minX) {
        p.x = minX;
        if (moveX < 0) p.wallHit = "LEFT";
      } else if (p.x >= maxX) {
        p.x = maxX;
        if (moveX > 0) p.wallHit = "RIGHT";
      }
      p.y = GROUND_Y - p.h;
    }
    if (p.wallHit && p.wallHit !== prevWallHit) {
      const edgeName = p.zone === "UPPER_LOFT" ? `LOFT_${p.wallHit}_EDGE` : `${p.wallHit}_WALL`;
      logTrace(`BOUNDARY -> ${edgeName}`, "info");
      spawnBurst(p.wallHit === "LEFT" ? p.x : p.x + p.w, p.y + p.h - 10, "#e8c484", 5, 45);
    }

    // Decay interact animation timer
    if (p.interactTimer > 0) {
      p.interactTimer = Math.max(0, p.interactTimer - dt);
    }

    // Animation state label for HUD tracer
    if (state.mode === "VICTORY") p.anim = "VICTORY";
    else if (p.interactTimer > 0) p.anim = "INTERACT";
    else if (p.zone === "LADDER") p.anim = Math.abs(p.vy) > 5 ? "CLIMB" : "HOLD";
    else if (Math.abs(p.vx) > 8) p.anim = "WALK";
    else p.anim = "IDLE";

    // Subtle footstep / climb foley + walking dust puffs
    stepCooldown -= dt;
    if ((p.anim === "WALK" || p.anim === "CLIMB") && stepCooldown <= 0) {
      if (p.anim === "WALK") {
        window.AtticAudio.step();
        particles.push({
          x: p.x + p.w / 2 - p.facing * 8,
          y: p.y + p.h - 2,
          vx: -p.facing * (14 + Math.random() * 14),
          vy: -12 - Math.random() * 10,
          life: 0.32,
          maxLife: 0.32,
          r: 2.2 + Math.random() * 1.6,
          color: "rgba(218, 192, 152, 0.55)",
        });
      } else {
        window.AtticAudio.climb();
      }
      stepCooldown = 0.28;
    }

    // Update overlapping hotspot collision
    const prev = state.activeHotspotId;
    const hit = detectHotspot();
    state.activeHotspotId = hit ? hit.id : null;
    if (prev !== state.activeHotspotId && hit) {
      logTrace(`COLLIDE -> ${hit.id}`, "");
    }
  }

  function updateParticles(dt) {
    // Update ambient dust motes
    for (const d of dustMotes) {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.x < 0) d.x = CANVAS_W;
      if (d.x > CANVAS_W) d.x = 0;
      if (d.y < 0) d.y = GROUND_Y - 30;
      if (d.y > GROUND_Y - 30) d.y = 0;
    }

    // Water drip from overhead pipe into bucket
    if (Math.random() < dt * 2.2) {
      particles.push({
        x: 107,
        y: 314,
        vx: 0,
        vy: 140,
        life: 0.72,
        maxLife: 0.72,
        r: 2.2,
        color: "#7dd3f5",
      });
    }

    // Hissing steam from valve when not plugged
    if (!state.flags.steamPlugged && Math.random() < dt * 12) {
      particles.push({
        x: 705 + (Math.random() - 0.5) * 14,
        y: 382,
        vx: -18 + Math.random() * 36,
        vy: -55 - Math.random() * 45,
        life: 0.9,
        maxLife: 0.9,
        r: 5 + Math.random() * 6,
        color: "rgba(235,240,245,0.6)",
      });
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }
  }

  function renderHitboxes() {
    ctx.save();
    ctx.lineWidth = 1.5;
    ctx.font = "9px monospace";
    // Solid colliders (red)
    for (const s of SOLID_COLLIDERS) {
      ctx.strokeStyle = "rgba(223, 99, 82, 0.75)";
      ctx.strokeRect(s.x, s.y, s.w, s.h);
    }
    // Ladder trigger zone (blue)
    ctx.strokeStyle = "rgba(100, 180, 255, 0.85)";
    ctx.strokeRect(LADDER_X_MIN, LOFT_Y, LADDER_X_MAX - LADDER_X_MIN, GROUND_Y - LOFT_Y);
    // Hotspots (gold/teal)
    for (const h of HOTSPOTS) {
      if (!isHotspotAvailable(h)) continue;
      ctx.strokeStyle = state.activeHotspotId === h.id ? "#57c7b6" : "rgba(240, 184, 76, 0.75)";
      ctx.strokeRect(h.x, h.y, h.w, h.h);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fillText(h.id, h.x + 2, h.y - 3);
    }
    // Player AABB (green)
    ctx.strokeStyle = "#69cf7c";
    ctx.strokeRect(state.player.x, state.player.y, state.player.w, state.player.h);
    ctx.restore();
  }

  function render(t) {
    ctx.save();
    if (shakeTimer > 0) {
      const mag = shakeStrength * (shakeTimer / 0.24);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }
    ctx.clearRect(-12, -12, CANVAS_W + 24, CANVAS_H + 24);
    window.AtticSprites.drawAtticBackground(ctx, state, t);
    window.AtticSprites.drawProps(ctx, state, t, state.activeHotspotId);

    // Ambient dust motes
    ctx.fillStyle = "#fff3cc";
    for (const d of dustMotes) {
      ctx.globalAlpha = d.a;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Player sprite
    window.AtticSprites.drawPlayer(ctx, state.player, state.selectedItem, t);

    // Animated rope-lasso pull effect for distant lever interactions
    if (ropeEffect && ropeEffect.timer > 0) {
      const alpha = Math.min(1, ropeEffect.timer / 0.25);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#d9a96c";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(ropeEffect.x1, ropeEffect.y1);
      ctx.quadraticCurveTo(
        (ropeEffect.x1 + ropeEffect.x2) / 2,
        Math.min(ropeEffect.y1, ropeEffect.y2) - 24 * (ropeEffect.timer / 0.48),
        ropeEffect.x2,
        ropeEffect.y2
      );
      ctx.stroke();
      ctx.strokeStyle = "#f7d46c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ropeEffect.x2, ropeEffect.y2, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Particles
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Active hotspot prompt badge
    if (state.mode === "PLAYING" && state.activeHotspotId) {
      const h = HOTSPOTS.find((item) => item.id === state.activeHotspotId);
      if (h) window.AtticSprites.drawHotspotBadge(ctx, h, state.selectedItem, canUseSelectedOn(h));
    }

    // Phase 9: Animated in-world floating text popups ("★ PUZZLE SOLVED!", "+ KEY", etc.)
    for (const ft of floatingTexts) {
      const progress = 1 - ft.life / ft.maxLife;
      const pop = progress < 0.16 ? 0.7 + (progress / 0.16) * 0.42 : Math.max(1, 1.12 - (progress - 0.16) * 0.25);
      const alpha = progress > 0.7 ? (1 - progress) / 0.3 : 1;
      ctx.save();
      ctx.translate(ft.x, ft.y);
      ctx.scale(pop, pop);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.font = "bold 14px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(18, 12, 8, 0.9)";
      ctx.strokeText(ft.text, 0, 0);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, 0, 0);
      ctx.restore();
    }

    if (showHitboxes) renderHitboxes();

    // Subtle celebratory golden flash pulse
    if (flashAlpha > 0.005) {
      ctx.fillStyle = `rgba(255, 224, 130, ${flashAlpha})`;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    ctx.restore();
  }

  function loop(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (dt > 0) {
      fpsSamples.push(1 / dt);
      if (fpsSamples.length > 20) fpsSamples.shift();
    }

    if (state.mode === "PLAYING") {
      state.elapsed += dt;
      updatePlayer(dt);
    }

    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0) speechToast.classList.add("hidden");
    }

    if (ropeEffect) {
      ropeEffect.timer -= dt;
      if (ropeEffect.timer <= 0) ropeEffect = null;
    }

    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
    if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 0.9);
    if (bannerTimer > 0) {
      bannerTimer -= dt;
      if (bannerTimer <= 0 && solvedBanner) solvedBanner.classList.add("hidden");
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.y -= 28 * dt;
      ft.life -= dt;
      if (ft.life <= 0) floatingTexts.splice(i, 1);
    }

    updateParticles(dt);
    render(now / 1000);
    updateHud();

    if (fpsSamples.length && Math.floor(now / 250) !== Math.floor((now - dt * 1000) / 250)) {
      const avg = Math.round(fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length);
      traceFpsEl.textContent = `${avg} FPS`;
    }

    requestAnimationFrame(loop);
  }

  // Boot live animated scene behind title card
  renderInventory();
  updateHud();
  logTrace("ENGINE READY", "info");
  requestAnimationFrame(loop);
})();
