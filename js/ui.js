window.Bitcrown = window.Bitcrown || {};

Bitcrown.UI = (function () {
  var CONFIG = Bitcrown.CONFIG;
  var Sprites = Bitcrown.Sprites;
  var Assets = Bitcrown.Assets;
  var World = Bitcrown.World;
  var Vfx = Bitcrown.Vfx;

  function drawOrnatePanel(ctx, x, y, w, h, border, bg) {
    var b = border || { outline: '#140d0a', highlight: '#fff2a6', base: '#f5b841', mid: '#c77822', shadow: '#703a10' };
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.fillRect(x + 2, y + 2, w, h);

    ctx.fillStyle = b.outline;
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);

    ctx.fillStyle = b.base;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = b.highlight;
    ctx.fillRect(x + 2, y + 1, w - 4, 1);
    ctx.fillRect(x + 1, y + 2, 1, h - 4);
    ctx.fillStyle = b.shadow;
    ctx.fillRect(x + 2, y + h - 2, w - 4, 1);
    ctx.fillRect(x + w - 2, y + 2, 1, h - 4);

    ctx.fillStyle = bg || 'rgba(10, 12, 24, 0.92)';
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);

    // Corner rivets
    ctx.fillStyle = b.highlight;
    ctx.fillRect(x + 2, y + 2, 1, 1);
    ctx.fillRect(x + w - 3, y + 2, 1, 1);
    ctx.fillRect(x + 2, y + h - 3, 1, 1);
    ctx.fillRect(x + w - 3, y + h - 3, 1, 1);
  }

  function drawStonePanel(ctx, x, y, w, h) {
    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(x + 3, y + 3, w, h);

    // Outer dark stone outline
    ctx.fillStyle = '#261e18';
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);

    // Warm carved sandstone brick base
    ctx.fillStyle = '#cbb392';
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);

    var brickH = 12;
    var tones = ['#d7c2a3', '#bfa685', '#cbb494', '#b59a78'];
    for (var row = 0; row * brickH < h - 4; row++) {
      var by = y + 2 + row * brickH;
      var bh = Math.min(brickH, y + h - 2 - by);
      var offset = (row % 2 === 0) ? 0 : 12;
      for (var bx = x + 2 - offset; bx < x + w - 2; bx += 24) {
        var drawX = Math.max(x + 2, bx);
        var drawW = Math.min(x + w - 2, bx + 24) - drawX;
        if (drawW <= 0) {
          continue;
        }
        var tone = tones[Math.abs(row * 3 + Math.floor(bx / 12)) % tones.length];
        ctx.fillStyle = tone;
        ctx.fillRect(drawX, by, drawW, bh);
        // Brick bevel highlight top/left
        ctx.fillStyle = '#e8d7bd';
        ctx.fillRect(drawX + 1, by, Math.max(0, drawW - 2), 1);
        ctx.fillRect(drawX, by + 1, 1, Math.max(0, bh - 2));
        // Mortar gap bottom/right
        ctx.fillStyle = '#735e46';
        ctx.fillRect(drawX, by + bh - 1, drawW, 1);
        ctx.fillRect(drawX + drawW - 1, by, 1, bh);
      }
    }

    // Inner bevel frame
    ctx.fillStyle = '#ede0ca';
    ctx.fillRect(x + 1, y + 1, w - 2, 1);
    ctx.fillRect(x + 1, y + 1, 1, h - 2);
    ctx.fillStyle = '#5c4a36';
    ctx.fillRect(x + 1, y + h - 2, w - 2, 1);
    ctx.fillRect(x + w - 2, y + 1, 1, h - 2);
  }

  function drawChiseledButton(ctx, x, y, w, h, label, bg, topHi, botSh, textCol) {
    ctx.fillStyle = '#141016';
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);

    ctx.fillStyle = bg;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = topHi;
    ctx.fillRect(x + 2, y + 1, w - 4, 1);
    ctx.fillRect(x + 1, y + 2, 1, h - 4);
    ctx.fillStyle = botSh;
    ctx.fillRect(x + 2, y + h - 2, w - 4, 1);
    ctx.fillRect(x + w - 2, y + 2, 1, h - 4);

    var textY = y + Math.floor((h - 5) / 2);
    Sprites.drawText(ctx, label, x + w / 2, textY, textCol || '#ffffff', 'center', 1);
  }

  function drawOutlinedTitle(ctx, text, cx, y, scale, topCol, botCol, outlineCol) {
    var s = scale || 3;
    var oCol = outlineCol || '#1a0e0a';
    // Thick pixel outline
    Sprites.drawText(ctx, text, cx - 1, y, oCol, 'center', s);
    Sprites.drawText(ctx, text, cx + 1, y, oCol, 'center', s);
    Sprites.drawText(ctx, text, cx, y - 1, oCol, 'center', s);
    Sprites.drawText(ctx, text, cx, y + 1, oCol, 'center', s);
    Sprites.drawText(ctx, text, cx, y + 2, oCol, 'center', s);
    // Lower warm orange shadow tone + bright gold top
    Sprites.drawText(ctx, text, cx, y + 1, botCol || '#d9781f', 'center', s);
    Sprites.drawText(ctx, text, cx, y, topCol || '#ffd95e', 'center', s);
  }

  function drawSwallowtailBanner(ctx, cx, y, w, h, fill, trim, edge) {
    var halfW = Math.floor(w / 2);
    var x = cx - halfW;
    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(x + 2, y + 2, w, h);

    // Swallowtail ribbon ends
    ctx.fillStyle = edge || '#140d0a';
    ctx.fillRect(x - 6, y + 3, 7, h - 6);
    ctx.fillRect(x + w - 1, y + 3, 7, h - 6);
    ctx.fillStyle = trim;
    ctx.fillRect(x - 5, y + 4, 5, h - 8);
    ctx.fillRect(x + w, y + 4, 5, h - 8);
    // Swallowtail notch cutout
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(x - 5, y + Math.floor(h / 2) - 1, 2, 3);
    ctx.fillRect(x + w + 3, y + Math.floor(h / 2) - 1, 2, 3);

    // Main center plaque
    ctx.fillStyle = edge || '#140d0a';
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);
    ctx.fillStyle = fill;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = trim;
    ctx.fillRect(x + 2, y + 1, w - 4, 1);
    ctx.fillRect(x + 2, y + h - 2, w - 4, 1);
  }

  function drawDiamondCrest(ctx, cx, cy, halfSize, borderColor, bgColor, heroId, getHeroSpriteSet) {
    var r = halfSize;
    ctx.fillStyle = '#0e0b16';
    for (var i = -r - 1; i <= r + 1; i++) {
      var span = (r + 1) - Math.abs(i);
      ctx.fillRect(cx - span, cy + i, span * 2 + 1, 1);
    }
    ctx.fillStyle = borderColor || '#ffd24a';
    for (var j = -r; j <= r; j++) {
      var sp = r - Math.abs(j);
      ctx.fillRect(cx - sp, cy + j, sp * 2 + 1, 1);
    }
    ctx.fillStyle = bgColor || '#1b1d33';
    var inner = r - 2;
    for (var k = -inner; k <= inner; k++) {
      var ispan = inner - Math.abs(k);
      ctx.fillRect(cx - ispan, cy + k, ispan * 2 + 1, 1);
    }

    // Mini portrait inside diamond crest
    var crestImg = Assets.getImage('ui_hero_crest');
    if (crestImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(crestImg, cx - 14, cy - 14, 28, 28);
      ctx.restore();
    }
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - inner);
    ctx.lineTo(cx + inner, cy);
    ctx.lineTo(cx, cy + inner);
    ctx.lineTo(cx - inner, cy);
    ctx.closePath();
    ctx.clip();

    var HERO_UI_SCALES = {
      squire: 0.115, king: 0.125, warden: 0.15, alchemist: 0.14, ranger: 0.165,
      pyromancer: 0.165, frostblade: 0.175, valkyrie: 0.21, solarius: 0.13, lord_shinobi: 0.19
    };
    var baseUiScale = HERO_UI_SCALES[heroId] || 0.14;
    if (!Assets.drawFrame(ctx, heroId, 0, cx, cy + 11, { scale: baseUiScale })) {
      var set = getHeroSpriteSet(heroId);
      Sprites.drawSprite(ctx, set.idle, set.palette, cx - 6, cy - 8, false, false);
    }
    ctx.restore();
  }

  function drawMiniHealthBar(ctx, x, y, w, h, ratio, color, bgColor) {
    var r = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = '#0f111c';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = bgColor || '#331722';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = color || '#63d471';
    ctx.fillRect(x, y, Math.round(w * r), h);
    // Subtle top highlight
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(x, y, Math.round(w * r), 1);
  }

  function drawMiniRadar(ctx, state, camX) {
    var rx = 132;
    var ry = 22;
    var rw = 104;
    var rh = 9;
    var worldSpan = CONFIG.WORLD_MAX_X - CONFIG.WORLD_MIN_X;

    function toRadarX(worldX) {
      return rx + 4 + Math.round(((worldX - CONFIG.WORLD_MIN_X) / worldSpan) * (rw - 8));
    }

    var mapFrameImg = Assets.getImage('ui_minimap_frame');
    if (mapFrameImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(mapFrameImg, rx - 4, ry - 3, rw + 8, rh + 6);
      ctx.restore();
    } else {
      ctx.fillStyle = '#090c16';
      ctx.fillRect(rx - 2, ry - 1, rw + 4, rh + 3);
      ctx.fillStyle = '#485478';
      ctx.fillRect(rx - 1, ry - 1, rw + 2, 1);
      ctx.fillStyle = '#252c42';
      ctx.fillRect(rx - 1, ry + rh, rw + 2, 1);
    }

    // Ground & road strip inside hollow minimap
    var stage = World.getStage(state);
    var p = stage.palette;
    ctx.fillStyle = p.grassMid || '#2d6b38';
    ctx.fillRect(rx + 2, ry + rh - 2, rw - 4, 2);
    var roadL = toRadarX(-240);
    var roadR = toRadarX(240);
    ctx.fillStyle = p.road || '#6f7382';
    ctx.fillRect(roadL, ry + rh - 2, Math.max(2, roadR - roadL), 1);

    // Active camera viewport box
    var viewLeft = toRadarX(camX);
    var viewRight = toRadarX(camX + CONFIG.WIDTH);
    ctx.fillStyle = 'rgba(200, 222, 255, 0.14)';
    ctx.fillRect(viewLeft, ry + 1, Math.max(6, viewRight - viewLeft), rh - 2);
    ctx.fillStyle = 'rgba(230, 240, 255, 0.45)';
    ctx.fillRect(viewLeft, ry + 1, 1, rh - 2);
    ctx.fillRect(viewRight - 1, ry + 1, 1, rh - 2);

    // Center Keep real pixel icon
    var kx = toRadarX(0);
    if (!Assets.drawFrame(ctx, 'ui_map_keep', 0, kx, ry + rh - 1, { scale: 0.075 })) {
      ctx.fillStyle = '#d4dbe8';
      ctx.fillRect(kx - 2, ry + 2, 4, rh - 3);
    }

    // Built defenses using real pixel map icons
    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      if (!slot.built) continue;
      var sx = toRadarX(slot.x);
      var mKey = slot.type === 'wall' ? 'ui_map_wall' : slot.type === 'tower' ? 'ui_map_tower' : slot.type === 'catapult' ? 'ui_map_catapult' : null;
      if (mKey && Assets.drawFrame(ctx, mKey, 0, sx, ry + rh - 1, { scale: 0.06 })) {
        continue;
      }
      ctx.fillStyle = slot.type === 'wall' ? '#63d471' : slot.type === 'tower' ? '#70a1ff' : slot.type === 'catapult' ? '#ff9f43' : '#eccc68';
      ctx.fillRect(sx, ry + 4, 2, 2);
    }

    // Dropped coins
    ctx.fillStyle = '#ffe66d';
    for (var c = 0; c < state.droppedCoins.length; c++) {
      ctx.fillRect(toRadarX(state.droppedCoins[c].x), ry + 5, 1, 1);
    }

    // Enemies & real pixel boss skull icon
    for (var e = 0; e < state.enemies.length; e++) {
      var en = state.enemies[e];
      var ex = toRadarX(en.x);
      if (en.boss) {
        if (!Assets.drawFrame(ctx, 'ui_map_boss', 0, ex, ry + rh, { scale: 0.075 })) {
          var bPulse = Math.floor(state.time * 6) % 2 === 0;
          ctx.fillStyle = bPulse ? '#ff2e55' : '#ffe66d';
          ctx.fillRect(ex - 1, ry + 1, 3, 4);
        }
      } else {
        ctx.fillStyle = en.flying ? '#c56cf0' : '#ff4d5a';
        ctx.fillRect(ex, en.flying ? (ry + 1) : (ry + 4), 2, 2);
      }
    }

    // Real pixel hero marker pin
    var hx = toRadarX(state.king.x);
    if (!Assets.drawFrame(ctx, 'ui_map_hero', 0, hx, ry + rh - 1, { scale: 0.07 })) {
      ctx.fillStyle = '#ffd24a';
      ctx.fillRect(hx, ry + 1, 1, rh - 2);
    }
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

    var fx = 42;
    var fy = 36;
    var fw = 236;
    var fh = 30;
    var ratio = Math.max(0, Math.min(1, boss.hp / boss.maxHp));
    var t = state.time;

    var barStyles = {
      warlord:     { key: 'ui_bossbar_warlord',     fill: '#cf2a2a', fillHi: '#ff6b4a', nameCol: '#ffd24a', tx: 46, ty: 10, tw: 170, th: 9, mx: 24, my: 15 },
      necromancer: { key: 'ui_bossbar_necromancer', fill: '#9c2be0', fillHi: '#e87aff', nameCol: '#f5b8ff', tx: 48, ty: 10, tw: 164, th: 9, mx: 26, my: 15 },
      troll:       { key: 'ui_bossbar_troll',       fill: '#1e90d6', fillHi: '#7ee0ff', nameCol: '#a6ecff', tx: 46, ty: 10, tw: 168, th: 9, mx: 24, my: 15 },
      wyvern:      { key: 'ui_bossbar_wyvern',      fill: '#e03c14', fillHi: '#ffaa1d', nameCol: '#ffe66d', tx: 48, ty: 10, tw: 164, th: 9, mx: 27, my: 15 }
    };
    var st = barStyles[boss.type] || barStyles.warlord;
    var frameImg = Assets.getImage(st.key);

    if (frameImg) {
      // Dynamic HP fill inside hollow recessed trough BEFORE drawing border highlights
      var bx = fx + st.tx;
      var by = fy + st.ty;
      var bw = st.tw;
      var bh = st.th;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(frameImg, fx, fy, fw, fh);
      ctx.restore();

      var fillW = Math.round(bw * ratio);
      if (fillW > 0) {
        ctx.fillStyle = st.fill;
        ctx.fillRect(bx, by, fillW, bh);
        ctx.fillStyle = st.fillHi;
        ctx.fillRect(bx, by, fillW, 3);
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
        ctx.fillRect(bx, by, fillW, 1);
        var sheenX = Math.floor(((t * 60) % (bw + 36)) - 18);
        if (sheenX > 0 && sheenX < fillW - 4) {
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.fillRect(bx + sheenX, by, 5, bh);
        }
      }
      // Subtle 25% ticks
      ctx.fillStyle = 'rgba(10, 10, 18, 0.45)';
      for (var seg = 1; seg < 4; seg++) {
        ctx.fillRect(bx + Math.round((bw * seg) / 4), by, 1, bh);
      }

      // Boss portrait inside left medallion socket
      Assets.drawFrame(ctx, boss.type, 0, fx + st.mx, fy + st.my + 7, { scale: 0.11 });

      // Crisp name & HP readout above/inside bar
      Sprites.drawText(ctx, boss.name, bx + 2, fy + 2, st.nameCol, 'left', 1, '#090b14');
      Sprites.drawText(ctx, boss.hp + '/' + boss.maxHp, bx + bw - 2, fy + 2, '#ffffff', 'right', 1, '#090b14');
      return;
    }

    // Fallback rect boss bar
    var fbx = 56, fby = 41, fbw = 212, fbh = 8;
    ctx.fillStyle = '#090c16';
    ctx.fillRect(fbx - 2, fby - 2, fbw + 4, fbh + 4);
    ctx.fillStyle = st.fill;
    ctx.fillRect(fbx, fby, Math.round(fbw * ratio), fbh);
    Sprites.drawText(ctx, boss.name, fbx + 2, fby - 8, st.nameCol, 'left', 1, '#090b14');
    Sprites.drawText(ctx, boss.hp + '/' + boss.maxHp, fbx + fbw - 2, fby - 8, '#ffffff', 'right', 1, '#090b14');
  }

  function drawStageBanner(ctx, state) {
    if (!state.announcement || state.announcement.timer <= 0) {
      return;
    }
    var cx = CONFIG.WIDTH / 2;
    var isBoss = Boolean(state.bossType) && (state.phase === 'dusk' || state.phase === 'night');
    var isBlood = Boolean(state.isBloodMoon) && (state.phase === 'dusk' || state.phase === 'night');
    var isDusk = state.phase === 'dusk';

    var fill = isBoss || isBlood ? '#3b0e18' : isDusk ? '#331d14' : '#121830';
    var trim = isBoss ? '#ff5252' : isBlood ? '#ff4757' : isDusk ? '#ff9f43' : '#ffd24a';
    var titleCol = isBoss || isBlood ? '#ffe66d' : '#ffd24a';

    // Slide-in animation during first 0.22s
    var elapsed = (state.announcement.duration || 2.4) - state.announcement.timer;
    var slideOffset = elapsed < 0.22 ? Math.round((1 - elapsed / 0.22) * -14) : 0;
    var y = 48 + slideOffset;

    drawSwallowtailBanner(ctx, cx, y, 206, 28, fill, trim, '#0c0912');

    // Crown/Skull badge inside left side of banner
    if (isBoss || isBlood) {
      if (!Assets.drawFrame(ctx, 'skull', 0, cx - 90, y + 17, {})) {
        Sprites.drawSprite(ctx, Sprites.ICON_SKULL, Sprites.PALETTES.hud, cx - 93, y + 10, false, false);
      }
      if (!Assets.drawFrame(ctx, 'skull', 0, cx + 90, y + 17, {})) {
        Sprites.drawSprite(ctx, Sprites.ICON_SKULL, Sprites.PALETTES.hud, cx + 86, y + 10, false, false);
      }
    } else {
      if (!Assets.drawFrame(ctx, 'crown', 0, cx - 90, y + 17, {})) {
        Sprites.drawSprite(ctx, Sprites.CROWN, Sprites.PALETTES.crown, cx - 93, y + 11, false, false);
      }
      if (!Assets.drawFrame(ctx, 'crown', 0, cx + 90, y + 17, {})) {
        Sprites.drawSprite(ctx, Sprites.CROWN, Sprites.PALETTES.crown, cx + 86, y + 11, false, false);
      }
    }

    Sprites.drawText(ctx, state.announcement.text, cx, y + 5, titleCol, 'center', 2, '#090b14');
    if (state.announcement.subtext) {
      Sprites.drawText(ctx, state.announcement.subtext, cx, y + 19, '#e6e8f2', 'center', 1, '#090b14');
    }
  }

  function drawHUD(ctx, state, camX, helpers) {
    var diff = World.getDifficulty(state);
    var hero = World.getHero(state);
    var stage = World.getStage(state);
    var rColor = (CONFIG.GACHA.RARITY_COLORS && CONFIG.GACHA.RARITY_COLORS[hero.rarity]) || '#ffd24a';

    // Top real pixel metallic HUD banner frame
    var topbarImg = Assets.getImage('ui_topbar_bg');
    if (topbarImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(topbarImg, 0, -2, CONFIG.WIDTH, 25);
      ctx.restore();
    } else {
      ctx.fillStyle = '#0a0d18';
      ctx.fillRect(0, 0, CONFIG.WIDTH, 20);
      ctx.fillStyle = '#151a2e';
      ctx.fillRect(0, 1, CONFIG.WIDTH, 18);
    }
    if (state.isBloodMoon && (state.phase === 'night' || state.phase === 'dusk')) {
      ctx.fillStyle = 'rgba(200, 35, 50, 0.55)';
      ctx.fillRect(0, 19, CONFIG.WIDTH, 1);
    }

    // === LEFT: Action-RPG Diamond Hero Crest + Name Ribbon + Keep HP ===
    var stars = World.getHeroStars(state, hero.id);
    Sprites.drawText(ctx, hero.label, 30, 4, '#ffffff', 'left', 1, '#090b14');
    Sprites.drawText(ctx, '*' + stars, 128, 4, rColor, 'right', 1);

    // Keep HP real pixel casing + dynamic glossy fill
    var keepRatio = state.keep.hp / state.keep.maxHp;
    var keepCol = keepRatio > 0.5 ? '#5ad469' : keepRatio > 0.25 ? '#f5b841' : '#ff4757';
    var hpFrameImg = Assets.getImage('ui_hp_frame');
    if (hpFrameImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(hpFrameImg, 25, 10, 68, 10);
      ctx.restore();
      var hpFillW = Math.round(60 * Math.max(0, Math.min(1, keepRatio)));
      if (hpFillW > 0) {
        ctx.fillStyle = keepCol;
        ctx.fillRect(29, 13, hpFillW, 4);
        ctx.fillStyle = 'rgba(255,255,255,0.32)';
        ctx.fillRect(29, 13, hpFillW, 1);
      }
      Sprites.drawText(ctx, state.keep.hp + '/' + state.keep.maxHp, 59, 12, '#ffffff', 'center', 1, '#090b14');
    } else {
      drawMiniHealthBar(ctx, 26, 12, 66, 6, keepRatio, keepCol, '#2e1018');
      Sprites.drawText(ctx, state.keep.hp + '/' + state.keep.maxHp, 59, 13, '#ffffff', 'center', 1, '#090b14');
    }

    // Coin pill real pixel badge
    var coinBadgeImg = Assets.getImage('ui_coin_badge');
    if (coinBadgeImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(coinBadgeImg, 94, 10, 36, 11);
      ctx.restore();
    } else {
      ctx.fillStyle = '#0c0f1d';
      ctx.fillRect(95, 11, 35, 8);
    }
    if (!Assets.drawFrame(ctx, 'coin', 0, 100, 19, {})) {
      Sprites.drawSprite(ctx, Sprites.ICON_COIN, Sprites.PALETTES.hud, 97, 12, false, false);
    }
    var coinColor = (state.coins === 0 && state.phase === 'night' && Math.floor(state.time * 4) % 2 === 0)
      ? '#ff6b6b'
      : '#ffe66d';
    Sprites.drawText(ctx, String(state.coins), 107, 13, coinColor, 'left', 1, '#090b14');

    // Score plaque real pixel tag beneath crest area
    var scoreTagImg = Assets.getImage('ui_score_tag');
    if (scoreTagImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(scoreTagImg, 25, 21, 58, 11);
      ctx.restore();
      Sprites.drawText(ctx, 'SCR ' + state.score, 54, 24, '#e6ecff', 'center', 1, '#090b14');
    } else {
      ctx.fillStyle = '#0b0e1a';
      ctx.fillRect(26, 21, 58, 8);
      Sprites.drawText(ctx, 'SCR ' + state.score, 29, 22, '#c7cfe8', 'left', 1);
    }

    // Diamond Hero Crest overlaid on top-left corner
    drawDiamondCrest(ctx, 14, 14, 10, rColor, '#1a1e33', hero.id, helpers.getHeroSpriteSet);

    // === CENTER: Stage/Day Phase & Threat ===
    var isNight = state.phase === 'night' || state.phase === 'dusk';
    Sprites.drawSprite(ctx, isNight ? Sprites.ICON_MOON : Sprites.ICON_SUN, Sprites.PALETTES.hud, 143, 3, false, false);

    var dayLabel = state.endless
      ? 'S' + state.stageId + ' D' + state.day
      : 'S' + state.stageId + ' D' + state.day + '/' + stage.days;
    Sprites.drawText(ctx, dayLabel, 152, 4, '#f5f2e6', 'left', 1, '#090b14');

    var dayBarImg = Assets.getImage('ui_day_bar');
    if (state.phase === 'day' || state.phase === 'dusk') {
      var sideStr = state.waveSides.left && state.waveSides.right
        ? '<BOTH>'
        : state.waveSides.left ? '<LEFT' : 'RIGHT>';
      var tCol = state.bossType || state.isBloodMoon ? '#ff5252' : '#ffd24a';
      Sprites.drawText(ctx, sideStr, 232, 4, tCol, 'right', 1);

      var ratio = state.phase === 'day'
        ? 1 - state.phaseTimer / diff.dayDuration
        : 1 - state.phaseTimer / CONFIG.DUSK_DURATION;
      if (dayBarImg) {
        ctx.save(); ctx.imageSmoothingEnabled = false;
        ctx.drawImage(dayBarImg, 138, 12, 96, 7);
        ctx.restore();
        ctx.fillStyle = state.phase === 'dusk' ? '#f29f58' : '#ffd24a';
        ctx.fillRect(142, 14, Math.round(88 * Math.max(0, Math.min(1, ratio))), 3);
      } else {
        ctx.fillStyle = '#1b2036';
        ctx.fillRect(142, 13, 90, 4);
        ctx.fillStyle = state.phase === 'dusk' ? '#f29f58' : '#ffd24a';
        ctx.fillRect(142, 13, Math.round(90 * Math.max(0, Math.min(1, ratio))), 4);
      }
    } else if (state.phase === 'night') {
      var remaining = state.waveQueue.length + state.enemies.length;
      Sprites.drawText(ctx, 'FOES:' + remaining, 232, 4, '#ff8a8a', 'right', 1);
      Sprites.drawText(
        ctx,
        state.bossType ? 'BOSS WAVE' : state.isBloodMoon ? 'BLOOD MOON' : 'DEFEND!',
        187,
        12,
        state.isBloodMoon || state.bossType ? '#ff5252' : '#ff9f43',
        'center',
        1
      );
    } else if (state.phase === 'dawn') {
      var dRatio = 1 - state.phaseTimer / CONFIG.DAWN_DURATION;
      if (dayBarImg) {
        ctx.save(); ctx.imageSmoothingEnabled = false;
        ctx.drawImage(dayBarImg, 138, 12, 96, 7);
        ctx.restore();
        ctx.fillStyle = '#8ff073';
        ctx.fillRect(142, 14, Math.round(88 * Math.max(0, Math.min(1, dRatio))), 3);
      } else {
        ctx.fillStyle = '#1b2036';
        ctx.fillRect(142, 13, 90, 4);
        ctx.fillStyle = '#8ff073';
        ctx.fillRect(142, 13, Math.round(90 * Math.max(0, Math.min(1, dRatio))), 4);
      }
    }

    // === RIGHT: Real Pixel Skill Button & Pause Button ===
    var ready = state.rally.cooldown <= 0;
    var active = state.rally.activeTimer > 0;
    var skillImg = Assets.getImage('ui_skill_btn');
    if (skillImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      if (!ready && !active) ctx.filter = 'brightness(0.65) saturate(0.5)';
      ctx.drawImage(skillImg, 236, 2, 60, 17);
      ctx.restore();
    } else {
      ctx.fillStyle = active ? '#284f2c' : ready ? '#332914' : '#1b1e2e';
      ctx.fillRect(238, 3, 58, 15);
    }
    if (active) {
      var rBlink = Math.floor(state.time * 8) % 2 === 0;
      Sprites.drawText(ctx, hero.skillName, 266, 8, rBlink ? '#8ff073' : '#ffe66d', 'center', 1, '#090b14');
    } else if (ready) {
      Sprites.drawText(ctx, '[Q]' + hero.skillName.slice(0, 6), 266, 8, '#ffe66d', 'center', 1, '#090b14');
    } else {
      Sprites.drawText(ctx, 'CD ' + Math.ceil(state.rally.cooldown) + 'S', 266, 8, '#c7cfe8', 'center', 1, '#090b14');
    }

    // Clickable Pause button (hitbox: x 300..316, y 3..18)
    var pauseImg = Assets.getImage('ui_pause_btn');
    if (pauseImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(pauseImg, 299, 2, 18, 17);
      ctx.restore();
      Sprites.drawText(ctx, 'II', 308, 8, '#ffffff', 'center', 1, '#090b14');
    } else {
      drawChiseledButton(ctx, 300, 3, 16, 15, 'II', '#2b3048', '#8992b5', '#151824', '#ffffff');
    }

    drawMiniRadar(ctx, state, camX);
    if (state.mode === 'chaos' && state.chaosMutator) {
      var mLabel = state.chaosMutator.label;
      var mw = Sprites.measureText(mLabel, 1) + 8;
      var mx = Math.round(187 - mw / 2);
      ctx.fillStyle = 'rgba(10, 12, 24, 0.85)';
      ctx.fillRect(mx, 28, mw, 9);
      ctx.fillStyle = state.chaosMutator.color;
      ctx.fillRect(mx, 28, mw, 1);
      Sprites.drawText(ctx, mLabel, 187, 30, state.chaosMutator.color, 'center', 1);
    }
    drawBossBar(ctx, state);
    helpers.drawActiveCards(ctx, state);

    // Edge threat / offscreen indicators
    if (state.phase === 'day' || state.phase === 'dusk') {
      var pulse = Math.floor(state.time * 2.5) % 2 === 0 || state.phase === 'dusk';
      if (pulse) {
        if (state.waveSides.left) {
          ctx.fillStyle = state.bossSide === 'left' || state.isBloodMoon || state.phase === 'dusk'
            ? 'rgba(200, 43, 59, 0.88)'
            : 'rgba(180, 120, 30, 0.78)';
          ctx.fillRect(4, 82, 26, 11);
          Sprites.drawText(ctx, state.bossSide === 'left' ? '< BOSS' : '< NEXT', 17, 85, '#ffe66d', 'center', 1);
        }
        if (state.waveSides.right) {
          ctx.fillStyle = state.bossSide === 'right' || state.isBloodMoon || state.phase === 'dusk'
            ? 'rgba(200, 43, 59, 0.88)'
            : 'rgba(180, 120, 30, 0.78)';
          ctx.fillRect(CONFIG.WIDTH - 30, 82, 26, 11);
          Sprites.drawText(ctx, state.bossSide === 'right' ? 'BOSS >' : 'NEXT >', CONFIG.WIDTH - 17, 85, '#ffe66d', 'center', 1);
        }
      }
    } else if (state.phase === 'night') {
      var offscreen = helpers.countOffscreenEnemies(state, camX);
      var blink = Math.floor(state.time * 5) % 2 === 0;
      if (offscreen.left > 0) {
        ctx.fillStyle = blink ? 'rgba(217, 56, 72, 0.92)' : 'rgba(140, 26, 38, 0.88)';
        ctx.fillRect(4, 82, 22, 11);
        Sprites.drawText(ctx, '< ' + offscreen.left, 15, 85, '#ffe66d', 'center', 1);
      }
      if (offscreen.right > 0) {
        ctx.fillStyle = blink ? 'rgba(217, 56, 72, 0.92)' : 'rgba(140, 26, 38, 0.88)';
        ctx.fillRect(CONFIG.WIDTH - 26, 82, 22, 11);
        Sprites.drawText(ctx, offscreen.right + ' >', CONFIG.WIDTH - 15, 85, '#ffe66d', 'center', 1);
      }
    }

    drawStageBanner(ctx, state);
  }

  // === MENU 1: START / TITLE SCREEN (Ref 3 — Open living kingdom!) ===
  function drawTitleScreen(ctx, state, helpers) {
    var cx = CONFIG.WIDTH / 2;
    var curHero = World.getHero(state);
    var unlocked = World.isHeroUnlocked(state, curHero.id);
    var stars = World.getHeroStars(state, curHero.id);
    var rColor = CONFIG.GACHA.RARITY_COLORS[curHero.rarity] || '#c7cfe8';

    // Top tiny floating corner badges (keeps the sky completely open)
    ctx.fillStyle = 'rgba(10, 12, 24, 0.65)';
    ctx.fillRect(8, 6, 48, 11);
    Sprites.drawText(ctx, 'STG ' + state.unlockedStage + '/' + CONFIG.STAGES.length, 32, 9, '#8ff073', 'center', 1);

    ctx.fillStyle = 'rgba(10, 12, 24, 0.65)';
    ctx.fillRect(CONFIG.WIDTH - 56, 6, 48, 11);
    if (!Assets.drawFrame(ctx, 'gem', 0, CONFIG.WIDTH - 48, 14, {})) {
      Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, CONFIG.WIDTH - 52, 8, false, false);
    }
    Sprites.drawText(ctx, String(state.gems), CONFIG.WIDTH - 13, 9, '#e0ffff', 'right', 1);

    // Crown & Outlined Golden Title floating over open sky
    if (!Assets.drawFrame(ctx, 'crown', 0, cx, 24, { scale: 1.5 })) {
      helpers.drawScaledCrown(ctx, cx - 7, 11, 2);
    }
    drawOutlinedTitle(ctx, 'BITCROWN', cx, 28, 3, '#ffe066', '#d9781f', '#1a0e0a');
    Sprites.drawText(ctx, '2D PIXEL KINGDOM DEFENSE', cx, 49, '#fff2c2', 'center', 1, '#1a0e0a');

    // Compact floating Hero Carousel (matched to hitboxes: arrows x 68..88 / 232..252, y 69..93)
    drawChiseledButton(ctx, 68, 69, 20, 24, '<', 'rgba(20,24,42,0.85)', '#ffd24a', '#593e18', '#ffd24a');
    drawChiseledButton(ctx, 232, 69, 20, 24, '>', 'rgba(20,24,42,0.85)', '#ffd24a', '#593e18', '#ffd24a');

    drawOrnatePanel(
      ctx,
      92,
      65,
      136,
      32,
      { outline: '#111424', highlight: unlocked ? rColor : '#6f7899', base: unlocked ? rColor : '#3c4469', mid: '#232842', shadow: '#111424' },
      'rgba(10, 14, 28, 0.80)'
    );
    var hSet = helpers.getHeroSpriteSet(curHero.id);
    var UI_CARD_SCALES = {
      squire: 0.14, king: 0.15, warden: 0.18, alchemist: 0.17, ranger: 0.20,
      pyromancer: 0.20, frostblade: 0.21, valkyrie: 0.25, solarius: 0.15, lord_shinobi: 0.22
    };
    if (!Assets.drawFrame(ctx, curHero.id, 0, 110, 94, { scale: UI_CARD_SCALES[curHero.id] || 0.17, silhouette: !unlocked })) {
      Sprites.drawScaledSprite(ctx, hSet.idle, hSet.palette, 99, 68, 2, false, unlocked ? null : '#1d2238');
    }
    Sprites.drawText(ctx, curHero.label, 128, 71, unlocked ? '#ffffff' : '#8992b5', 'left', 1, '#090b14');
    Sprites.drawText(
      ctx,
      unlocked ? (curHero.rarity.toUpperCase() + ' *' + stars) : 'LOCKED - GACHA',
      128,
      80,
      unlocked ? rColor : '#ff8a8a',
      'left',
      1
    );
    Sprites.drawText(ctx, curHero.summary.slice(0, 19), 128, 88, '#c7cfe8', 'left', 1);

    // Difficulty pills floating cleanly (y: 102..116)
    var order = CONFIG.DIFFICULTY_ORDER;
    var pillX = [52, 126, 200];
    var pillW = 68;
    for (var d = 0; d < order.length; d++) {
      var diffObj = CONFIG.DIFFICULTIES[order[d]];
      var active = state.difficultyId === order[d];
      drawChiseledButton(
        ctx,
        pillX[d],
        102,
        pillW,
        14,
        diffObj.label,
        active ? '#332510' : 'rgba(16, 20, 36, 0.82)',
        active ? '#ffe66d' : '#525b80',
        active ? '#8a5514' : '#181c30',
        active ? '#ffe66d' : '#c7cfe8'
      );
    }

    // Animated pointer chevron + 3 primary action buttons (y: 129..147)
    var pointerShift = Math.floor(state.time * 4) % 2 === 0 ? 0 : 2;
    Sprites.drawText(ctx, '>', 20 + pointerShift, 136, '#ffd24a', 'center', 1, '#1a0e0a');

    drawChiseledButton(
      ctx,
      28,
      129,
      84,
      18,
      unlocked ? 'PLAY / STAGES' : 'HERO LOCKED',
      unlocked ? '#256132' : '#4f202a',
      unlocked ? '#8ff073' : '#ff6b6b',
      unlocked ? '#123318' : '#240b10',
      '#ffffff'
    );

    var readyGacha = state.gems >= CONFIG.GACHA.PULL_COST;
    var gHi = readyGacha && Math.floor(state.time * 4) % 2 === 0 ? '#ffe66d' : '#64f4ff';
    drawChiseledButton(ctx, 118, 129, 84, 18, 'G: GACHA', '#144459', gHi, '#0a222e', '#e0ffff');

    drawChiseledButton(ctx, 208, 129, 84, 18, 'B: ALMANAC', '#523218', '#ffd24a', '#26160a', '#fff2c2');

    if (state.gacha.message) {
      Sprites.drawText(ctx, state.gacha.message, cx, 152, '#ff6b6b', 'center', 1, '#090b14');
    } else if (state.bestDay > 0 || state.highScore > 0) {
      Sprites.drawText(ctx, 'BEST: D' + state.bestDay + '  |  HI: ' + state.highScore, cx, 152, '#ffe66d', 'center', 1, '#090b14');
    }
  }

  // === MENU 2: STAGE SELECT SCREEN ===
  function drawStageSelectScreen(ctx, state) {
    var cx = CONFIG.WIDTH / 2;
    var hero = World.getHero(state);
    var diff = World.getDifficulty(state);

    ctx.fillStyle = 'rgba(6, 8, 16, 0.76)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    drawOrnatePanel(
      ctx,
      14,
      10,
      292,
      158,
      { outline: '#140d0a', highlight: '#ffe66d', base: '#c99738', mid: '#875c18', shadow: '#4f330d' },
      'rgba(14, 16, 30, 0.94)'
    );

    var isChaos = state.mode === 'chaos';
    // Mode toggle pills (hitboxes in game.js: y 10..30, x 18..96 & 100..186)
    drawChiseledButton(
      ctx,
      18,
      14,
      78,
      14,
      'CAMPAIGN',
      !isChaos ? '#256132' : '#1b1e30',
      !isChaos ? '#8ff073' : '#4a5270',
      !isChaos ? '#123318' : '#10121e',
      !isChaos ? '#ffffff' : '#9da6c9'
    );
    drawChiseledButton(
      ctx,
      100,
      14,
      86,
      14,
      'CHAOS REALM',
      isChaos ? '#5e1438' : '#1b1e30',
      isChaos ? '#ff2e93' : '#4a5270',
      isChaos ? '#2e081a' : '#10121e',
      isChaos ? '#ffd6eb' : '#9da6c9'
    );
    Sprites.drawText(ctx, hero.label, 244, 19, '#9db4ff', 'right', 1);
    Sprites.drawText(ctx, diff.label, 296, 19, '#8ff073', 'right', 1);

    // Dotted road connecting 5 biome stage shields
    ctx.fillStyle = '#5c4a36';
    ctx.fillRect(48, 56, 224, 3);
    ctx.fillStyle = '#e0c080';
    for (var rx = 50; rx < 270; rx += 8) {
      ctx.fillRect(rx, 57, 4, 1);
    }

    // 5 Stage Nodes (hitboxes: y 36..80, x: 24 + i * 56, w: 48)
    for (var i = 0; i < CONFIG.STAGES.length; i++) {
      var st = CONFIG.STAGES[i];
      var nx = 24 + i * 56;
      var ny = 38;
      var nw = 48;
      var nh = 40;
      var selected = state.stageId === st.id;
      var unlocked = World.isStageUnlocked(state, st.id);
      var cleared = World.isStageCleared(state, st.id);

      var bTier = selected
        ? { outline: '#0e0b16', highlight: '#ffffff', base: '#ffd24a', mid: '#b87314', shadow: '#5e390a' }
        : cleared
          ? { outline: '#0e1610', highlight: '#9ef5b2', base: '#46c76d', mid: '#227a44', shadow: '#124024' }
          : unlocked
            ? { outline: '#0e101c', highlight: '#c7cfe8', base: '#6f7899', mid: '#414a66', shadow: '#222738' }
            : { outline: '#140c10', highlight: '#52404a', base: '#362a30', mid: '#241a20', shadow: '#140c10' };

      drawOrnatePanel(ctx, nx, ny - (selected ? 2 : 0), nw, nh, bTier, '#141728');

      // Biome miniature sky & ground preview strip
      var py = ny + 3 - (selected ? 2 : 0);
      ctx.fillStyle = unlocked ? st.palette.dayBands[1] : '#1c2030';
      ctx.fillRect(nx + 3, py, nw - 6, 7);
      ctx.fillStyle = unlocked ? st.palette.grassTop : '#2d3247';
      ctx.fillRect(nx + 3, py + 7, nw - 6, 3);

      Sprites.drawText(ctx, 'STG ' + st.id, nx + nw / 2, py + 12, unlocked ? '#ffffff' : '#6f7899', 'center', 1);
      Sprites.drawText(ctx, st.days + 'D', nx + nw / 2, py + 20, unlocked ? '#c7cfe8' : '#555d78', 'center', 1);
      Sprites.drawText(
        ctx,
        cleared ? 'CLEAR' : unlocked ? 'OPEN' : 'LOCK',
        nx + nw / 2,
        py + 28,
        cleared ? '#8ff073' : unlocked ? '#ffd24a' : '#ff6b6b',
        'center',
        1
      );
    }

    // Selected Stage Parchment Detail Scroll
    var sel = World.getStage(state);
    var selUnlocked = World.isStageUnlocked(state, sel.id);
    var selCleared = World.isStageCleared(state, sel.id);
    drawOrnatePanel(
      ctx,
      24,
      84,
      272,
      46,
      { outline: '#140d0a', highlight: selUnlocked ? sel.palette.grassTop : '#4c5470', base: selUnlocked ? sel.palette.grassMid : '#2f354a', mid: '#1b1f30', shadow: '#0d0f1a' },
      'rgba(18, 22, 38, 0.96)'
    );

    Sprites.drawText(ctx, 'STAGE ' + sel.id + ': ' + sel.name, 34, 91, selUnlocked ? '#ffd24a' : '#9da6c9', 'left', 1);
    Sprites.drawText(ctx, isChaos ? ('CHAOS: ' + sel.days + 'D + BOSS') : ('BOSS: ' + sel.bossLabel), 286, 91, isChaos ? '#ff2e93' : '#ff8a8a', 'right', 1);
    Sprites.drawText(ctx, isChaos ? '2 FREE DRAFTS + RANDOM MUTATOR!' : sel.summary, cx, 102, '#e6e8f2', 'center', 1);
    var rewardText = isChaos
      ? ('CHAOS REWARD: +' + CONFIG.CHAOS_CONFIG.clearGems + ' (+' + CONFIG.CHAOS_CONFIG.firstClearGems + ' 1ST)')
      : (selCleared
        ? 'CLEAR REWARD: +' + sel.clearGems + ' GEMS'
        : 'REWARD: +' + sel.clearGems + ' (+' + sel.firstClearGems + ' 1ST)');
    Sprites.drawText(ctx, rewardText, cx, 112, '#64f4ff', 'center', 1);
    Sprites.drawText(ctx, state.gacha.message || '1-5 / A-D: SELECT   G: GACHA', cx, 121, state.gacha.message ? '#ff6b6b' : '#9da6c9', 'center', 1);

    // Buttons (hitboxes: y 136..156)
    drawChiseledButton(
      ctx,
      42,
      138,
      124,
      16,
      selUnlocked ? 'SPACE: START STAGE' : 'LOCKED',
      selUnlocked ? '#256132' : '#422028',
      selUnlocked ? '#8ff073' : '#d9534f',
      selUnlocked ? '#123318' : '#1f0d12',
      selUnlocked ? '#ffffff' : '#ff8a8a'
    );
    drawChiseledButton(ctx, 176, 138, 102, 16, 'ESC: BACK', '#2a304f', '#9db4ff', '#161a2e', '#e6e2d3');
  }

  // === MENU 3: GACHA SUMMON ALTAR ===
  function drawGachaScreen(ctx, state, helpers) {
    var cx = CONFIG.WIDTH / 2;
    var gCfg = CONFIG.GACHA;
    var colors = gCfg.RARITY_COLORS;

    ctx.fillStyle = 'rgba(6, 8, 16, 0.80)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    drawOrnatePanel(
      ctx,
      20,
      10,
      280,
      160,
      { outline: '#0b1221', highlight: '#a6ecff', base: '#3ca4f2', mid: '#1e66b0', shadow: '#12396b' },
      'rgba(10, 14, 28, 0.96)'
    );

    drawSwallowtailBanner(ctx, cx, 15, 132, 14, '#142a47', '#64f4ff', '#09121f');
    Sprites.drawText(ctx, 'HERO ALTAR', cx, 19, '#e0ffff', 'center', 1, '#090b14');

    if (!Assets.drawFrame(ctx, 'gem', 0, 240, 25, {})) {
      Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, 236, 19, false, false);
    }
    Sprites.drawText(ctx, String(state.gems), 246, 20, '#e0ffff', 'left', 1);

    Sprites.drawText(
      ctx,
      'PITY ' + state.pityCount + '/' + gCfg.PITY_LIMIT + '  |  ROSTER ' + state.unlockedHeroes.length + '/' + CONFIG.HERO_ORDER.length,
      cx,
      32,
      '#9da6c9',
      'center',
      1
    );

    // Center Altar Showcase with rotating Arcane Summoning Circle
    var boxX = 42;
    var boxY = 41;
    var boxW = 236;
    var boxH = 80;
    var rolling = state.gacha.animTimer > 0;
    var result = state.gacha.lastResult;
    var rCol = rolling
      ? ['#70a1ff', '#e066ff', '#ffd24a'][Math.floor(state.time * 12) % 3]
      : result ? (colors[result.hero.rarity] || '#ffd24a') : '#3c4469';

    drawOrnatePanel(
      ctx,
      boxX,
      boxY,
      boxW,
      boxH,
      { outline: '#0b1021', highlight: rCol, base: rCol, mid: '#232842', shadow: '#0d0f1c' },
      'rgba(16, 18, 36, 0.96)'
    );

    // Subtle spinning magic circle dots behind center/pedestal
    var circleCx = rolling ? cx : result ? (boxX + 34) : cx;
    var circleCy = boxY + 40;
    var spin = state.time * (rolling ? 6 : 1.4);
    ctx.fillStyle = rCol;
    for (var s = 0; s < 12; s++) {
      var a = spin + (s / 12) * Math.PI * 2;
      ctx.fillRect(Math.round(circleCx + Math.cos(a) * 24), Math.round(circleCy + Math.sin(a) * 18), rolling ? 2 : 1, rolling ? 2 : 1);
    }

    if (rolling) {
      Sprites.drawText(ctx, 'SUMMONING...', cx, boxY + 36, '#ffffff', 'center', 2, '#090b14');
      Vfx.drawScreen(ctx, state);
    } else if (result) {
      var rh = result.hero;
      var rr = colors[rh.rarity] || '#ffd24a';
      var rSet = helpers.getHeroSpriteSet(rh.id);
      var UI_GACHA_SCALES = {
        squire: 0.22, king: 0.23, warden: 0.28, alchemist: 0.26, ranger: 0.30,
        pyromancer: 0.30, frostblade: 0.32, valkyrie: 0.38, solarius: 0.22, lord_shinobi: 0.34
      };
      if (!Assets.drawFrame(ctx, rh.id, 0, boxX + 34, boxY + 62, { scale: UI_GACHA_SCALES[rh.id] || 0.26 })) {
        Sprites.drawScaledSprite(ctx, rSet.idle, rSet.palette, boxX + 22, boxY + 24, 2, false, null);
      }
      Sprites.drawText(ctx, rh.rarity.toUpperCase() + '  *' + result.newStars, boxX + 68, boxY + 14, rr, 'left', 1);
      Sprites.drawText(ctx, rh.label, boxX + 68, boxY + 26, '#ffffff', 'left', 2, '#090b14');
      var badge = result.isNew
        ? 'NEW HERO UNLOCKED!'
        : result.starUp ? ('STAR UP! +' + result.refund + ' GEMS') : ('MAX STAR +' + result.refund + ' GEMS');
      Sprites.drawText(ctx, badge, boxX + 68, boxY + 46, result.isNew ? '#8ff073' : '#ffe66d', 'left', 1);
      Sprites.drawText(ctx, rh.summary, boxX + 68, boxY + 59, '#c7cfe8', 'left', 1);
      Vfx.drawScreen(ctx, state);
    } else {
      Sprites.drawSprite(ctx, Sprites.ICON_GEM, Sprites.PALETTES.gem, cx - 3, boxY + 16, false, false);
      Sprites.drawText(ctx, 'COST: ' + gCfg.PULL_COST + ' GEMS', cx, boxY + 32, '#e0ffff', 'center', 1);
      Sprites.drawText(ctx, 'R68 E20 L7 M3 A2%', cx, boxY + 46, '#c7cfe8', 'center', 1);
      Sprites.drawText(ctx, 'PITY GUARANTEES EPIC+ AT 5', cx, boxY + 58, '#ffd24a', 'center', 1);
    }

    if (state.gacha.message) {
      Sprites.drawText(ctx, state.gacha.message, cx, 123, '#ff6b6b', 'center', 1);
    }

    // Buttons (hitboxes: y 131..149)
    var canPull = state.gems >= gCfg.PULL_COST && !rolling;
    drawChiseledButton(
      ctx,
      42,
      132,
      124,
      16,
      'SPACE: SUMMON ' + gCfg.PULL_COST,
      canPull ? '#14596e' : '#1b1f30',
      canPull ? '#64f4ff' : '#3c4469',
      canPull ? '#0a2936' : '#121521',
      canPull ? '#e0ffff' : '#6f7899'
    );
    drawChiseledButton(ctx, 176, 132, 102, 16, 'G/ESC: BACK', '#2a304f', '#9db4ff', '#161a2e', '#e6e2d3');

    // Bottom hero roster pips (centered for 10 heroes)
    var rx = 80;
    for (var i = 0; i < CONFIG.HERO_ORDER.length; i++) {
      var hid = CONFIG.HERO_ORDER[i];
      var hObj = CONFIG.HEROES[hid];
      var owned = World.isHeroUnlocked(state, hid);
      ctx.fillStyle = owned ? colors[hObj.rarity] : '#2b3048';
      ctx.fillRect(rx + i * 16, 155, 12, 7);
      if (owned) {
        Sprites.drawText(ctx, String(World.getHeroStars(state, hid)), rx + i * 16 + 6, 156, '#111424', 'center', 1);
      }
    }
  }

  // === MENU 4: CARVED STONE PAUSE DIALOG (Ref 2) ===
  function drawPauseScreen(ctx, state, helpers) {
    var cx = CONFIG.WIDTH / 2;
    ctx.fillStyle = 'rgba(6, 8, 16, 0.55)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    // Carved sandstone brick wall panel
    drawStonePanel(ctx, 74, 24, 172, 136);

    // Dark slate banner plaque at top for PAUSED
    drawSwallowtailBanner(ctx, cx, 30, 122, 20, '#3a4a52', '#9fb3bd', '#1a2024');
    drawOutlinedTitle(ctx, 'PAUSED', cx, 34, 2, '#f5ebd1', '#cbb38a', '#1c1814');

    // 4 Stacked warm parchment stone buttons (hitboxes: x 92..228)
    drawChiseledButton(ctx, 92, 56, 136, 15, 'RESUME',     '#efe2c9', '#fffaf0', '#968060', '#382a1e');
    drawChiseledButton(ctx, 92, 74, 136, 15, 'RESTART',    '#efe2c9', '#fffaf0', '#968060', '#382a1e');
    drawChiseledButton(ctx, 92, 92, 136, 15, 'STAGE MENU', '#efe2c9', '#fffaf0', '#968060', '#382a1e');
    drawChiseledButton(ctx, 92, 110, 136, 15, 'MAIN MENU', '#efe2c9', '#fffaf0', '#968060', '#382a1e');

    // Bottom Audio/Mute square stone icon button (hitbox: x 92..112, y 131..149)
    var muted = Bitcrown.Audio && Bitcrown.Audio.isMuted();
    drawChiseledButton(
      ctx,
      92,
      131,
      20,
      18,
      '',
      muted ? '#576b75' : '#efe2c9',
      muted ? '#89a3b0' : '#fffaf0',
      muted ? '#2d3a40' : '#968060',
      '#382a1e'
    );
    // Tiny speaker icon
    ctx.fillStyle = muted ? '#1c2429' : '#382a1e';
    ctx.fillRect(97, 138, 3, 4);
    ctx.fillRect(100, 136, 2, 8);
    ctx.fillRect(102, 135, 1, 10);
    if (muted) {
      ctx.fillStyle = '#ff5252';
      ctx.fillRect(105, 136, 2, 2);
      ctx.fillRect(106, 138, 2, 2);
      ctx.fillRect(105, 140, 2, 2);
      ctx.fillRect(107, 142, 2, 2);
    } else {
      ctx.fillStyle = '#382a1e';
      ctx.fillRect(105, 138, 1, 4);
      ctx.fillRect(107, 136, 1, 8);
    }
    Sprites.drawText(ctx, muted ? 'SOUND OFF' : 'SOUND ON', 117, 138, '#382a1e', 'left', 1);

    // Cute mini vignette: campfire + hero resting at bottom-right corner of stone panel
    Vfx.drawFlame(ctx, 214, 152, state.time, 1);
    ctx.fillStyle = '#5c3c24';
    ctx.fillRect(210, 151, 8, 2);
    var hero = World.getHero(state);
    var hSet = helpers.getHeroSpriteSet(hero.id);
    var PAUSE_HERO_SCALES = {
      squire: 0.115, king: 0.125, warden: 0.15, alchemist: 0.14, ranger: 0.165,
      pyromancer: 0.165, frostblade: 0.175, valkyrie: 0.21, solarius: 0.135, lord_shinobi: 0.20
    };
    if (!Assets.drawFrame(ctx, hero.id, 0, 229, 154, { flipX: true, scale: PAUSE_HERO_SCALES[hero.id] || 0.14 })) {
      Sprites.drawSprite(ctx, hSet.idle, hSet.palette, 223, 138, true, false);
    }
  }

  // === MENU 5: VICTORY SCREEN ===
  function drawVictoryScreen(ctx, state) {
    var cx = CONFIG.WIDTH / 2;
    var vStage = World.getStage(state);
    var hasNext = vStage.id < CONFIG.STAGES.length;

    ctx.fillStyle = 'rgba(6, 8, 16, 0.72)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    drawOrnatePanel(
      ctx,
      34,
      20,
      252,
      140,
      { outline: '#1a1106', highlight: '#fff2a6', base: '#f5b841', mid: '#c77822', shadow: '#703a10' },
      'rgba(18, 16, 30, 0.94)'
    );

    drawSwallowtailBanner(ctx, cx, 26, 206, 22, '#2b2412', '#ffd24a', '#140d0a');
    var vTitle = state.mode === 'chaos' ? 'CHAOS CLEARED!' : ('STAGE ' + vStage.id + ' CLEARED!');
    drawOutlinedTitle(ctx, vTitle, cx, 31, 2, '#ffe66d', '#d9781f', '#1a0e0a');

    Sprites.drawText(ctx, vStage.name, cx, 55, '#8ff073', 'center', 1);

    // Stats scroll
    ctx.fillStyle = '#121526';
    ctx.fillRect(54, 66, 212, 44);
    ctx.fillStyle = '#3c4469';
    ctx.fillRect(54, 66, 212, 1);
    ctx.fillRect(54, 109, 212, 1);
    Sprites.drawText(ctx, 'SCORE: ' + state.score + '  |  KILLS: ' + state.kills, cx, 74, '#ffffff', 'center', 1);
    Sprites.drawText(ctx, '+' + state.runGemsEarned + ' GEMS EARNED', cx, 85, '#64f4ff', 'center', 1);
    if (state.firstClearAwarded) {
      Sprites.drawText(
        ctx,
        hasNext ? 'STAGE ' + (vStage.id + 1) + ' UNLOCKED!' : 'ALL STAGES CONQUERED!',
        cx,
        97,
        '#ffe66d',
        'center',
        1
      );
    }

    // Buttons (hitboxes: y 118..136, bottom GACHA y 140..154)
    drawChiseledButton(
      ctx,
      46,
      118,
      110,
      18,
      hasNext ? 'NEXT STAGE' : 'ENDLESS MODE',
      '#256132',
      '#8ff073',
      '#123318',
      '#ffffff'
    );
    drawChiseledButton(
      ctx,
      164,
      118,
      110,
      18,
      hasNext ? 'N: ENDLESS' : 'R: STAGES',
      '#2a304f',
      '#9db4ff',
      '#161a2e',
      '#e6e2d3'
    );
    drawChiseledButton(ctx, 114, 140, 92, 14, 'G: GACHA', '#144459', '#64f4ff', '#0a222e', '#e0ffff');

    Vfx.drawScreen(ctx, state);
  }

  // === MENU 6: GAME OVER SCREEN (3 Clickable Buttons!) ===
  function drawGameOverScreen(ctx, state) {
    var cx = CONFIG.WIDTH / 2;

    ctx.fillStyle = 'rgba(12, 4, 8, 0.78)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    drawOrnatePanel(
      ctx,
      34,
      24,
      252,
      130,
      { outline: '#14060a', highlight: '#ff94a8', base: '#c92a42', mid: '#7a1929', shadow: '#3d0b14' },
      'rgba(22, 10, 16, 0.95)'
    );

    drawSwallowtailBanner(ctx, cx, 30, 168, 22, '#3b0e18', '#ff5252', '#14060a');
    drawOutlinedTitle(ctx, 'GAME OVER', cx, 35, 2, '#ff8a8a', '#b81d2c', '#1a060a');

    Sprites.drawText(ctx, state.gameOverReason || 'THE KINGDOM FELL', cx, 59, '#ffe66d', 'center', 1);

    ctx.fillStyle = '#180c12';
    ctx.fillRect(54, 70, 212, 38);
    ctx.fillStyle = '#6e2a36';
    ctx.fillRect(54, 70, 212, 1);
    ctx.fillRect(54, 107, 212, 1);
    Sprites.drawText(ctx, 'DAY REACHED: ' + state.day + '  |  KILLS: ' + state.kills, cx, 77, '#e6e2d3', 'center', 1);
    Sprites.drawText(ctx, 'SCORE: ' + state.score + '  |  HI: ' + state.highScore, cx, 87, '#9da6c9', 'center', 1);
    Sprites.drawText(ctx, '+' + state.runGemsEarned + ' GEMS EARNED', cx, 97, '#64f4ff', 'center', 1);

    // Falling embers inside panel
    for (var e = 0; e < 6; e++) {
      var ex = 44 + ((e * 39 + Math.floor(state.time * 8)) % 232);
      var ey = 32 + ((e * 23 + Math.floor(state.time * 22)) % 112);
      ctx.fillStyle = e % 2 === 0 ? '#ff6b52' : '#ffd24a';
      ctx.fillRect(ex, ey, 1, 2);
    }

    // 3 Real Clickable Buttons (hitboxes: y 118..136)
    drawChiseledButton(ctx, 46, 118, 74, 18, 'RETRY',  '#256132', '#8ff073', '#123318', '#ffffff');
    drawChiseledButton(ctx, 126, 118, 70, 18, 'STAGES', '#2a304f', '#9db4ff', '#161a2e', '#e6e2d3');
    drawChiseledButton(ctx, 202, 118, 72, 18, 'GACHA',  '#144459', '#64f4ff', '#0a222e', '#e0ffff');

    Sprites.drawText(ctx, 'SPACE:RETRY  ESC:STAGES  G:GACHA', cx, 141, '#9da6c9', 'center', 1);
    Vfx.drawScreen(ctx, state);
  }

  // === MENU 7: ROYAL ALMANAC (OPEN GRIMOIRE BOOK + RIGHT BOOKMARK NAVBAR) ===
  function wrapAlmanacText(text, maxChars) {
    var words = String(text || '').split(' ');
    var lines = [];
    var line = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!line) {
        line = w;
      } else if (line.length + 1 + w.length <= maxChars) {
        line += ' ' + w;
      } else {
        lines.push(line);
        line = w;
      }
    }
    if (line) {
      lines.push(line);
    }
    return lines;
  }

  function drawAlmanacEntitySprite(ctx, tab, id, cx, bottomY, scaleMult, locked, animFrame, helpers) {
    var s = scaleMult || 1;
    if (tab === 'hero') {
      var ALM_HERO_SCALES = {
        squire: 0.12, king: 0.13, warden: 0.155, alchemist: 0.145, ranger: 0.17,
        pyromancer: 0.17, frostblade: 0.18, valkyrie: 0.215, solarius: 0.13, lord_shinobi: 0.195
      };
      var hScale = (ALM_HERO_SCALES[id] || 0.15) * s;
      var hMaxF = (Assets.MANIFEST[id] && Assets.MANIFEST[id].frames) || 4;
      if (!Assets.drawFrame(ctx, id, locked ? 0 : (animFrame % hMaxF), cx, bottomY + 2 * s, { scale: hScale, silhouette: locked })) {
        var hSet = helpers.getHeroSpriteSet(id);
        var spr = locked ? hSet.idle : (animFrame % 2 === 0 ? hSet.idle : hSet.walk1);
        var sc = Math.max(1, Math.round(s));
        Sprites.drawScaledSprite(ctx, spr, hSet.palette, Math.round(cx - 6 * sc), Math.round(bottomY - 16 * sc), sc, false, locked ? '#16121c' : null);
      }
      return;
    }

    var spec = CONFIG.ENEMIES[id];
    var isBig = spec && spec.boss;
    var ALM_ENEMY_SCALES = {
      slime: 0.11, goblin: 0.125, skeleton: 0.135, bat: 0.12, sapper: 0.125, garcher: 0.15, mage: 0.155,
      troll: 0.28, wyvern: 0.30, necromancer: 0.28, warlord: 0.28
    };
    var eScale = (ALM_ENEMY_SCALES[id] || (isBig ? 0.30 : 0.13)) * s;
    var eMaxF = (Assets.MANIFEST[id] && Assets.MANIFEST[id].frames) || 2;
    if (!Assets.drawFrame(ctx, id, locked ? 0 : (animFrame % eMaxF), cx, bottomY, { scale: eScale, silhouette: locked })) {
      if (helpers.getEnemySpriteSet) {
        var eSet = helpers.getEnemySpriteSet(id);
        if (eSet) {
          var espr = locked ? eSet.f1 : (animFrame % 2 === 0 ? eSet.f1 : eSet.f2);
          var esc = Math.max(1, Math.round(s * (isBig ? 0.75 : 1)));
          var ew = espr[0] ? espr[0].length * esc : 12;
          var eh = espr.length * esc;
          Sprites.drawScaledSprite(ctx, espr, eSet.palette, Math.round(cx - ew / 2), Math.round(bottomY - eh), esc, false, locked ? '#16121c' : null);
        }
      }
    }
  }

  function drawAlmanacBookmark(ctx, x, y, w, h, label, fill, trim, active) {
    var bx = active ? x + 2 : x;
    var bw = active ? w + 4 : w;
    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.fillRect(bx + 2, y + 2, bw, h);
    // Dark outline
    ctx.fillStyle = '#160d18';
    ctx.fillRect(bx, y, bw, h);
    // Ribbon fill
    ctx.fillStyle = fill;
    ctx.fillRect(bx, y + 1, bw - 1, h - 2);
    // Swallowtail notch on right end
    ctx.fillStyle = '#160d18';
    ctx.fillRect(bx + bw - 3, y + Math.floor(h / 2) - 2, 3, 5);
    ctx.fillStyle = 'rgba(10, 12, 24, 0.72)';
    ctx.fillRect(bx + bw - 2, y + Math.floor(h / 2) - 1, 2, 3);
    // Top & bottom trim
    ctx.fillStyle = trim;
    ctx.fillRect(bx, y + 1, bw - 2, 1);
    ctx.fillRect(bx, y + h - 2, bw - 2, 1);
    if (active) {
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(bx + 1, y + 3, 2, h - 6);
    }
    Sprites.drawText(ctx, label, bx + Math.floor((bw - 3) / 2), y + Math.floor((h - 5) / 2), active ? '#ffffff' : '#d6cce0', 'center', 1, '#160d18');
  }

  function drawAlmanacScreen(ctx, state, helpers) {
    var alm = state.almanac || { tab: 'hero', selectedIndex: 0 };
    var tab = alm.tab || 'hero';
    var heroOrder = CONFIG.HERO_ORDER || [];
    var enemyOrder = CONFIG.ENEMY_ORDER || [];
    var bossOrder = CONFIG.BOSS_ORDER || [];
    var colors = CONFIG.GACHA.RARITY_COLORS;

    // Dimmed atmospheric backdrop
    ctx.fillStyle = 'rgba(10, 8, 18, 0.78)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    // Draw 3 Right-Side Bookmark Ribbon Tabs behind/overlapping right book edge
    drawAlmanacBookmark(ctx, 282, 26, 29, 28, 'HERO', tab === 'hero' ? '#2c5aa0' : '#1e2c4d', tab === 'hero' ? '#ffd24a' : '#5b7bb5', tab === 'hero');
    drawAlmanacBookmark(ctx, 282, 62, 29, 28, 'ENEMY', tab === 'enemy' ? '#a62639' : '#4f1824', tab === 'enemy' ? '#ff9f43' : '#8c3b4a', tab === 'enemy');
    drawAlmanacBookmark(ctx, 282, 98, 29, 28, 'BOSS', tab === 'boss' ? '#6b2ca0' : '#33184d', tab === 'boss' ? '#e066ff' : '#734b9c', tab === 'boss');

    // Open Medieval Grimoire Book PNG (Pixelorama 640x360) with procedural fallback
    if (!Assets.drawFrame(ctx, 'almanac_book', 0, 160, 180, {})) {
      ctx.fillStyle = '#160d18';
      ctx.fillRect(10, 17, 284, 153);
      ctx.fillStyle = '#3a2340';
      ctx.fillRect(12, 19, 280, 149);
      ctx.fillStyle = '#f6e2c0';
      ctx.fillRect(21, 20, 129, 141);
      ctx.fillRect(154, 20, 129, 141);
      ctx.fillStyle = '#7a5844';
      ctx.fillRect(150, 20, 4, 141);
    }

    // Count progress across all 3 categories
    var hUnlocked = 0;
    for (var hi = 0; hi < heroOrder.length; hi++) {
      if (World.isHeroUnlocked(state, heroOrder[hi])) hUnlocked++;
    }
    var eUnlocked = 0;
    for (var ei = 0; ei < enemyOrder.length; ei++) {
      if (World.isEnemyDefeated(state, enemyOrder[ei])) eUnlocked++;
    }
    var bUnlocked = 0;
    for (var bi = 0; bi < bossOrder.length; bi++) {
      if (World.isEnemyDefeated(state, bossOrder[bi])) bUnlocked++;
    }
    var totalAll = heroOrder.length + enemyOrder.length + bossOrder.length;
    var totalDone = hUnlocked + eUnlocked + bUnlocked;

    // Top bar: Back button, Title, Total Progress
    drawChiseledButton(ctx, 6, 3, 46, 12, 'ESC:BACK', '#2a304f', '#9db4ff', '#161a2e', '#e6e2d3');
    Sprites.drawText(ctx, 'ROYAL ALMANAC', 152, 5, '#ffe66d', 'center', 1, '#160d18');
    ctx.fillStyle = 'rgba(16, 12, 24, 0.85)';
    ctx.fillRect(256, 3, 56, 11);
    ctx.fillStyle = '#ffd24a';
    ctx.fillRect(256, 3, 56, 1);
    Sprites.drawText(ctx, totalDone + '/' + totalAll + ' FOUND', 284, 6, '#fff2c2', 'center', 1);

    // Active tab list
    var list = tab === 'enemy' ? enemyOrder : (tab === 'boss' ? bossOrder : heroOrder);
    var tabTitle = tab === 'enemy'
      ? ('ENEMIES ' + eUnlocked + '/' + enemyOrder.length)
      : (tab === 'boss'
        ? ('BOSSES ' + bUnlocked + '/' + bossOrder.length)
        : ('HEROES ' + hUnlocked + '/' + heroOrder.length));
    var selIdx = Math.max(0, Math.min(list.length - 1, alm.selectedIndex || 0));

    // === LEFT PAGE: INDEX GRID (x: 24..146, y: 22..158) ===
    Sprites.drawText(ctx, tabTitle, 85, 24, '#3b2416', 'center', 1);
    ctx.fillStyle = '#b8936a';
    ctx.fillRect(28, 32, 114, 1);

    for (var i = 0; i < list.length; i++) {
      var id = list[i];
      var col = i % 3;
      var row = Math.floor(i / 3);
      var gx = 27 + col * 40;
      var gy = 36 + row * 30;
      var isSel = i === selIdx;
      var isUnlocked = tab === 'hero' ? World.isHeroUnlocked(state, id) : World.isEnemyDefeated(state, id);

      var cardBorder = isSel
        ? '#d93848'
        : (isUnlocked
          ? (tab === 'hero' ? (colors[CONFIG.HEROES[id].rarity] || '#7a5844') : (tab === 'boss' ? '#6b2ca0' : '#8f1d2c'))
          : '#8a7258');

      // Card frame on parchment
      ctx.fillStyle = isSel ? '#ffb82e' : cardBorder;
      ctx.fillRect(gx - (isSel ? 1 : 0), gy - (isSel ? 1 : 0), 36 + (isSel ? 2 : 0), 27 + (isSel ? 2 : 0));
      ctx.fillStyle = isUnlocked ? '#e6c89e' : '#c9ae88';
      ctx.fillRect(gx + 1, gy + 1, 34, 25);

      drawAlmanacEntitySprite(ctx, tab, id, gx + 18, gy + 23, 0.88, !isUnlocked, 0, helpers);

      if (!isUnlocked) {
        ctx.fillStyle = 'rgba(22, 13, 24, 0.82)';
        ctx.fillRect(gx + 6, gy + 18, 24, 7);
        Sprites.drawText(ctx, 'LOCK', gx + 18, gy + 19, '#ff8a8a', 'center', 1);
      } else if (tab === 'hero') {
        var st = World.getHeroStars(state, id);
        Sprites.drawText(ctx, '*' + st, gx + 33, gy + 2, '#6b3e12', 'right', 1);
      } else if (tab === 'boss') {
        ctx.fillStyle = '#6b2ca0';
        ctx.fillRect(gx + 2, gy + 2, 4, 4);
      }
    }

    // === RIGHT PAGE: ENTRY DETAILS (x: 158..280, y: 22..158) ===
    var selId = list[selIdx];
    if (!selId) {
      return;
    }
    var selUnlocked = tab === 'hero' ? World.isHeroUnlocked(state, selId) : World.isEnemyDefeated(state, selId);
    var animF = Math.floor(state.time * 2.4) % 2;

    // Showcase Frame
    var sxBox = 180;
    var syBox = 24;
    var swBox = 78;
    var shBox = 42;
    ctx.fillStyle = '#3b2416';
    ctx.fillRect(sxBox - 1, syBox - 1, swBox + 2, shBox + 2);
    ctx.fillStyle = selUnlocked ? '#251a2b' : '#1b1620';
    ctx.fillRect(sxBox, syBox, swBox, shBox);
    // Subtle corner gold pins
    ctx.fillStyle = '#e68a1e';
    ctx.fillRect(sxBox, syBox, 2, 2);
    ctx.fillRect(sxBox + swBox - 2, syBox, 2, 2);
    ctx.fillRect(sxBox, syBox + shBox - 2, 2, 2);
    ctx.fillRect(sxBox + swBox - 2, syBox + shBox - 2, 2, 2);

    drawAlmanacEntitySprite(ctx, tab, selId, sxBox + swBox / 2, syBox + shBox - 4, 1.45, !selUnlocked, animF, helpers);

    var rcx = 219;
    if (!selUnlocked) {
      Sprites.drawText(ctx, '???', rcx, 70, '#3b2416', 'center', 2);
      ctx.fillStyle = '#8f1d2c';
      ctx.fillRect(rcx - 24, 83, 48, 9);
      Sprites.drawText(ctx, 'LOCKED', rcx, 85, '#ffe66d', 'center', 1);
      ctx.fillStyle = '#b8936a';
      ctx.fillRect(163, 95, 112, 1);

      if (tab === 'hero') {
        Sprites.drawText(ctx, 'SPD: ???   SKILL: ???', rcx, 100, '#6e523a', 'center', 1);
        var hHint = wrapAlmanacText('SUMMON THIS HERO IN THE HERO ALTAR (GACHA) TO UNLOCK.', 22);
        for (var hh = 0; hh < hHint.length; hh++) {
          Sprites.drawText(ctx, hHint[hh], rcx, 114 + hh * 9, '#5c3c24', 'center', 1);
        }
      } else {
        Sprites.drawText(ctx, 'HP: ???   DMG: ???', rcx, 100, '#6e523a', 'center', 1);
        var eHintText = tab === 'boss'
          ? 'DEFEAT THIS BOSS ON A BOSS NIGHT TO UNLOCK.'
          : 'DEFEAT THIS ENEMY IN BATTLE TO UNLOCK.';
        var eHint = wrapAlmanacText(eHintText, 22);
        for (var eh = 0; eh < eHint.length; eh++) {
          Sprites.drawText(ctx, eHint[eh], rcx, 114 + eh * 9, '#5c3c24', 'center', 1);
        }
      }
    } else if (tab === 'hero') {
      var hObj = CONFIG.HEROES[selId];
      var hCol = colors[hObj.rarity] || '#ffd24a';
      var hStars = World.getHeroStars(state, selId);
      Sprites.drawText(ctx, hObj.label, rcx, 70, '#24131a', 'center', 1);
      ctx.fillStyle = '#241628';
      ctx.fillRect(rcx - 42, 78, 84, 9);
      Sprites.drawText(ctx, hObj.rarity.toUpperCase() + ' *' + hStars + ' | ' + hObj.role, rcx, 80, hCol, 'center', 1);
      ctx.fillStyle = '#b8936a';
      ctx.fillRect(163, 90, 112, 1);

      Sprites.drawText(ctx, 'SPD:' + hObj.speed + '  Q:' + hObj.skillName, 163, 94, '#3b2416', 'left', 1);
      Sprites.drawText(ctx, 'CD:' + hObj.skillCooldown + 'S' + (hObj.shieldBlock ? '  SHIELD' : ''), 163, 103, '#5c3c24', 'left', 1);
      var hLore = wrapAlmanacText((CONFIG.ALMANAC_LORE && CONFIG.ALMANAC_LORE[selId]) || hObj.summary, 22);
      for (var hl = 0; hl < Math.min(4, hLore.length); hl++) {
        Sprites.drawText(ctx, hLore[hl], 163, 116 + hl * 8, '#3b2416', 'left', 1);
      }
    } else {
      var eObj = CONFIG.ENEMIES[selId];
      var kills = World.getEnemyKillCount(state, selId);
      Sprites.drawText(ctx, eObj.name, rcx, 70, '#24131a', 'center', 1);
      ctx.fillStyle = eObj.boss ? '#4a1c6e' : '#6b1422';
      ctx.fillRect(rcx - 42, 78, 84, 9);
      var tagTxt = (eObj.boss ? 'BOSS' : 'ENEMY') + (eObj.flying ? ' | FLY' : (eObj.ranged ? ' | RNG' : ' | MEL'));
      Sprites.drawText(ctx, tagTxt, rcx, 80, '#ffe66d', 'center', 1);
      ctx.fillStyle = '#b8936a';
      ctx.fillRect(163, 90, 112, 1);

      Sprites.drawText(ctx, 'HP:' + eObj.hp + '  DMG:' + eObj.damage, 163, 94, '#3b2416', 'left', 1);
      Sprites.drawText(ctx, 'SPD:' + eObj.speed + '  DROP:' + eObj.drop + 'G', 163, 103, '#5c3c24', 'left', 1);
      Sprites.drawText(ctx, 'SLAIN: ' + kills, 163, 112, '#8f1d2c', 'left', 1);
      var eLore = wrapAlmanacText((CONFIG.ALMANAC_LORE && CONFIG.ALMANAC_LORE[selId]) || '', 22);
      for (var el = 0; el < Math.min(3, eLore.length); el++) {
        Sprites.drawText(ctx, eLore[el], 163, 124 + el * 8, '#3b2416', 'left', 1);
      }
    }

    // Bottom hint strip
    Sprites.drawText(ctx, 'WASD:SELECT   TAB:BOOKMARK   ESC:BACK', 152, 173, '#c7cfe8', 'center', 1, '#0d0912');
  }

  return {
    drawOrnatePanel: drawOrnatePanel,
    drawStonePanel: drawStonePanel,
    drawChiseledButton: drawChiseledButton,
    drawOutlinedTitle: drawOutlinedTitle,
    drawSwallowtailBanner: drawSwallowtailBanner,
    drawBossBar: drawBossBar,
    drawStageBanner: drawStageBanner,
    drawHUD: drawHUD,
    drawTitleScreen: drawTitleScreen,
    drawStageSelectScreen: drawStageSelectScreen,
    drawGachaScreen: drawGachaScreen,
    drawAlmanacScreen: drawAlmanacScreen,
    drawPauseScreen: drawPauseScreen,
    drawVictoryScreen: drawVictoryScreen,
    drawGameOverScreen: drawGameOverScreen
  };
})();
