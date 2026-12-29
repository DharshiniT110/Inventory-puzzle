/**
 * sprites.js — Procedural 2D sprites, attic backdrop, props & inventory icons
 * Logical canvas space: 960 x 540
 */
(function () {
  "use strict";

  function roundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /** Draw a small collectible icon for both canvas and inventory slots */
  function drawItemIcon(ctx, itemId, cx, cy, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    switch (itemId) {
      case "duck": {
        // Rubber duck
        ctx.fillStyle = "#f7ca3e";
        ctx.strokeStyle = "#8a620f";
        ctx.lineWidth = 1.6;
        // Body
        ctx.beginPath();
        ctx.ellipse(-1, 5, 11, 7, -0.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Wing
        ctx.fillStyle = "#e6ae1e";
        ctx.beginPath();
        ctx.ellipse(-3, 5, 5.5, 3, -0.25, 0, Math.PI * 2);
        ctx.fill();
        // Head
        ctx.fillStyle = "#f9d655";
        ctx.beginPath();
        ctx.arc(5, -3, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Beak
        ctx.fillStyle = "#eb7a25";
        ctx.beginPath();
        ctx.ellipse(11.5, -2.5, 4, 2.2, 0.1, 0, Math.PI * 2);
        ctx.fill();
        // Eye
        ctx.fillStyle = "#1d140a";
        ctx.beginPath();
        ctx.arc(6.8, -4.4, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(7.2, -4.9, 0.45, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case "ice": {
        // Translucent Ice Block
        ctx.fillStyle = "#95e2f7";
        ctx.strokeStyle = "#3f8fb0";
        ctx.lineWidth = 1.6;
        roundedRect(ctx, -10, -9, 20, 19, 4);
        ctx.fill();
        ctx.stroke();
        // Top gleam facet
        ctx.fillStyle = "#d9f7ff";
        roundedRect(ctx, -7, -6, 14, 6, 2);
        ctx.fill();
        // Diagonal glint
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, 5);
        ctx.lineTo(1, -2);
        ctx.stroke();
        break;
      }

      case "fork": {
        // Shiny Brass/Silver Dinner Fork
        ctx.rotate(-0.55);
        ctx.fillStyle = "#d8e0e6";
        ctx.strokeStyle = "#56636e";
        ctx.lineWidth = 1.2;
        // Handle
        roundedRect(ctx, -2, -2, 4, 16, 2);
        ctx.fill();
        ctx.stroke();
        // Neck
        ctx.beginPath();
        ctx.moveTo(-4, -5);
        ctx.lineTo(4, -5);
        ctx.lineTo(2, -1);
        ctx.lineTo(-2, -1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Tines
        for (const tx of [-3.6, -1.2, 1.2, 3.6]) {
          ctx.fillRect(tx - 0.8, -13, 1.6, 8.5);
          ctx.strokeRect(tx - 0.8, -13, 1.6, 8.5);
        }
        break;
      }

      case "coin": {
        // Copper Coin
        ctx.fillStyle = "#d97a3a";
        ctx.strokeStyle = "#6e3210";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Inner rim
        ctx.strokeStyle = "#f7bd83";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 6.8, 0, Math.PI * 2);
        ctx.stroke();
        // Star/bolt emblem
        ctx.fillStyle = "#ffe0b8";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("₵", 0, 0.5);
        break;
      }

      case "key": {
        // Ornate Brass Key
        ctx.rotate(-0.45);
        ctx.fillStyle = "#e8bd54";
        ctx.strokeStyle = "#7a5314";
        ctx.lineWidth = 1.5;
        // Bow (ring)
        ctx.beginPath();
        ctx.arc(-6, 0, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#291d12";
        ctx.beginPath();
        ctx.arc(-6, 0, 2.2, 0, Math.PI * 2);
        ctx.fill();
        // Shaft & teeth
        ctx.fillStyle = "#e8bd54";
        ctx.fillRect(-1, -1.8, 13, 3.6);
        ctx.strokeRect(-1, -1.8, 13, 3.6);
        ctx.fillRect(6, 1.8, 2.5, 4);
        ctx.fillRect(10, 1.8, 2.5, 3.2);
        break;
      }

      case "rope": {
        // Coiled Climbing Rope
        ctx.strokeStyle = "#c99b63";
        ctx.lineWidth = 3.2;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.ellipse(0, 4 - i * 4, 9.5 - i * 1.2, 3.6, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = "#6e4b23";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(8, 2);
        ctx.quadraticCurveTo(13, -4, 9, -9);
        ctx.stroke();
        break;
      }

      case "gear": {
        // Clockwork Brass Gear
        ctx.fillStyle = "#d9a248";
        ctx.strokeStyle = "#6b4714";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = (i * Math.PI) / 8;
          const r = i % 2 === 0 ? 10 : 7.4;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#261c12";
        ctx.beginPath();
        ctx.arc(0, 0, 3.4, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case "battery": {
        // Vintage Zinc Battery
        ctx.fillStyle = "#4d7c8a";
        ctx.strokeStyle = "#1f353b";
        ctx.lineWidth = 1.5;
        roundedRect(ctx, -7, -9, 14, 19, 2.5);
        ctx.fill();
        ctx.stroke();
        // Top positive cap
        ctx.fillStyle = "#d8b45c";
        ctx.fillRect(-3.5, -12, 7, 3.5);
        // Band & lightning bolt
        ctx.fillStyle = "#2a454d";
        ctx.fillRect(-6, -2, 12, 9);
        ctx.fillStyle = "#ffe47a";
        ctx.beginPath();
        ctx.moveTo(1, -6);
        ctx.lineTo(-3, 1);
        ctx.lineTo(0.5, 1);
        ctx.lineTo(-1, 6.5);
        ctx.lineTo(3.5, -0.5);
        ctx.lineTo(0, -0.5);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case "stone": {
        // Smooth River Stone
        ctx.fillStyle = "#8a9299";
        ctx.strokeStyle = "#444b52";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-9, 3);
        ctx.quadraticCurveTo(-10, -7, -1, -8);
        ctx.quadraticCurveTo(9, -8, 10, 1);
        ctx.quadraticCurveTo(9, 8, -1, 8);
        ctx.quadraticCurveTo(-8, 8, -9, 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Highlight facet
        ctx.fillStyle = "#b8c2cc";
        ctx.beginPath();
        ctx.ellipse(-2.5, -3.5, 4.5, 2.2, -0.25, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
    }

    ctx.restore();
  }

  /** Draw the static attic architecture: rafters, wallpaper, floorboards, loft, ladder */
  function drawAtticBackground(ctx, state, t) {
    // Deep cozy night roof backdrop
    const wallGrad = ctx.createLinearGradient(0, 0, 0, 540);
    wallGrad.addColorStop(0, "#241b16");
    wallGrad.addColorStop(0.55, "#33261d");
    wallGrad.addColorStop(1, "#221811");
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, 960, 540);

    // Subtle vertical wallpaper stripes
    ctx.fillStyle = "rgba(255, 224, 178, 0.025)";
    for (let x = 24; x < 960; x += 36) {
      ctx.fillRect(x, 0, 10, 480);
    }

    // Sloped attic roof beams left & right
    ctx.fillStyle = "#19120d";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(145, 0);
    ctx.lineTo(0, 155);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(960, 0);
    ctx.lineTo(815, 0);
    ctx.lineTo(960, 155);
    ctx.closePath();
    ctx.fill();

    // Solid outer stone & timber boundary walls (left x=0..28, right x=932..960)
    drawBoundaryWall(ctx, 0, 28, 468, "left");
    drawBoundaryWall(ctx, 932, 28, 468, "right");

    // Corner cobwebs for attic adventure atmosphere
    drawCobweb(ctx, 28, 128, 48, 1);
    drawCobweb(ctx, 932, 128, 48, -1);

    // Hanging adventure pennant bunting across ceiling
    drawBunting(ctx, 162, 798, 22, t);

    // Overhead warm string lights illuminated when the Wall Switch is ON!
    if (state.flags.switchOn) {
      ctx.save();
      ctx.strokeStyle = "rgba(90, 70, 50, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(158, 268);
      ctx.quadraticCurveTo(370, 294, 588, 268);
      ctx.stroke();
      for (let i = 1; i <= 7; i++) {
        const u = i / 8;
        const bx = 158 + (588 - 158) * u;
        const by = 268 + 4 * u * (1 - u) * 26;
        const glow = ctx.createRadialGradient(bx, by + 5, 2, bx, by + 5, 34);
        glow.addColorStop(0, "rgba(255, 226, 130, 0.65)");
        glow.addColorStop(1, "rgba(255, 200, 90, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(bx, by + 5, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff2b3";
        ctx.beginPath();
        ctx.arc(bx, by + 5, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Warm timber ceiling beams & diagonal braces
    ctx.fillStyle = "#4d3523";
    ctx.fillRect(0, 0, 960, 18);
    ctx.fillStyle = "#3a2719";
    ctx.fillRect(140, 0, 18, 480);
    ctx.fillRect(802, 0, 18, 480);
    // Diagonal timber braces at upper rafters
    ctx.strokeStyle = "#4d3523";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(149, 76);
    ctx.lineTo(212, 18);
    ctx.moveTo(811, 76);
    ctx.lineTo(748, 18);
    ctx.stroke();

    // Flickering warm wall sconces on ground floor
    drawWallSconce(ctx, 64, 326, t);
    drawWallSconce(ctx, 888, 326, t + 1.3);

    // Cozy adventure bookshelf with scrolls, books & potion flask (ground wall left-center)
    drawBookshelf(ctx, 178, 304);

    // Decorative background crates & coiled rope (ground right & loft far right)
    drawCrate(ctx, 742, 434, 34, 34);
    drawCrate(ctx, 774, 444, 24, 24);
    drawCoiledRope(ctx, 668, 463);

    // Brass Telescope on tripod by the moonlit loft window
    drawTelescope(ctx, 170, 220);

    // Round moonlit window on far left wall (feeds sun/moonbeam to prism stand)
    ctx.save();
    ctx.translate(105, 130);
    ctx.fillStyle = "#152538";
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.fill();
    // Glowing moon
    ctx.fillStyle = "#f9efc4";
    ctx.beginPath();
    ctx.arc(-8, -10, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#152538";
    ctx.beginPath();
    ctx.arc(0, -14, 14, 0, Math.PI * 2);
    ctx.fill();
    // Stars
    ctx.fillStyle = "#fff";
    ctx.fillRect(16, -18, 3, 3);
    ctx.fillRect(22, 8, 2, 2);
    ctx.fillRect(-26, 16, 2, 2);
    // Window frame crossbars
    ctx.strokeStyle = "#5c3f28";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-46, 0);
    ctx.lineTo(46, 0);
    ctx.moveTo(0, -46);
    ctx.lineTo(0, 46);
    ctx.stroke();
    ctx.restore();

    // Soft moonlight shaft angling onto the loft Prism Stand
    const beamAlpha = 0.08 + Math.sin(t * 1.4) * 0.015;
    const beamGrad = ctx.createLinearGradient(125, 130, 260, 232);
    beamGrad.addColorStop(0, `rgba(255, 245, 200, ${beamAlpha * 1.8})`);
    beamGrad.addColorStop(1, "rgba(255, 245, 200, 0.01)");
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(100, 88);
    ctx.lineTo(148, 120);
    ctx.lineTo(295, 245);
    ctx.lineTo(205, 245);
    ctx.closePath();
    ctx.fill();

    // Hanging warm brass lantern center-left
    const sway = Math.sin(t * 1.1) * 3;
    ctx.strokeStyle = "#2b1f15";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(475, 18);
    ctx.lineTo(475 + sway, 62);
    ctx.stroke();
    const lampX = 475 + sway;
    const lampGlow = ctx.createRadialGradient(lampX, 76, 6, lampX, 76, 175);
    lampGlow.addColorStop(0, "rgba(255, 206, 118, 0.25)");
    lampGlow.addColorStop(1, "rgba(255, 180, 90, 0)");
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(lampX, 76, 175, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5a4124";
    ctx.fillRect(lampX - 10, 62, 20, 6);
    ctx.fillStyle = "#ffdf8c";
    roundedRect(ctx, lampX - 8, 68, 16, 16, 3);
    ctx.fill();
    ctx.fillStyle = "#4b341c";
    ctx.fillRect(lampX - 12, 84, 24, 5);

    // Decorative background gears behind fuse wall
    drawGear(ctx, 735, 150, 26, 8, t * (state.flags.powerRestored ? 1.4 : 0), "#4a3828");
    drawGear(ctx, 772, 184, 18, 6, -t * (state.flags.powerRestored ? 2.0 : 0), "#5b442d");

    // Wooden Ground Floor
    const floorY = 468;
    const floorGrad = ctx.createLinearGradient(0, floorY, 0, 540);
    floorGrad.addColorStop(0, "#68472e");
    floorGrad.addColorStop(0.18, "#523722");
    floorGrad.addColorStop(1, "#2f1e12");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, floorY, 960, 540 - floorY);
    // Floor plank lines
    ctx.strokeStyle = "#3a2516";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(960, floorY);
    for (let x = 0; x < 960; x += 80) {
      ctx.moveTo(x, floorY);
      ctx.lineTo(x, 540);
    }
    ctx.stroke();

    // Baseboard trim
    ctx.fillStyle = "#3d291a";
    ctx.fillRect(0, floorY - 12, 960, 12);

    // Upper Wooden Loft Platform (y = 248, from x=150 to x=840)
    const loftY = 248;
    ctx.fillStyle = "rgba(0,0,0,0.32)";
    ctx.fillRect(150, loftY + 18, 690, 10);
    ctx.fillStyle = "#6c4a30";
    roundedRect(ctx, 150, loftY, 690, 22, 4);
    ctx.fill();
    ctx.fillStyle = "#8a6242";
    ctx.fillRect(152, loftY + 2, 686, 4);
    // Support posts under loft
    ctx.fillStyle = "#48301e";
    ctx.fillRect(162, loftY + 22, 16, floorY - (loftY + 22));
    ctx.fillRect(796, loftY + 22, 16, floorY - (loftY + 22));
    // Loft railing segments (open around ladder x=585..645)
    ctx.strokeStyle = "#523823";
    ctx.lineWidth = 5;
    ctx.beginPath();
    // Left rail
    ctx.moveTo(156, loftY - 30);
    ctx.lineTo(575, loftY - 30);
    // Right rail
    ctx.moveTo(655, loftY - 30);
    ctx.lineTo(834, loftY - 30);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (let rx = 180; rx < 575; rx += 42) {
      ctx.beginPath();
      ctx.moveTo(rx, loftY - 30);
      ctx.lineTo(rx, loftY);
      ctx.stroke();
    }
    for (let rx = 672; rx < 834; rx += 42) {
      ctx.beginPath();
      ctx.moveTo(rx, loftY - 30);
      ctx.lineTo(rx, loftY);
      ctx.stroke();
    }

    // Chalkboard clue note mounted on ground wall
    ctx.fillStyle = "#523722";
    roundedRect(ctx, 290, 310, 152, 74, 4);
    ctx.fill();
    ctx.fillStyle = "#22332c";
    ctx.fillRect(297, 317, 138, 60);
    ctx.fillStyle = "rgba(235, 247, 236, 0.72)";
    ctx.font = "10px monospace";
    ctx.textAlign = "left";
    ctx.fillText("ODD NOTES:", 306, 333);
    ctx.fillText("Quack -> Steam", 306, 347);
    ctx.fillText("Ice   -> Light", 306, 359);
    ctx.fillText("Fork  -> Bell | Coin->Fuse", 304, 371);

    // Copper conduit pipe running from Fuse Box to Skylight
    ctx.strokeStyle = state.flags.powerRestored ? "#69cf7c" : "#6c533c";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(764, 178);
    ctx.lineTo(764, 118);
    ctx.lineTo(548, 118);
    ctx.lineTo(548, 102);
    ctx.stroke();
    if (state.flags.powerRestored) {
      ctx.strokeStyle = "rgba(170, 255, 190, 0.75)";
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.lineDashOffset = -t * 48;
      ctx.beginPath();
      ctx.moveTo(764, 178);
      ctx.lineTo(764, 118);
      ctx.lineTo(548, 118);
      ctx.lineTo(548, 102);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Wooden Ladder (x=590..640, from loftY to floorY)
    ctx.fillStyle = "#7a5333";
    ctx.fillRect(592, loftY - 6, 8, floorY - loftY + 6);
    ctx.fillRect(634, loftY - 6, 8, floorY - loftY + 6);
    ctx.fillStyle = "#986a42";
    for (let ry = loftY + 14; ry < floorY - 6; ry += 26) {
      ctx.fillRect(592, ry, 50, 6);
    }

    // Decorative Cozy Armchair on far right ground floor (cat jumps here when woken!)
    drawArmchair(ctx, 828, 398);
  }

  function drawGear(ctx, cx, cy, radius, teeth, angle, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i * Math.PI) / teeth;
      const r = i % 2 === 0 ? radius : radius * 0.78;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#241b16";
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawArmchair(ctx, x, y) {
    ctx.save();
    ctx.fillStyle = "#7c3029";
    roundedRect(ctx, x, y, 76, 62, 10);
    ctx.fill();
    ctx.fillStyle = "#963c33";
    roundedRect(ctx, x + 8, y + 26, 60, 26, 6);
    ctx.fill();
    ctx.fillStyle = "#5c221d";
    ctx.fillRect(x, y + 18, 13, 44);
    ctx.fillRect(x + 63, y + 18, 13, 44);
    ctx.fillStyle = "#3a2516";
    ctx.fillRect(x + 8, y + 60, 8, 10);
    ctx.fillRect(x + 60, y + 60, 8, 10);
    ctx.restore();
  }

  /** Solid stone-and-timber boundary walls framing playable X limits */
  function drawBoundaryWall(ctx, x, w, h, side) {
    ctx.save();
    ctx.fillStyle = "#2b211b";
    ctx.fillRect(x, 0, w, h);
    // Masonry brick courses
    ctx.strokeStyle = "#19120e";
    ctx.lineWidth = 1.5;
    for (let by = 0; by < h; by += 28) {
      ctx.beginPath();
      ctx.moveTo(x, by);
      ctx.lineTo(x + w, by);
      ctx.stroke();
      ctx.fillStyle = (by / 28) % 2 === 0 ? "rgba(255,230,190,0.045)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(x + 2, by + 2, w - 4, 24);
    }
    // Inner timber trim & brass rivets marking the player boundary
    const trimX = side === "left" ? x + w - 6 : x;
    ctx.fillStyle = "#5a3d27";
    ctx.fillRect(trimX, 0, 6, h);
    ctx.fillStyle = "#b88948";
    for (let ry = 42; ry < h; ry += 72) {
      ctx.beginPath();
      ctx.arc(trimX + 3, ry, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCobweb(ctx, cx, cy, size, dir) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(dir, 1);
    ctx.strokeStyle = "rgba(220, 214, 200, 0.22)";
    ctx.lineWidth = 1;
    const rays = 4;
    for (let i = 0; i <= rays; i++) {
      const a = (i / rays) * (Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
      ctx.stroke();
    }
    for (let r = size * 0.35; r <= size; r += size * 0.3) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI / 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBunting(ctx, x1, x2, y, t) {
    const colors = ["#c75b3f", "#d9a23b", "#4f8f88", "#9e4a52"];
    ctx.save();
    ctx.strokeStyle = "rgba(180, 148, 108, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.quadraticCurveTo((x1 + x2) / 2, y + 26 + Math.sin(t * 0.9) * 2, x2, y);
    ctx.stroke();
    const count = 12;
    for (let i = 1; i < count; i++) {
      const u = i / count;
      const px = x1 + (x2 - x1) * u;
      const py = y + 4 * u * (1 - u) * (26 + Math.sin(t * 0.9) * 2);
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(px - 10, py);
      ctx.lineTo(px + 10, py);
      ctx.lineTo(px, py + 18 + Math.sin(t * 1.6 + i) * 1.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWallSconce(ctx, x, y, t) {
    const flicker = 0.88 + Math.sin(t * 8.5) * 0.08 + Math.sin(t * 19) * 0.04;
    const glow = ctx.createRadialGradient(x, y - 4, 2, x, y - 4, 58 * flicker);
    glow.addColorStop(0, "rgba(255, 198, 98, 0.28)");
    glow.addColorStop(1, "rgba(255, 150, 50, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 4, 58 * flicker, 0, Math.PI * 2);
    ctx.fill();
    // Bracket
    ctx.fillStyle = "#5c432b";
    ctx.fillRect(x - 4, y + 4, 8, 16);
    ctx.fillRect(x - 8, y + 2, 16, 4);
    // Flame
    ctx.fillStyle = "#ffae38";
    ctx.beginPath();
    ctx.ellipse(x, y - 4, 4.5 * flicker, 8 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff1b5";
    ctx.beginPath();
    ctx.ellipse(x, y - 2, 2.2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBookshelf(ctx, x, y) {
    ctx.save();
    // Frame
    ctx.fillStyle = "#4d3320";
    ctx.strokeStyle = "#291a0f";
    ctx.lineWidth = 2;
    roundedRect(ctx, x, y, 86, 98, 3);
    ctx.fill();
    ctx.stroke();
    // Inner dark recesses
    ctx.fillStyle = "#21160e";
    ctx.fillRect(x + 6, y + 8, 74, 24);
    ctx.fillRect(x + 6, y + 38, 74, 24);
    ctx.fillRect(x + 6, y + 68, 74, 24);
    // Row 1: colorful books
    const bColors = ["#a84032", "#3f7d7a", "#c99238", "#5b6ea6", "#784c75", "#4c8a52"];
    let bx = x + 10;
    bColors.forEach((c, i) => {
      const bw = 9 + (i % 2) * 2;
      const bh = 16 + (i % 3) * 2;
      ctx.fillStyle = c;
      ctx.fillRect(bx, y + 32 - bh, bw, bh);
      bx += bw + 1.5;
    });
    // Row 2: glowing potion flask & rolled scroll
    ctx.fillStyle = "#57c7b6";
    ctx.beginPath();
    ctx.arc(x + 24, y + 54, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 21, y + 43, 6, 7);
    ctx.fillStyle = "#e8d3ab";
    roundedRect(ctx, x + 44, y + 49, 28, 10, 3);
    ctx.fill();
    // Row 3: leather tomes stacked flat
    ctx.fillStyle = "#7a3b2e";
    ctx.fillRect(x + 12, y + 82, 34, 8);
    ctx.fillStyle = "#4d5e3c";
    ctx.fillRect(x + 16, y + 74, 28, 8);
    ctx.fillStyle = "#b88948";
    ctx.fillRect(x + 56, y + 72, 16, 18);
    ctx.restore();
  }

  function drawCrate(ctx, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = "#6e4b2e";
    ctx.strokeStyle = "#332011";
    ctx.lineWidth = 2;
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = "#4d331d";
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 3);
    ctx.lineTo(x + w - 3, y + h - 3);
    ctx.stroke();
    ctx.restore();
  }

  function drawCoiledRope(ctx, cx, cy) {
    ctx.save();
    ctx.strokeStyle = "#b8905e";
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy - i * 4, 15 - i * 2, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTelescope(ctx, x, y) {
    ctx.save();
    // Tripod legs
    ctx.strokeStyle = "#4f341e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 10, 248);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 10, 248);
    ctx.stroke();
    // Brass tube angled up-left toward moonlit window
    ctx.translate(x, y);
    ctx.rotate(-0.48);
    ctx.fillStyle = "#c9963e";
    ctx.strokeStyle = "#5c3f14";
    ctx.lineWidth = 1.5;
    roundedRect(ctx, -20, -5, 36, 10, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e6be6c";
    ctx.fillRect(-24, -6, 8, 12);
    ctx.restore();
  }

  /** Draw all interactive world props and their dynamic puzzle states */
  function drawProps(ctx, state, t, activeId) {
    const f = state.flags;

    // 1. Leaky Bucket + Rubber Duck (Ground Left)
    {
      const hi = activeId === "bucket";
      if (hi) drawGlowRect(ctx, 76, 405, 68, 66);
      ctx.fillStyle = "#5e7487";
      ctx.strokeStyle = "#2c3945";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(86, 424);
      ctx.lineTo(132, 424);
      ctx.lineTo(126, 468);
      ctx.lineTo(92, 468);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Water rim
      ctx.fillStyle = "#62b7d9";
      ctx.beginPath();
      ctx.ellipse(109, 425, 22, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Rubber duck inside if not yet collected
      if (!f.duckTaken) {
        const bob = Math.sin(t * 3.2) * 2.2;
        drawItemIcon(ctx, "duck", 109, 416 + bob, 0.95);
      }
      // Overhead drip pipe
      ctx.fillStyle = "#6c767f";
      ctx.fillRect(102, 248, 10, 62);
      ctx.fillRect(98, 306, 18, 6);
    }

    // 2. Steam Pipe Valve (Ground Center-Right, near ladder)
    {
      const hi = activeId === "steamPipe";
      if (hi) drawGlowRect(ctx, 672, 376, 76, 94);
      // Pipe body
      ctx.fillStyle = "#8a5a3a";
      ctx.strokeStyle = "#3f2615";
      ctx.lineWidth = 2;
      ctx.fillRect(692, 396, 26, 72);
      ctx.strokeRect(692, 396, 26, 72);
      // Brass flange & nozzle
      ctx.fillStyle = "#c9963e";
      roundedRect(ctx, 684, 386, 42, 16, 4);
      ctx.fill();
      ctx.stroke();
      // Pressure gauge
      ctx.fillStyle = "#f2ead7";
      ctx.beginPath();
      ctx.arc(705, 434, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const needle = f.steamPlugged ? -0.4 : Math.sin(t * 14) * 0.3 + 0.9;
      ctx.strokeStyle = f.steamPlugged ? "#379c4c" : "#c7382b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(705, 434);
      ctx.lineTo(705 + Math.cos(needle) * 8, 434 - Math.sin(needle) * 8);
      ctx.stroke();
      // If plugged, show the Rubber Duck jammed on top!
      if (f.steamPlugged) {
        const squish = 1 + Math.sin(t * 8) * 0.04;
        ctx.save();
        ctx.translate(705, 376);
        ctx.scale(squish, 1 / squish);
        drawItemIcon(ctx, "duck", 0, 0, 1.05);
        ctx.restore();
      }
    }

    // 3. Cold Crate + Ice Block (Ground Left-Center)
    {
      const hi = activeId === "coldCrate";
      if (hi) drawGlowRect(ctx, 198, 412, 82, 58);
      // Frosty metal cooler crate
      ctx.fillStyle = "#5c8ba1";
      ctx.strokeStyle = "#2b4754";
      ctx.lineWidth = 2;
      roundedRect(ctx, 204, 422, 70, 46, 5);
      ctx.fill();
      ctx.stroke();
      // Lid propped open
      ctx.fillStyle = "#7cb0c7";
      roundedRect(ctx, 202, 414, 74, 12, 3);
      ctx.fill();
      ctx.stroke();
      // Ice cube inside if not taken
      if (!f.iceTaken) {
        drawItemIcon(ctx, "ice", 239, 416 + Math.sin(t * 2.4) * 1.5, 0.95);
      }
      // Subtle frost tag
      ctx.fillStyle = "#dff7ff";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.fillText("COLD", 239, 450);
    }

    // 4. Braided Rug & Floor Hatch (Ground Center)
    {
      const hi = activeId === "cat" || activeId === "floorHatch";
      if (hi && !f.catAwake) drawGlowRect(ctx, 336, 422, 118, 48);
      if (hi && f.catAwake && !f.coinTaken) drawGlowRect(ctx, 344, 434, 96, 36);

      // Floor hatch under the rug (visible once cat moves!)
      if (f.catAwake) {
        ctx.fillStyle = "#332215";
        ctx.strokeStyle = "#916d47";
        ctx.lineWidth = 2;
        roundedRect(ctx, 362, 448, 62, 20, 3);
        ctx.fill();
        ctx.stroke();
        if (!f.coinTaken) {
          const glint = 0.8 + Math.sin(t * 5) * 0.2;
          drawItemIcon(ctx, "coin", 393, 448, 0.85 * glint);
        }
        // Rolled-up rug pushed aside
        ctx.fillStyle = "#9e3f35";
        roundedRect(ctx, 428, 448, 34, 18, 8);
        ctx.fill();
      } else {
        // Flat braided rug
        ctx.fillStyle = "#9e3f35";
        ctx.beginPath();
        ctx.ellipse(394, 463, 58, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#d99d59";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(394, 463, 42, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Sleeping Cat (on rug initially, leaps to armchair when awake!)
      if (!f.catAwake) {
        drawCat(ctx, 394, 446, true, t);
      } else {
        drawCat(ctx, 866, 416, false, t);
      }
    }

    // 5. Crystal Chime Bell (Ground Center-Right hanging above rug)
    {
      const hi = activeId === "chimeBell";
      if (hi) drawGlowRect(ctx, 488, 316, 68, 92);
      // Brass stand rod
      ctx.fillStyle = "#7a5733";
      ctx.fillRect(519, 270, 6, 56);
      const sway = f.catAwake ? Math.sin(t * 9) * 0.14 : Math.sin(t * 1.3) * 0.02;
      ctx.save();
      ctx.translate(522, 326);
      ctx.rotate(sway);
      // Glowing bell dome
      ctx.fillStyle = f.catAwake ? "#ffe37a" : "#e3ba56";
      ctx.strokeStyle = "#87611c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 12, 19, Math.PI, 0);
      ctx.lineTo(24, 42);
      ctx.lineTo(-24, 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Clapper
      ctx.fillStyle = "#6e4b16";
      ctx.beginPath();
      ctx.arc(0, 44, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (f.catAwake) {
        ctx.strokeStyle = `rgba(255, 232, 130, ${0.4 + Math.sin(t * 6) * 0.25})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(522, 360, 30 + ((t * 36) % 24), 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 6. Sunbeam Prism Stand (Upper Loft Left)
    {
      const hi = activeId === "prismStand";
      if (hi) drawGlowRect(ctx, 214, 178, 70, 70);
      // Pedestal
      ctx.fillStyle = "#6d5948";
      ctx.strokeStyle = "#362a20";
      ctx.lineWidth = 2;
      ctx.fillRect(237, 206, 24, 42);
      ctx.strokeRect(237, 206, 24, 42);
      ctx.fillStyle = "#917962";
      roundedRect(ctx, 224, 198, 50, 10, 3);
      ctx.fill();
      ctx.stroke();
      // Ice Block placed on stand acts as lens!
      if (f.waxMelted) {
        drawItemIcon(ctx, "ice", 249, 184, 0.95);
        // Focused glowing refraction beam hitting the Waxed Box!
        ctx.save();
        ctx.strokeStyle = "rgba(130, 245, 255, 0.9)";
        ctx.lineWidth = 6 + Math.sin(t * 10) * 1.5;
        ctx.beginPath();
        ctx.moveTo(260, 184);
        ctx.lineTo(395, 214);
        ctx.stroke();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(260, 184);
        ctx.lineTo(395, 214);
        ctx.stroke();
        ctx.restore();
      } else {
        // Subtle dashed focus outline showing something clear fits here
        ctx.strokeStyle = f.steamPlugged ? "rgba(150, 232, 255, 0.65)" : "rgba(200, 180, 150, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(238, 174, 22, 22);
        ctx.setLineDash([]);
      }
    }

    // 7. Wax-Sealed Music Box (Upper Loft Center-Left)
    {
      const hi = activeId === "waxBox";
      if (hi) drawGlowRect(ctx, 376, 194, 72, 54);
      ctx.fillStyle = "#7b4628";
      ctx.strokeStyle = "#3b1e0e";
      ctx.lineWidth = 2;
      roundedRect(ctx, 384, 212, 56, 36, 4);
      ctx.fill();
      ctx.stroke();
      // Lid
      if (!f.waxMelted) {
        ctx.fillStyle = "#965834";
        roundedRect(ctx, 382, 204, 60, 12, 3);
        ctx.fill();
        ctx.stroke();
        // Big red wax seal
        ctx.fillStyle = "#c7352c";
        ctx.beginPath();
        ctx.arc(412, 216, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f27970";
        ctx.beginPath();
        ctx.arc(410, 214, 3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Melted open lid & puddle
        ctx.fillStyle = "#965834";
        roundedRect(ctx, 380, 188, 60, 11, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#b82e25";
        ctx.beginPath();
        ctx.ellipse(412, 247, 26, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        // Reveal shiny Dinner Fork if not taken yet!
        if (!f.forkTaken) {
          drawItemIcon(ctx, "fork", 412, 196 + Math.sin(t * 3) * 2, 1.0);
        }
      }
    }

    // 8. Blown Fuse Box (Upper Loft Right)
    {
      const hi = activeId === "fuseBox";
      if (hi) drawGlowRect(ctx, 730, 152, 62, 86);
      ctx.fillStyle = "#4d565e";
      ctx.strokeStyle = "#202529";
      ctx.lineWidth = 2;
      roundedRect(ctx, 736, 160, 50, 70, 5);
      ctx.fill();
      ctx.stroke();
      // Inner cavity
      ctx.fillStyle = "#1d2226";
      ctx.fillRect(744, 170, 34, 48);
      // Contacts
      ctx.fillStyle = "#b88948";
      ctx.fillRect(747, 188, 6, 12);
      ctx.fillRect(769, 188, 6, 12);
      // Status LED
      ctx.fillStyle = f.powerRestored ? "#69cf7c" : "#df5244";
      ctx.beginPath();
      ctx.arc(761, 165, 3.5, 0, Math.PI * 2);
      ctx.fill();
      if (f.powerRestored) {
        drawItemIcon(ctx, "coin", 761, 194, 0.85);
      } else {
        // Blown gap spark line
        ctx.strokeStyle = "rgba(255, 190, 90, 0.65)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(753, 194);
        ctx.lineTo(758, 191);
        ctx.lineTo(763, 197);
        ctx.stroke();
      }
    }

    // 9. Vault Skylight Door (Upper Loft Center — Final Escape!)
    {
      const hi = activeId === "skylight";
      if (hi) drawGlowRect(ctx, 492, 60, 112, 110);
      // Frame
      ctx.fillStyle = "#4a331f";
      ctx.strokeStyle = "#24160b";
      ctx.lineWidth = 3;
      roundedRect(ctx, 498, 66, 100, 98, 8);
      ctx.fill();
      ctx.stroke();

      if (f.skylightOpen) {
        // Starry freedom sky!
        const sky = ctx.createLinearGradient(0, 74, 0, 156);
        sky.addColorStop(0, "#102847");
        sky.addColorStop(1, "#2a5d8a");
        ctx.fillStyle = sky;
        roundedRect(ctx, 508, 76, 80, 78, 5);
        ctx.fill();
        ctx.fillStyle = "#fff9cc";
        ctx.beginPath();
        ctx.arc(536, 100, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.fillRect(566, 92, 3, 3);
        ctx.fillRect(558, 118, 2, 2);
        ctx.fillRect(524, 130, 2, 2);
        // Escape beacon arrow
        ctx.fillStyle = "#f7d46c";
        ctx.font = "bold 11px monospace";
        ctx.textAlign = "center";
        ctx.fillText("ESCAPE ▲", 548, 146 + Math.sin(t * 5) * 2);
      } else {
        // Sealed brass hatch
        ctx.fillStyle = "#6e4e2a";
        roundedRect(ctx, 508, 76, 80, 78, 5);
        ctx.fill();
        ctx.strokeStyle = "#b88a3d";
        ctx.lineWidth = 2;
        ctx.strokeRect(516, 84, 64, 62);
        // Wheel lock
        ctx.strokeStyle = "#d9a94c";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(548, 115, 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(532, 115);
        ctx.lineTo(564, 115);
        ctx.moveTo(548, 99);
        ctx.lineTo(548, 131);
        ctx.stroke();
      }
    }

    // Phase 7 Environmental Interactions: Locked Door, Broken Machine, Blocked Passage, Wall Switch
    // 1) Locked Door (Riveted brass closet on ground right wall beside armchair)
    {
      const hi = activeId === "lockedDoor";
      if (hi) drawGlowRect(ctx, 842, 286, 66, 110);
      ctx.fillStyle = "#3d2a1b";
      ctx.strokeStyle = "#22160c";
      ctx.lineWidth = 2;
      roundedRect(ctx, 846, 290, 58, 102, 6);
      ctx.fill();
      ctx.stroke();
      if (f.doorOpen) {
        // Open glowing cabinet interior with rolled golden blueprints
        ctx.fillStyle = "#1c3330";
        roundedRect(ctx, 852, 296, 46, 90, 4);
        ctx.fill();
        ctx.fillStyle = "#69cf7c";
        ctx.fillRect(858, 316, 34, 4);
        ctx.fillStyle = "#f0c75e";
        roundedRect(ctx, 862, 332, 26, 12, 3);
        ctx.fill();
        ctx.fillStyle = "#f4ead8";
        ctx.font = "bold 8px monospace";
        ctx.textAlign = "center";
        ctx.fillText("OPEN", 875, 376);
      } else {
        // Locked brass door + keyhole
        ctx.fillStyle = "#6e4e2e";
        roundedRect(ctx, 852, 296, 46, 90, 4);
        ctx.fill();
        ctx.fillStyle = "#d9a94c";
        ctx.beginPath();
        ctx.arc(886, 342, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#1e140c";
        ctx.fillRect(884.5, 341, 3, 7);
      }
    }

    // 2) Broken Clockwork Machine (Upper loft right, left of Fuse Box)
    {
      const hi = activeId === "brokenMachine";
      if (hi) drawGlowRect(ctx, 636, 148, 80, 96);
      ctx.fillStyle = "#485259";
      ctx.strokeStyle = "#1e2428";
      ctx.lineWidth = 2;
      roundedRect(ctx, 642, 156, 68, 84, 5);
      ctx.fill();
      ctx.stroke();
      // Spinning gear slot
      if (f.machineGear) {
        drawGear(ctx, 666, 198, 16, 7, f.machineFixed ? t * 3.2 : 0.2, "#d9a248");
      } else {
        ctx.strokeStyle = "#8a9aa3";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(666, 198, 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      // Battery slot
      ctx.fillStyle = "#1e2529";
      ctx.fillRect(688, 180, 14, 28);
      if (f.machineBattery) {
        drawItemIcon(ctx, "battery", 695, 194, 0.72);
      }
      // Status indicator LED
      ctx.fillStyle = f.machineFixed ? "#69cf7c" : "#df5244";
      ctx.beginPath();
      ctx.arc(676, 166, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3) Blocked Passage (Ground left floor grate behind boards until cleared with Rope)
    {
      const hi = activeId === "blockedPassage";
      if (hi) drawGlowRect(ctx, 290, 396, 48, 70);
      ctx.fillStyle = f.passageOpen ? "#131c24" : "#3b291a";
      ctx.strokeStyle = "#22160c";
      ctx.lineWidth = 2;
      roundedRect(ctx, 294, 400, 40, 66, 4);
      ctx.fill();
      ctx.stroke();
      if (f.passageOpen) {
        ctx.fillStyle = "#57c7b6";
        ctx.font = "bold 8px monospace";
        ctx.textAlign = "center";
        ctx.fillText("CLEAR", 314, 438);
      } else {
        // Crossed wooden barricade planks
        ctx.strokeStyle = "#8c613a";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(295, 412);
        ctx.lineTo(333, 452);
        ctx.moveTo(333, 412);
        ctx.lineTo(295, 452);
        ctx.stroke();
      }
    }

    // 4) Wall Lever Switch (Ground center, right of Chalkboard)
    {
      const hi = activeId === "wallSwitch";
      if (hi) drawGlowRect(ctx, 448, 336, 36, 56);
      ctx.fillStyle = "#3f3832";
      ctx.strokeStyle = "#1d1814";
      ctx.lineWidth = 2;
      roundedRect(ctx, 454, 344, 24, 38, 4);
      ctx.fill();
      ctx.stroke();
      // Lever arm tilts UP when ON, DOWN when OFF
      ctx.strokeStyle = "#d8c3a5";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(466, 363);
      ctx.lineTo(466 + (f.switchOn ? 8 : -8), f.switchOn ? 349 : 375);
      ctx.stroke();
      ctx.fillStyle = f.switchOn ? "#69cf7c" : "#df6352";
      ctx.beginPath();
      ctx.arc(466 + (f.switchOn ? 8 : -8), f.switchOn ? 349 : 375, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Phase 5 Collectible World Pickups (Key, Rope, Gear, Battery, Stone)
    const worldPickups = [
      { flag: "keyTaken", hotspot: "pickupKey", item: "key", cx: 222, cy: 360, gx: 198, gy: 336, gw: 48, gh: 52 },
      { flag: "ropeTaken", hotspot: "pickupRope", item: "rope", cx: 668, cy: 452, gx: 644, gy: 426, gw: 48, gh: 44 },
      { flag: "gearTaken", hotspot: "pickupGear", item: "gear", cx: 786, cy: 452, gx: 762, gy: 426, gw: 48, gh: 44 },
      { flag: "batteryTaken", hotspot: "pickupBattery", item: "battery", cx: 686, cy: 230, gx: 662, gy: 204, gw: 48, gh: 44 },
      { flag: "stoneTaken", hotspot: "pickupStone", item: "stone", cx: 184, cy: 234, gx: 160, gy: 210, gw: 48, gh: 40 },
    ];
    for (const pk of worldPickups) {
      if (f[pk.flag]) continue;
      if (activeId === pk.hotspot) drawGlowRect(ctx, pk.gx, pk.gy, pk.gw, pk.gh);
      const bob = Math.sin(t * 3.1 + pk.cx * 0.03) * 2.5;
      // Soft collectible shimmer halo
      const halo = ctx.createRadialGradient(pk.cx, pk.cy + bob, 2, pk.cx, pk.cy + bob, 18);
      halo.addColorStop(0, "rgba(255, 226, 132, 0.35)");
      halo.addColorStop(1, "rgba(255, 226, 132, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(pk.cx, pk.cy + bob, 18, 0, Math.PI * 2);
      ctx.fill();
      drawItemIcon(ctx, pk.item, pk.cx, pk.cy + bob, 0.9);
    }

    // Thick Steam Cloud blocking upper loft left path until duck plugs the Steam Pipe!
    if (!f.steamPlugged) {
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const px = 278 + Math.sin(t * 1.4 + i * 1.3) * 18 + i * 14;
        const py = 200 + Math.cos(t * 1.7 + i) * 12;
        const r = 34 + (i % 3) * 8;
        const g = ctx.createRadialGradient(px, py, 6, px, py, r);
        g.addColorStop(0, "rgba(235, 240, 244, 0.72)");
        g.addColorStop(1, "rgba(220, 228, 234, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(40, 48, 56, 0.72)";
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("THICK STEAM", 322, 203);
      ctx.restore();
    }
  }

  function drawCat(ctx, cx, cy, sleeping, t) {
    ctx.save();
    ctx.translate(cx, cy);
    // Tail
    ctx.strokeStyle = "#d98236";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(16, 4);
    ctx.quadraticCurveTo(28, 2 + Math.sin(t * (sleeping ? 1.5 : 4.5)) * 5, 24, -10);
    ctx.stroke();
    // Body
    ctx.fillStyle = "#e38d40";
    ctx.beginPath();
    ctx.ellipse(0, 2, 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    // Stripes
    ctx.fillStyle = "#a8561e";
    ctx.fillRect(-6, -8, 4, 8);
    ctx.fillRect(2, -9, 4, 9);
    // Head
    ctx.fillStyle = "#e8974d";
    ctx.beginPath();
    ctx.arc(-13, -4, 10, 0, Math.PI * 2);
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.moveTo(-21, -10);
    ctx.lineTo(-18, -20);
    ctx.lineTo(-13, -12);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.lineTo(-7, -20);
    ctx.lineTo(-5, -10);
    ctx.closePath();
    ctx.fill();
    // Eyes
    ctx.strokeStyle = "#26170c";
    ctx.lineWidth = 1.6;
    if (sleeping) {
      ctx.beginPath();
      ctx.moveTo(-18, -4);
      ctx.lineTo(-14, -4);
      ctx.moveTo(-11, -4);
      ctx.lineTo(-7, -4);
      ctx.stroke();
      // Floating Zzz
      const zy = -24 - ((t * 14) % 20);
      ctx.fillStyle = `rgba(255, 242, 200, ${0.9 - ((t * 14) % 20) / 22})`;
      ctx.font = "bold 11px monospace";
      ctx.fillText("Z", -8 + Math.sin(t * 2) * 3, zy);
    } else {
      ctx.fillStyle = "#2b4f2b";
      ctx.beginPath();
      ctx.arc(-16, -5, 2, 0, Math.PI * 2);
      ctx.arc(-9, -5, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGlowRect(ctx, x, y, w, h) {
    ctx.save();
    ctx.strokeStyle = "rgba(87, 199, 182, 0.85)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    roundedRect(ctx, x, y, w, h, 8);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  /** Draw the player adventurer sprite */
  function drawPlayer(ctx, p, selectedItem, t) {
    ctx.save();
    ctx.translate(p.x + p.w / 2, p.y + p.h);

    // Contact shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    const walking = Math.abs(p.vx) > 8 && p.zone !== "LADDER";
    const climbing = p.zone === "LADDER" && Math.abs(p.vy) > 6;
    const interacting = p.interactTimer > 0;
    const celebrating = p.anim === "VICTORY";
    const interactEase = interacting ? Math.sin((p.interactTimer / 0.38) * Math.PI) : 0;

    const bob = celebrating
      ? Math.abs(Math.sin(t * 9)) * 9
      : interacting
        ? interactEase * 6
        : walking
          ? Math.abs(Math.sin(t * 12)) * 3.5
          : Math.sin(t * 2.8) * 1.2;
    const legSwing = walking ? Math.sin(t * 12) * 6 : climbing ? Math.sin(t * 10) * 5 : 0;
    const armSwing = walking ? -Math.sin(t * 12) * 7 : climbing ? -Math.sin(t * 10) * 6 : 0;
    const lean = celebrating ? 0 : walking ? 0.06 : climbing ? Math.sin(t * 10) * 0.045 : 0;
    const blinking = !celebrating && !interacting && (t % 3.4) > 3.24;

    // Boundary bump glow when pressed against a wall or loft edge
    if (p.wallHit) {
      const sideX = p.wallHit === "LEFT" ? -16 : 16;
      const g = ctx.createRadialGradient(sideX, -28, 2, sideX, -28, 22);
      g.addColorStop(0, "rgba(240, 184, 76, 0.55)");
      g.addColorStop(1, "rgba(240, 184, 76, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sideX, -28, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.scale(p.facing, 1);
    ctx.rotate(lean);

    // Subtle forward lantern cap light cone
    const cone = ctx.createRadialGradient(12, -58 - bob, 2, 42, -54 - bob, 46);
    cone.addColorStop(0, "rgba(255, 232, 150, 0.24)");
    cone.addColorStop(1, "rgba(255, 220, 130, 0)");
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(8, -60 - bob);
    ctx.lineTo(74, -76 - bob);
    ctx.lineTo(74, -26 - bob);
    ctx.closePath();
    ctx.fill();

    // Back arm
    const backArmRot = celebrating
      ? -2.6 + Math.sin(t * 14) * 0.2
      : climbing
        ? -1.2 + armSwing * 0.08
        : armSwing * 0.06;
    ctx.fillStyle = "#2b6160";
    ctx.save();
    ctx.translate(-3, -33 - bob);
    ctx.rotate(backArmRot);
    roundedRect(ctx, -3, 0, 6, 15, 3);
    ctx.fill();
    ctx.restore();

    // Legs
    ctx.fillStyle = "#3c322b";
    ctx.fillRect(-7 + legSwing * 0.6, -15, 6, 15);
    ctx.fillRect(1 - legSwing * 0.6, -15, 6, 15);

    // Boots
    ctx.fillStyle = "#221912";
    ctx.fillRect(-8 + legSwing * 0.6, -5, 8, 5);
    ctx.fillRect(1 - legSwing * 0.6, -5, 8, 5);

    // Coat / Torso
    ctx.fillStyle = "#3a7d7c";
    ctx.strokeStyle = "#193838";
    ctx.lineWidth = 1.6;
    roundedRect(ctx, -11, -39 - bob, 22, 26, 6);
    ctx.fill();
    ctx.stroke();

    // Leather belt & brass buckle
    ctx.fillStyle = "#4d311a";
    ctx.fillRect(-11, -21 - bob, 22, 4);
    ctx.fillStyle = "#e3b44c";
    ctx.fillRect(1, -22 - bob, 5, 6);

    // Front arm (reaches forward during INTERACT, raises high during VICTORY)
    const frontArmRot = celebrating
      ? -2.65 - Math.sin(t * 14) * 0.2
      : interacting
        ? -1.55 * interactEase
        : climbing
          ? -1.2 - armSwing * 0.08
          : -armSwing * 0.06;
    ctx.fillStyle = "#3a7d7c";
    ctx.strokeStyle = "#193838";
    ctx.lineWidth = 1.2;
    ctx.save();
    ctx.translate(4, -33 - bob);
    ctx.rotate(frontArmRot);
    roundedRect(ctx, -3, 0, 6, 15, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Trailing warm scarf
    ctx.fillStyle = "#e06c44";
    ctx.fillRect(-10, -39 - bob, 20, 6);
    ctx.beginPath();
    ctx.moveTo(-9, -35 - bob);
    ctx.quadraticCurveTo(
      -18 - (walking ? 5 : 0),
      -28 - bob - (celebrating ? 4 : 0),
      -20 - Math.sin(t * (walking ? 12 : 8)) * (walking ? 3.5 : 2),
      -21 - bob
    );
    ctx.lineTo(-14, -22 - bob);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = "#f2cfb0";
    ctx.strokeStyle = "#6e4d33";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -49 - bob, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes (with periodic idle blink!)
    if (blinking) {
      ctx.strokeStyle = "#261a10";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(2, -50 - bob);
      ctx.lineTo(6.5, -50 - bob);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#261a10";
      ctx.beginPath();
      ctx.arc(4, -50 - bob, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brief sparkle ring on interact
    if (interacting) {
      ctx.strokeStyle = `rgba(247, 212, 108, ${interactEase * 0.85})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(16, -34 - bob, 6 + (1 - interactEase) * 14, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Adventurer Hat / Brass Cap
    ctx.fillStyle = "#5c3f26";
    ctx.beginPath();
    ctx.ellipse(0, -57 - bob, 14, 4.5, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -58 - bob, 10, Math.PI, 0);
    ctx.fill();
    // Little glowing cap lamp
    ctx.fillStyle = "#ffe58f";
    ctx.beginPath();
    ctx.arc(8, -60 - bob, 3, 0, Math.PI * 2);
    ctx.fill();

    // Equipped item held in hand
    if (selectedItem) {
      ctx.save();
      ctx.scale(p.facing, 1);
      drawItemIcon(ctx, selectedItem, p.facing * 20, -28 - bob, 0.72);
      ctx.restore();
    }

    ctx.restore();
  }

  /** Draw prompt badge above active hotspot */
  function drawHotspotBadge(ctx, h, selectedItem, canUseMatch) {
    const cx = h.x + h.w / 2;
    const cy = h.y - 12;
    const label = selectedItem && canUseMatch ? `[E] Use ${selectedItem.toUpperCase()}` : `[E] ${h.label}`;
    ctx.save();
    ctx.font = "bold 11px monospace";
    const tw = ctx.measureText(label).width + 18;
    const bx = Math.max(8, Math.min(960 - tw - 8, cx - tw / 2));
    const by = Math.max(10, cy - 22);
    ctx.fillStyle = canUseMatch ? "rgba(22, 58, 52, 0.94)" : "rgba(22, 16, 12, 0.9)";
    ctx.strokeStyle = canUseMatch ? "#57c7b6" : "#f0b84c";
    ctx.lineWidth = 1.5;
    roundedRect(ctx, bx, by, tw, 22, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f4ead8";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, bx + tw / 2, by + 11.5);
    ctx.restore();
  }

  window.AtticSprites = {
    drawItemIcon,
    drawAtticBackground,
    drawProps,
    drawPlayer,
    drawHotspotBadge,
  };
})();
