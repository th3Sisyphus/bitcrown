window.Bitcrown = window.Bitcrown || {};

Bitcrown.Vfx = (function () {
  var DEFAULTS = {
    fire_burst:    { duration: 0.42, scale: 1 },
    flame_pillar:  { duration: 0.65, scale: 1 },
    arcane_pillar: { duration: 0.62, scale: 1 },
    arcane_ring:   { duration: 0.50, scale: 1 },
    frost_shatter: { duration: 0.48, scale: 1 },
    gold_burst:        { duration: 0.52, scale: 1 },
    wind_spiral:       { duration: 0.52, scale: 1 },
    solar_nova_pillar: { duration: 0.56, scale: 1 },
    solar_hit_spark:   { duration: 0.34, scale: 1 },
    boulder_impact:    { duration: 0.38, scale: 1 },
    alchemist_bomb_hit:{ duration: 0.45, scale: 1 },
    valkyrie_lightning:{ duration: 0.36, scale: 1 },
    frostblade_shatter:{ duration: 0.42, scale: 1 },
    pyromancer_explosion: { duration: 0.42, scale: 1 },
    necro_void_hit:    { duration: 0.36, scale: 1 },
    troll_slam_vfx:    { duration: 0.48, scale: 1 },
    wyvern_fire_hit:   { duration: 0.45, scale: 1 },
    warlord_slam_vfx:  { duration: 0.38, scale: 1 }
  };

  function ensureList(state) {
    if (!state.vfx) {
      state.vfx = [];
    }
    return state.vfx;
  }

  function spawn(state, type, x, y, opts) {
    var list = ensureList(state);
    var def = DEFAULTS[type] || { duration: 0.45, scale: 1 };
    var o = opts || {};
    var dur = o.duration || def.duration;
    list.push({
      type: type,
      x: x,
      y: y,
      life: dur,
      maxLife: dur,
      scale: o.scale || def.scale || 1,
      screen: Boolean(o.screen),
      seed: Math.random() * Math.PI * 2
    });
  }

  function update(state, dt) {
    var list = state && state.vfx;
    if (!list || list.length === 0) {
      return;
    }
    for (var i = list.length - 1; i >= 0; i--) {
      list[i].life -= dt;
      if (list[i].life <= 0) {
        list.splice(i, 1);
      }
    }
  }

  function drawStar(ctx, cx, cy, r, color) {
    ctx.fillStyle = color;
    ctx.fillRect(cx - r, cy, r * 2 + 1, 1);
    ctx.fillRect(cx, cy - r, 1, r * 2 + 1);
    if (r >= 3) {
      var d = Math.max(1, Math.floor(r * 0.6));
      ctx.fillRect(cx - d, cy - d, 1, 1);
      ctx.fillRect(cx + d, cy - d, 1, 1);
      ctx.fillRect(cx - d, cy + d, 1, 1);
      ctx.fillRect(cx + d, cy + d, 1, 1);
    }
  }

  function drawRingDots(ctx, cx, cy, rx, ry, count, phase, size, color) {
    ctx.fillStyle = color;
    for (var i = 0; i < count; i++) {
      var a = phase + (i / count) * Math.PI * 2;
      var px = Math.round(cx + Math.cos(a) * rx);
      var py = Math.round(cy + Math.sin(a) * ry);
      ctx.fillRect(px, py, size, size);
    }
  }

  function drawFlame(ctx, x, y, time, scale) {
    var s = Math.max(1, Math.round(scale || 1));
    var f = Math.floor(time * 12 + x * 0.3) % 4;
    var ox = (f === 1 ? 1 : f === 3 ? -1 : 0);
    // Outer deep red-orange flame
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(x - 3 * s, y - 3 * s, 6 * s, 3 * s);
    ctx.fillRect(x - 2 * s + ox, y - 6 * s, 4 * s, 4 * s);
    ctx.fillRect(x - s + ox, y - (8 + (f % 2)) * s, 2 * s, 3 * s);
    // Mid bright orange
    ctx.fillStyle = '#ff7b29';
    ctx.fillRect(x - 2 * s, y - 3 * s, 4 * s, 3 * s);
    ctx.fillRect(x - s + ox, y - 6 * s, 2 * s, 4 * s);
    // Inner yellow-white core
    ctx.fillStyle = '#ffd24a';
    ctx.fillRect(x - s, y - 2 * s, 2 * s, 2 * s);
    ctx.fillRect(x + (f % 2 === 0 ? 0 : -1), y - 4 * s, s, 2 * s);
    ctx.fillStyle = '#fff9c4';
    ctx.fillRect(x, y - s, s, s);
    // Rising spark
    var sparkY = y - (7 + ((f * 2) % 5)) * s;
    ctx.fillStyle = f % 2 === 0 ? '#ffe66d' : '#ff9f43';
    ctx.fillRect(x + (f % 2 === 0 ? -2 * s : 2 * s), sparkY, s, s);
  }

  function drawEffect(ctx, fx, sx, sy) {
    var t = 1 - Math.max(0, fx.life / fx.maxLife);
    var s = fx.scale || 1;
    var cx = Math.round(sx);
    var cy = Math.round(sy);

    if (fx.type === 'fire_burst') {
      if (t < 0.25) {
        drawStar(ctx, cx, cy, Math.round((5 + t * 18) * s), '#ff7b29');
        drawStar(ctx, cx, cy, Math.round((3 + t * 10) * s), '#fff9c4');
      } else if (t < 0.7) {
        var r = (5 + t * 14) * s;
        drawRingDots(ctx, cx, cy, r, r * 0.85, 8, fx.seed, 2, '#ff7b29');
        drawRingDots(ctx, cx, cy, r * 0.65, r * 0.55, 6, fx.seed + 0.5, 2, '#ffd24a');
        drawStar(ctx, cx, cy, Math.round(4 * s * (1 - t * 0.6)), '#fff9c4');
      } else {
        var r2 = (14 + (t - 0.7) * 16) * s;
        drawRingDots(ctx, cx, cy, r2, r2 * 0.8, 7, fx.seed + 1, 1, '#c0392b');
        drawRingDots(ctx, cx, cy, r2 * 0.7, r2 * 0.6, 5, fx.seed + 0.3, 1, '#ff9f43');
      }
    } else if (fx.type === 'flame_pillar') {
      var h = Math.round((24 * Math.sin(t * Math.PI)) * s);
      var w = Math.round((10 * (1 - t * 0.45)) * s);
      if (h > 2) {
        ctx.fillStyle = '#a82230';
        ctx.fillRect(cx - Math.floor(w / 2), cy - h, w, h);
        ctx.fillStyle = '#ff7b29';
        ctx.fillRect(cx - Math.floor(w / 3), cy - Math.floor(h * 0.85), Math.max(2, Math.floor(w * 0.66)), Math.floor(h * 0.85));
        ctx.fillStyle = '#ffe66d';
        ctx.fillRect(cx - Math.floor(w / 5), cy - Math.floor(h * 0.6), Math.max(1, Math.floor(w * 0.4)), Math.floor(h * 0.6));
      }
      drawRingDots(ctx, cx, cy - h * 0.5, (5 + t * 8) * s, (4 + t * 10) * s, 5, fx.seed + t * 4, 1, '#ffd24a');
    } else if (fx.type === 'arcane_pillar') {
      var ph = Math.round(54 * s);
      var pw = Math.max(1, Math.round((1 - t) * 8 * s));
      ctx.fillStyle = 'rgba(180, 76, 255, ' + (0.65 * (1 - t)).toFixed(2) + ')';
      ctx.fillRect(cx - Math.floor(pw * 1.4), cy - ph, pw * 3, ph);
      ctx.fillStyle = '#e066ff';
      ctx.fillRect(cx - Math.floor(pw / 2), cy - ph, pw, ph);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx, cy - ph, Math.max(1, Math.floor(pw / 2)), ph);
      drawRingDots(ctx, cx, cy - 2, (4 + t * 14) * s, 3 * s, 6, fx.seed + t * 6, 2, '#f5b8ff');
      drawStar(ctx, cx, cy - Math.round(12 + t * 16), Math.round(4 * (1 - t * 0.5)), '#ffffff');
    } else if (fx.type === 'arcane_ring') {
      var ar = (4 + t * 15) * s;
      drawRingDots(ctx, cx, cy, ar, ar * 0.78, 10, fx.seed + t * 3, t < 0.5 ? 2 : 1, '#e066ff');
      drawRingDots(ctx, cx, cy, ar * 0.6, ar * 0.5, 6, fx.seed - t * 4, 1, '#ffffff');
      if (t < 0.35) {
        drawStar(ctx, cx, cy, Math.round((6 - t * 8) * s), '#ff9eff');
      }
    } else if (fx.type === 'frost_shatter') {
      var fr = (4 + t * 16) * s;
      drawStar(ctx, cx, cy, Math.round((6 * (1 - t * 0.7)) * s), '#e0ffff');
      drawRingDots(ctx, cx, cy, fr, fr * 0.8, 8, fx.seed + t * 2, t < 0.5 ? 2 : 1, '#70d6ff');
      drawRingDots(ctx, cx, cy, fr * 0.75, fr * 0.55, 6, fx.seed + 0.8, 1, '#ffffff');
    } else if (fx.type === 'gold_burst') {
      var gr = (5 + t * 18) * s;
      drawStar(ctx, cx, cy, Math.round((7 * (1 - t * 0.65)) * s), '#ffe66d');
      drawStar(ctx, cx, cy, Math.round((4 * (1 - t * 0.75)) * s), '#ffffff');
      drawRingDots(ctx, cx, cy, gr, gr * 0.85, 8, fx.seed + t * 2, t < 0.55 ? 2 : 1, '#f5b841');
      drawRingDots(ctx, cx, cy, gr * 0.62, gr * 0.62, 5, fx.seed + 1.1, 1, '#fff9c4');
    } else if (fx.type === 'wind_spiral') {
      var wr = (6 + t * 12) * s;
      for (var wIdx = 0; wIdx < 4; wIdx++) {
        var wy = cy - Math.round((wIdx * 5 + t * 8) * s);
        var wRx = wr * (0.55 + wIdx * 0.16);
        drawRingDots(ctx, cx, wy, wRx, 2.5 * s, 5, fx.seed + t * 10 + wIdx * 1.1, 1, wIdx % 2 === 0 ? '#6bff95' : '#e0ffe8');
      }
      if (t < 0.45) {
        drawStar(ctx, cx, cy - 6, Math.round(4 * s), '#8ff073');
      }
    } else if (fx.type === 'solar_nova_pillar') {
      var pf = Math.min(1, Math.floor(t * 2));
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'solar_nova_pillar', pf, cx, cy + 4, { scale: s * 0.22 })) {
        return;
      }
      drawStar(ctx, cx, cy - 16, Math.round(10 * s), '#ff2e93');
    } else if (fx.type === 'solar_hit_spark') {
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'solar_hit_spark', 0, cx, cy + Math.round(12 * s), { scale: s * 0.14 })) {
        return;
      }
      drawStar(ctx, cx, cy, Math.round(6 * s), '#ffe66d');
    } else if (fx.type === 'alchemist_bomb_hit') {
      var af = Math.min(2, Math.floor(t * 3));
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'alchemist_bomb_hit', af, cx, cy + Math.round(14 * s), { scale: s * 0.16 })) {
        return;
      }
      drawStar(ctx, cx, cy, Math.round(8 * s), '#43f07a');
    } else if (fx.type === 'valkyrie_lightning') {
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'valkyrie_lightning', 0, cx, cy + 4, { scale: s * 0.24 })) {
        return;
      }
      drawStar(ctx, cx, cy - 16, Math.round(8 * s), '#80f5ff');
    } else if (fx.type === 'frostblade_shatter') {
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'frostblade_shatter', 0, cx, cy + Math.round(12 * s), { scale: s * 0.18 })) {
        return;
      }
      drawStar(ctx, cx, cy, Math.round(8 * s), '#70d6ff');
    } else if (fx.type === 'pyromancer_explosion') {
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'pyromancer_explosion', 0, cx, cy + Math.round(12 * s), { scale: s * 0.20 })) {
        return;
      }
      drawStar(ctx, cx, cy, Math.round(8 * s), '#ff9f43');
    } else if (fx.type === 'boulder_impact') {
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'boulder_impact', 0, cx, cy + 4, { scale: s * 0.14 })) {
        return;
      }
      drawStar(ctx, cx, cy, Math.round(8 * s), '#ff9f43');
    } else if (fx.type === 'necro_void_hit') {
      var nf = Math.min(2, Math.floor(t * 3));
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'necro_void_hit', nf, cx, cy + Math.round(10 * s), { scale: s * 0.28 })) {
        return;
      }
      drawRingDots(ctx, cx, cy, 8 * s, 8 * s, 8, fx.seed, 2, '#a64dff');
    } else if (fx.type === 'troll_slam_vfx') {
      var tf = Math.min(4, Math.floor(t * 5));
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'troll_slam_vfx', tf, cx, cy + 4, { scale: s })) {
        return;
      }
      drawRingDots(ctx, cx, cy, 12 * s, 4 * s, 8, fx.seed, 2, '#c9b596');
    } else if (fx.type === 'wyvern_fire_hit') {
      var wf = Math.min(4, Math.floor(t * 5));
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'wyvern_fire_hit', wf, cx, cy + Math.round(11 * s), { scale: s * 0.34 })) {
        return;
      }
      drawStar(ctx, cx, cy, Math.round(10 * s), '#30d5ff');
    } else if (fx.type === 'warlord_slam_vfx') {
      var wlf = Math.min(3, Math.floor(t * 4));
      if (Bitcrown.Assets && Bitcrown.Assets.drawFrame(ctx, 'warlord_slam_vfx', wlf, cx, cy + 4, { scale: s })) {
        return;
      }
      drawRingDots(ctx, cx, cy, 10 * s, 4 * s, 8, fx.seed, 2, '#ffb82e');
    }
  }

  function drawWorld(ctx, state, camX) {
    var list = state && state.vfx;
    if (!list || list.length === 0) {
      return;
    }
    for (var i = 0; i < list.length; i++) {
      var fx = list[i];
      if (fx.screen) {
        continue;
      }
      var sx = Math.round(fx.x - camX);
      if (sx < -40 || sx > Bitcrown.CONFIG.WIDTH + 40) {
        continue;
      }
      drawEffect(ctx, fx, sx, fx.y);
    }
  }

  function drawScreen(ctx, state) {
    var list = state && state.vfx;
    if (!list || list.length === 0) {
      return;
    }
    for (var i = 0; i < list.length; i++) {
      var fx = list[i];
      if (!fx.screen) {
        continue;
      }
      drawEffect(ctx, fx, fx.x, fx.y);
    }
  }

  return {
    spawn: spawn,
    update: update,
    drawFlame: drawFlame,
    drawWorld: drawWorld,
    drawScreen: drawScreen
  };
})();
