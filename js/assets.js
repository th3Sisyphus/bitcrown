window.Bitcrown = window.Bitcrown || {};

Bitcrown.Assets = (function () {
  var CONFIG = Bitcrown.CONFIG;

  // All custom Pixelorama PNG spritesheets live in assets/sprites/<key>.png
  // Horizontal strip (Rows orientation), transparent PNG, 100% scale, facing RIGHT.
  var MANIFEST = {
    // 7 Heroes (32x32/frame -> 96x32 PNG: Idle, Walk 1, Walk 2)
    squire: { src: 'assets/sprites/squire.png', frames: 3 },
    king: { src: 'assets/sprites/king.png', frames: 3 },
    warden: { src: 'assets/sprites/warden.png', frames: 3 },
    alchemist: { src: 'assets/sprites/alchemist.png', frames: 3 },
    ranger: { src: 'assets/sprites/ranger.png', frames: 3 },
    pyromancer: { src: 'assets/sprites/pyromancer.png', frames: 3 },
    frostblade: { src: 'assets/sprites/frostblade.png', frames: 3 },
    valkyrie: { src: 'assets/sprites/valkyrie.png', frames: 3 },
    solarius: { src: 'assets/sprites/solarius/strips/solarius_idle.png', frames: 6 },
    solarius_move: { src: 'assets/sprites/solarius/strips/solarius_move.png', frames: 8 },
    solarius_lance: { src: 'assets/sprites/solarius/strips/solarius_solar_lance.png', frames: 6 },
    solarius_block: { src: 'assets/sprites/solarius/strips/solarius_solar_block.png', frames: 4 },
    solarius_nova: { src: 'assets/sprites/solarius/strips/solarius_solar_nova.png', frames: 8 },
    solar_lance_proj: { src: 'assets/sprites/solarius/particles/solar_lance_proj.png', frames: 4 },
    solar_nova_pillar: { src: 'assets/sprites/solarius/particles/solar_nova_pillar.png', frames: 6 },
    solar_hit_spark: { src: 'assets/sprites/solarius/particles/solar_hit_spark.png', frames: 4 },
    lord_shinobi: { src: 'assets/sprites/lord_shinobi/strips/normal_idle.png', frames: 6 },
    lord_shinobi_move: { src: 'assets/sprites/lord_shinobi/strips/normal_move.png', frames: 8 },
    lord_shinobi_windup: { src: 'assets/sprites/lord_shinobi/strips/normal_fire_windup.png', frames: 3 },
    lord_shinobi_fire: { src: 'assets/sprites/lord_shinobi/strips/normal_fire_breath.png', frames: 6 },
    lord_shinobi_block: { src: 'assets/sprites/lord_shinobi/strips/normal_gunbai_block.png', frames: 4 },
    lord_shinobi_q_cast: { src: 'assets/sprites/lord_shinobi/strips/q_meteor_q_cast.png', frames: 6 },
    lord_shinobi_met1: { src: 'assets/sprites/lord_shinobi/strips/q_meteor_meteor_1_drop.png', frames: 8 },
    lord_shinobi_met2: { src: 'assets/sprites/lord_shinobi/strips/q_meteor_meteor_2_drop.png', frames: 8 },
    lord_shinobi_impact: { src: 'assets/sprites/lord_shinobi/strips/q_meteor_impact_burn.png', frames: 10 },
    lord_shinobi_transform: { src: 'assets/sprites/lord_shinobi/strips/titan_transform.png', frames: 8 },
    lord_shinobi_titan_idle: { src: 'assets/sprites/lord_shinobi/strips/titan_titan_idle.png', frames: 6 },
    lord_shinobi_titan_atk: { src: 'assets/sprites/lord_shinobi/strips/titan_titan_attack.png', frames: 8 },
    lord_shinobi_titan_blk: { src: 'assets/sprites/lord_shinobi/strips/titan_titan_block.png', frames: 4 },

    // 7 Regular Enemies (32x32/frame -> 64x32 PNG: Move 1, Move 2)
    slime: { src: 'assets/sprites/slime.png', frames: 2 },
    goblin: { src: 'assets/sprites/goblin.png', frames: 2 },
    garcher: { src: 'assets/sprites/garcher.png', frames: 2 },
    skeleton: { src: 'assets/sprites/skeleton.png', frames: 2 },
    bat: { src: 'assets/sprites/bat.png', frames: 2 },
    mage: { src: 'assets/sprites/mage.png', frames: 2 },
    sapper: { src: 'assets/sprites/sapper.png', frames: 2 },

    // 4 Bosses (48x48 or 64x64/frame -> 2-frame strip)
    warlord: { src: 'assets/sprites/warlord.png', frames: 2 },
    necromancer: { src: 'assets/sprites/necromancer.png', frames: 2 },
    troll: { src: 'assets/sprites/troll.png', frames: 2 },
    wyvern: { src: 'assets/sprites/wyvern.png', frames: 2 },

    // Buildings & Defenders
    keep: { src: 'assets/sprites/keep.png', frames: 1 },
    farm: { src: 'assets/sprites/farm.png', frames: 4 },
    wall: { src: 'assets/sprites/wall.png', frames: 5 },
    tower: { src: 'assets/sprites/tower.png', frames: 5 },
    catapult: { src: 'assets/sprites/catapult.png', frames: 5 },
    archer: { src: 'assets/sprites/archer.png', frames: 1 },

    // Pickups & Icons (16x16/frame)
    coin: { src: 'assets/sprites/coin.png', frames: 2 },
    gem: { src: 'assets/sprites/gem.png', frames: 1 },
    crown: { src: 'assets/sprites/crown.png', frames: 1 },
    skull: { src: 'assets/sprites/skull.png', frames: 1 },
    almanac_book: { src: 'assets/sprites/almanac_book.png', frames: 1 }
  };

  var cache = {};
  var preloaded = false;

  function preloadAll() {
    if (preloaded) {
      return;
    }
    preloaded = true;
    var keys = Object.keys(MANIFEST);
    for (var i = 0; i < keys.length; i++) {
      (function (key) {
        var entry = MANIFEST[key];
        var img = new Image();
        var record = {
          img: img,
          ready: false,
          expectedFrames: entry.frames || 1
        };
        cache[key] = record;

        img.onload = function () {
          if (img.naturalWidth > 0 && img.naturalHeight > 0) {
            record.ready = true;
          }
        };
        img.onerror = function () {
          record.ready = false;
        };
        img.src = entry.src;
      })(keys[i]);
    }
  }

  function isReady(key) {
    var record = cache[key];
    return Boolean(record && record.ready && record.img.naturalWidth > 0);
  }

  /**
   * Draws a Pixelorama PNG spritesheet frame anchored horizontally centered
   * at `anchorX` and bottom-aligned at `anchorBottomY` in logical 320x180 coordinates.
   * Returns true if the custom PNG was drawn, or false so callers fall back cleanly.
   */
  function drawFrame(ctx, key, frameIndex, anchorX, anchorBottomY, opts) {
    if (!isReady(key)) {
      return false;
    }

    var record = cache[key];
    var img = record.img;
    var o = opts || {};
    var expectedFrames = record.expectedFrames;
    var actualFrames = (expectedFrames > 1 && img.naturalWidth <= img.naturalHeight) ? 1 : expectedFrames;
    var frameW = img.naturalWidth / actualFrames;
    var frameH = img.naturalHeight;
    var frameIdx = Math.max(0, Math.min(actualFrames - 1, frameIndex || 0));

    var renderScale = CONFIG.RENDER_SCALE || 2;
    var extraScale = o.scale || 1;
    var drawW = (frameW / renderScale) * extraScale;
    var drawH = (frameH / renderScale) * extraScale;
    var sx = frameIdx * frameW;

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (o.silhouette) {
      ctx.filter = 'brightness(0.12) contrast(1.2)';
    } else if (o.flashWhite) {
      ctx.filter = 'brightness(4) contrast(2)';
    }

    var dx = Math.round(anchorX - drawW / 2);
    var dy = Math.round(anchorBottomY - drawH);

    if (o.flipX) {
      ctx.translate(Math.round(anchorX), 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, sx, 0, frameW, frameH, Math.round(-drawW / 2), dy, drawW, drawH);
    } else {
      ctx.drawImage(img, sx, 0, frameW, frameH, dx, dy, drawW, drawH);
    }

    ctx.restore();
    return true;
  }

  var cardArtCache = {};

  function drawCardArt(ctx, cardId, centerX, centerY, targetSize) {
    var record = cardArtCache[cardId];
    if (!record) {
      var img = new Image();
      record = { img: img, ready: false, failed: false };
      cardArtCache[cardId] = record;
      img.onload = function () {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          record.ready = true;
        }
      };
      img.onerror = function () {
        record.failed = true;
      };
      img.src = 'assets/sprites/cards/' + cardId + '.png';
    }
    if (!record.ready) {
      return false;
    }
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    var size = targetSize || 32;
    ctx.drawImage(
      record.img,
      Math.round(centerX - size / 2),
      Math.round(centerY - size / 2),
      size,
      size
    );
    ctx.restore();
    return true;
  }

  return {
    MANIFEST: MANIFEST,
    preloadAll: preloadAll,
    isReady: isReady,
    drawFrame: drawFrame,
    drawCardArt: drawCardArt
  };
})();
