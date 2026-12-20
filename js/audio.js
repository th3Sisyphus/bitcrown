window.Bitcrown = window.Bitcrown || {};

Bitcrown.Audio = (function () {
  var STORAGE_KEY = 'bitcrown_audio_muted';
  var BASE_PATH = 'assets/audio/';
  var MASTER_SFX_VOL = 0.85;
  var MASTER_BGM_VOL = 0.36;
  var PAUSED_BGM_VOL = 0.14;

  var SFX_DEFS = {
    ui_click:           { file: 'ui_click.mp3',           vol: 0.55, gap: 45,  pool: 3, synth: [520, 0.04, 'square'] },
    ui_confirm:         { file: 'ui_confirm.mp3',         vol: 0.65, gap: 60,  pool: 2, synth: [660, 0.09, 'square'] },
    ui_error:           { file: 'ui_error.mp3',           vol: 0.65, gap: 90,  pool: 2, synth: [180, 0.14, 'sawtooth'] },
    card_pick:          { file: 'card_pick.mp3',          vol: 0.75, gap: 100, pool: 2, synth: [780, 0.14, 'triangle'] },
    gacha_roll:         { file: 'gacha_roll.mp3',         vol: 0.75, gap: 120, pool: 2, synth: [440, 0.20, 'triangle'] },
    gacha_reveal:       { file: 'gacha_reveal.mp3',       vol: 0.85, gap: 120, pool: 2, synth: [880, 0.25, 'square'] },

    coin_collect:       { file: 'coin_collect.mp3',       vol: 0.45, gap: 55,  pool: 4, synth: [988, 0.07, 'square'] },
    gem_collect:        { file: 'gem_collect.mp3',        vol: 0.70, gap: 80,  pool: 3, synth: [1175, 0.12, 'triangle'] },
    build:              { file: 'build.mp3',              vol: 0.70, gap: 80,  pool: 2, synth: [260, 0.12, 'square'] },
    upgrade:            { file: 'upgrade.mp3',            vol: 0.75, gap: 80,  pool: 2, synth: [587, 0.16, 'square'] },
    upgrade_defense:    { file: 'upgrade_defense.mp3',    vol: 0.75, gap: 80,  pool: 2, synth: [440, 0.16, 'triangle'] },
    wall_repair:        { file: 'wall_repair.mp3',        vol: 0.65, gap: 80,  pool: 2, synth: [340, 0.10, 'square'] },

    enemy_magic_cast:   { file: 'enemy_magic_cast.mp3',   vol: 0.50, gap: 95,  pool: 3, synth: [310, 0.14, 'sawtooth'] },
    enemy_void_orb:     { file: 'enemy_void_orb.mp3',     vol: 0.60, gap: 110, pool: 3, synth: [210, 0.18, 'sawtooth'] },
    enemy_fireball_hit: { file: 'enemy_fireball_hit.mp3', vol: 0.60, gap: 85,  pool: 3, synth: [140, 0.16, 'sawtooth'] },
    sapper_explode:     { file: 'sapper_explode.mp3',     vol: 0.80, gap: 90,  pool: 3, synth: [110, 0.24, 'sawtooth'] },
    wall_hit:           { file: 'wall_hit.mp3',           vol: 0.45, gap: 80,  pool: 4, synth: [165, 0.08, 'square'] },
    wall_breach:        { file: 'wall_breach.mp3',        vol: 0.85, gap: 120, pool: 2, synth: [95,  0.28, 'sawtooth'] },
    shield_block:       { file: 'shield_block.mp3',       vol: 0.70, gap: 75,  pool: 3, synth: [720, 0.09, 'triangle'] },
    king_hit:           { file: 'king_hit.mp3',           vol: 0.80, gap: 120, pool: 2, synth: [150, 0.18, 'sawtooth'] },

    arrow_shoot:        { file: 'arrow_shoot.mp3',        vol: 0.34, gap: 65,  pool: 4, synth: [620, 0.05, 'triangle'] },
    catapult_launch:    { file: 'catapult_launch.mp3',    vol: 0.60, gap: 110, pool: 3, synth: [220, 0.14, 'sawtooth'] },
    boulder_impact:     { file: 'boulder_impact.mp3',     vol: 0.65, gap: 95,  pool: 3, synth: [120, 0.18, 'sawtooth'] },
    skill_rally:        { file: 'skill_rally.mp3',        vol: 0.80, gap: 150, pool: 2, synth: [523, 0.22, 'square'] },
    skill_aegis:        { file: 'skill_aegis.mp3',        vol: 0.80, gap: 150, pool: 2, synth: [293, 0.22, 'sawtooth'] },
    skill_smite:        { file: 'skill_smite.mp3',        vol: 0.80, gap: 150, pool: 2, synth: [880, 0.20, 'sawtooth'] },

    // Per-Hero Unique SFX (21 files)
    hero_squire_shove:            { file: 'hero_squire_shove.mp3',            vol: 0.78, gap: 120, pool: 2, synth: [220, 0.14, 'square'] },
    hero_king_rally:              { file: 'hero_king_rally.mp3',              vol: 0.84, gap: 180, pool: 2, synth: [523, 0.28, 'triangle'] },
    hero_warden_aegis:            { file: 'hero_warden_aegis.mp3',            vol: 0.84, gap: 150, pool: 2, synth: [280, 0.26, 'sawtooth'] },
    hero_warden_block:            { file: 'hero_warden_block.mp3',            vol: 0.74, gap: 80,  pool: 3, synth: [760, 0.10, 'triangle'] },
    hero_alchemist_bomb:          { file: 'hero_alchemist_bomb.mp3',          vol: 0.82, gap: 150, pool: 2, synth: [410, 0.22, 'sawtooth'] },
    hero_ranger_bow:              { file: 'hero_ranger_bow.mp3',              vol: 0.48, gap: 70,  pool: 4, synth: [680, 0.06, 'triangle'] },
    hero_ranger_arrows:           { file: 'hero_ranger_arrows.mp3',           vol: 0.82, gap: 160, pool: 2, synth: [740, 0.24, 'triangle'] },
    hero_pyro_fire:               { file: 'hero_pyro_fire.mp3',               vol: 0.52, gap: 80,  pool: 3, synth: [330, 0.10, 'sawtooth'] },
    hero_pyro_meteor:             { file: 'hero_pyro_meteor.mp3',             vol: 0.86, gap: 180, pool: 2, synth: [140, 0.30, 'sawtooth'] },
    hero_frost_slash:             { file: 'hero_frost_slash.mp3',             vol: 0.52, gap: 75,  pool: 3, synth: [880, 0.09, 'triangle'] },
    hero_frost_blizzard:          { file: 'hero_frost_blizzard.mp3',          vol: 0.84, gap: 180, pool: 2, synth: [620, 0.30, 'triangle'] },
    hero_valkyrie_spear:          { file: 'hero_valkyrie_spear.mp3',          vol: 0.54, gap: 75,  pool: 3, synth: [920, 0.08, 'triangle'] },
    hero_valkyrie_smite:          { file: 'hero_valkyrie_smite.mp3',          vol: 0.86, gap: 180, pool: 2, synth: [980, 0.28, 'sawtooth'] },
    hero_solarius_lance:          { file: 'hero_solarius_lance.mp3',          vol: 0.56, gap: 75,  pool: 3, synth: [1040, 0.09, 'square'] },
    hero_solarius_nova:           { file: 'hero_solarius_nova.mp3',           vol: 0.88, gap: 200, pool: 2, synth: [660, 0.34, 'sawtooth'] },
    hero_shinobi_fire:            { file: 'hero_shinobi_fire.mp3',            vol: 0.62, gap: 90,  pool: 3, synth: [260, 0.14, 'sawtooth'] },
    hero_shinobi_gunbai:          { file: 'hero_shinobi_gunbai.mp3',          vol: 0.78, gap: 80,  pool: 3, synth: [480, 0.11, 'square'] },
    hero_shinobi_q_cast:          { file: 'hero_shinobi_q_cast.mp3',          vol: 0.86, gap: 180, pool: 2, synth: [180, 0.28, 'sawtooth'] },
    hero_shinobi_meteor_drop:     { file: 'hero_shinobi_meteor_drop.mp3',     vol: 0.90, gap: 200, pool: 2, synth: [95,  0.38, 'sawtooth'] },
    hero_shinobi_titan_transform: { file: 'hero_shinobi_titan_transform.mp3', vol: 0.88, gap: 220, pool: 2, synth: [340, 0.36, 'sawtooth'] },
    hero_shinobi_titan_slash:     { file: 'hero_shinobi_titan_slash.mp3',     vol: 0.72, gap: 95,  pool: 3, synth: [520, 0.14, 'sawtooth'] },

    dusk_horn:          { file: 'dusk_horn.mp3',          vol: 0.78, gap: 250, pool: 2, synth: [196, 0.35, 'sawtooth'] },
    blood_moon:         { file: 'blood_moon.mp3',         vol: 0.85, gap: 250, pool: 2, synth: [130, 0.45, 'sawtooth'] },
    boss_spawn:         { file: 'boss_spawn.mp3',         vol: 0.88, gap: 250, pool: 2, synth: [110, 0.45, 'sawtooth'] },
    dawn_chime:         { file: 'dawn_chime.mp3',         vol: 0.78, gap: 250, pool: 2, synth: [659, 0.28, 'triangle'] },
    victory:            { file: 'victory.mp3',            vol: 0.88, gap: 300, pool: 1, synth: [784, 0.40, 'square'] },
    game_over:          { file: 'game_over.mp3',          vol: 0.88, gap: 300, pool: 1, synth: [146, 0.45, 'sawtooth'] }
  };

  var BGM_DEFS = {
    bgm_menu:  { file: 'bgm_menu.mp3',  vol: 1.0 },
    bgm_day:   { file: 'bgm_day.mp3',   vol: 0.95 },
    bgm_night: { file: 'bgm_night.mp3', vol: 1.0 },
    bgm_boss:  { file: 'bgm_boss.mp3',  vol: 1.0 }
  };

  var sfxPools = {};
  var sfxCursor = {};
  var sfxBroken = {};
  var sfxLastPlayed = {};

  var bgmTracks = {};
  var bgmBroken = {};
  var currentBgmKey = null;
  var desiredBgmKey = null;
  var bgmDucked = false;

  var unlocked = false;
  var muted = false;
  var synthCtx = null;

  try {
    muted = window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch (e) {
    muted = false;
  }

  function saveMute() {
    try {
      window.localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
    } catch (e) {
      // Ignore storage errors (private mode / restricted file://)
    }
  }

  function getSynthContext() {
    if (synthCtx) {
      return synthCtx;
    }
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) {
      return null;
    }
    try {
      synthCtx = new Ctx();
    } catch (e) {
      synthCtx = null;
    }
    return synthCtx;
  }

  function playSynthFallback(def, volumeScale) {
    if (muted || !def || !def.synth) {
      return;
    }
    var ctx = getSynthContext();
    if (!ctx) {
      return;
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    var freq = def.synth[0];
    var dur = def.synth[1];
    var type = def.synth[2] || 'square';
    var vol = Math.min(0.25, (def.vol || 0.5) * (volumeScale || 1) * 0.22);

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.65), now + dur);

    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  function ensureSfxPool(key) {
    if (sfxPools[key] || sfxBroken[key]) {
      return sfxPools[key] || null;
    }
    var def = SFX_DEFS[key];
    if (!def) {
      return null;
    }
    var count = def.pool || 2;
    var list = [];
    for (var i = 0; i < count; i++) {
      var el = new Audio(BASE_PATH + def.file);
      el.preload = 'auto';
      el.addEventListener('error', (function (k) {
        return function () {
          sfxBroken[k] = true;
        };
      })(key));
      list.push(el);
    }
    sfxPools[key] = list;
    sfxCursor[key] = 0;
    return list;
  }

  function ensureBgmTrack(key) {
    if (bgmTracks[key] || bgmBroken[key]) {
      return bgmTracks[key] || null;
    }
    var def = BGM_DEFS[key];
    if (!def) {
      return null;
    }
    var el = new Audio(BASE_PATH + def.file);
    el.preload = 'auto';
    el.loop = true;
    el.volume = computeBgmVolume(key);
    el.addEventListener('error', function () {
      bgmBroken[key] = true;
    });
    bgmTracks[key] = el;
    return el;
  }

  function computeBgmVolume(key) {
    var def = BGM_DEFS[key];
    var mult = def ? def.vol : 1;
    var base = bgmDucked ? PAUSED_BGM_VOL : MASTER_BGM_VOL;
    return Math.max(0, Math.min(1, base * mult));
  }

  function preloadAll() {
    var sfxKeys = Object.keys(SFX_DEFS);
    for (var i = 0; i < sfxKeys.length; i++) {
      ensureSfxPool(sfxKeys[i]);
    }
    var bgmKeys = Object.keys(BGM_DEFS);
    for (var j = 0; j < bgmKeys.length; j++) {
      ensureBgmTrack(bgmKeys[j]);
    }
  }

  function applyBgmPlayback() {
    if (!desiredBgmKey) {
      stopBgm();
      return;
    }
    if (muted || !unlocked) {
      if (currentBgmKey && bgmTracks[currentBgmKey]) {
        bgmTracks[currentBgmKey].pause();
      }
      return;
    }

    if (currentBgmKey && currentBgmKey !== desiredBgmKey && bgmTracks[currentBgmKey]) {
      var prev = bgmTracks[currentBgmKey];
      prev.pause();
      try {
        prev.currentTime = 0;
      } catch (e) {}
    }

    currentBgmKey = desiredBgmKey;
    var track = ensureBgmTrack(currentBgmKey);
    if (!track || bgmBroken[currentBgmKey]) {
      return;
    }
    track.volume = computeBgmVolume(currentBgmKey);
    if (track.paused) {
      var p = track.play();
      if (p && p.catch) {
        p.catch(function () {});
      }
    }
  }

  function unlock() {
    if (unlocked) {
      if (desiredBgmKey && !muted) {
        applyBgmPlayback();
      }
      return;
    }
    unlocked = true;
    if (synthCtx && synthCtx.state === 'suspended') {
      synthCtx.resume().catch(function () {});
    }
    if (desiredBgmKey && !muted) {
      applyBgmPlayback();
    }
  }

  function play(key, volumeScale) {
    if (muted) {
      return;
    }
    var def = SFX_DEFS[key];
    if (!def) {
      return;
    }

    var nowMs = performance.now();
    var last = sfxLastPlayed[key] || 0;
    if (nowMs - last < (def.gap || 50)) {
      return;
    }
    sfxLastPlayed[key] = nowMs;

    if (sfxBroken[key]) {
      playSynthFallback(def, volumeScale);
      return;
    }

    var pool = ensureSfxPool(key);
    if (!pool || pool.length === 0) {
      playSynthFallback(def, volumeScale);
      return;
    }

    var idx = sfxCursor[key] || 0;
    sfxCursor[key] = (idx + 1) % pool.length;
    var el = pool[idx];

    try {
      el.currentTime = 0;
    } catch (e) {}
    el.volume = Math.max(0, Math.min(1, (def.vol || 0.6) * MASTER_SFX_VOL * (volumeScale || 1)));

    var promise = el.play();
    if (promise && promise.catch) {
      promise.catch(function (err) {
        if (err && err.name !== 'NotAllowedError' && err.name !== 'AbortError') {
          sfxBroken[key] = true;
          playSynthFallback(def, volumeScale);
        }
      });
    }
  }

  function playBgm(key) {
    if (!BGM_DEFS[key]) {
      return;
    }
    if (desiredBgmKey === key && currentBgmKey === key && bgmTracks[key] && !bgmTracks[key].paused) {
      return;
    }
    desiredBgmKey = key;
    applyBgmPlayback();
  }

  function stopBgm() {
    desiredBgmKey = null;
    if (currentBgmKey && bgmTracks[currentBgmKey]) {
      var prev = bgmTracks[currentBgmKey];
      prev.pause();
      try {
        prev.currentTime = 0;
      } catch (e) {}
    }
    currentBgmKey = null;
  }

  function setDucked(isDucked) {
    var next = Boolean(isDucked);
    if (bgmDucked === next) {
      return;
    }
    bgmDucked = next;
    if (currentBgmKey && bgmTracks[currentBgmKey]) {
      bgmTracks[currentBgmKey].volume = computeBgmVolume(currentBgmKey);
    }
  }

  function syncState(state) {
    if (!state) {
      return;
    }
    setDucked(Boolean(state.paused));

    var phase = state.phase;
    if (phase === 'title' || phase === 'stage_select' || phase === 'gacha') {
      playBgm('bgm_menu');
    } else if (phase === 'day' || phase === 'dawn' || phase === 'card_select') {
      playBgm('bgm_day');
    } else if (phase === 'dusk' || phase === 'night') {
      if (state.bossType || state.isBloodMoon) {
        playBgm('bgm_boss');
      } else {
        playBgm('bgm_night');
      }
    } else if (phase === 'gameover' || phase === 'victory') {
      stopBgm();
    }
  }

  function toggleMute() {
    muted = !muted;
    saveMute();
    if (muted) {
      if (currentBgmKey && bgmTracks[currentBgmKey]) {
        bgmTracks[currentBgmKey].pause();
      }
    } else {
      unlocked = true;
      applyBgmPlayback();
      play('ui_click');
    }
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return {
    preloadAll: preloadAll,
    unlock: unlock,
    play: play,
    playBgm: playBgm,
    stopBgm: stopBgm,
    setDucked: setDucked,
    syncState: syncState,
    toggleMute: toggleMute,
    isMuted: isMuted
  };
})();
