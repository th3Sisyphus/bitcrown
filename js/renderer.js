window.Bitcrown = window.Bitcrown || {};

Bitcrown.Renderer = (function () {
  var CONFIG = Bitcrown.CONFIG;
  var Sprites = Bitcrown.Sprites;
  var Assets = Bitcrown.Assets;
  var World = Bitcrown.World;
  var Game = Bitcrown.Game;
  var Vfx = Bitcrown.Vfx;
  var UI = Bitcrown.UI;

  var BLOODMOON_THEME = {
    bands: ['#2a0812', '#52101d', '#871929', '#b82e37'],
    mountain: '#2e0b16',
    trees: '#1a0910',
    ambientDarkness: 0.85
  };

  function getTheme(state) {
    var stage = World.getStage(state);
    var p = stage.palette;
    if (state.phase === 'title' || state.phase === 'stage_select') {
      return {
        bands: p.duskBands,
        mountain: p.mountainNight,
        trees: p.treesNight,
        ambientDarkness: 0.42
      };
    }
    if (state.isBloodMoon && (state.phase === 'night' || state.phase === 'dusk')) {
      return BLOODMOON_THEME;
    }
    if (state.phase === 'night') {
      return { bands: p.nightBands, mountain: p.mountainNight, trees: p.treesNight, ambientDarkness: 0.85 };
    }
    if (state.phase === 'dusk') {
      return { bands: p.duskBands, mountain: p.mountainNight, trees: p.treesNight, ambientDarkness: 0.42 };
    }
    if (state.phase === 'dawn') {
      return { bands: p.dawnBands, mountain: p.mountainDay, trees: p.treesDay, ambientDarkness: 0.3 };
    }
    return { bands: p.dayBands, mountain: p.mountainDay, trees: p.treesDay, ambientDarkness: 0 };
  }

  function worldToScreenX(worldX, camX) {
    return Math.round(worldX - camX);
  }

  function drawSky(ctx, state, theme) {
    Bitcrown._lastState = state;
    var bandH = Math.ceil(CONFIG.GROUND_Y / 4);
    for (var i = 0; i < 4; i++) {
      ctx.fillStyle = theme.bands[i];
      ctx.fillRect(0, i * bandH, CONFIG.WIDTH, bandH + 1);
    }

    if (state.phase === 'night' || state.phase === 'dusk' || state.phase === 'title') {
      for (var s = 0; s < state.stars.length; s++) {
        var star = state.stars[s];
        var twinkle = Math.sin(state.time * 2.5 + star.phase);
        if (state.phase === 'dusk' && !star.bright) {
          continue;
        }
        ctx.fillStyle = state.isBloodMoon && state.phase === 'night'
          ? (twinkle > 0.35 ? '#ffb8b8' : '#a84a55')
          : (twinkle > 0.35 ? '#fff8d6' : '#8fa2d6');
        ctx.fillRect(star.x, star.y, 1, 1);
      }
    }

    if (state.phase === 'day' || state.phase === 'dawn' || state.phase === 'card_select') {
      var diff = World.getDifficulty(state);
      var progress = state.phase === 'day'
        ? 1 - state.phaseTimer / diff.dayDuration
        : 0.05;
      var sunX = Math.round(36 + progress * (CONFIG.WIDTH - 72));
      var sunY = Math.round(62 - Math.sin(progress * Math.PI) * 34);
      ctx.fillStyle = 'rgba(255, 224, 115, 0.25)';
      ctx.fillRect(sunX - 7, sunY - 7, 14, 14);
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(sunX - 5, sunY - 5, 10, 10);
      ctx.fillStyle = '#fff9c4';
      ctx.fillRect(sunX - 3, sunY - 3, 6, 6);
    } else if (state.phase === 'night' || state.phase === 'dusk') {
      var moonX = state.phase === 'dusk' ? 265 : 240;
      var moonY = state.phase === 'dusk' ? 46 : 32;
      if (state.isBloodMoon) {
        ctx.fillStyle = 'rgba(255, 65, 65, 0.24)';
        ctx.fillRect(moonX - 8, moonY - 8, 16, 16);
        ctx.fillStyle = '#ff4d4d';
        ctx.fillRect(moonX - 5, moonY - 5, 10, 10);
        ctx.fillStyle = '#ffb3b3';
        ctx.fillRect(moonX - 3, moonY - 3, 4, 4);
      } else {
        ctx.fillStyle = 'rgba(180, 205, 255, 0.16)';
        ctx.fillRect(moonX - 7, moonY - 7, 14, 14);
        ctx.fillStyle = '#dce8ff';
        ctx.fillRect(moonX - 4, moonY - 4, 8, 8);
        ctx.fillStyle = theme.bands[0];
        ctx.fillRect(moonX + 1, moonY - 3, 3, 5);
      }
    }

    // Drifting pixel clouds per stage (falls back cleanly to flat rects if not ready)
    var stageObj = World.getStage(state);
    var sid = stageObj.id === 1 ? 'greenvale' : stageObj.id === 2 ? 'duskwood' : stageObj.id === 3 ? 'frostpeak' : stageObj.id === 4 ? 'ashlands' : 'citadel';
    if (state.phase === 'title' || state.phase === 'day' || state.phase === 'dawn' || state.phase === 'dusk' || state.phase === 'night') {
      var anyCloudReady = Assets.isReady('stage_' + sid + '_cloud_1');
      if (anyCloudReady) {
        ctx.save();
        ctx.globalAlpha = state.phase === 'night' ? 0.35 : state.phase === 'dusk' ? 0.65 : 0.92;
        for (var c2 = 0; c2 < 4; c2++) {
          var ck = 'stage_' + sid + '_cloud_' + ((c2 % 3) + 1);
          var cx2 = Math.round(((c2 * 105 + state.time * (4.5 + c2 * 1.2)) % (CONFIG.WIDTH + 110)) - 55);
          var cy2 = 42 + (c2 % 3) * 14;
          Assets.drawFrame(ctx, ck, 0, cx2, cy2, { scale: 0.14 });
        }
        ctx.restore();
      } else if (state.phase !== 'night') {
        var cloudCol = state.phase === 'dusk' ? 'rgba(255, 200, 175, 0.35)' : 'rgba(245, 248, 255, 0.38)';
        ctx.fillStyle = cloudCol;
        for (var c = 0; c < 4; c++) {
          var cw = c % 2 === 0 ? 34 : 24;
          var cx = Math.round(((c * 92 + state.time * (5 + c * 1.4)) % (CONFIG.WIDTH + 60)) - 30);
          var cy = 18 + (c % 3) * 14;
          ctx.fillRect(cx, cy, cw, 5);
          ctx.fillRect(cx + 5, cy - 3, cw - 10, 4);
        }
      }
    }
  }

  function drawParallax(ctx, camX, theme) {
    var stageObj = Bitcrown.World ? Bitcrown.World.getStage(Bitcrown._lastState || { stageId: 1 }) : { id: 1 };
    var sid = stageObj.id === 1 ? 'greenvale' : stageObj.id === 2 ? 'duskwood' : stageObj.id === 3 ? 'frostpeak' : stageObj.id === 4 ? 'ashlands' : 'citadel';
    var pImg = Assets.getImage('stage_' + sid + '_parallax');
    if (pImg) {
      var drawW = CONFIG.WIDTH;
      var drawH = CONFIG.HEIGHT;
      var mOff = Math.round((camX * 0.14) % drawW);
      if (mOff < 0) mOff += drawW;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(pImg, -mOff, 0, drawW, drawH);
      ctx.drawImage(pImg, drawW - mOff, 0, drawW, drawH);
      if (theme.ambientDarkness > 0) {
        ctx.fillStyle = 'rgba(10, 12, 28, ' + Math.min(0.62, theme.ambientDarkness * 0.65).toFixed(2) + ')';
        ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.GROUND_Y);
      }
      ctx.restore();
      return;
    }

    ctx.fillStyle = theme.mountain;
    var mOffset = Math.round(camX * 0.18);
    var mountainW = 64;
    var startM = Math.floor((mOffset - 64) / mountainW) * mountainW;
    for (var mx = startM; mx < mOffset + CONFIG.WIDTH + 64; mx += mountainW) {
      var sx = mx - mOffset;
      var peakH = 26 + Math.abs((mx * 37) % 22);
      for (var row = 0; row < peakH; row++) {
        var span = Math.round(((row + 1) / peakH) * mountainW);
        ctx.fillRect(sx + Math.round((mountainW - span) / 2), CONFIG.GROUND_Y - peakH + row, span, 1);
      }
    }

    ctx.fillStyle = theme.trees;
    var tOffset = Math.round(camX * 0.42);
    var treeStep = 18;
    var startT = Math.floor((tOffset - 24) / treeStep) * treeStep;
    for (var tx = startT; tx < tOffset + CONFIG.WIDTH + 24; tx += treeStep) {
      var stx = tx - tOffset;
      var th = 14 + Math.abs((tx * 19) % 10);
      for (var r = 0; r < th; r++) {
        var w = Math.max(2, Math.round(((r + 1) / th) * 14));
        ctx.fillRect(stx + Math.round((14 - w) / 2), CONFIG.GROUND_Y - th + r, w, 1);
      }
    }
  }

  function drawForestEdges(ctx, camX, stage) {
    var p = stage.palette;
    var sid = stage.id === 1 ? 'greenvale' : stage.id === 2 ? 'duskwood' : stage.id === 3 ? 'frostpeak' : stage.id === 4 ? 'ashlands' : 'citadel';
    var hasProps = Assets.isReady('stage_' + sid + '_prop_1');
    var leftEdge = -290;
    var rightEdge = 290;
    var step = hasProps ? 38 : 20;

    function drawPine(worldX, idx) {
      var sx = worldToScreenX(worldX, camX);
      if (sx < -40 || sx > CONFIG.WIDTH + 40) {
        return;
      }
      if (hasProps) {
        var pi = (Math.abs(idx) % 3) + 1;
        var pScale = pi === 3 ? 0.14 : 0.18;
        if (Assets.drawFrame(ctx, 'stage_' + sid + '_prop_' + pi, 0, sx, CONFIG.GROUND_Y + 2, { scale: pScale })) {
          return;
        }
      }
      var h = 26 + Math.abs((worldX * 13) % 12);
      ctx.fillStyle = p.pineTrunk;
      ctx.fillRect(sx - 2, CONFIG.GROUND_Y - 10, 4, 10);
      ctx.fillStyle = p.pineDark;
      for (var r = 0; r < h; r++) {
        var w = Math.max(2, Math.round(((r + 1) / h) * 18));
        ctx.fillRect(sx - Math.floor(w / 2), CONFIG.GROUND_Y - 8 - h + r, w, 1);
      }
      ctx.fillStyle = p.pineLight;
      for (var r2 = 0; r2 < h - 4; r2 += 2) {
        var w2 = Math.max(1, Math.round(((r2 + 1) / h) * 12));
        ctx.fillRect(sx - Math.floor(w2 / 2), CONFIG.GROUND_Y - 8 - h + r2, w2, 1);
      }
    }

    var pIdx = 0;
    for (var lx = CONFIG.WORLD_MIN_X; lx <= leftEdge; lx += step) {
      drawPine(lx, pIdx++);
    }
    for (var rx = rightEdge; rx <= CONFIG.WORLD_MAX_X; rx += step) {
      drawPine(rx, pIdx++);
    }
  }

  function drawGround(ctx, camX, stage, time) {
    var p = stage.palette;
    var gy = CONFIG.GROUND_Y;
    var sid = stage.id === 1 ? 'greenvale' : stage.id === 2 ? 'duskwood' : stage.id === 3 ? 'frostpeak' : stage.id === 4 ? 'ashlands' : 'citadel';
    var grassImg = Assets.getImage('stage_' + sid + '_grass');
    var roadImg = Assets.getImage('stage_' + sid + '_road');

    if (grassImg) {
      var tileW = 100;
      var tileH = CONFIG.HEIGHT - gy + 4;
      var startTile = Math.floor(camX / tileW) * tileW;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      for (var gx = startTile; gx < camX + CONFIG.WIDTH + tileW; gx += tileW) {
        var gsx = worldToScreenX(gx, camX);
        ctx.drawImage(grassImg, gsx, gy - 2, tileW, tileH);
      }
      if (roadImg) {
        var rLeft = worldToScreenX(-240, camX);
        var rRight = worldToScreenX(240, camX);
        var rCl = Math.max(0, rLeft);
        var rCr = Math.min(CONFIG.WIDTH, rRight);
        if (rCr > rCl) {
          ctx.beginPath();
          ctx.rect(rCl, gy - 2, rCr - rCl, tileH);
          ctx.clip();
          for (var rx2 = startTile; rx2 < camX + CONFIG.WIDTH + tileW; rx2 += tileW) {
            ctx.drawImage(roadImg, worldToScreenX(rx2, camX), gy - 2, tileW, tileH);
          }
        }
      }
      ctx.restore();
      return;
    }

    ctx.fillStyle = p.grassTop;
    ctx.fillRect(0, gy, CONFIG.WIDTH, 3);
    ctx.fillStyle = p.grassMid;
    ctx.fillRect(0, gy + 3, CONFIG.WIDTH, 3);

    var step = 24;
    var startX = Math.floor(camX / step) * step;
    for (var wx = startX; wx < camX + CONFIG.WIDTH + step; wx += step) {
      var sx = worldToScreenX(wx, camX);
      ctx.fillStyle = p.grassTuft;
      ctx.fillRect(sx, gy - 1, 2, 1);
      ctx.fillRect(sx + 5, gy - 1, 1, 1);
    }

    ctx.fillStyle = p.soilTop;
    ctx.fillRect(0, gy + 6, CONFIG.WIDTH, 10);
    ctx.fillStyle = p.soilDeep;
    ctx.fillRect(0, gy + 16, CONFIG.WIDTH, CONFIG.HEIGHT - (gy + 16));

    // Biome accent shimmer pixels (frost, embers, crystals)
    if (p.accent) {
      ctx.fillStyle = p.accent;
      var aStep = 36;
      var aStart = Math.floor(camX / aStep) * aStep;
      for (var ax = aStart; ax < camX + CONFIG.WIDTH + aStep; ax += aStep) {
        if (Math.sin(time * 3 + ax * 0.1) > 0.25) {
          var asx = worldToScreenX(ax, camX);
          ctx.fillRect(asx + 6, gy + 11 + (Math.abs(ax) % 6), 2, 1);
        }
      }
    }

    var roadLeft = worldToScreenX(-240, camX);
    var roadRight = worldToScreenX(240, camX);
    var clampedL = Math.max(0, roadLeft);
    var clampedR = Math.min(CONFIG.WIDTH, roadRight);
    if (clampedR > clampedL) {
      ctx.fillStyle = p.road;
      ctx.fillRect(clampedL, gy, clampedR - clampedL, 2);
    }
  }

  function drawTorchGlow(ctx, state, camX, theme) {
    if (theme.ambientDarkness <= 0) {
      return;
    }

    function glowAt(worldX, worldY, radius) {
      var sx = worldToScreenX(worldX, camX);
      if (sx < -radius || sx > CONFIG.WIDTH + radius) {
        return;
      }
      var flicker = Math.sin(state.time * 11 + worldX) * 2;
      var r = Math.round(radius + flicker);
      ctx.fillStyle = 'rgba(255, 168, 66, 0.14)';
      ctx.fillRect(sx - r, worldY - Math.round(r * 0.7), r * 2, Math.round(r * 1.4));
      ctx.fillStyle = 'rgba(255, 210, 95, 0.18)';
      ctx.fillRect(sx - Math.round(r * 0.5), worldY - Math.round(r * 0.4), r, Math.round(r * 0.8));
    }

    glowAt(-16, CONFIG.GROUND_Y - 22, 24);
    glowAt(16, CONFIG.GROUND_Y - 22, 24);
    if (Vfx) {
      var lsx = worldToScreenX(-16, camX);
      var rsx = worldToScreenX(16, camX);
      if (lsx >= -10 && lsx <= CONFIG.WIDTH + 10) {
        Vfx.drawFlame(ctx, lsx, CONFIG.GROUND_Y - 22, state.time, 1);
      }
      if (rsx >= -10 && rsx <= CONFIG.WIDTH + 10) {
        Vfx.drawFlame(ctx, rsx, CONFIG.GROUND_Y - 22, state.time + 0.4, 1);
      }
    }

    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      if (slot.built && slot.type === 'tower') {
        glowAt(slot.x, CONFIG.GROUND_Y - 28, slot.level >= 3 ? 28 : 22);
      }
    }
  }

  function drawHealthBar(ctx, x, y, w, h, ratio, color) {
    var r = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = '#131624';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = '#3d1c24';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = color || '#63d471';
    ctx.fillRect(x, y, Math.round(w * r), h);
  }

  function drawLevelPips(ctx, centerX, y, level) {
    if (level <= 0) {
      return;
    }
    var totalW = level * 3 - 1;
    var startX = Math.round(centerX - totalW / 2);
    ctx.fillStyle = '#111424';
    ctx.fillRect(startX - 1, y - 1, totalW + 2, 4);
    for (var i = 0; i < level; i++) {
      ctx.fillStyle = i >= 3 ? '#ff9f43' : '#ffd24a';
      ctx.fillRect(startX + i * 3, y, 2, 2);
    }
  }

  function drawKeep(ctx, state, camX) {
    var keep = state.keep;
    var sx = worldToScreenX(keep.x, camX);
    var gy = CONFIG.GROUND_Y;
    var flash = keep.hitFlash > 0;

    if (sx < -40 || sx > CONFIG.WIDTH + 40) {
      return;
    }

    // Draw archer(s) BEHIND the keep (lower z-order & lowered Y so they stand inside the battlements!)
    var keepFlip = false;
    var keepDist = CONFIG.KEEP.range + 20;
    for (var ke = 0; ke < state.enemies.length; ke++) {
      var kDist = Math.abs(state.enemies[ke].x - keep.x);
      if (kDist < keepDist) {
        keepDist = kDist;
        keepFlip = state.enemies[ke].x < keep.x;
      }
    }
    var keepArchF = Math.floor(state.time * 4) % 4;
    if (!Assets.drawFrame(ctx, 'archer', keepArchF, sx - 6, gy - 36, { flipX: keepFlip, scale: 0.10 })) {
      Sprites.drawSprite(ctx, Sprites.ARCHER, Sprites.PALETTES.archer, sx - 10, gy - 48, keepFlip, false);
    }
    if (World.getCardStacks(state, 'royal_guard') > 0) {
      if (!Assets.drawFrame(ctx, 'archer', keepArchF, sx + 6, gy - 36, { flipX: keepFlip, scale: 0.10 })) {
        Sprites.drawSprite(ctx, Sprites.ARCHER, Sprites.PALETTES.archer, sx + 2, gy - 48, keepFlip, false);
      }
    }

    if (!Assets.drawFrame(ctx, 'keep', 0, sx, gy + 2, { scale: 0.175, flashWhite: flash })) {
      ctx.fillStyle = flash ? '#ffffff' : '#6b728e';
      ctx.fillRect(sx - 22, gy - 36, 44, 36);
      ctx.fillStyle = flash ? '#ffffff' : '#4d536b';
      ctx.fillRect(sx - 22, gy - 36, 5, 36);
      ctx.fillRect(sx + 17, gy - 36, 5, 36);

      ctx.fillStyle = flash ? '#ffffff' : '#7a82a1';
      ctx.fillRect(sx - 12, gy - 48, 24, 14);

      ctx.fillStyle = flash ? '#ffffff' : '#969fbd';
      for (var bx = -22; bx <= 16; bx += 8) {
        ctx.fillRect(sx + bx, gy - 40, 5, 4);
      }
      for (var tx = -12; tx <= 6; tx += 8) {
        ctx.fillRect(sx + tx, gy - 52, 5, 4);
      }

      ctx.fillStyle = '#3d2517';
      ctx.fillRect(sx - 7, gy - 18, 14, 18);
      ctx.fillStyle = '#5c3924';
      ctx.fillRect(sx - 5, gy - 16, 10, 16);
      ctx.fillStyle = '#1f130d';
      ctx.fillRect(sx - 1, gy - 16, 1, 16);

      var nightGlow = state.phase === 'night' || state.phase === 'dusk';
      ctx.fillStyle = nightGlow ? '#ffd24a' : '#24293d';
      ctx.fillRect(sx - 15, gy - 28, 4, 6);
      ctx.fillRect(sx + 11, gy - 28, 4, 6);
      ctx.fillRect(sx - 2, gy - 43, 4, 5);

      ctx.fillStyle = '#d4d8e8';
      ctx.fillRect(sx, gy - 64, 1, 12);
      var wave = Math.sin(state.time * 5) > 0 ? 0 : 1;
      ctx.fillStyle = '#d93848';
      ctx.fillRect(sx + 1, gy - 63, 7, 4);
      ctx.fillRect(sx + 8, gy - 63 + wave, 3, 3);
    }

    if (state.rally.activeTimer > 0 && Math.floor(state.time * 10) % 2 === 0) {
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(sx - 23, gy - 41, 2, 2);
      ctx.fillRect(sx + 21, gy - 41, 2, 2);
    }

    if (keep.hp < keep.maxHp) {
      drawHealthBar(ctx, sx - 20, gy - 69, 40, 4, keep.hp / keep.maxHp, '#ffd24a');
    }
  }

  function drawSlots(ctx, state, camX) {
    var gy = CONFIG.GROUND_Y;

    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      var sx = worldToScreenX(slot.x, camX);
      if (sx < -36 || sx > CONFIG.WIDTH + 36) {
        continue;
      }

      if (!slot.built) {
        ctx.fillStyle = '#5c3c24';
        ctx.fillRect(sx - 1, gy - 12, 2, 12);
        ctx.fillStyle = slot.type === 'catapult' ? '#6c496b' : '#a47549';
        ctx.fillRect(sx - 7, gy - 14, 14, 6);
        ctx.fillStyle = slot.type === 'catapult' ? '#9e729c' : '#d4a66a';
        ctx.fillRect(sx - 6, gy - 13, 12, 4);

        var tag = slot.type === 'farm' ? 'F' : slot.type === 'tower' ? 'T' : slot.type === 'catapult' ? 'C' : 'W';
        Sprites.drawText(ctx, tag, sx, gy - 13, '#1f1410', 'center', 1);
        continue;
      }

      if (slot.type === 'farm') {
        var fKey = 'farm_' + Math.max(1, Math.min(4, slot.level));
        var fScale = slot.level >= 4 ? 0.135 : 0.14;
        if (!Assets.drawFrame(ctx, fKey, 0, sx, gy + 1, { scale: fScale })) {
          ctx.fillStyle = '#593722';
          ctx.fillRect(sx - 15, gy - 3, 30, 3);
          ctx.fillStyle = '#3c2415';
          ctx.fillRect(sx - 14, gy - 2, 28, 1);

          var wheatStep = slot.level >= 2 ? 2 : 3;
          for (var wx = -13; wx <= 12; wx += wheatStep) {
            var sway = Math.round(Math.sin(state.time * 2.5 + wx * 0.4) * 0.7);
            ctx.fillStyle = '#c9942a';
            ctx.fillRect(sx + wx, gy - 11, 1, 8);
            ctx.fillStyle = slot.level >= 3 ? '#ffe66d' : '#f5cf5b';
            ctx.fillRect(sx + wx + sway, gy - 14, 2, 4);
          }

          if (slot.level >= 2) {
            ctx.fillStyle = '#8b5a36';
            ctx.fillRect(sx - 15, gy - 8, 30, 1);
            ctx.fillRect(sx - 15, gy - 10, 2, 10);
            ctx.fillRect(sx + 13, gy - 10, 2, 10);
          }
          if (slot.level >= 3) {
            ctx.fillStyle = '#a83333';
            ctx.fillRect(sx - 18, gy - 17, 9, 14);
            ctx.fillStyle = slot.level >= 4 ? '#ffd24a' : '#d9b45b';
            ctx.fillRect(sx - 19, gy - 20, 11, 3);
            ctx.fillStyle = '#5c3820';
            ctx.fillRect(sx - 15, gy - 9, 3, 6);
          } else {
            ctx.fillStyle = '#7c4f2b';
            ctx.fillRect(sx - 16, gy - 12, 2, 12);
          }
          if (slot.level >= 4) {
            ctx.fillStyle = '#fff5b5';
            ctx.fillRect(sx - 14 + (Math.floor(state.time * 6) % 2), gy - 22, 1, 2);
            ctx.fillRect(sx + 10, gy - 17 - (Math.floor(state.time * 4) % 2), 1, 1);
          }
        }
        drawLevelPips(ctx, sx, gy + 2, slot.level);
      } else if (slot.type === 'wall') {
        var flash = slot.hitFlash > 0;
        var ratio = slot.hp / slot.maxHp;

        var wKey = 'wall_' + Math.max(1, Math.min(5, slot.level));
        var wScales = [0.14, 0.13, 0.125, 0.125, 0.12];
        var wScale = wScales[Math.max(0, Math.min(4, slot.level - 1))];
        if (!Assets.drawFrame(ctx, wKey, 0, sx, gy + 1, { scale: wScale, flashWhite: flash })) {
          if (slot.level <= 1) {
            ctx.fillStyle = flash ? '#ffffff' : '#7a4b2a';
            ctx.fillRect(sx - 7, gy - 24, 14, 24);
            ctx.fillStyle = flash ? '#ffffff' : '#9c663b';
            ctx.fillRect(sx - 5, gy - 24, 3, 24);
            ctx.fillRect(sx + 2, gy - 24, 3, 24);
            ctx.fillStyle = flash ? '#ffffff' : '#b87d4b';
            ctx.fillRect(sx - 6, gy - 28, 3, 4);
            ctx.fillRect(sx - 1, gy - 29, 3, 5);
            ctx.fillRect(sx + 4, gy - 28, 3, 4);
            ctx.fillStyle = flash ? '#ffffff' : '#4f301b';
            ctx.fillRect(sx - 7, gy - 16, 14, 3);
            ctx.fillRect(sx - 7, gy - 7, 14, 3);
          } else if (slot.level === 2) {
            ctx.fillStyle = flash ? '#ffffff' : '#6c7387';
            ctx.fillRect(sx - 8, gy - 28, 16, 28);
            ctx.fillStyle = flash ? '#ffffff' : '#8b94ab';
            ctx.fillRect(sx - 6, gy - 26, 5, 6);
            ctx.fillRect(sx + 1, gy - 18, 5, 6);
            ctx.fillRect(sx - 6, gy - 10, 5, 6);
            ctx.fillStyle = flash ? '#ffffff' : '#a7b0c7';
            ctx.fillRect(sx - 8, gy - 32, 5, 4);
            ctx.fillRect(sx - 2, gy - 32, 4, 4);
            ctx.fillRect(sx + 3, gy - 32, 5, 4);
          } else if (slot.level === 3) {
            ctx.fillStyle = flash ? '#ffffff' : '#414a5c';
            ctx.fillRect(sx - 8, gy - 31, 16, 31);
            ctx.fillStyle = flash ? '#ffffff' : '#63708a';
            ctx.fillRect(sx - 6, gy - 29, 12, 27);
            ctx.fillStyle = flash ? '#ffffff' : '#b7c4db';
            ctx.fillRect(sx - 7, gy - 36, 2, 5);
            ctx.fillRect(sx - 1, gy - 37, 2, 6);
            ctx.fillRect(sx + 5, gy - 36, 2, 5);
            ctx.fillRect(sx - 5, gy - 23, 2, 2);
            ctx.fillRect(sx + 3, gy - 23, 2, 2);
          } else if (slot.level === 4) {
            ctx.fillStyle = flash ? '#ffffff' : '#2f374a';
            ctx.fillRect(sx - 9, gy - 34, 18, 34);
            ctx.fillStyle = flash ? '#ffffff' : '#566480';
            ctx.fillRect(sx - 7, gy - 32, 14, 30);
            ctx.fillStyle = flash ? '#ffffff' : '#dbe3f2';
            var spikeDir = slot.side === 'left' ? -1 : 1;
            ctx.fillRect(sx + spikeDir * 9, gy - 24, 3 * spikeDir, 2);
            ctx.fillRect(sx + spikeDir * 9, gy - 14, 3 * spikeDir, 2);
            ctx.fillRect(sx - 8, gy - 39, 2, 5);
            ctx.fillRect(sx - 1, gy - 40, 2, 6);
            ctx.fillRect(sx + 6, gy - 39, 2, 5);
          } else {
            ctx.fillStyle = flash ? '#ffffff' : '#252b3b';
            ctx.fillRect(sx - 10, gy - 37, 20, 37);
            ctx.fillStyle = flash ? '#ffffff' : '#4a5673';
            ctx.fillRect(sx - 8, gy - 35, 16, 33);
            ctx.fillStyle = flash ? '#ffffff' : '#ffd24a';
            ctx.fillRect(sx - 10, gy - 37, 20, 2);
            ctx.fillRect(sx - 10, gy - 19, 20, 2);
            ctx.fillStyle = flash ? '#ffffff' : '#eef2fa';
            var bDir = slot.side === 'left' ? -1 : 1;
            ctx.fillRect(sx + bDir * 10, gy - 28, 3 * bDir, 2);
            ctx.fillRect(sx + bDir * 10, gy - 16, 3 * bDir, 2);
            ctx.fillRect(sx - 8, gy - 42, 3, 5);
            ctx.fillRect(sx - 1, gy - 44, 3, 7);
            ctx.fillRect(sx + 6, gy - 42, 3, 5);
          }
        }

        if (ratio < 0.5 && !flash) {
          ctx.fillStyle = '#1b171c';
          ctx.fillRect(sx - 3, gy - 20, 2, 4);
          ctx.fillRect(sx + 1, gy - 12, 2, 5);
        }
        if (slot.hp < slot.maxHp) {
          drawHealthBar(ctx, sx - 10, gy - 49, 20, 3, ratio, '#78e08f');
        }
        drawLevelPips(ctx, sx, gy + 2, slot.level);
      } else if (slot.type === 'tower') {
        var topOffset = slot.level >= 4 ? 7 : slot.level >= 2 ? 4 : 0;

        var tKey = 'tower_' + Math.max(1, Math.min(5, slot.level));
        var tScales = [0.115, 0.11, 0.11, 0.105, 0.095];
        var tScale = tScales[Math.max(0, Math.min(4, slot.level - 1))];
        if (!Assets.drawFrame(ctx, tKey, 0, sx, gy + 1, { scale: tScale })) {
          if (slot.level <= 1) {
            ctx.fillStyle = '#5c3820';
            ctx.fillRect(sx - 8, gy - 26, 3, 26);
            ctx.fillRect(sx + 5, gy - 26, 3, 26);
            ctx.fillStyle = '#7d4d2c';
            ctx.fillRect(sx - 6, gy - 18, 12, 3);
            ctx.fillRect(sx - 10, gy - 28, 20, 4);
            ctx.fillStyle = '#9c663b';
            ctx.fillRect(sx - 10, gy - 33, 4, 5);
            ctx.fillRect(sx + 6, gy - 33, 4, 5);
          } else if (slot.level === 2) {
            ctx.fillStyle = '#5e6478';
            ctx.fillRect(sx - 9, gy - 16, 18, 16);
            ctx.fillStyle = '#6e4326';
            ctx.fillRect(sx - 8, gy - 30, 3, 14);
            ctx.fillRect(sx + 5, gy - 30, 3, 14);
            ctx.fillStyle = '#8b5a36';
            ctx.fillRect(sx - 10, gy - 32, 20, 4);
            ctx.fillStyle = '#9aa3ba';
            ctx.fillRect(sx - 10, gy - 37, 4, 5);
            ctx.fillRect(sx + 6, gy - 37, 4, 5);
          } else if (slot.level === 3) {
            ctx.fillStyle = '#4c5366';
            ctx.fillRect(sx - 10, gy - 32, 20, 32);
            ctx.fillStyle = '#78829c';
            ctx.fillRect(sx - 11, gy - 34, 22, 4);
            ctx.fillRect(sx - 11, gy - 39, 4, 5);
            ctx.fillRect(sx + 7, gy - 39, 4, 5);
            ctx.fillStyle = '#ff9f43';
            ctx.fillRect(sx + 7, gy - 42, 3, 3);
            ctx.fillStyle = '#ffe66d';
            ctx.fillRect(sx + 8, gy - 43, 1, 2);
          } else {
            ctx.fillStyle = slot.level >= 5 ? '#353c4f' : '#434a5e';
            ctx.fillRect(sx - 11, gy - 35, 22, 35);
            ctx.fillStyle = slot.level >= 5 ? '#ffd24a' : '#8d96b0';
            ctx.fillRect(sx - 12, gy - 37, 24, 3);
            ctx.fillStyle = '#6f7894';
            ctx.fillRect(sx - 12, gy - 42, 4, 5);
            ctx.fillRect(sx + 8, gy - 42, 4, 5);
            ctx.fillStyle = '#ff9f43';
            ctx.fillRect(sx - 11, gy - 45, 3, 3);
            ctx.fillRect(sx + 8, gy - 45, 3, 3);
            if (slot.level >= 5) {
              ctx.fillStyle = '#ffe66d';
              ctx.fillRect(sx - 10, gy - 47, 1, 2);
              ctx.fillRect(sx + 9, gy - 47, 1, 2);
            }
          }
        }

        if (state.rally.activeTimer > 0 && Math.floor(state.time * 10) % 2 === 0) {
          ctx.fillStyle = '#ffe66d';
          ctx.fillRect(sx - 11, gy - 36 - topOffset, 2, 2);
          ctx.fillRect(sx + 9, gy - 36 - topOffset, 2, 2);
        }

        var flip = slot.side === 'left';
        var bestDist = CONFIG.BUILDINGS.tower.range + 20;
        for (var e = 0; e < state.enemies.length; e++) {
          var dist = Math.abs(state.enemies[e].x - slot.x);
          if (dist < bestDist) {
            bestDist = dist;
            flip = state.enemies[e].x < slot.x;
          }
        }
        var archerBottomY = gy - 28 - topOffset;
        var tArchF = Math.floor(state.time * 4 + i) % 4;
        if (slot.level >= 4) {
          if (!Assets.drawFrame(ctx, 'archer', tArchF, sx - 4, archerBottomY, { flipX: flip, scale: 0.10 })) {
            Sprites.drawSprite(ctx, Sprites.ARCHER, Sprites.PALETTES.archer, sx - 8, gy - 40 - topOffset, flip, false);
          }
          if (!Assets.drawFrame(ctx, 'archer', tArchF, sx + 4, archerBottomY, { flipX: flip, scale: 0.10 })) {
            Sprites.drawSprite(ctx, Sprites.ARCHER, Sprites.PALETTES.archer, sx, gy - 40 - topOffset, flip, false);
          }
        } else {
          if (!Assets.drawFrame(ctx, 'archer', tArchF, sx, archerBottomY, { flipX: flip, scale: 0.10 })) {
            Sprites.drawSprite(ctx, Sprites.ARCHER, Sprites.PALETTES.archer, sx - 4, gy - 40 - topOffset, flip, false);
          }
        }
        drawLevelPips(ctx, sx, gy + 2, slot.level);
      } else if (slot.type === 'catapult') {
        var cKey = 'catapult_' + Math.max(1, Math.min(5, slot.level));
        if (!Assets.drawFrame(ctx, cKey, 0, sx, gy + 1, { flipX: slot.side === 'left', scale: 0.13 })) {
          var dir = slot.side === 'left' ? -1 : 1;
          var wood = slot.level >= 4 ? '#3d4559' : slot.level >= 2 ? '#61412b' : '#7d4d2c';
          var trim = slot.level >= 5 ? '#ffd24a' : slot.level >= 3 ? '#9aa3ba' : '#a87444';

          ctx.fillStyle = wood;
          ctx.fillRect(sx - 11, gy - 8, 22, 5);
          ctx.fillStyle = trim;
          ctx.fillRect(sx - 9, gy - 12, 3, 4);
          ctx.fillRect(sx + 6, gy - 12, 3, 4);
          ctx.fillRect(sx - 11, gy - 8, 22, 1);

          ctx.fillStyle = '#261b17';
          ctx.fillRect(sx - 9, gy - 5, 5, 5);
          ctx.fillRect(sx + 4, gy - 5, 5, 5);
          ctx.fillStyle = trim;
          ctx.fillRect(sx - 7, gy - 3, 1, 1);
          ctx.fillRect(sx + 6, gy - 3, 1, 1);

          var kicked = slot.fireTimer > CONFIG.BUILDINGS.catapult.levels[slot.level - 1].fireInterval - 0.25;
          ctx.fillStyle = wood;
          if (kicked) {
            ctx.fillRect(sx - 1, gy - 20, 3, 13);
          } else {
            ctx.fillRect(sx - dir * 8, gy - 15, 10, 2);
            ctx.fillRect(sx - 2, gy - 14, 3, 7);
            ctx.fillStyle = slot.level >= 4 ? '#ff9f43' : '#95a5a6';
            ctx.fillRect(sx - dir * 10, gy - 19, 5, 4);
            if (slot.level >= 4) {
              ctx.fillStyle = '#ffe66d';
              ctx.fillRect(sx - dir * 9, gy - 20, 3, 2);
            }
          }
        }

        if (state.rally.activeTimer > 0 && Math.floor(state.time * 10) % 2 === 0) {
          ctx.fillStyle = '#ffe66d';
          ctx.fillRect(sx - 12, gy - 16, 2, 2);
          ctx.fillRect(sx + 10, gy - 16, 2, 2);
        }
        drawLevelPips(ctx, sx, gy + 2, slot.level);
      }
    }
  }

  function drawCoins(ctx, state, camX) {
    for (var i = 0; i < state.droppedCoins.length; i++) {
      var coin = state.droppedCoins[i];
      var sx = worldToScreenX(coin.x, camX);
      if (sx < -10 || sx > CONFIG.WIDTH + 10) {
        continue;
      }
      var frameIdx = Math.floor(coin.anim) % 2;
      if (!Assets.drawFrame(ctx, 'coin', frameIdx, sx, Math.round(coin.y + 3), {})) {
        var frame = frameIdx === 0 ? Sprites.COIN_1 : Sprites.COIN_2;
        var offsetX = frame[0].length === 6 ? -3 : -2;
        Sprites.drawSprite(ctx, frame, Sprites.PALETTES.coin, sx + offsetX, Math.round(coin.y - 3), false, false);
      }
    }
  }

  function drawEnemies(ctx, state, camX) {
    for (var i = 0; i < state.enemies.length; i++) {
      var enemy = state.enemies[i];
      var sx = worldToScreenX(enemy.x, camX);
      if (sx < -30 || sx > CONFIG.WIDTH + 30) {
        continue;
      }

      var frameIdx = Math.floor(enemy.animTime) % 2;
      var flip = enemy.dir < 0;
      var flash = enemy.hitFlash > 0;
      var drawY = Math.round(enemy.y - enemy.height);
      var sprite = null;
      var pal = null;

      if (enemy.type === 'slime') {
        sprite = frameIdx === 0 ? Sprites.SLIME_1 : Sprites.SLIME_2;
        pal = Sprites.PALETTES.slime;
      } else if (enemy.type === 'goblin') {
        sprite = frameIdx === 0 ? Sprites.GOBLIN_1 : Sprites.GOBLIN_2;
        pal = Sprites.PALETTES.goblin;
      } else if (enemy.type === 'garcher') {
        sprite = frameIdx === 0 ? Sprites.GARCHER_1 : Sprites.GARCHER_2;
        pal = Sprites.PALETTES.garcher;
      } else if (enemy.type === 'mage') {
        sprite = frameIdx === 0 ? Sprites.MAGE_1 : Sprites.MAGE_2;
        pal = Sprites.PALETTES.mage;
      } else if (enemy.type === 'skeleton') {
        sprite = frameIdx === 0 ? Sprites.SKELETON_1 : Sprites.SKELETON_2;
        pal = Sprites.PALETTES.skeleton;
      } else if (enemy.type === 'bat') {
        sprite = frameIdx === 0 ? Sprites.BAT_1 : Sprites.BAT_2;
        pal = Sprites.PALETTES.bat;
      } else if (enemy.type === 'sapper') {
        sprite = frameIdx === 0 ? Sprites.SAPPER_1 : Sprites.SAPPER_2;
        pal = Sprites.PALETTES.sapper;
      } else if (enemy.type === 'warlord') {
        sprite = frameIdx === 0 ? Sprites.WARLORD_1 : Sprites.WARLORD_2;
        pal = Sprites.PALETTES.warlord;
      } else if (enemy.type === 'necromancer') {
        sprite = frameIdx === 0 ? Sprites.NECRO_1 : Sprites.NECRO_2;
        pal = Sprites.PALETTES.necromancer;
      } else if (enemy.type === 'wyvern') {
        sprite = frameIdx === 0 ? Sprites.WYVERN_1 : Sprites.WYVERN_2;
        pal = Sprites.PALETTES.wyvern;
      } else {
        sprite = frameIdx === 0 ? Sprites.TROLL_1 : Sprites.TROLL_2;
        pal = Sprites.PALETTES.troll;
      }

      if (enemy.elite && !flash) {
        ctx.fillStyle = 'rgba(255, 56, 56, 0.35)';
        ctx.fillRect(sx - Math.round(enemy.width / 2) - 1, drawY - 1, enemy.width + 2, enemy.height + 2);
      }

      if (enemy.type === 'necromancer') {
        var nState = (enemy.animStateTimer > 0 && enemy.animState) ? enemy.animState : 'move';
        var nKey = nState === 'attack' ? 'necromancer_attack' : (nState === 'summon' ? 'necromancer_summon' : 'necromancer');
        var nDur = 0.60;
        var nFrame = nState === 'move'
          ? Math.floor(state.time * 8 + i) % 6
          : Math.min(5, Math.floor(((nDur - enemy.animStateTimer) / nDur) * 6));
        if (!Assets.drawFrame(ctx, nKey, nFrame, sx, Math.round(enemy.y) + 4, { flipX: flip, scale: 0.40, flashWhite: flash })) {
          Sprites.drawSprite(ctx, sprite, pal, sx - Math.round(enemy.width / 2), drawY, flip, flash);
        }
      } else if (enemy.type === 'troll') {
        var tState = (enemy.animStateTimer > 0 && enemy.animState) ? enemy.animState : 'move';
        var tKey = tState === 'attack' ? 'troll_attack' : (tState === 'summon' ? 'troll_summon' : 'troll');
        var tMax = tState === 'summon' ? 5 : 6;
        var tDur = tState === 'summon' ? 0.50 : 0.60;
        var tFrame = tState === 'move'
          ? Math.floor(enemy.animTime * 1.4) % 6
          : Math.min(tMax - 1, Math.floor(((tDur - enemy.animStateTimer) / tDur) * tMax));
        if (!Assets.drawFrame(ctx, tKey, tFrame, sx, Math.round(enemy.y) + 4, { flipX: flip, scale: 0.50, flashWhite: flash })) {
          Sprites.drawSprite(ctx, sprite, pal, sx - Math.round(enemy.width / 2), drawY, flip, flash);
        }
      } else if (enemy.type === 'wyvern') {
        var wyState = (enemy.animStateTimer > 0 && enemy.animState) ? enemy.animState : 'move';
        var wyKey = wyState === 'attack' ? 'wyvern_attack' : (wyState === 'summon' ? 'wyvern_summon' : 'wyvern');
        var wyMax = wyState === 'summon' ? 5 : 6;
        var wyDur = wyState === 'summon' ? 0.50 : 0.60;
        var wyFrame = wyState === 'move'
          ? Math.floor(state.time * 8 + i) % 6
          : Math.min(wyMax - 1, Math.floor(((wyDur - enemy.animStateTimer) / wyDur) * wyMax));
        if (!Assets.drawFrame(ctx, wyKey, wyFrame, sx, Math.round(enemy.y) + 12, { flipX: flip, scale: 0.55, flashWhite: flash })) {
          Sprites.drawSprite(ctx, sprite, pal, sx - Math.round(enemy.width / 2), drawY, flip, flash);
        }
      } else if (enemy.type === 'warlord') {
        var wlState = (enemy.animStateTimer > 0 && enemy.animState) ? enemy.animState : 'move';
        var wlKey = wlState === 'attack' ? 'warlord_attack' : (wlState === 'summon' ? 'warlord_summon' : 'warlord');
        var wlMax = wlState === 'summon' ? 5 : 6;
        var wlDur = wlState === 'summon' ? 0.50 : 0.60;
        var wlFrame = wlState === 'move'
          ? Math.floor(enemy.animTime * 1.4) % 6
          : Math.min(wlMax - 1, Math.floor(((wlDur - enemy.animStateTimer) / wlDur) * wlMax));
        if (!Assets.drawFrame(ctx, wlKey, wlFrame, sx, Math.round(enemy.y) + 4, { flipX: flip, scale: 0.40, flashWhite: flash })) {
          Sprites.drawSprite(ctx, sprite, pal, sx - Math.round(enemy.width / 2), drawY, flip, flash);
        }
      } else {
        var ENEMY_SCALES = {
          slime: 0.085,
          goblin: 0.10,
          skeleton: 0.11,
          bat: 0.095,
          sapper: 0.10,
          garcher: 0.125,
          mage: 0.135
        };
        var eF = Math.floor(state.time * 8 + i) % 6;
        var eSc = ENEMY_SCALES[enemy.type] || 0.11;
        if (!Assets.drawFrame(ctx, enemy.type, eF, sx, Math.round(enemy.y) + 1, { flipX: flip, scale: eSc, flashWhite: flash })) {
          Sprites.drawSprite(ctx, sprite, pal, sx - Math.round(enemy.width / 2), drawY, flip, flash);
        }
      }

      if (enemy.elite) {
        ctx.fillStyle = '#ff3838';
        ctx.fillRect(sx - 1, drawY - 3, 2, 2);
      }
      if (enemy.stunTimer > 0) {
        var stShift = Math.floor(state.time * 10) % 2 === 0 ? -3 : 3;
        ctx.fillStyle = '#ffe66d';
        ctx.fillRect(sx + stShift, drawY - 4, 2, 2);
        ctx.fillRect(sx - stShift, drawY - 4, 1, 1);
      }
      if (enemy.slowTimer > 0) {
        ctx.fillStyle = '#74b9ff';
        ctx.fillRect(sx - 3, drawY - 2, 2, 2);
      }
      if (enemy.burnTimer > 0 && Math.floor(state.time * 10) % 2 === 0) {
        ctx.fillStyle = '#ff9f43';
        ctx.fillRect(sx + 2, drawY - 2, 2, 2);
      }

      if (!enemy.boss && enemy.hp < enemy.maxHp) {
        drawHealthBar(ctx, sx - 6, drawY - 5, 12, 2, enemy.hp / enemy.maxHp, '#ff6b6b');
      }
    }
  }

  function getEnemySpriteSet(type) {
    if (type === 'slime') return { f1: Sprites.SLIME_1, f2: Sprites.SLIME_2, palette: Sprites.PALETTES.slime };
    if (type === 'goblin') return { f1: Sprites.GOBLIN_1, f2: Sprites.GOBLIN_2, palette: Sprites.PALETTES.goblin };
    if (type === 'garcher') return { f1: Sprites.GARCHER_1, f2: Sprites.GARCHER_2, palette: Sprites.PALETTES.garcher };
    if (type === 'mage') return { f1: Sprites.MAGE_1, f2: Sprites.MAGE_2, palette: Sprites.PALETTES.mage };
    if (type === 'skeleton') return { f1: Sprites.SKELETON_1, f2: Sprites.SKELETON_2, palette: Sprites.PALETTES.skeleton };
    if (type === 'bat') return { f1: Sprites.BAT_1, f2: Sprites.BAT_2, palette: Sprites.PALETTES.bat };
    if (type === 'sapper') return { f1: Sprites.SAPPER_1, f2: Sprites.SAPPER_2, palette: Sprites.PALETTES.sapper };
    if (type === 'warlord') return { f1: Sprites.WARLORD_1, f2: Sprites.WARLORD_2, palette: Sprites.PALETTES.warlord };
    if (type === 'necromancer') return { f1: Sprites.NECRO_1, f2: Sprites.NECRO_2, palette: Sprites.PALETTES.necromancer };
    if (type === 'wyvern') return { f1: Sprites.WYVERN_1, f2: Sprites.WYVERN_2, palette: Sprites.PALETTES.wyvern };
    if (type === 'troll') return { f1: Sprites.TROLL_1, f2: Sprites.TROLL_2, palette: Sprites.PALETTES.troll };
    return null;
  }

  function getHeroSpriteSet(heroId) {
    if (heroId === 'king') {
      return { idle: Sprites.KING_IDLE, walk1: Sprites.KING_WALK_1, walk2: Sprites.KING_WALK_2, palette: Sprites.PALETTES.king };
    }
    if (heroId === 'warden') {
      return { idle: Sprites.WARDEN_IDLE, walk1: Sprites.WARDEN_WALK_1, walk2: Sprites.WARDEN_WALK_2, palette: Sprites.PALETTES.warden };
    }
    if (heroId === 'alchemist') {
      return { idle: Sprites.ALCHEMIST_IDLE, walk1: Sprites.ALCHEMIST_WALK_1, walk2: Sprites.ALCHEMIST_WALK_2, palette: Sprites.PALETTES.alchemist };
    }
    if (heroId === 'ranger') {
      return { idle: Sprites.RANGER_IDLE, walk1: Sprites.RANGER_WALK_1, walk2: Sprites.RANGER_WALK_2, palette: Sprites.PALETTES.ranger };
    }
    if (heroId === 'pyromancer') {
      return { idle: Sprites.PYRO_IDLE, walk1: Sprites.PYRO_WALK_1, walk2: Sprites.PYRO_WALK_2, palette: Sprites.PALETTES.pyromancer };
    }
    if (heroId === 'frostblade') {
      return { idle: Sprites.WARDEN_IDLE, walk1: Sprites.WARDEN_WALK_1, walk2: Sprites.WARDEN_WALK_2, palette: Sprites.PALETTES.warden };
    }
    if (heroId === 'solarius') {
      return { idle: Sprites.VALKYRIE_IDLE, walk1: Sprites.VALKYRIE_WALK_1, walk2: Sprites.VALKYRIE_WALK_2, palette: Sprites.PALETTES.valkyrie };
    }
    if (heroId === 'lord_shinobi') {
      return { idle: Sprites.PYRO_IDLE, walk1: Sprites.PYRO_WALK_1, walk2: Sprites.PYRO_WALK_2, palette: Sprites.PALETTES.pyromancer };
    }
    if (heroId === 'valkyrie') {
      return { idle: Sprites.VALKYRIE_IDLE, walk1: Sprites.VALKYRIE_WALK_1, walk2: Sprites.VALKYRIE_WALK_2, palette: Sprites.PALETTES.valkyrie };
    }
    return { idle: Sprites.SQUIRE_IDLE, walk1: Sprites.SQUIRE_WALK_1, walk2: Sprites.SQUIRE_WALK_2, palette: Sprites.PALETTES.squire };
  }

  function drawKing(ctx, state, camX) {
    var king = state.king;
    var hero = World.getHero(state);
    var sx = worldToScreenX(king.x, camX);

    if (king.hitCooldown > 0 && Math.floor(state.time * 16) % 2 === 0) {
      return;
    }

    var set = getHeroSpriteSet(hero.id);
    var heroFrame = king.animTime > 0 ? (1 + (Math.floor(king.animTime) % 2)) : 0;
    var sprite = heroFrame === 0 ? set.idle : (heroFrame === 1 ? set.walk1 : set.walk2);

    var HERO_SCALES = {
      squire: 0.115,
      king: 0.125,
      warden: 0.15,
      alchemist: 0.14,
      ranger: 0.165,
      pyromancer: 0.165,
      frostblade: 0.175,
      valkyrie: 0.21,
      solarius: 0.135,
      lord_shinobi: 0.21
    };
    var PROJ_SCALES = {
      solar_lance_proj: 0.14,
      ranger_arrow: 0.12,
      ranger_arrow_fire: 0.12,
      pyromancer_fireball: 0.13,
      frostblade_wave: 0.15,
      valkyrie_spear_proj: 0.13,
      alchemist_bomb_proj: 0.14
    };
    var flip = king.facing < 0;
    if (hero.id === 'lord_shinobi' && king.shinobi) {
      var sh = king.shinobi;
      var shKey = 'lord_shinobi';
      var shFrame = Math.floor(state.time * 7) % 4;
      var shScale = 0.21;
      var shAnchorY = CONFIG.GROUND_Y + 2;

      if (sh.meteorStage === 1) {
        shKey = 'lord_shinobi_q_cast';
        shFrame = Math.min(4, Math.floor(((0.50 - sh.meteorTimer) / 0.50) * 5));
        shScale = 0.22;
        shAnchorY = CONFIG.GROUND_Y + 3;
      } else if (sh.titanTimer > 0) {
        shScale = 0.24;
        shAnchorY = CONFIG.GROUND_Y + 4;
        if (sh.state === 'transform' && sh.stateTimer > 0) {
          shKey = 'lord_shinobi_transform';
          shFrame = Math.min(4, Math.floor(((0.67 - sh.stateTimer) / 0.67) * 5));
        } else if (sh.state === 'titan_atk' && sh.stateTimer > 0) {
          shKey = 'lord_shinobi_titan_atk';
          shFrame = Math.min(5, Math.floor(((0.57 - sh.stateTimer) / 0.57) * 6));
        } else if (sh.state === 'titan_blk' && sh.stateTimer > 0) {
          shKey = 'lord_shinobi_titan_blk';
          shFrame = Math.min(3, Math.floor(((0.42 - sh.stateTimer) / 0.42) * 4));
        } else {
          shKey = 'lord_shinobi_titan_idle';
          shFrame = Math.floor(state.time * 7) % 4;
        }
      } else {
        if (sh.state === 'fire' && sh.stateTimer > 0) {
          shKey = 'lord_shinobi_fire';
          shFrame = Math.min(5, Math.floor(((0.50 - sh.stateTimer) / 0.50) * 6));
        } else if (sh.state === 'block' && sh.stateTimer > 0) {
          shKey = 'lord_shinobi_block';
          shFrame = Math.min(3, Math.floor(((0.42 - sh.stateTimer) / 0.42) * 4));
        } else if (king.animTime > 0) {
          shKey = 'lord_shinobi_move';
          shFrame = Math.floor(king.animTime * 1.4) % 6;
        }
      }

      if (!Assets.drawFrame(ctx, shKey, shFrame, sx, shAnchorY, { flipX: flip, scale: shScale, flashWhite: king.hurtFlash > 0 })) {
        Sprites.drawSprite(ctx, sprite, set.palette, sx - 6, CONFIG.GROUND_Y - 16, flip, king.hurtFlash > 0);
      }

      // Draw Twin Meteor animated overlays at meteor target position
      if (sh.meteorStage >= 2 && sh.meteorStage <= 4) {
        var msx = worldToScreenX(sh.meteorX, camX);
        var mFlip = sh.meteorFacing < 0;
        var mKey = sh.meteorStage === 4 ? 'lord_shinobi_impact' : 'lord_shinobi_met1';
        var mDur = sh.meteorStage === 4 ? 0.83 : 0.58;
        var mFrame = Math.min(1, Math.floor(((mDur - sh.meteorTimer) / mDur) * 2));
        Assets.drawFrame(ctx, mKey, mFrame, msx - sh.meteorFacing * 6, CONFIG.GROUND_Y + 4, { flipX: mFlip, scale: 0.28 });
      }

      // Ongoing AOE Burn flames on scorched ground crater
      if (sh.burnZoneTimer > 0) {
        var bCenter = worldToScreenX(sh.burnZoneX, camX);
        if (!Assets.drawFrame(ctx, 'lord_shinobi_burn', 0, bCenter, CONFIG.GROUND_Y + 3, { scale: 0.26 })) {
          if (Vfx) {
            for (var bf = -2; bf <= 2; bf++) {
              var bfx = bCenter + bf * 14;
              if (bfx >= -10 && bfx <= CONFIG.WIDTH + 10) {
                Vfx.drawFlame(ctx, bfx, CONFIG.GROUND_Y, state.time + bf * 0.35, 1);
              }
            }
          }
        }
      }
    } else if (hero.id === 'solarius') {
      var sol = king.solarius || { state: 'idle', stateTimer: 0 };
      var solKey = 'solarius';
      var solFrame = Math.floor(state.time * 8) % 6;
      var solScale = 0.135;
      if (sol.state === 'nova' && sol.stateTimer > 0) {
        solKey = 'solarius_nova';
        solFrame = Math.min(5, Math.floor(((0.67 - sol.stateTimer) / 0.67) * 6));
        solScale = 0.145;
      } else if (sol.state === 'lance' && sol.stateTimer > 0) {
        solKey = 'solarius_lance';
        solFrame = Math.min(4, Math.floor(((0.50 - sol.stateTimer) / 0.50) * 5));
      } else if (sol.state === 'block' && sol.stateTimer > 0) {
        solKey = 'solarius_block';
        solFrame = Math.min(3, Math.floor(((0.40 - sol.stateTimer) / 0.40) * 4));
      } else if (king.animTime > 0) {
        solKey = 'solarius_move';
        solFrame = Math.floor(king.animTime * 1.4) % 6;
      }
      if (!Assets.drawFrame(ctx, solKey, solFrame, sx, CONFIG.GROUND_Y + 2, { flipX: flip, scale: solScale, flashWhite: king.hurtFlash > 0 })) {
        Sprites.drawSprite(ctx, sprite, set.palette, sx - 6, CONFIG.GROUND_Y - 16, flip, king.hurtFlash > 0);
      }
    } else {
      var hScale = HERO_SCALES[hero.id] || 0.14;
      var hKey = hero.id;
      var hFrame = Math.floor(state.time * 7) % 4;
      if (king.animState && king.animStateTimer > 0 && king.animStateDur > 0) {
        var stKey = hero.id + '_' + king.animState;
        if (Assets.isReady(stKey)) {
          hKey = stKey;
          var stMax = Assets.MANIFEST[stKey].frames || 4;
          hFrame = Math.min(stMax - 1, Math.floor(((king.animStateDur - king.animStateTimer) / king.animStateDur) * stMax));
        }
      } else if (king.animTime > 0 && Assets.isReady(hero.id + '_move')) {
        hKey = hero.id + '_move';
        hFrame = Math.floor(king.animTime * 1.5) % 6;
      }
      if (!Assets.drawFrame(ctx, hKey, hFrame, sx, CONFIG.GROUND_Y + 2, { flipX: flip, scale: hScale, flashWhite: king.hurtFlash > 0 })) {
        Sprites.drawSprite(ctx, sprite, set.palette, sx - 6, CONFIG.GROUND_Y - 16, flip, king.hurtFlash > 0);
      }
    }

    if (hero.shieldBlock && hero.id !== 'lord_shinobi' && hero.id !== 'solarius' && hero.id !== 'warden' && hero.id !== 'valkyrie') {
      ctx.fillStyle = '#9db4ff';
      ctx.fillRect(sx + king.facing * 6, CONFIG.GROUND_Y - 11, 1, 5);
    }

    if (state.rally.activeTimer > 0 && Math.floor(state.time * 12) % 2 === 0) {
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(sx - 8, CONFIG.GROUND_Y - 14, 1, 2);
      ctx.fillRect(sx + 7, CONFIG.GROUND_Y - 14, 1, 2);
      ctx.fillRect(sx - 1, CONFIG.GROUND_Y - 19, 2, 1);
    }
  }

  function drawArrows(ctx, state, camX) {
    var PROJ_SCALES = {
      solar_lance_proj: 0.14,
      ranger_arrow: 0.12,
      ranger_arrow_fire: 0.12,
      pyromancer_fireball: 0.13,
      frostblade_wave: 0.15,
      valkyrie_spear_proj: 0.13,
      alchemist_bomb_proj: 0.14
    };
    for (var i = 0; i < state.arrows.length; i++) {
      var a = state.arrows[i];
      var sx = worldToScreenX(a.x, camX);
      var sy = Math.round(a.y);
      if (sx < -10 || sx > CONFIG.WIDTH + 10) {
        continue;
      }
      if (a.projSprite && Assets.isReady(a.projSprite)) {
        var maxF = (Assets.MANIFEST[a.projSprite] && Assets.MANIFEST[a.projSprite].frames) || 1;
        var pf = maxF > 1 ? (Math.floor(state.time * 12 + i) % maxF) : 0;
        var psc = PROJ_SCALES[a.projSprite] || 0.14;
        Assets.drawFrame(ctx, a.projSprite, pf, sx, sy + 5, { flipX: a.vx < 0, scale: psc });
        continue;
      }
      var dirX = a.vx >= 0 ? 1 : -1;
      var dirY = Math.max(-1, Math.min(1, Math.round(a.vy / 120)));
      ctx.fillStyle = a.fireArrow ? '#ff9f43' : '#d4b483';
      ctx.fillRect(sx - dirX * 2, sy - dirY, 2, 1);
      ctx.fillRect(sx, sy, 2, 1);
      ctx.fillStyle = a.fireArrow ? '#ffe66d' : '#f5f2e6';
      ctx.fillRect(sx + dirX * 2, sy + dirY, 1, 1);
    }
  }

  function drawBoulders(ctx, state, camX) {
    for (var i = 0; i < state.boulders.length; i++) {
      var b = state.boulders[i];
      var sx = worldToScreenX(b.x, camX);
      var sy = Math.round(b.y);
      if (sx < -16 || sx > CONFIG.WIDTH + 16) {
        continue;
      }
      var bKey = b.fire ? 'boulder_fire' : b.slow ? 'boulder_frost' : 'boulder';
      if (Assets.isReady(bKey)) {
        Assets.drawFrame(ctx, bKey, 0, sx, sy + 7, { flipX: b.vx < 0, scale: 0.08 });
        continue;
      }
      if (b.fire) {
        // Fire trail particles
        ctx.fillStyle = 'rgba(255, 107, 53, 0.5)';
        ctx.fillRect(sx - Math.sign(b.vx) * 6, sy - 2, 4, 4);
        ctx.fillStyle = '#d93848';
        ctx.fillRect(sx - 5, sy - 4, 10, 8);
        ctx.fillStyle = '#ff7b29';
        ctx.fillRect(sx - 4, sy - 4, 8, 8);
        ctx.fillStyle = '#ffe66d';
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
        ctx.fillStyle = '#fff9c4';
        ctx.fillRect(sx - 1, sy - 1, 2, 2);
      } else {
        ctx.fillStyle = '#57606f';
        ctx.fillRect(sx - 3, sy - 3, 6, 6);
        ctx.fillStyle = '#a4b0be';
        ctx.fillRect(sx - 2, sy - 2, 3, 3);
      }
    }
  }

  function drawEnemyProjectiles(ctx, state, camX) {
    for (var i = 0; i < state.enemyProjectiles.length; i++) {
      var p = state.enemyProjectiles[i];
      var sx = worldToScreenX(p.x, camX);
      var sy = Math.round(p.y);

      // Ground danger indicator for arcing fireballs
      if (p.targetX !== null && p.targetX !== undefined && Math.floor(state.time * 10) % 2 === 0) {
        var tx = worldToScreenX(p.targetX, camX);
        if (tx >= 0 && tx <= CONFIG.WIDTH) {
          ctx.fillStyle = 'rgba(255, 75, 75, 0.7)';
          ctx.fillRect(tx - 4, CONFIG.GROUND_Y - 1, 8, 2);
        }
      }

      if (sx < -12 || sx > CONFIG.WIDTH + 12) {
        continue;
      }

      if (p.type === 'dark_arrow') {
        if (Assets.isReady('garcher_arrow')) {
          Assets.drawFrame(ctx, 'garcher_arrow', 0, sx, sy + 2, { flipX: p.vx < 0, scale: 0.11 });
          continue;
        }
        var dirX = p.vx >= 0 ? 1 : -1;
        ctx.fillStyle = '#2d1e2f';
        ctx.fillRect(sx - dirX * 2, sy, 4, 1);
        ctx.fillStyle = '#ff3838';
        ctx.fillRect(sx + dirX * 2, sy, 1, 1);
      } else if (p.type === 'void_orb') {
        if (Assets.isReady('necro_void_orb')) {
          Assets.drawFrame(ctx, 'necro_void_orb', 0, sx, sy + 6, { flipX: p.vx < 0, scale: 0.28 });
          continue;
        }
        var vdir = p.vx >= 0 ? 1 : -1;
        ctx.fillStyle = 'rgba(176, 110, 243, 0.45)';
        ctx.fillRect(sx - vdir * 6, sy - 2, 5, 4);
        ctx.fillStyle = '#6c1fa8';
        ctx.fillRect(sx - 3, sy - 3, 6, 6);
        ctx.fillStyle = '#e066ff';
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx - 1, sy - 1, 2, 2);
      } else {
        // fireball / wyvern_fire with blazing trail (custom cyan-gold Wyvern breath!)
        if (p.type === 'wyvern_fire' && Assets.isReady('wyvern_fire_proj')) {
          var wff = Math.floor(state.time * 12 + i) % 4;
          Assets.drawFrame(ctx, 'wyvern_fire_proj', wff, sx, sy + 6, { flipX: p.vx < 0, scale: 0.28 });
          continue;
        }
        if (p.type === 'fireball' && Assets.isReady('mage_fireball')) {
          Assets.drawFrame(ctx, 'mage_fireball', 0, sx, sy + 5, { flipX: p.vx < 0, scale: 0.11 });
          continue;
        }
        var fdir = p.vx >= 0 ? 1 : -1;
        ctx.fillStyle = 'rgba(255, 123, 41, 0.55)';
        ctx.fillRect(sx - fdir * 6, sy - 2, 5, 4);
        ctx.fillStyle = '#d93848';
        ctx.fillRect(sx - 3, sy - 3, 6, 6);
        ctx.fillStyle = '#ff9f43';
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
        ctx.fillStyle = '#ffe66d';
        ctx.fillRect(sx - 1, sy - 1, 2, 2);
      }
    }
  }

  function drawParticlesAndTexts(ctx, state, camX) {
    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      var sx = worldToScreenX(p.x, camX);
      if (sx < -4 || sx > CONFIG.WIDTH + 4) {
        continue;
      }
      ctx.fillStyle = p.color;
      ctx.fillRect(sx, Math.round(p.y), p.size, p.size);
    }

    for (var j = 0; j < state.floatingTexts.length; j++) {
      var ft = state.floatingTexts[j];
      var tx = worldToScreenX(ft.x, camX);
      Sprites.drawText(ctx, ft.text, tx, Math.round(ft.y), ft.color, 'center', 1, '#101321');
    }
  }

  function drawDiegeticPrompt(ctx, state, camX) {
    if (state.phase === 'title' || state.phase === 'stage_select' || state.phase === 'gacha' || state.phase === 'card_select' || state.phase === 'gameover' || state.phase === 'victory') {
      return;
    }
    var slot = Game.findActiveSlot(state);
    if (!slot) {
      return;
    }

    var act = World.getSlotAction(slot, state);
    if (act.action === 'none') {
      return;
    }

    var text = act.action === 'cooldown'
      ? act.label
      : '[E] ' + act.label + ' ' + act.cost + 'G';
    var boxW = Sprites.measureText(text, 1) + 8;
    var sx = worldToScreenX(slot.x, camX);
    var clampedX = Math.max(boxW / 2 + 4, Math.min(CONFIG.WIDTH - boxW / 2 - 4, sx));
    var boxY = CONFIG.GROUND_Y - (slot.built ? 54 : 30);

    ctx.fillStyle = 'rgba(13, 16, 31, 0.9)';
    ctx.fillRect(Math.round(clampedX - boxW / 2), boxY, boxW, 11);
    ctx.fillStyle = act.action === 'cooldown' ? '#ff9f43' : (act.canAfford ? '#ffd24a' : '#d9534f');
    ctx.fillRect(Math.round(clampedX - boxW / 2), boxY, boxW, 1);
    ctx.fillRect(Math.round(clampedX - boxW / 2), boxY + 10, boxW, 1);

    Sprites.drawText(
      ctx,
      text,
      clampedX,
      boxY + 3,
      act.action === 'cooldown' ? '#ffbe76' : (act.canAfford ? '#ffe66d' : '#ff8a8a'),
      'center',
      1
    );
  }

  function drawMiniRadar(ctx, state, camX) {
    var rx = 80;
    var ry = 20;
    var rw = 160;
    var rh = 6;
    var worldSpan = CONFIG.WORLD_MAX_X - CONFIG.WORLD_MIN_X;

    function toRadarX(worldX) {
      return rx + Math.round(((worldX - CONFIG.WORLD_MIN_X) / worldSpan) * rw);
    }

    ctx.fillStyle = 'rgba(10, 12, 24, 0.78)';
    ctx.fillRect(rx, ry, rw, rh);
    ctx.fillStyle = '#2c3352';
    ctx.fillRect(rx, ry + rh, rw, 1);

    var viewLeft = toRadarX(camX);
    var viewRight = toRadarX(camX + CONFIG.WIDTH);
    ctx.fillStyle = 'rgba(157, 180, 255, 0.16)';
    ctx.fillRect(viewLeft, ry + 1, Math.max(4, viewRight - viewLeft), rh - 2);

    var keepRx = toRadarX(0);
    ctx.fillStyle = '#969fbd';
    ctx.fillRect(keepRx - 2, ry + 1, 4, rh - 2);

    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      if (!slot.built) {
        continue;
      }
      var sx = toRadarX(slot.x);
      ctx.fillStyle = slot.type === 'wall' ? '#63d471' : slot.type === 'tower' ? '#70a1ff' : slot.type === 'catapult' ? '#ff9f43' : '#eccc68';
      ctx.fillRect(sx, ry + 2, 2, 2);
    }

    ctx.fillStyle = '#ffe66d';
    for (var c = 0; c < state.droppedCoins.length; c++) {
      ctx.fillRect(toRadarX(state.droppedCoins[c].x), ry + 4, 1, 1);
    }

    for (var e = 0; e < state.enemies.length; e++) {
      var en = state.enemies[e];
      ctx.fillStyle = en.boss ? '#ff004d' : en.flying ? '#c56cf0' : '#ff5252';
      var size = en.boss ? 3 : 2;
      ctx.fillRect(toRadarX(en.x) - 1, ry + (en.boss ? 1 : 2), size, size);
    }

    var kingRx = toRadarX(state.king.x);
    ctx.fillStyle = '#ffd24a';
    ctx.fillRect(kingRx - 1, ry + 1, 2, 4);
  }

  function drawBossBar(ctx, state) {
    var boss = null;
    for (var i = 0; i < state.enemies.length; i++) {
      if (state.enemies[i].boss) {
        boss = state.enemies[i];
        break;
      }
    }
    if (!boss) {
      return;
    }

    var bx = 70;
    var by = 29;
    var bw = 180;
    ctx.fillStyle = 'rgba(12, 6, 12, 0.85)';
    ctx.fillRect(bx - 2, by - 2, bw + 4, 16);
    ctx.fillStyle = '#d93848';
    ctx.fillRect(bx - 2, by - 2, bw + 4, 1);
    ctx.fillRect(bx - 2, by + 13, bw + 4, 1);

    if (!Assets.drawFrame(ctx, 'skull', 0, bx + 4, by + 7, {})) {
      Sprites.drawSprite(ctx, Sprites.ICON_SKULL, Sprites.PALETTES.hud, bx, by, false, false);
    }
    Sprites.drawText(ctx, boss.name, bx + 10, by + 1, '#ffd24a', 'left', 1);
    Sprites.drawText(ctx, boss.hp + '/' + boss.maxHp, bx + bw, by + 1, '#ffb8b8', 'right', 1);
    drawHealthBar(ctx, bx, by + 8, bw, 4, boss.hp / boss.maxHp, '#ff3838');
  }

  function drawActiveCards(ctx, state) {
    if (state.cardList.length === 0) {
      return;
    }
    var x = 4;
    var y = CONFIG.HEIGHT - 12;
    for (var i = 0; i < state.cardList.length; i++) {
      var id = state.cardList[i];
      var card = null;
      for (var j = 0; j < CONFIG.CARDS.length; j++) {
        if (CONFIG.CARDS[j].id === id) {
          card = CONFIG.CARDS[j];
          break;
        }
      }
      if (!card) {
        continue;
      }
      var count = state.cards[id] || 1;
      var label = count > 1 ? card.shortCode + count : card.shortCode;
      var bw = Sprites.measureText(label, 1) + 4;
      if (x + bw > CONFIG.WIDTH - 54) {
        break;
      }
      var tier = (CONFIG.CARD_TIERS && CONFIG.CARD_TIERS[card.rarity]) || null;
      var col = tier
        ? tier.base
        : (card.category === 'eco'
          ? '#f6d56f'
          : card.category === 'offense'
            ? '#ff6b6b'
            : card.category === 'defense'
              ? '#70a1ff'
              : '#b06ef3');

      ctx.fillStyle = 'rgba(10, 12, 24, 0.85)';
      ctx.fillRect(x, y, bw, 9);
      ctx.fillStyle = col;
      ctx.fillRect(x, y, bw, 1);
      Sprites.drawText(ctx, label, x + 2, y + 2, col, 'left', 1);
      x += bw + 2;
    }
  }

  function countOffscreenEnemies(state, camX) {
    var left = 0;
    var right = 0;
    for (var i = 0; i < state.enemies.length; i++) {
      var ex = state.enemies[i].x;
      if (ex < camX) {
        left++;
      } else if (ex > camX + CONFIG.WIDTH) {
        right++;
      }
    }
    for (var q = 0; q < state.waveQueue.length; q++) {
      if (state.waveQueue[q].side === 'left') {
        left++;
      } else {
        right++;
      }
    }
    return { left: left, right: right };
  }

  function drawHUD(ctx, state, camX) {
    var diff = World.getDifficulty(state);
    ctx.fillStyle = 'rgba(10, 12, 24, 0.78)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, 19);
    ctx.fillStyle = state.isBloodMoon && (state.phase === 'night' || state.phase === 'dusk') ? '#a82230' : '#29304d';
    ctx.fillRect(0, 19, CONFIG.WIDTH, 1);

    var isNight = state.phase === 'night' || state.phase === 'dusk';
    var icon = isNight ? Sprites.ICON_MOON : Sprites.ICON_SUN;
    Sprites.drawSprite(ctx, icon, Sprites.PALETTES.hud, 5, 5, false, false);

    var stage = World.getStage(state);
    var dayLabel = state.endless
      ? 'S' + state.stageId + ' D' + state.day
      : 'S' + state.stageId + ' D' + state.day + '/' + stage.days;
    Sprites.drawText(ctx, dayLabel, 15, 4, '#f5f2e6', 'left', 1, '#090b14');

    if (state.phase === 'night') {
      var remaining = state.waveQueue.length + state.enemies.length;
      Sprites.drawText(ctx, 'FOES:' + remaining, 15, 11, '#ff8a8a', 'left', 1);
    } else {
      var ratio = 1;
      if (state.phase === 'day') {
        ratio = 1 - state.phaseTimer / diff.dayDuration;
      } else if (state.phase === 'dusk') {
        ratio = 1 - state.phaseTimer / CONFIG.DUSK_DURATION;
      } else if (state.phase === 'dawn') {
        ratio = 1 - state.phaseTimer / CONFIG.DAWN_DURATION;
      }
      ctx.fillStyle = '#1b2036';
      ctx.fillRect(15, 12, 46, 3);
      ctx.fillStyle = state.phase === 'dusk' ? '#f29f58' : '#ffd24a';
      ctx.fillRect(15, 12, Math.round(46 * Math.max(0, Math.min(1, ratio))), 3);
    }

    Sprites.drawText(ctx, 'KEEP', 68, 4, '#c7cfe8', 'left', 1);
    drawHealthBar(ctx, 90, 4, 42, 4, state.keep.hp / state.keep.maxHp, '#63d471');
    Sprites.drawText(ctx, 'SCORE ' + state.score, 68, 12, '#9da6c9', 'left', 1);

    if (state.phase === 'day' || state.phase === 'dusk') {
      var sideStr = state.waveSides.left && state.waveSides.right
        ? '< BOTH >'
        : state.waveSides.left
          ? '< LEFT'
          : 'RIGHT >';
      var topLabel = state.bossType ? 'BOSS!' : state.isBloodMoon ? 'BLOOD!' : 'NEXT';
      var topColor = state.bossType ? '#ff5252' : state.isBloodMoon ? '#ff6b6b' : '#9da6c9';
      var threatColor = state.bossType || state.isBloodMoon || state.phase === 'dusk' ? '#ff9f43' : '#ffd24a';
      Sprites.drawText(ctx, topLabel, 178, 4, topColor, 'center', 1);
      Sprites.drawText(ctx, sideStr, 178, 11, threatColor, 'center', 1);
    } else if (state.phase === 'night') {
      Sprites.drawText(
        ctx,
        state.bossType ? 'BOSS WAVE' : state.isBloodMoon ? 'BLOOD MOON' : 'NIGHT WAVE',
        178,
        8,
        state.isBloodMoon ? '#ff5252' : '#ff8a8a',
        'center',
        1
      );
    }

    var hero = World.getHero(state);
    if (state.rally.activeTimer > 0) {
      var rBlink = Math.floor(state.time * 8) % 2 === 0;
      Sprites.drawText(ctx, hero.skillName + '!', 248, 7, rBlink ? '#8ff073' : '#ffe66d', 'center', 1);
    } else if (state.rally.cooldown <= 0) {
      Sprites.drawText(ctx, '[Q]' + hero.skillName, 248, 7, '#ffd24a', 'center', 1);
    } else {
      Sprites.drawText(ctx, 'Q:' + Math.ceil(state.rally.cooldown) + 'S', 248, 7, '#6f7899', 'center', 1);
    }

    if (!Assets.drawFrame(ctx, 'coin', 0, CONFIG.WIDTH - 31, 12, {})) {
      Sprites.drawSprite(ctx, Sprites.ICON_COIN, Sprites.PALETTES.hud, CONFIG.WIDTH - 34, 6, false, false);
    }
    var coinColor = (state.coins === 0 && state.phase === 'night' && Math.floor(state.time * 4) % 2 === 0)
      ? '#ff6b6b'
      : '#ffe66d';
    Sprites.drawText(ctx, String(state.coins), CONFIG.WIDTH - 6, 6, coinColor, 'right', 1, '#090b14');

    drawMiniRadar(ctx, state, camX);
    drawBossBar(ctx, state);
    drawActiveCards(ctx, state);

    if (state.phase === 'day' || state.phase === 'dusk') {
      var pulse = Math.floor(state.time * 2.5) % 2 === 0 || state.phase === 'dusk';
      if (pulse) {
        if (state.waveSides.left) {
          ctx.fillStyle = state.bossSide === 'left' || state.isBloodMoon || state.phase === 'dusk'
            ? 'rgba(200, 43, 59, 0.85)'
            : 'rgba(180, 120, 30, 0.72)';
          ctx.fillRect(4, 82, 26, 11);
          Sprites.drawText(ctx, state.bossSide === 'left' ? '< BOSS' : '< NEXT', 17, 85, '#ffe66d', 'center', 1);
        }
        if (state.waveSides.right) {
          ctx.fillStyle = state.bossSide === 'right' || state.isBloodMoon || state.phase === 'dusk'
            ? 'rgba(200, 43, 59, 0.85)'
            : 'rgba(180, 120, 30, 0.72)';
          ctx.fillRect(CONFIG.WIDTH - 30, 82, 26, 11);
          Sprites.drawText(ctx, state.bossSide === 'right' ? 'BOSS >' : 'NEXT >', CONFIG.WIDTH - 17, 85, '#ffe66d', 'center', 1);
        }
      }
    } else if (state.phase === 'night') {
      var offscreen = countOffscreenEnemies(state, camX);
      var blink = Math.floor(state.time * 5) % 2 === 0;
      if (offscreen.left > 0) {
        ctx.fillStyle = blink ? 'rgba(217, 56, 72, 0.9)' : 'rgba(140, 26, 38, 0.85)';
        ctx.fillRect(4, 82, 22, 11);
        Sprites.drawText(ctx, '< ' + offscreen.left, 15, 85, '#ffe66d', 'center', 1);
      }
      if (offscreen.right > 0) {
        ctx.fillStyle = blink ? 'rgba(217, 56, 72, 0.9)' : 'rgba(140, 26, 38, 0.85)';
        ctx.fillRect(CONFIG.WIDTH - 26, 82, 22, 11);
        Sprites.drawText(ctx, offscreen.right + ' >', CONFIG.WIDTH - 15, 85, '#ffe66d', 'center', 1);
      }
    }

    if (state.announcement.timer > 0) {
      ctx.fillStyle = 'rgba(11, 13, 24, 0.78)';
      ctx.fillRect(50, 48, 220, 28);
      ctx.fillStyle = state.bossType || state.isBloodMoon ? '#ff5252' : '#ffd24a';
      ctx.fillRect(50, 48, 220, 1);
      ctx.fillRect(50, 75, 220, 1);
      Sprites.drawText(ctx, state.announcement.text, CONFIG.WIDTH / 2, 53, '#ffe66d', 'center', 2, '#131624');
      if (state.announcement.subtext) {
        Sprites.drawText(ctx, state.announcement.subtext, CONFIG.WIDTH / 2, 67, '#e6e2d3', 'center', 1);
      }
    }
  }

  function drawOverlayPanel(ctx, x, y, w, h, borderColor) {
    ctx.fillStyle = 'rgba(8, 10, 20, 0.9)';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = borderColor || '#ffd24a';
    ctx.fillRect(x, y, w, 2);
    ctx.fillRect(x, y + h - 2, w, 2);
    ctx.fillRect(x, y, 2, h);
    ctx.fillRect(x + w - 2, y, 2, h);
  }

  function drawScaledCrown(ctx, x, y, scale) {
    var matrix = Sprites.CROWN;
    var pal = Sprites.PALETTES.crown;
    for (var r = 0; r < matrix.length; r++) {
      for (var c = 0; c < matrix[r].length; c++) {
        var ch = matrix[r][c];
        if (ch === '.') {
          continue;
        }
        ctx.fillStyle = pal[ch];
        ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
      }
    }
  }

  function drawDiamondStud(ctx, cx, cy, tier) {
    ctx.fillStyle = tier.outline;
    ctx.fillRect(cx - 2, cy, 5, 1);
    ctx.fillRect(cx, cy - 2, 1, 5);
    ctx.fillRect(cx - 1, cy - 1, 3, 3);
    ctx.fillStyle = tier.base;
    ctx.fillRect(cx - 1, cy, 3, 1);
    ctx.fillRect(cx, cy - 1, 1, 3);
    ctx.fillStyle = tier.highlight;
    ctx.fillRect(cx, cy - 1, 1, 1);
    ctx.fillRect(cx - 1, cy, 1, 1);
    ctx.fillStyle = tier.mid;
    ctx.fillRect(cx, cy + 1, 1, 1);
    ctx.fillRect(cx + 1, cy, 1, 1);
  }

  function drawOrnateCardFrame(ctx, x, y, w, h, tier, selected, time, rarity) {
    // Drop shadow behind card
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.fillRect(x + 3, y + 3, w - 2, h - 1);
    ctx.fillRect(x + 2, y + 4, w - 1, h - 2);

    // Subtle selection halo
    if (selected) {
      ctx.fillStyle = tier.highlight;
      ctx.fillRect(x - 1, y + 1, 1, h - 2);
      ctx.fillRect(x + w, y + 1, 1, h - 2);
      ctx.fillRect(x + 1, y - 1, w - 2, 1);
      ctx.fillRect(x + 1, y + h, w - 2, 1);
    }

    // Outer chamfered dark outline
    ctx.fillStyle = tier.outline;
    ctx.fillRect(x + 2, y, w - 4, h);
    ctx.fillRect(x, y + 2, w, h - 4);
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);

    // Metallic base fill inside outline
    ctx.fillStyle = tier.base;
    ctx.fillRect(x + 2, y + 1, w - 4, h - 2);
    ctx.fillRect(x + 1, y + 2, w - 2, h - 4);

    // Top & left bright bevel
    ctx.fillStyle = tier.highlight;
    ctx.fillRect(x + 3, y + 1, w - 6, 1);
    ctx.fillRect(x + 2, y + 2, w - 4, 1);
    ctx.fillRect(x + 1, y + 3, 1, h - 6);
    ctx.fillRect(x + 2, y + 2, 1, h - 5);

    // Bottom & right mid/shadow bevel
    ctx.fillStyle = tier.mid;
    ctx.fillRect(x + 3, y + h - 3, w - 6, 1);
    ctx.fillRect(x + w - 3, y + 3, 1, h - 6);
    ctx.fillStyle = tier.shadow;
    ctx.fillRect(x + 3, y + h - 2, w - 6, 1);
    ctx.fillRect(x + w - 2, y + 3, 1, h - 6);

    // Inner recessed dark groove around card interior
    ctx.fillStyle = tier.outline;
    ctx.fillRect(x + 5, y + 5, w - 10, h - 10);

    // Subtle shimmer pulse on Epic & Cursed borders
    if (rarity === 'epic') {
      var sweep = Math.floor(time * 28) % (w + 24);
      var sx = x + sweep - 12;
      ctx.fillStyle = 'rgba(255, 250, 205, 0.55)';
      if (sx >= x + 4 && sx <= x + w - 8) {
        ctx.fillRect(sx, y + 1, 3, 2);
      }
      if (sx - 6 >= x + 4 && sx - 6 <= x + w - 8) {
        ctx.fillRect(sx - 6, y + h - 3, 3, 2);
      }
    } else if (rarity === 'cursed') {
      var pulseAlpha = 0.25 + 0.2 * Math.sin(time * 5);
      ctx.fillStyle = 'rgba(255, 92, 138, ' + pulseAlpha.toFixed(2) + ')';
      ctx.fillRect(x + 3, y + 1, w - 6, 1);
      ctx.fillRect(x + 3, y + h - 2, w - 6, 1);
      ctx.fillRect(x + 1, y + 4, 1, h - 8);
      ctx.fillRect(x + w - 2, y + 4, 1, h - 8);
    }

    // Ornate stepped corner brackets (top-left, top-right, bottom-left, bottom-right)
    function drawCorner(cx, cy, dx, dy) {
      ctx.fillStyle = tier.highlight;
      ctx.fillRect(cx + dx * 2, cy + dy * 2, 3, 1);
      ctx.fillRect(cx + dx * 2, cy + dy * 2, 1, 3);
      ctx.fillStyle = tier.mid;
      ctx.fillRect(cx + dx * 4, cy + dy * 4, 2, 1);
      ctx.fillRect(cx + dx * 4, cy + dy * 4, 1, 2);
      ctx.fillStyle = tier.outline;
      ctx.fillRect(cx + dx * 5, cy + dy * 5, 1, 1);
    }
    drawCorner(x, y, 1, 1);
    drawCorner(x + w - 1, y, -1, 1);
    drawCorner(x, y + h - 1, 1, -1);
    drawCorner(x + w - 1, y + h - 1, -1, -1);

    // Top & bottom center diamond studs
    drawDiamondStud(ctx, x + Math.floor(w / 2), y + 3, tier);
    drawDiamondStud(ctx, x + Math.floor(w / 2), y + h - 4, tier);
  }

  function drawHighlightedCardText(ctx, text, centerX, y, baseColor, accentColor, accentWords) {
    var tokens = text.split(' ');
    var totalW = Sprites.measureText(text, 1);
    var curX = Math.round(centerX - totalW / 2);
    var accents = accentWords || [];

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var isAccent = accents.indexOf(tok) !== -1;
      Sprites.drawText(ctx, tok, curX, y, isAccent ? accentColor : baseColor, 'left', 1);
      curX += Sprites.measureText(tok, 1) + 5;
    }
  }

  function drawCardArtWindow(ctx, x, y, w, h, card, time) {
    var artBg = (CONFIG.CARD_ART_BG && CONFIG.CARD_ART_BG[card.category]) || {
      bg: '#1c1824',
      stripe: '#2e2638',
      glow: '#ffd24a'
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    // Base themed backdrop
    ctx.fillStyle = artBg.bg;
    ctx.fillRect(x, y, w, h);

    // Diagonal action stripes (like the Fireball reference card)
    ctx.fillStyle = artBg.stripe;
    for (var s = -h; s < w + h; s += 11) {
      for (var row = 0; row < h; row += 2) {
        ctx.fillRect(x + s - Math.floor(row * 0.7), y + row, 4, 2);
      }
    }

    // Soft radial-style pixel glow behind the icon
    var cx = Math.round(x + w / 2);
    var cy = Math.round(y + h / 2);
    ctx.globalAlpha = 0.14 + 0.04 * Math.sin(time * 4);
    ctx.fillStyle = artBg.glow;
    ctx.fillRect(cx - 19, cy - 15, 38, 30);
    ctx.fillRect(cx - 14, cy - 18, 28, 36);
    ctx.globalAlpha = 1;

    // Optional Pixelorama PNG override -> fallback to 16x16 procedural CARD_ICONS at 2x scale
    var drewPng = Assets.drawCardArt && Assets.drawCardArt(ctx, card.id, cx, cy, 32);
    if (!drewPng) {
      var icon = Sprites.CARD_ICONS && Sprites.CARD_ICONS[card.id];
      if (icon) {
        Sprites.drawScaledSprite(ctx, icon.rows, icon.palette, cx - 16, cy - 16, 2, false, null);
      } else {
        Sprites.drawText(ctx, card.shortCode, cx, cy - 5, '#ffffff', 'center', 2);
      }
    }

    ctx.restore();
  }

  function drawCardSelectOverlay(ctx, state) {
    var cx = CONFIG.WIDTH / 2;
    ctx.fillStyle = 'rgba(6, 8, 16, 0.78)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    Sprites.drawText(ctx, state.cardReason || 'CHOOSE A ROYAL CARD', cx, 10, '#ffd24a', 'center', 1, '#090b14');
    Sprites.drawText(ctx, '[1] [2] [3]  OR CLICK CARD', cx, 154, '#c7cfe8', 'center', 1, '#090b14');

    var starts = [18, 116, 214];
    var cardW = 88;
    var cardH = 114;
    var baseCardY = 30;
    var innerW = cardW - 12; // 76px

    for (var i = 0; i < state.cardChoices.length; i++) {
      var card = state.cardChoices[i];
      var x = starts[i];
      var selected = i === state.selectedCardIndex;
      var y = baseCardY - (selected ? 4 : 0);
      var tier = (CONFIG.CARD_TIERS && CONFIG.CARD_TIERS[card.rarity]) || CONFIG.CARD_TIERS.common;

      // Key badge floating neatly above the card
      var keyText = '[' + (i + 1) + ']';
      Sprites.drawText(ctx, keyText, x + cardW / 2, y - 8, selected ? '#ffffff' : tier.footerText, 'center', 1, '#090b14');

      // Ornate beveled border frame colored by rarity tier
      drawOrnateCardFrame(ctx, x, y, cardW, cardH, tier, selected, state.time, card.rarity);

      var ix = x + 6;
      // Zone 1: Art Window (76 x 44)
      var artY = y + 6;
      var artH = 44;
      drawCardArtWindow(ctx, ix, artY, innerW, artH, card, state.time);

      // Ornate inner corner flourishes inside top of Art Window
      ctx.fillStyle = tier.highlight;
      ctx.fillRect(ix, artY, 5, 1);
      ctx.fillRect(ix, artY, 1, 5);
      ctx.fillRect(ix + innerW - 5, artY, 5, 1);
      ctx.fillRect(ix + innerW - 1, artY, 1, 5);
      ctx.fillStyle = tier.mid;
      ctx.fillRect(ix + 1, artY + 1, 3, 1);
      ctx.fillRect(ix + 1, artY + 1, 1, 3);
      ctx.fillRect(ix + innerW - 4, artY + 1, 3, 1);
      ctx.fillRect(ix + innerW - 2, artY + 1, 1, 3);

      // Zone 2: Name Ribbon (76 x 15)
      var ribY = artY + artH;
      var ribH = 15;
      ctx.fillStyle = tier.base;
      ctx.fillRect(ix, ribY, innerW, 1);
      ctx.fillStyle = tier.mid;
      ctx.fillRect(ix, ribY + 1, innerW, 1);
      ctx.fillStyle = '#18141c';
      ctx.fillRect(ix, ribY + 2, innerW, ribH - 4);
      ctx.fillStyle = tier.mid;
      ctx.fillRect(ix, ribY + ribH - 2, innerW, 1);
      ctx.fillStyle = tier.base;
      ctx.fillRect(ix, ribY + ribH - 1, innerW, 1);

      // Side diamond studs locking the Name Ribbon onto the frame
      drawDiamondStud(ctx, x + 3, ribY + 7, tier);
      drawDiamondStud(ctx, x + cardW - 4, ribY + 7, tier);

      Sprites.drawText(ctx, card.name, x + cardW / 2, ribY + 5, '#ffffff', 'center', 1, '#090b14');

      // Zone 3: Description Panel & Category Footer (76 x 43)
      var descY = ribY + ribH;
      var descH = cardH - 6 - (descY - y);
      ctx.fillStyle = '#0d0e1a';
      ctx.fillRect(ix, descY, innerW, descH);

      drawHighlightedCardText(ctx, card.desc1, x + cardW / 2, descY + 8, '#e6e8f2', tier.textAccent, card.accentWords);
      drawHighlightedCardText(ctx, card.desc2, x + cardW / 2, descY + 17, '#c7cfe8', tier.textAccent, card.accentWords);

      // Bottom decorative rule + category label (user choice: category only)
      var catLabel = card.category.toUpperCase();
      var catY = descY + descH - 10;
      var labelW = Sprites.measureText(catLabel, 1);
      var ruleEnd = Math.floor(x + cardW / 2 - labelW / 2 - 4);
      var ruleRight = Math.ceil(x + cardW / 2 + labelW / 2 + 4);
      ctx.fillStyle = tier.mid;
      if (ruleEnd > ix + 4) {
        ctx.fillRect(ix + 4, catY + 2, ruleEnd - (ix + 4), 1);
      }
      if (ix + innerW - 4 > ruleRight) {
        ctx.fillRect(ruleRight, catY + 2, ix + innerW - 4 - ruleRight, 1);
      }
      Sprites.drawText(ctx, catLabel, x + cardW / 2, catY, tier.footerText, 'center', 1);
    }
  }

  function drawGachaOverlay(ctx, state) {
    var cx = CONFIG.WIDTH / 2;
    var gCfg = CONFIG.GACHA;
    var colors = gCfg.RARITY_COLORS;

    ctx.fillStyle = 'rgba(6, 8, 16, 0.78)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    drawOverlayPanel(ctx, 22, 12, 276, 156, '#64f4ff');

    Sprites.drawText(ctx, 'HERO SUMMON', 34, 20, '#64f4ff', 'left', 1, '#091a24');
    if (!Assets.drawFrame(ctx, 'gem', 0, 231, 25, {})) {
      Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, 228, 19, false, false);
    }
    Sprites.drawText(ctx, String(state.gems), 237, 20, '#e0ffff', 'left', 1);

    var ownedCount = state.unlockedHeroes.length;
    Sprites.drawText(
      ctx,
      'PITY ' + state.pityCount + '/' + gCfg.PITY_LIMIT + '  |  ROSTER ' + ownedCount + '/' + CONFIG.HERO_ORDER.length,
      cx,
      30,
      '#9da6c9',
      'center',
      1
    );

    // Center showcase box
    var boxX = 46;
    var boxY = 40;
    var boxW = 228;
    var boxH = 80;
    var rolling = state.gacha.animTimer > 0;
    var result = state.gacha.lastResult;

    var frameColor = '#3c4469';
    if (rolling) {
      var cycle = ['#70a1ff', '#c56cf0', '#ffd24a'];
      frameColor = cycle[Math.floor(state.time * 12) % cycle.length];
    } else if (result) {
      frameColor = colors[result.hero.rarity] || '#ffd24a';
    }

    drawOverlayPanel(ctx, boxX, boxY, boxW, boxH, frameColor);

    if (rolling) {
      var sp = Math.floor(state.time * 10) % 2 === 0 ? -18 : 18;
      Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, cx - 3 + sp, boxY + 26, false, false);
      Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, cx - 3 - sp, boxY + 26, false, false);
      Sprites.drawText(ctx, 'SUMMONING...', cx, boxY + 46, '#ffffff', 'center', 2, '#111424');
    } else if (result) {
      var rh = result.hero;
      var rColor = colors[rh.rarity] || '#ffd24a';
      var rSet = getHeroSpriteSet(rh.id);
      ctx.fillStyle = '#171b2e';
      ctx.fillRect(boxX + 12, boxY + 14, 40, 48);
      ctx.fillStyle = rColor;
      ctx.fillRect(boxX + 12, boxY + 14, 40, 1);
      ctx.fillRect(boxX + 12, boxY + 61, 40, 1);
      var LEG_GACHA_SCALES = {
        squire: 0.22, king: 0.23, warden: 0.28, alchemist: 0.26, ranger: 0.30,
        pyromancer: 0.30, frostblade: 0.32, valkyrie: 0.38, solarius: 0.22, lord_shinobi: 0.34
      };
      if (!Assets.drawFrame(ctx, rh.id, 0, boxX + 32, boxY + 56, { scale: LEG_GACHA_SCALES[rh.id] || 0.26 })) {
        Sprites.drawScaledSprite(ctx, rSet.idle, rSet.palette, boxX + 20, boxY + 22, 2, false, null);
      }

      Sprites.drawText(ctx, rh.rarity.toUpperCase() + '  *' + result.newStars, boxX + 64, boxY + 16, rColor, 'left', 1);
      Sprites.drawText(ctx, rh.label, boxX + 64, boxY + 28, '#ffffff', 'left', 2, '#090b14');
      var badge = result.isNew
        ? 'NEW HERO UNLOCKED!'
        : result.starUp
          ? 'STAR UP! +' + result.refund + ' GEMS'
          : 'MAX STAR +' + result.refund + ' GEMS';
      Sprites.drawText(ctx, badge, boxX + 64, boxY + 48, result.isNew ? '#8ff073' : '#ffe66d', 'left', 1);
      Sprites.drawText(ctx, rh.summary, boxX + 64, boxY + 60, '#c7cfe8', 'left', 1);
    } else {
      Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, cx - 3, boxY + 18, false, false);
      Sprites.drawText(ctx, 'COST: ' + gCfg.PULL_COST + ' GEMS', cx, boxY + 34, '#e0ffff', 'center', 1);
      Sprites.drawText(ctx, 'RARE 78%  EPIC 16%  LEG 6%', cx, boxY + 48, '#c7cfe8', 'center', 1);
      Sprites.drawText(ctx, 'PITY GUARANTEES EPIC+ AT 5', cx, boxY + 60, '#ffd24a', 'center', 1);
    }

    if (state.gacha.message) {
      Sprites.drawText(ctx, state.gacha.message, cx, 122, '#ff6b6b', 'center', 1);
    }

    // Buttons (matched to hitboxes in game.js: y 132..148)
    var canPull = state.gems >= gCfg.PULL_COST && !rolling;
    ctx.fillStyle = canPull ? '#114454' : '#1b1f30';
    ctx.fillRect(42, 132, 124, 16);
    ctx.fillStyle = canPull ? '#64f4ff' : '#3c4469';
    ctx.fillRect(42, 132, 124, 1);
    ctx.fillRect(42, 147, 124, 1);
    Sprites.drawText(ctx, 'SPACE: SUMMON ' + gCfg.PULL_COST, 104, 138, canPull ? '#e0ffff' : '#6f7899', 'center', 1);

    ctx.fillStyle = '#232842';
    ctx.fillRect(176, 132, 102, 16);
    ctx.fillStyle = '#9db4ff';
    ctx.fillRect(176, 132, 102, 1);
    ctx.fillRect(176, 147, 102, 1);
    Sprites.drawText(ctx, 'G/ESC: BACK', 227, 138, '#e6e2d3', 'center', 1);

    // Bottom roster status dots
    var rx = 104;
    for (var i = 0; i < CONFIG.HERO_ORDER.length; i++) {
      var hid = CONFIG.HERO_ORDER[i];
      var hObj = CONFIG.HEROES[hid];
      var owned = World.isHeroUnlocked(state, hid);
      ctx.fillStyle = owned ? colors[hObj.rarity] : '#2b3048';
      ctx.fillRect(rx + i * 16, 155, 12, 6);
      if (owned) {
        Sprites.drawText(ctx, String(World.getHeroStars(state, hid)), rx + i * 16 + 6, 156, '#111424', 'center', 1);
      }
    }
  }

  function drawStageSelectOverlay(ctx, state) {
    var cx = CONFIG.WIDTH / 2;
    var hero = World.getHero(state);
    var diff = World.getDifficulty(state);

    ctx.fillStyle = 'rgba(6, 8, 16, 0.78)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    drawOverlayPanel(ctx, 16, 10, 288, 160, '#ffd24a');

    Sprites.drawText(ctx, 'SELECT STAGE', 26, 18, '#ffd24a', 'left', 1, '#111424');
    Sprites.drawText(ctx, hero.label + ' | ' + diff.label, 294, 18, '#9db4ff', 'right', 1);

    // Connecting kingdom path behind stage nodes
    ctx.fillStyle = '#3c4469';
    ctx.fillRect(48, 58, 224, 2);

    // 5 stage nodes (matched to hitboxes in game.js: y 40..78, x: 24 + i * 56, w: 48)
    for (var i = 0; i < CONFIG.STAGES.length; i++) {
      var st = CONFIG.STAGES[i];
      var nx = 24 + i * 56;
      var ny = 40;
      var nw = 48;
      var nh = 38;
      var selected = state.stageId === st.id;
      var unlocked = World.isStageUnlocked(state, st.id);
      var cleared = World.isStageCleared(state, st.id);

      var border = selected ? '#ffffff' : (cleared ? '#8ff073' : unlocked ? '#ffd24a' : '#3c4469');
      ctx.fillStyle = selected ? '#232842' : '#141728';
      ctx.fillRect(nx, ny, nw, nh);
      ctx.fillStyle = border;
      ctx.fillRect(nx, ny, nw, 2);
      ctx.fillRect(nx, ny + nh - 2, nw, 2);
      ctx.fillRect(nx, ny, 2, nh);
      ctx.fillRect(nx + nw - 2, ny, 2, nh);

      // Biome swatch header strip
      ctx.fillStyle = unlocked ? st.palette.grassTop : '#2b3048';
      ctx.fillRect(nx + 2, ny + 2, nw - 4, 6);
      ctx.fillStyle = unlocked ? st.palette.dayBands[1] : '#1f2336';
      ctx.fillRect(nx + 2, ny + 2, nw - 4, 3);

      Sprites.drawText(ctx, 'STG ' + st.id, nx + nw / 2, ny + 11, unlocked ? '#ffffff' : '#6f7899', 'center', 1);
      Sprites.drawText(ctx, st.days + 'D', nx + nw / 2, ny + 19, unlocked ? '#c7cfe8' : '#555d78', 'center', 1);

      var tag = cleared ? 'CLEAR' : unlocked ? 'OPEN' : 'LOCK';
      var tagCol = cleared ? '#8ff073' : unlocked ? '#ffd24a' : '#ff6b6b';
      Sprites.drawText(ctx, tag, nx + nw / 2, ny + 29, tagCol, 'center', 1);
    }

    // Selected stage detail panel
    var sel = World.getStage(state);
    var selUnlocked = World.isStageUnlocked(state, sel.id);
    var selCleared = World.isStageCleared(state, sel.id);
    ctx.fillStyle = '#131729';
    ctx.fillRect(24, 84, 272, 48);
    ctx.fillStyle = selUnlocked ? sel.palette.grassTop : '#3c4469';
    ctx.fillRect(24, 84, 272, 1);
    ctx.fillRect(24, 131, 272, 1);

    Sprites.drawText(ctx, 'STAGE ' + sel.id + ': ' + sel.name, 34, 90, selUnlocked ? '#ffd24a' : '#9da6c9', 'left', 1);
    Sprites.drawText(ctx, 'BOSS: ' + sel.bossLabel, 286, 90, '#ff8a8a', 'right', 1);
    Sprites.drawText(ctx, sel.summary, cx, 102, '#c7cfe8', 'center', 1);

    var rewardText = selCleared
      ? 'CLEAR REWARD: +' + sel.clearGems + ' GEMS'
      : 'REWARD: +' + sel.clearGems + ' (+' + sel.firstClearGems + ' 1ST)';
    Sprites.drawText(ctx, rewardText, cx, 113, '#64f4ff', 'center', 1);

    if (state.gacha.message) {
      Sprites.drawText(ctx, state.gacha.message, cx, 123, '#ff6b6b', 'center', 1);
    } else {
      Sprites.drawText(ctx, '1-5 / A-D: SELECT   G: GACHA', cx, 123, '#8992b5', 'center', 1);
    }

    // Buttons (matched to hitboxes in game.js: y 138..154)
    ctx.fillStyle = selUnlocked ? '#244f2c' : '#2a222b';
    ctx.fillRect(42, 138, 124, 16);
    ctx.fillStyle = selUnlocked ? '#8ff073' : '#d9534f';
    ctx.fillRect(42, 138, 124, 1);
    ctx.fillRect(42, 153, 124, 1);
    Sprites.drawText(ctx, selUnlocked ? 'SPACE: START' : 'LOCKED', 104, 144, selUnlocked ? '#ffffff' : '#ff8a8a', 'center', 1);

    ctx.fillStyle = '#232842';
    ctx.fillRect(176, 138, 102, 16);
    ctx.fillStyle = '#9db4ff';
    ctx.fillRect(176, 138, 102, 1);
    ctx.fillRect(176, 153, 102, 1);
    Sprites.drawText(ctx, 'ESC: BACK', 227, 144, '#e6e2d3', 'center', 1);
  }

  function drawOverlays(ctx, state) {
    var cx = CONFIG.WIDTH / 2;

    if (state.phase === 'title') {
      ctx.fillStyle = 'rgba(8, 10, 20, 0.52)';
      ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
      drawOverlayPanel(ctx, 26, 8, 268, 162, '#ffd24a');

      // Stage progress badge top-left
      Sprites.drawText(ctx, 'STG ' + state.unlockedStage + '/' + CONFIG.STAGES.length, 36, 16, '#8ff073', 'left', 1);

      // Gem balance badge top-right
      if (!Assets.drawFrame(ctx, 'gem', 0, 247, 21, {})) {
        Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, 244, 15, false, false);
      }
      Sprites.drawText(ctx, String(state.gems), 253, 16, '#e0ffff', 'left', 1);

      if (!Assets.drawFrame(ctx, 'crown', 0, cx, 26, { scale: 1.4 })) {
        drawScaledCrown(ctx, cx - 7, 14, 2);
      }
      Sprites.drawText(ctx, 'BITCROWN', cx, 28, '#ffd24a', 'center', 3, '#3b2416');
      Sprites.drawText(ctx, '2D PIXEL KINGDOM DEFENSE', cx, 47, '#c7cfe8', 'center', 1);

      // Hero carousel (matched to hitboxes in game.js: arrows 56..78 & 242..264, y 62..88)
      var curHero = World.getHero(state);
      var unlocked = World.isHeroUnlocked(state, curHero.id);
      var stars = World.getHeroStars(state, curHero.id);
      var rColor = CONFIG.GACHA.RARITY_COLORS[curHero.rarity] || '#c7cfe8';
      var hSet = getHeroSpriteSet(curHero.id);

      ctx.fillStyle = '#1b2036';
      ctx.fillRect(56, 62, 22, 24);
      ctx.fillRect(242, 62, 22, 24);
      Sprites.drawText(ctx, '<', 67, 71, '#ffd24a', 'center', 1);
      Sprites.drawText(ctx, '>', 253, 71, '#ffd24a', 'center', 1);

      ctx.fillStyle = '#131729';
      ctx.fillRect(84, 58, 152, 30);
      ctx.fillStyle = unlocked ? rColor : '#3c4469';
      ctx.fillRect(84, 58, 152, 1);
      ctx.fillRect(84, 87, 152, 1);

      var LEG_CARD_SCALES = {
      squire: 0.14, king: 0.15, warden: 0.18, alchemist: 0.17, ranger: 0.20,
      pyromancer: 0.20, frostblade: 0.21, valkyrie: 0.25, solarius: 0.15, lord_shinobi: 0.22
    };
    if (!Assets.drawFrame(ctx, curHero.id, 0, 106, 85, { scale: LEG_CARD_SCALES[curHero.id] || 0.17, silhouette: !unlocked })) {
        Sprites.drawScaledSprite(
          ctx,
          hSet.idle,
          hSet.palette,
          94,
          60,
          2,
          false,
          unlocked ? null : '#1d2238'
        );
      }

      Sprites.drawText(
        ctx,
        unlocked ? curHero.label : curHero.label,
        128,
        62,
        unlocked ? '#ffffff' : '#6f7899',
        'left',
        1
      );
      Sprites.drawText(
        ctx,
        unlocked ? (curHero.rarity.toUpperCase() + '  *' + stars) : 'LOCKED - GACHA',
        128,
        72,
        unlocked ? rColor : '#ff8a8a',
        'left',
        1
      );
      Sprites.drawText(ctx, curHero.summary, cx, 91, unlocked ? '#9db4ff' : '#6f7899', 'center', 1);

      // Difficulty pills (matched to hitboxes in game.js: y 98..114)
      var order = CONFIG.DIFFICULTY_ORDER;
      var pillX = [54, 126, 198];
      var pillW = 68;
      for (var d = 0; d < order.length; d++) {
        var diffObj = CONFIG.DIFFICULTIES[order[d]];
        var active = state.difficultyId === order[d];
        ctx.fillStyle = active ? '#2b2412' : '#15192b';
        ctx.fillRect(pillX[d], 100, pillW, 13);
        ctx.fillStyle = active ? '#ffd24a' : '#3c4469';
        ctx.fillRect(pillX[d], 100, pillW, 1);
        ctx.fillRect(pillX[d], 112, pillW, 1);
        Sprites.drawText(
          ctx,
          diffObj.label,
          pillX[d] + pillW / 2,
          104,
          active ? '#ffe66d' : '#9da6c9',
          'center',
          1
        );
      }

      var curDiff = World.getDifficulty(state);
      Sprites.drawText(ctx, curDiff.summary, cx, 116, '#8ff073', 'center', 1);

      // Play & Gacha buttons (matched to hitboxes in game.js: y 124..140)
      ctx.fillStyle = unlocked ? '#244f2c' : '#2a222b';
      ctx.fillRect(54, 124, 102, 16);
      ctx.fillStyle = unlocked ? '#8ff073' : '#d9534f';
      ctx.fillRect(54, 124, 102, 1);
      ctx.fillRect(54, 139, 102, 1);
      Sprites.drawText(ctx, unlocked ? 'SPACE: STAGES' : 'LOCKED', 105, 130, unlocked ? '#ffffff' : '#ff8a8a', 'center', 1);

      var readyGacha = state.gems >= CONFIG.GACHA.PULL_COST;
      var gBorder = readyGacha && Math.floor(state.time * 4) % 2 === 0 ? '#ffe66d' : '#64f4ff';
      ctx.fillStyle = '#113a4a';
      ctx.fillRect(168, 124, 98, 16);
      ctx.fillStyle = gBorder;
      ctx.fillRect(168, 124, 98, 1);
      ctx.fillRect(168, 139, 98, 1);
      Sprites.drawText(ctx, 'G: GACHA', 217, 130, '#e0ffff', 'center', 1);

      if (state.gacha.message) {
        Sprites.drawText(ctx, state.gacha.message, cx, 145, '#ff6b6b', 'center', 1);
      } else {
        Sprites.drawText(ctx, 'A/D:HERO  1/2/3:DIFF  G:GACHA', cx, 145, '#9da6c9', 'center', 1);
      }

      if (state.bestDay > 0 || state.highScore > 0) {
        Sprites.drawText(
          ctx,
          'BEST: DAY ' + state.bestDay + '  |  HI: ' + state.highScore,
          cx,
          156,
          '#ffe66d',
          'center',
          1
        );
      }
      return;
    }

    if (state.phase === 'stage_select') {
      drawStageSelectOverlay(ctx, state);
      return;
    }

    if (state.phase === 'gacha') {
      drawGachaOverlay(ctx, state);
      return;
    }

    if (state.phase === 'card_select') {
      drawCardSelectOverlay(ctx, state);
      return;
    }

    if (state.paused) {
      drawOverlayPanel(ctx, 64, 38, 192, 104, '#9db4ff');
      Sprites.drawText(ctx, 'PAUSED', cx, 49, '#ffffff', 'center', 2, '#090b14');

      // 2x2 buttons (matched to hitboxes in game.js)
      // Row 1: RESUME | RESTART (y: 74..90)
      ctx.fillStyle = '#244f2c';
      ctx.fillRect(76, 74, 80, 16);
      ctx.fillStyle = '#8ff073';
      ctx.fillRect(76, 74, 80, 1);
      ctx.fillRect(76, 89, 80, 1);
      Sprites.drawText(ctx, 'RESUME', 116, 80, '#ffffff', 'center', 1);

      ctx.fillStyle = '#332914';
      ctx.fillRect(164, 74, 80, 16);
      ctx.fillStyle = '#ffd24a';
      ctx.fillRect(164, 74, 80, 1);
      ctx.fillRect(164, 89, 80, 1);
      Sprites.drawText(ctx, 'RESTART', 204, 80, '#ffe66d', 'center', 1);

      // Row 2: STAGE MENU | MAIN MENU (y: 96..112)
      ctx.fillStyle = '#1b2442';
      ctx.fillRect(76, 96, 80, 16);
      ctx.fillStyle = '#9db4ff';
      ctx.fillRect(76, 96, 80, 1);
      ctx.fillRect(76, 111, 80, 1);
      Sprites.drawText(ctx, 'STAGE MENU', 116, 102, '#e6e2d3', 'center', 1);

      ctx.fillStyle = '#331c24';
      ctx.fillRect(164, 96, 80, 16);
      ctx.fillStyle = '#ff8a8a';
      ctx.fillRect(164, 96, 80, 1);
      ctx.fillRect(164, 111, 80, 1);
      Sprites.drawText(ctx, 'MAIN MENU', 204, 102, '#ffd6d6', 'center', 1);

      Sprites.drawText(ctx, 'P/ESC:RESUME  R:RESTART', cx, 124, '#9da6c9', 'center', 1);
      return;
    }

    if (state.phase === 'gameover') {
      drawOverlayPanel(ctx, 50, 32, 220, 114, '#e04f5f');
      Sprites.drawText(ctx, 'GAME OVER', cx, 42, '#ff6b6b', 'center', 2, '#240b10');
      Sprites.drawText(ctx, state.gameOverReason || 'THE KINGDOM FELL', cx, 60, '#ffe66d', 'center', 1);

      Sprites.drawText(ctx, 'DAY REACHED: ' + state.day + '  |  KILLS: ' + state.kills, cx, 76, '#e6e2d3', 'center', 1);
      Sprites.drawText(ctx, 'SCORE: ' + state.score + '  |  HI: ' + state.highScore, cx, 86, '#9da6c9', 'center', 1);
      Sprites.drawText(ctx, '+' + state.runGemsEarned + ' GEMS EARNED', cx, 98, '#64f4ff', 'center', 1);

      if (Math.floor(state.time * 2.5) % 2 === 0) {
        Sprites.drawText(ctx, 'SPACE:RETRY  G:GACHA  ESC:STG', cx, 120, '#ffffff', 'center', 1);
      }
      return;
    }

    if (state.phase === 'victory') {
      var vStage = World.getStage(state);
      var hasNext = vStage.id < CONFIG.STAGES.length;
      drawOverlayPanel(ctx, 36, 22, 248, 136, '#ffd24a');
      drawScaledCrown(ctx, cx - 7, 29, 2);
      Sprites.drawText(ctx, 'STAGE ' + vStage.id + ' CLEARED!', cx, 44, '#ffd24a', 'center', 2, '#3b2416');
      Sprites.drawText(ctx, vStage.name, cx, 63, '#8ff073', 'center', 1);

      Sprites.drawText(ctx, 'SCORE: ' + state.score + '  |  KILLS: ' + state.kills, cx, 78, '#e6e2d3', 'center', 1);
      Sprites.drawText(ctx, '+' + state.runGemsEarned + ' GEMS EARNED', cx, 90, '#64f4ff', 'center', 1);
      if (state.firstClearAwarded) {
        Sprites.drawText(
          ctx,
          hasNext ? 'NEW STAGE ' + (vStage.id + 1) + ' UNLOCKED!' : 'ALL STAGES CONQUERED!',
          cx,
          102,
          '#ffe66d',
          'center',
          1
        );
      }

      // Buttons (matched to hitboxes in game.js: y 120..136)
      ctx.fillStyle = '#244f2c';
      ctx.fillRect(48, 120, 108, 16);
      ctx.fillStyle = '#8ff073';
      ctx.fillRect(48, 120, 108, 1);
      ctx.fillRect(48, 135, 108, 1);
      Sprites.drawText(ctx, hasNext ? 'SPACE: NEXT STG' : 'SPACE: ENDLESS', 102, 126, '#ffffff', 'center', 1);

      ctx.fillStyle = '#232842';
      ctx.fillRect(164, 120, 108, 16);
      ctx.fillStyle = '#9db4ff';
      ctx.fillRect(164, 120, 108, 1);
      ctx.fillRect(164, 135, 108, 1);
      Sprites.drawText(ctx, hasNext ? 'N: ENDLESS' : 'R: STAGES', 218, 126, '#e6e2d3', 'center', 1);

      Sprites.drawText(ctx, hasNext ? 'G: GACHA  |  R: STAGES' : 'G: GACHA', cx, 144, '#c7cfe8', 'center', 1);
    }
  }

  function drawAudioBadge(ctx) {
    if (Bitcrown.I18n) {
      var lang = Bitcrown.I18n.getLang().toUpperCase();
      var lx = CONFIG.WIDTH - 48;
      var ly = CONFIG.HEIGHT - 11;
      var lw = 20;
      var lh = 9;
      ctx.fillStyle = 'rgba(10, 12, 24, 0.88)';
      ctx.fillRect(lx, ly, lw, lh);
      ctx.fillStyle = '#64f4ff';
      ctx.fillRect(lx, ly, lw, 1);
      Sprites.drawText(ctx, lang, lx + lw / 2, ly + 2, '#e0ffff', 'center', 1);
    }
    if (!Bitcrown.Audio) {
      return;
    }
    var muted = Bitcrown.Audio.isMuted();
    var bx = CONFIG.WIDTH - 26;
    var by = CONFIG.HEIGHT - 11;
    var bw = 24;
    var bh = 9;
    var col = muted ? '#ff6b6b' : '#8ff073';
    ctx.fillStyle = 'rgba(10, 12, 24, 0.88)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = col;
    ctx.fillRect(bx, by, bw, 1);
    Sprites.drawText(ctx, muted ? 'MUTE' : 'SND', bx + bw / 2, by + 2, col, 'center', 1);
  }

  function render(ctx, state) {
    ctx.imageSmoothingEnabled = false;
    var renderScale = CONFIG.RENDER_SCALE || 2;

    var shakeX = 0;
    var shakeY = 0;
    if (state.camera.shake > 0.2) {
      shakeX = Math.round((Math.random() - 0.5) * 2 * state.camera.shake);
      shakeY = Math.round((Math.random() - 0.5) * 2 * state.camera.shake);
    }

    var camX = Math.round(state.camera.x + shakeX);
    var theme = getTheme(state);
    var stage = World.getStage(state);

    ctx.save();
    ctx.scale(renderScale, renderScale);

    ctx.save();
    ctx.translate(0, shakeY);

    drawSky(ctx, state, theme);
    drawParallax(ctx, camX, theme);
    drawForestEdges(ctx, camX, stage);
    drawGround(ctx, camX, stage, state.time);
    drawTorchGlow(ctx, state, camX, theme);

    drawKeep(ctx, state, camX);
    drawSlots(ctx, state, camX);
    drawCoins(ctx, state, camX);
    drawEnemies(ctx, state, camX);
    drawKing(ctx, state, camX);
    drawArrows(ctx, state, camX);
    drawBoulders(ctx, state, camX);
    drawEnemyProjectiles(ctx, state, camX);
    if (Vfx) {
      Vfx.drawWorld(ctx, state, camX);
    }
    drawParticlesAndTexts(ctx, state, camX);
    drawDiegeticPrompt(ctx, state, camX);

    ctx.restore();

    var uiHelpers = {
      getHeroSpriteSet: getHeroSpriteSet,
      getEnemySpriteSet: getEnemySpriteSet,
      drawActiveCards: drawActiveCards,
      countOffscreenEnemies: countOffscreenEnemies,
      drawScaledCrown: drawScaledCrown
    };

    if (state.phase !== 'title' && state.phase !== 'stage_select' && state.phase !== 'gacha' && state.phase !== 'almanac') {
      if (UI) {
        UI.drawHUD(ctx, state, camX, uiHelpers);
      } else {
        drawHUD(ctx, state, camX);
      }
    }
    if (UI) {
      if (state.phase === 'title') {
        UI.drawTitleScreen(ctx, state, uiHelpers);
      } else if (state.phase === 'stage_select') {
        UI.drawStageSelectScreen(ctx, state);
      } else if (state.phase === 'gacha') {
        UI.drawGachaScreen(ctx, state, uiHelpers);
      } else if (state.phase === 'almanac') {
        UI.drawAlmanacScreen(ctx, state, uiHelpers);
      } else if (state.phase === 'card_select') {
        drawCardSelectOverlay(ctx, state);
      } else if (state.paused) {
        UI.drawPauseScreen(ctx, state, uiHelpers);
      } else if (state.phase === 'gameover') {
        UI.drawGameOverScreen(ctx, state);
      } else if (state.phase === 'victory') {
        UI.drawVictoryScreen(ctx, state);
      }
    } else {
      drawOverlays(ctx, state);
    }
    drawAudioBadge(ctx);

    ctx.restore();
  }

  return {
    render: render
  };
})();
