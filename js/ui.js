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
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - inner);
    ctx.lineTo(cx + inner, cy);
    ctx.lineTo(cx, cy + inner);
    ctx.lineTo(cx - inner, cy);
    ctx.closePath();
    ctx.clip();

    if (!Assets.drawFrame(ctx, heroId, 0, cx, cy + 9, { scale: 1 })) {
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
    var rx = 142;
    var ry = 21;
    var rw = 90;
    var rh = 5;
    var worldSpan = CONFIG.WORLD_MAX_X - CONFIG.WORLD_MIN_X;

    function toRadarX(worldX) {
      return rx + Math.round(((worldX - CONFIG.WORLD_MIN_X) / worldSpan) * rw);
    }

    ctx.fillStyle = 'rgba(10, 12, 24, 0.85)';
    ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);
    ctx.fillStyle = '#333b5c';
    ctx.fillRect(rx - 1, ry + rh, rw + 2, 1);

    var viewLeft = toRadarX(camX);
    var viewRight = toRadarX(camX + CONFIG.WIDTH);
    ctx.fillStyle = 'rgba(157, 180, 255, 0.16)';
    ctx.fillRect(viewLeft, ry, Math.max(4, viewRight - viewLeft), rh);

    ctx.fillStyle = '#b4bccf';
    ctx.fillRect(toRadarX(0) - 1, ry, 3, rh);

    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      if (!slot.built) {
        continue;
      }
      ctx.fillStyle = slot.type === 'wall' ? '#63d471' : slot.type === 'tower' ? '#70a1ff' : slot.type === 'catapult' ? '#ff9f43' : '#eccc68';
      ctx.fillRect(toRadarX(slot.x), ry + 2, 2, 2);
    }

    ctx.fillStyle = '#ffe66d';
    for (var c = 0; c < state.droppedCoins.length; c++) {
      ctx.fillRect(toRadarX(state.droppedCoins[c].x), ry + 3, 1, 1);
    }

    for (var e = 0; e < state.enemies.length; e++) {
      var en = state.enemies[e];
      ctx.fillStyle = en.boss ? '#ff004d' : en.flying ? '#c56cf0' : '#ff5252';
      var sz = en.boss ? 3 : 2;
      ctx.fillRect(toRadarX(en.x) - 1, ry + (en.boss ? 1 : 2), sz, sz);
    }

    ctx.fillStyle = '#ffd24a';
    ctx.fillRect(toRadarX(state.king.x) - 1, ry, 2, rh);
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

    var bx = 58;
    var by = 33;
    var bw = 204;
    var bh = 7;
    var cx = bx + Math.floor(bw / 2);
    var ratio = Math.max(0, Math.min(1, boss.hp / boss.maxHp));
    var t = state.time;

    var styles = {
      warlord: {
        outline: '#1a0a0a', frame: '#6e5248', hi: '#c9a999', barBg: '#2e0d12',
        fill: '#d93838', fillHi: '#ff6b52', nameCol: '#ffd24a', spark: '#ff9f43'
      },
      necromancer: {
        outline: '#14081c', frame: '#6e3a8c', hi: '#e0a3ff', barBg: '#240b30',
        fill: '#b53df0', fillHi: '#f08cff', nameCol: '#f5b8ff', spark: '#ffffff'
      },
      troll: {
        outline: '#091524', frame: '#2c6c9e', hi: '#b8f2ff', barBg: '#0c2336',
        fill: '#2ca4f2', fillHi: '#85e3ff', nameCol: '#a6ecff', spark: '#e0ffff'
      },
      wyvern: {
        outline: '#1c0c08', frame: '#b87b1e', hi: '#ffe66d', barBg: '#360d14',
        fill: '#e84118', fillHi: '#ffa502', nameCol: '#ffe66d', spark: '#ffe066'
      }
    };
    var st = styles[boss.type] || styles.warlord;

    // Main outer silhouette with boss-specific wing/spike ends
    ctx.fillStyle = st.outline;
    ctx.fillRect(bx - 3, by - 2, bw + 6, bh + 4);
    ctx.fillStyle = st.frame;
    ctx.fillRect(bx - 2, by - 1, bw + 4, bh + 2);
    ctx.fillStyle = st.hi;
    ctx.fillRect(bx - 1, by - 1, bw + 2, 1);

    if (boss.type === 'warlord') {
      // Spiked iron axe-head ends & rivets
      ctx.fillStyle = st.outline;
      ctx.fillRect(bx - 9, by - 3, 7, bh + 6);
      ctx.fillRect(bx + bw + 2, by - 3, 7, bh + 6);
      ctx.fillStyle = '#8b94ab';
      ctx.fillRect(bx - 8, by - 1, 5, bh + 2);
      ctx.fillRect(bx + bw + 3, by - 1, 5, bh + 2);
      ctx.fillStyle = '#ff6b52';
      ctx.fillRect(bx - 9, by + 2, 2, 3);
      ctx.fillRect(bx + bw + 7, by + 2, 2, 3);
      ctx.fillStyle = st.hi;
      for (var rx = bx + 16; rx < bx + bw - 12; rx += 26) {
        ctx.fillRect(rx, by + bh, 2, 1);
      }
    } else if (boss.type === 'necromancer') {
      // Swirling void tendrils around bar
      ctx.fillStyle = '#5c217a';
      ctx.fillRect(bx - 8, by, 6, bh);
      ctx.fillRect(bx + bw + 2, by, 6, bh);
      for (var nv = 0; nv < 6; nv++) {
        var nx = bx + 14 + nv * 32 + Math.round(Math.sin(t * 3 + nv) * 2);
        ctx.fillStyle = '#9c4cd4';
        ctx.fillRect(nx, by - 3, 6, 2);
        ctx.fillRect(nx + 10, by + bh + 1, 6, 2);
      }
    } else if (boss.type === 'troll') {
      // Frost vines & crystal icicle spikes
      ctx.fillStyle = '#70d6ff';
      ctx.fillRect(bx - 7, by + 1, 5, 5);
      ctx.fillRect(bx - 10, by + 2, 3, 3);
      ctx.fillRect(bx + bw + 2, by + 1, 5, 5);
      ctx.fillRect(bx + bw + 7, by + 2, 3, 3);
      ctx.fillStyle = '#b8f2ff';
      for (var ic = 0; ic < 5; ic++) {
        var ix = bx + 20 + ic * 38;
        ctx.fillRect(ix, by + bh + 1, 2, 3);
        ctx.fillRect(ix + 12, by - 4, 2, 3);
      }
    } else if (boss.type === 'wyvern') {
      // Curved golden dragon horns/wings at ends
      ctx.fillStyle = '#f5b841';
      ctx.fillRect(bx - 9, by - 4, 7, 3);
      ctx.fillRect(bx - 7, by - 1, 5, bh + 2);
      ctx.fillRect(bx - 10, by + 2, 3, 4);
      ctx.fillRect(bx + bw + 2, by - 4, 7, 3);
      ctx.fillRect(bx + bw + 2, by - 1, 5, bh + 2);
      ctx.fillRect(bx + bw + 7, by + 2, 3, 4);
      ctx.fillStyle = '#fff2a6';
      ctx.fillRect(bx - 8, by - 4, 5, 1);
      ctx.fillRect(bx + bw + 3, by - 4, 5, 1);
    }

    // Inner bar fill
    ctx.fillStyle = st.barBg;
    ctx.fillRect(bx, by, bw, bh);
    var fillW = Math.round(bw * ratio);
    if (fillW > 0) {
      ctx.fillStyle = st.fill;
      ctx.fillRect(bx, by, fillW, bh);
      ctx.fillStyle = st.fillHi;
      ctx.fillRect(bx, by, fillW, 2);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(bx, by, fillW, 1);
    }

    // Center unique boss crest emblem
    ctx.fillStyle = st.outline;
    ctx.fillRect(cx - 7, by - 4, 14, 14);
    ctx.fillStyle = st.frame;
    ctx.fillRect(cx - 6, by - 3, 12, 12);
    if (boss.type === 'warlord') {
      // Horned war helm
      ctx.fillStyle = '#b4bccf';
      ctx.fillRect(cx - 4, by - 1, 8, 7);
      ctx.fillStyle = '#fff2a6';
      ctx.fillRect(cx - 6, by - 3, 2, 3);
      ctx.fillRect(cx + 4, by - 3, 2, 3);
      ctx.fillStyle = '#ff5252';
      ctx.fillRect(cx - 3, by + 2, 2, 2);
      ctx.fillRect(cx + 1, by + 2, 2, 2);
    } else if (boss.type === 'necromancer') {
      // Glowing void orb
      ctx.fillStyle = '#6c1fa8';
      ctx.fillRect(cx - 4, by - 1, 8, 8);
      ctx.fillStyle = '#e066ff';
      ctx.fillRect(cx - 3, by, 6, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 1, by + 2, 2, 2);
    } else if (boss.type === 'troll') {
      // Ice rune crystal
      ctx.fillStyle = '#1e88e5';
      ctx.fillRect(cx - 3, by - 2, 6, 10);
      ctx.fillStyle = '#a6ecff';
      ctx.fillRect(cx - 2, by, 4, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 1, by + 1, 2, 3);
    } else {
      // Golden dragon crest
      ctx.fillStyle = '#ffd24a';
      ctx.fillRect(cx - 4, by, 8, 6);
      ctx.fillStyle = '#fff9c4';
      ctx.fillRect(cx - 5, by - 2, 2, 3);
      ctx.fillRect(cx + 3, by - 2, 2, 3);
      ctx.fillStyle = '#ff3838';
      ctx.fillRect(cx - 2, by + 2, 1, 2);
      ctx.fillRect(cx + 1, by + 2, 1, 2);
    }

    // Animated tiny sparkles on bar
    for (var sp = 0; sp < 4; sp++) {
      var blink = Math.floor(t * 7 + sp * 2) % 3 === 0;
      if (blink) {
        var sx = bx + 16 + ((sp * 47 + Math.floor(t * 4) * 5) % (bw - 32));
        var sy = by + (sp % 2 === 0 ? -3 : bh + 1);
        ctx.fillStyle = st.spark;
        ctx.fillRect(sx, sy, 1, 3);
        ctx.fillRect(sx - 1, sy + 1, 3, 1);
      }
    }

    // Boss Name & HP text
    Sprites.drawText(ctx, boss.name, bx + 2, by - 8, st.nameCol, 'left', 1, '#090b14');
    Sprites.drawText(ctx, boss.hp + '/' + boss.maxHp, bx + bw - 2, by - 8, '#ffffff', 'right', 1, '#090b14');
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

    // Top subtle backing bar (compact 20px)
    ctx.fillStyle = 'rgba(10, 12, 24, 0.80)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, 20);
    ctx.fillStyle = state.isBloodMoon && (state.phase === 'night' || state.phase === 'dusk') ? '#a82230' : '#2d3557';
    ctx.fillRect(0, 20, CONFIG.WIDTH, 1);

    // === LEFT: Action-RPG Diamond Hero Crest + Name Ribbon + Keep HP ===
    // Name ribbon + Keep HP bar extending right from the crest
    ctx.fillStyle = '#181c30';
    ctx.fillRect(24, 2, 114, 9);
    ctx.fillStyle = rColor;
    ctx.fillRect(24, 2, 114, 1);

    var stars = World.getHeroStars(state, hero.id);
    Sprites.drawText(ctx, hero.label, 30, 4, '#ffffff', 'left', 1, '#090b14');
    Sprites.drawText(ctx, '*' + stars, 134, 4, rColor, 'right', 1);

    // Keep HP slanted bar right underneath hero name
    var keepRatio = state.keep.hp / state.keep.maxHp;
    var keepCol = keepRatio > 0.5 ? '#5ad469' : keepRatio > 0.25 ? '#f5b841' : '#ff4757';
    drawMiniHealthBar(ctx, 26, 12, 66, 6, keepRatio, keepCol, '#36141e');
    Sprites.drawText(ctx, state.keep.hp + '/' + state.keep.maxHp, 59, 13, '#ffffff', 'center', 1, '#090b14');

    // Coin pill right beside Keep HP
    if (!Assets.drawFrame(ctx, 'coin', 0, 100, 18, {})) {
      Sprites.drawSprite(ctx, Sprites.ICON_COIN, Sprites.PALETTES.hud, 97, 12, false, false);
    }
    var coinColor = (state.coins === 0 && state.phase === 'night' && Math.floor(state.time * 4) % 2 === 0)
      ? '#ff6b6b'
      : '#ffe66d';
    Sprites.drawText(ctx, String(state.coins), 107, 13, coinColor, 'left', 1, '#090b14');

    // Score mini badge beneath crest area
    ctx.fillStyle = 'rgba(10, 12, 24, 0.72)';
    ctx.fillRect(26, 21, 56, 7);
    Sprites.drawText(ctx, 'SCR ' + state.score, 28, 22, '#9da6c9', 'left', 1);

    // Diamond Hero Crest overlaid on top-left corner (Ref 1)
    drawDiamondCrest(ctx, 14, 14, 12, rColor, '#1a1e33', hero.id, helpers.getHeroSpriteSet);

    // === CENTER: Stage/Day Phase & Threat ===
    var isNight = state.phase === 'night' || state.phase === 'dusk';
    Sprites.drawSprite(ctx, isNight ? Sprites.ICON_MOON : Sprites.ICON_SUN, Sprites.PALETTES.hud, 143, 3, false, false);

    var dayLabel = state.endless
      ? 'S' + state.stageId + ' D' + state.day
      : 'S' + state.stageId + ' D' + state.day + '/' + stage.days;
    Sprites.drawText(ctx, dayLabel, 152, 4, '#f5f2e6', 'left', 1, '#090b14');

    if (state.phase === 'day' || state.phase === 'dusk') {
      var sideStr = state.waveSides.left && state.waveSides.right
        ? '<BOTH>'
        : state.waveSides.left ? '<LEFT' : 'RIGHT>';
      var tCol = state.bossType || state.isBloodMoon ? '#ff5252' : '#ffd24a';
      Sprites.drawText(ctx, sideStr, 232, 4, tCol, 'right', 1);

      var ratio = state.phase === 'day'
        ? 1 - state.phaseTimer / diff.dayDuration
        : 1 - state.phaseTimer / CONFIG.DUSK_DURATION;
      ctx.fillStyle = '#1b2036';
      ctx.fillRect(142, 13, 90, 4);
      ctx.fillStyle = state.phase === 'dusk' ? '#f29f58' : '#ffd24a';
      ctx.fillRect(142, 13, Math.round(90 * Math.max(0, Math.min(1, ratio))), 4);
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
      ctx.fillStyle = '#1b2036';
      ctx.fillRect(142, 13, 90, 4);
      ctx.fillStyle = '#8ff073';
      ctx.fillRect(142, 13, Math.round(90 * Math.max(0, Math.min(1, dRatio))), 4);
    }

    // === RIGHT: Skill Button & Clickable Pause Button ===
    var ready = state.rally.cooldown <= 0;
    var active = state.rally.activeTimer > 0;
    var skillBg = active ? '#284f2c' : ready ? '#332914' : '#1b1e2e';
    var skillBorder = active ? '#8ff073' : ready ? '#ffd24a' : '#4a5270';
    ctx.fillStyle = skillBg;
    ctx.fillRect(238, 3, 58, 15);
    ctx.fillStyle = skillBorder;
    ctx.fillRect(238, 3, 58, 1);
    ctx.fillRect(238, 17, 58, 1);
    if (active) {
      var rBlink = Math.floor(state.time * 8) % 2 === 0;
      Sprites.drawText(ctx, hero.skillName, 267, 8, rBlink ? '#8ff073' : '#ffe66d', 'center', 1);
    } else if (ready) {
      Sprites.drawText(ctx, '[Q]' + hero.skillName.slice(0, 6), 267, 8, '#ffe66d', 'center', 1);
    } else {
      Sprites.drawText(ctx, 'CD ' + Math.ceil(state.rally.cooldown) + 'S', 267, 8, '#9da6c9', 'center', 1);
    }

    // Clickable Pause button (hitbox: x 300..316, y 3..18)
    drawChiseledButton(ctx, 300, 3, 16, 15, 'II', '#2b3048', '#8992b5', '#151824', '#ffffff');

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
    if (!Assets.drawFrame(ctx, curHero.id, 0, 110, 92, { scale: 1.35, silhouette: !unlocked })) {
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

    // Animated pointer chevron + primary action buttons (y: 129..147)
    var pointerShift = Math.floor(state.time * 4) % 2 === 0 ? 0 : 2;
    Sprites.drawText(ctx, '>', 55 + pointerShift, 136, '#ffd24a', 'center', 1, '#1a0e0a');

    drawChiseledButton(
      ctx,
      64,
      129,
      92,
      18,
      unlocked ? 'PLAY / STAGES' : 'HERO LOCKED',
      unlocked ? '#256132' : '#4f202a',
      unlocked ? '#8ff073' : '#ff6b6b',
      unlocked ? '#123318' : '#240b10',
      '#ffffff'
    );

    var readyGacha = state.gems >= CONFIG.GACHA.PULL_COST;
    var gHi = readyGacha && Math.floor(state.time * 4) % 2 === 0 ? '#ffe66d' : '#64f4ff';
    drawChiseledButton(ctx, 164, 129, 92, 18, 'G: GACHA', '#144459', gHi, '#0a222e', '#e0ffff');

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
    Sprites.drawText(ctx, isChaos ? 'CHAOS: 6D + BOSS' : ('BOSS: ' + sel.bossLabel), 286, 91, isChaos ? '#ff2e93' : '#ff8a8a', 'right', 1);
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
      if (!Assets.drawFrame(ctx, rh.id, 0, boxX + 34, boxY + 58, { scale: 1.8 })) {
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
      Sprites.drawText(ctx, 'R69% E21% L7% MYTH 3%', cx, boxY + 46, '#c7cfe8', 'center', 1);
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

    // Bottom hero roster pips (centered for 9 heroes)
    var rx = 88;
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
    if (!Assets.drawFrame(ctx, hero.id, 0, 229, 154, { flipX: true, scale: 1 })) {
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
    drawPauseScreen: drawPauseScreen,
    drawVictoryScreen: drawVictoryScreen,
    drawGameOverScreen: drawGameOverScreen
  };
})();
