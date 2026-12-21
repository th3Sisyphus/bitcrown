window.Bitcrown = window.Bitcrown || {};

Bitcrown.World = (function () {
  var CONFIG = Bitcrown.CONFIG;
  var STORAGE_KEY = 'bitcrown_v4';
  var LEGACY_KEY = 'bitcrown_mvp_v2';

  function loadMeta() {
    var fallback = {
      bestDay: 0,
      highScore: 0,
      gems: CONFIG.GACHA.START_GEMS,
      unlockedHeroes: ['squire'],
      heroStars: { squire: 1 },
      pityCount: 0,
      lastHeroId: 'squire',
      lastDifficultyId: 'normal',
      lastMode: 'campaign',
      chaosClears: 0,
      unlockedStage: 1,
      clearedStages: [],
      lastStageId: 1,
      defeatedEnemies: {}
    };
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var legacyRaw = window.localStorage.getItem(LEGACY_KEY);
        if (legacyRaw) {
          var legacy = JSON.parse(legacyRaw);
          fallback.bestDay = Number(legacy.bestDay) || 0;
          fallback.highScore = Number(legacy.highScore) || 0;
        }
        return fallback;
      }
      var parsed = JSON.parse(raw);
      var unlocked = Array.isArray(parsed.unlockedHeroes) ? parsed.unlockedHeroes.slice() : ['squire'];
      if (unlocked.indexOf('squire') === -1) {
        unlocked.unshift('squire');
      }
      var stars = (parsed.heroStars && typeof parsed.heroStars === 'object') ? parsed.heroStars : {};
      if (!stars.squire) {
        stars.squire = 1;
      }
      var lastHero = (parsed.lastHeroId && CONFIG.HEROES[parsed.lastHeroId] && unlocked.indexOf(parsed.lastHeroId) !== -1)
        ? parsed.lastHeroId
        : 'squire';
      var lastDifficultyId = (parsed.lastDifficultyId && CONFIG.DIFFICULTIES[parsed.lastDifficultyId])
        ? parsed.lastDifficultyId
        : 'normal';
      var lastMode = parsed.lastMode === 'chaos' ? 'chaos' : 'campaign';
      var chaosClears = Math.max(0, Number(parsed.chaosClears) || 0);
      var maxStages = CONFIG.STAGES.length;
      var unlockedStage = Math.max(1, Math.min(maxStages, Number(parsed.unlockedStage) || 1));
      var clearedStages = Array.isArray(parsed.clearedStages) ? parsed.clearedStages.slice() : [];
      var lastStageId = Math.max(1, Math.min(unlockedStage, Number(parsed.lastStageId) || 1));
      var defeatedEnemies = (parsed.defeatedEnemies && typeof parsed.defeatedEnemies === 'object') ? Object.assign({}, parsed.defeatedEnemies) : {};
      return {
        bestDay: Number(parsed.bestDay) || 0,
        highScore: Number(parsed.highScore) || 0,
        gems: Math.max(0, Number(parsed.gems) || 0),
        unlockedHeroes: unlocked,
        heroStars: stars,
        pityCount: Math.max(0, Number(parsed.pityCount) || 0),
        lastHeroId: lastHero,
        lastDifficultyId: lastDifficultyId,
        lastMode: lastMode,
        chaosClears: chaosClears,
        unlockedStage: unlockedStage,
        clearedStages: clearedStages,
        lastStageId: lastStageId,
        defeatedEnemies: defeatedEnemies
      };
    } catch (err) {
      return fallback;
    }
  }

  function saveMeta(meta) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        bestDay: meta.bestDay || 0,
        highScore: meta.highScore || 0,
        gems: meta.gems || 0,
        unlockedHeroes: meta.unlockedHeroes || ['squire'],
        heroStars: meta.heroStars || { squire: 1 },
        pityCount: meta.pityCount || 0,
        lastHeroId: meta.lastHeroId || 'squire',
        lastDifficultyId: (meta.lastDifficultyId && CONFIG.DIFFICULTIES[meta.lastDifficultyId]) ? meta.lastDifficultyId : 'normal',
        lastMode: meta.lastMode === 'chaos' ? 'chaos' : 'campaign',
        chaosClears: Math.max(0, Number(meta.chaosClears) || 0),
        unlockedStage: meta.unlockedStage || 1,
        clearedStages: meta.clearedStages || [],
        lastStageId: meta.lastStageId || 1,
        defeatedEnemies: (meta.defeatedEnemies && typeof meta.defeatedEnemies === 'object') ? meta.defeatedEnemies : {}
      }));
    } catch (err) {
      // Ignore storage errors (e.g. private browsing)
    }
  }

  function loadProgress() {
    var m = loadMeta();
    return { bestDay: m.bestDay, highScore: m.highScore };
  }

  function saveProgress(bestDay, highScore) {
    var m = loadMeta();
    m.bestDay = bestDay;
    m.highScore = highScore;
    saveMeta(m);
  }

  function getDifficulty(state) {
    return CONFIG.DIFFICULTIES[state.difficultyId] || CONFIG.DIFFICULTIES.normal;
  }

  function getHero(state) {
    return CONFIG.HEROES[state.heroId] || CONFIG.HEROES.squire;
  }

  function getStage(state) {
    var idx = (state.stageId || 1) - 1;
    return CONFIG.STAGES[idx] || CONFIG.STAGES[0];
  }

  function isStageUnlocked(state, stageId) {
    return stageId >= 1 && stageId <= (state.unlockedStage || 1);
  }

  function isStageCleared(state, stageId) {
    return Boolean(state.clearedStages && state.clearedStages.indexOf(stageId) !== -1);
  }

  function isHeroUnlocked(state, heroId) {
    if (heroId === 'squire') {
      return true;
    }
    return state.unlockedHeroes && state.unlockedHeroes.indexOf(heroId) !== -1;
  }

  function getHeroStars(state, heroId) {
    if (!isHeroUnlocked(state, heroId)) {
      return 0;
    }
    return (state.heroStars && state.heroStars[heroId]) || 1;
  }

  function getEnemyKillCount(state, enemyType) {
    if (!state || !state.defeatedEnemies) {
      return 0;
    }
    return Number(state.defeatedEnemies[enemyType]) || 0;
  }

  function isEnemyDefeated(state, enemyType) {
    return getEnemyKillCount(state, enemyType) > 0;
  }

  function rollWeightedFromPool(pool) {
    var totalWeight = 0;
    for (var i = 0; i < pool.length; i++) {
      totalWeight += pool[i].weight;
    }
    var r = Math.random() * totalWeight;
    for (var j = 0; j < pool.length; j++) {
      r -= pool[j].weight;
      if (r <= 0) {
        return pool[j];
      }
    }
    return pool[pool.length - 1];
  }

  function rollGachaHero(state) {
    var gCfg = CONFIG.GACHA;
    state.gems = Math.max(0, state.gems - gCfg.PULL_COST);
    state.pityCount = (state.pityCount || 0) + 1;

    var allPool = [];
    var highPool = [];
    for (var i = 0; i < CONFIG.HERO_ORDER.length; i++) {
      var h = CONFIG.HEROES[CONFIG.HERO_ORDER[i]];
      if (h.weight > 0) {
        allPool.push(h);
        if (h.rarity === 'epic' || h.rarity === 'legend' || h.rarity === 'mythical' || h.rarity === 'apex') {
          highPool.push(h);
        }
      }
    }

    var pool = state.pityCount >= gCfg.PITY_LIMIT ? highPool : allPool;
    var rolled = rollWeightedFromPool(pool);
    if (rolled.rarity === 'epic' || rolled.rarity === 'legend' || rolled.rarity === 'mythical' || rolled.rarity === 'apex') {
      state.pityCount = 0;
    }

    var isNew = !isHeroUnlocked(state, rolled.id);
    var starUp = false;
    var refund = 0;
    var newStars = 1;

    if (isNew) {
      state.unlockedHeroes.push(rolled.id);
      state.heroStars[rolled.id] = 1;
      newStars = 1;
    } else {
      var curStars = state.heroStars[rolled.id] || 1;
      refund = gCfg.DUPE_REFUND;
      state.gems += refund;
      if (curStars < gCfg.MAX_STARS) {
        newStars = curStars + 1;
        state.heroStars[rolled.id] = newStars;
        starUp = true;
      } else {
        newStars = curStars;
      }
    }

    saveMeta({
      bestDay: state.bestDay,
      highScore: state.highScore,
      gems: state.gems,
      unlockedHeroes: state.unlockedHeroes,
      heroStars: state.heroStars,
      pityCount: state.pityCount,
      lastHeroId: isNew ? rolled.id : (isHeroUnlocked(state, state.heroId) ? state.heroId : 'squire'),
      lastDifficultyId: state.difficultyId || 'normal',
      lastMode: state.mode || 'campaign',
      chaosClears: state.chaosClears || 0,
      unlockedStage: state.unlockedStage || 1,
      clearedStages: state.clearedStages || [],
      lastStageId: state.stageId || 1
    });

    return {
      hero: rolled,
      isNew: isNew,
      starUp: starUp,
      newStars: newStars,
      refund: refund
    };
  }

  function getCardStacks(state, cardId) {
    return (state.cards && state.cards[cardId]) || 0;
  }

  function isBloodMoonDay(day, diff, stage) {
    if (day < 4) {
      return false;
    }
    if (stage && day <= stage.waves.length && stage.waves[day - 1] && stage.waves[day - 1].boss) {
      return false;
    }
    if (stage && day > stage.days && day % 5 === 0) {
      return false;
    }
    var every = Math.max(2, ((diff && diff.bloodMoonEvery) || 4) + ((stage && stage.bloodMoonMod) || 0));
    return day % every === 0;
  }

  function getDiscountedCost(baseCost, state) {
    var stacks = getCardStacks(state, 'royal_discount');
    if (stacks <= 0) {
      return baseCost;
    }
    return Math.max(1, Math.round(baseCost * Math.pow(0.85, stacks)));
  }

  function getWallMaxHp(level, state) {
    var spec = CONFIG.BUILDINGS.wall;
    var baseHp = spec.levels[level - 1].maxHp;
    var stacks = getCardStacks(state, 'thick_mortar');
    return Math.round(baseHp * (1 + 0.25 * stacks));
  }

  function createSlots() {
    var pos = CONFIG.SLOT_POSITIONS;
    var defs = [
      { id: 'wall_left', type: 'wall', side: 'left', x: -pos.wall },
      { id: 'catapult_left', type: 'catapult', side: 'left', x: -pos.catapult },
      { id: 'tower_left', type: 'tower', side: 'left', x: -pos.tower },
      { id: 'farm_left', type: 'farm', side: 'left', x: -pos.farm },
      { id: 'farm_right', type: 'farm', side: 'right', x: pos.farm },
      { id: 'tower_right', type: 'tower', side: 'right', x: pos.tower },
      { id: 'catapult_right', type: 'catapult', side: 'right', x: pos.catapult },
      { id: 'wall_right', type: 'wall', side: 'right', x: pos.wall }
    ];

    return defs.map(function (def) {
      return {
        id: def.id,
        type: def.type,
        side: def.side,
        x: def.x,
        built: false,
        level: 0,
        hp: 0,
        maxHp: 0,
        fireTimer: 0,
        shotCount: 0,
        repairCooldown: 0,
        outOfCombatTimer: 0,
        hitFlash: 0
      };
    });
  }

  function createStars(count) {
    var stars = [];
    for (var i = 0; i < count; i++) {
      var rx = ((i * 73 + 19) % 311) + 4;
      var ry = ((i * 47 + 11) % 86) + 6;
      stars.push({
        x: rx,
        y: ry,
        phase: (i * 0.9) % 6.28,
        bright: i % 3 === 0
      });
    }
    return stars;
  }

  function getWaveConfig(day, stage) {
    var activeStage = stage || CONFIG.STAGES[0];
    if (activeStage && activeStage.waves && day <= activeStage.waves.length) {
      return activeStage.waves[day - 1];
    }
    var baseDays = activeStage ? activeStage.days : CONFIG.WAVES.length;
    var extra = Math.max(1, day - baseDays);
    var isBoss = day % 5 === 0;
    var bossRotation = ['warlord', 'necromancer', 'troll', 'wyvern'];
    var bossType = null;
    if (isBoss) {
      var rotIdx = (Math.floor(day / 5) - 1) % bossRotation.length;
      bossType = bossRotation[rotIdx];
    }
    return {
      day: day,
      sides: ['left', 'right'],
      slimes: 5 + extra,
      goblins: 6 + extra,
      garchers: 4 + Math.ceil(extra * 0.5),
      skeletons: 4 + Math.ceil(extra * 0.6),
      bats: 4 + Math.ceil(extra * 0.6),
      mages: 3 + Math.ceil(extra * 0.4),
      sappers: 3 + Math.ceil(extra * 0.4),
      boss: bossType,
      eliteRate: Math.min(0.6, 0.35 + extra * 0.04),
      interval: Math.max(0.42, 0.78 - extra * 0.035)
    };
  }

  function interleavePool(wave) {
    var buckets = [
      { type: 'slime', count: wave.slimes || 0 },
      { type: 'goblin', count: wave.goblins || 0 },
      { type: 'garcher', count: wave.garchers || 0 },
      { type: 'skeleton', count: wave.skeletons || 0 },
      { type: 'bat', count: wave.bats || 0 },
      { type: 'mage', count: wave.mages || 0 },
      { type: 'sapper', count: wave.sappers || 0 }
    ];
    var out = [];
    var added = true;
    while (added) {
      added = false;
      for (var i = 0; i < buckets.length; i++) {
        if (buckets[i].count > 0) {
          out.push(buckets[i].type);
          buckets[i].count--;
          added = true;
        }
      }
    }
    return out;
  }

  function rollChaosMutator(prevId) {
    var list = CONFIG.CHAOS_MUTATORS || [];
    if (list.length === 0) {
      return null;
    }
    var pool = list.filter(function (m) { return m.id !== prevId; });
    if (pool.length === 0) {
      pool = list;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function buildWavePlan(day, diff, isBloodMoon, stage, mode, chaosMutator) {
    var wave = Object.assign({}, getWaveConfig(day, stage));
    var mutId = (mode === 'chaos' && chaosMutator) ? chaosMutator.id : null;

    if (mode === 'chaos') {
      if (mutId === 'flying_swarm') {
        wave.bats = Math.ceil((wave.bats || 2) * 1.5) + 1;
      } else if (mutId === 'sapper_frenzy') {
        wave.sappers = (wave.sappers || 0) + 2;
      } else if (mutId === 'golden_storm') {
        wave.sides = ['left', 'right'];
        wave.slimes = Math.ceil((wave.slimes || 1) * 1.3);
        wave.goblins = Math.ceil((wave.goblins || 1) * 1.3);
        wave.garchers = Math.ceil((wave.garchers || 1) * 1.3);
      }
      // Guarantee a climactic random Boss on the final day in Chaos Realm
      var finalDay = stage ? stage.days : CONFIG.CHAOS_CONFIG.days;
      if (day === finalDay && !wave.boss) {
        var chaosBosses = ['necromancer', 'troll', 'wyvern'];
        wave.boss = chaosBosses[Math.floor(Math.random() * chaosBosses.length)];
      }
    }

    var types = interleavePool(wave);
    var interval = wave.interval * (isBloodMoon ? CONFIG.WAVE_SCALE.bloodMoonIntervalMult : 1);
    var eliteRate = wave.eliteRate || 0;
    if (diff && diff.id === 'nightmare' && day >= 4) {
      eliteRate = Math.min(0.7, eliteRate + 0.12);
    } else if (diff && diff.id === 'hard' && day >= 4) {
      eliteRate = Math.min(0.65, eliteRate + 0.06);
    }

    var queue = [];
    var waveSides = { left: false, right: false };

    for (var j = 0; j < types.length; j++) {
      var side = wave.sides[j % wave.sides.length];
      waveSides[side] = true;
      queue.push({
        delay: j === 0 ? 0.45 : interval,
        type: types[j],
        side: side,
        elite: eliteRate > 0 && Math.random() < eliteRate
      });
    }

    var bossType = wave.boss || null;
    var bossSide = null;
    if (bossType) {
      bossSide = (day % 10 === 5) ? 'right' : 'left';
      waveSides[bossSide] = true;
      var insertIdx = Math.max(0, Math.floor(queue.length * 0.45));
      queue.splice(insertIdx, 0, {
        delay: 1.4,
        type: bossType,
        side: bossSide,
        elite: false
      });
    }

    return {
      queue: queue,
      total: queue.length,
      sides: waveSides,
      bossType: bossType,
      bossSide: bossSide
    };
  }

  function formatSideHint(waveSides) {
    if (waveSides.left && waveSides.right) {
      return 'BOTH SIDES';
    }
    if (waveSides.left) {
      return 'LEFT';
    }
    return 'RIGHT';
  }

  function getSlotAction(slot, state) {
    var spec = CONFIG.BUILDINGS[slot.type];
    if (!slot.built || slot.level === 0) {
      var buildCost = getDiscountedCost(spec.levels[0].cost, state);
      return {
        action: 'build',
        label: 'BUILD ' + spec.name,
        cost: buildCost,
        canAfford: state.coins >= buildCost
      };
    }

    if (slot.type === 'wall' && slot.hp < slot.maxHp) {
      var hero = getHero(state);
      var baseRepair = spec.levels[slot.level - 1].repairCost;
      var repairCost = Math.max(1, baseRepair - (hero.repairDiscount || 0));
      if (slot.repairCooldown > 0) {
        return {
          action: 'cooldown',
          label: 'WAIT ' + slot.repairCooldown.toFixed(1) + 'S',
          cost: repairCost,
          canAfford: false
        };
      }
      return {
        action: 'repair',
        label: 'REPAIR WALL',
        cost: repairCost,
        canAfford: state.coins >= repairCost
      };
    }

    if (slot.level < spec.maxLevel) {
      var nextLvl = slot.level + 1;
      var upCost = getDiscountedCost(spec.levels[slot.level].cost, state);
      return {
        action: 'upgrade',
        label: 'UP ' + spec.name + ' LV' + nextLvl,
        cost: upCost,
        canAfford: state.coins >= upCost
      };
    }

    return {
      action: 'none',
      label: '',
      cost: 0,
      canAfford: false
    };
  }

  function rollCardChoices(state, guaranteeEpic, guaranteeChaos) {
    var eligible = [];
    var epics = [];
    var chaosPool = [];
    for (var i = 0; i < CONFIG.CARDS.length; i++) {
      var card = CONFIG.CARDS[i];
      if (getCardStacks(state, card.id) < card.maxStacks) {
        eligible.push(card);
        if (card.rarity === 'epic') {
          epics.push(card);
        }
        if (card.rarity === 'epic' || card.rarity === 'cursed') {
          chaosPool.push(card);
        }
      }
    }

    // Shuffle copy
    var pool = eligible.slice();
    for (var j = pool.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var tmp = pool[j];
      pool[j] = pool[r];
      pool[r] = tmp;
    }

    var picks = [];
    if (guaranteeChaos && chaosPool.length > 0) {
      var chosenChaos = chaosPool[Math.floor(Math.random() * chaosPool.length)];
      picks.push(chosenChaos);
      pool = pool.filter(function (c) { return c.id !== chosenChaos.id; });
    } else if (guaranteeEpic && epics.length > 0) {
      var chosenEpic = epics[Math.floor(Math.random() * epics.length)];
      picks.push(chosenEpic);
      pool = pool.filter(function (c) { return c.id !== chosenEpic.id; });
    }

    while (picks.length < 3 && pool.length > 0) {
      picks.push(pool.shift());
    }

    return picks;
  }

  function createState(startPhase, difficultyId, heroId, stageId, modeOverride) {
    var meta = loadMeta();
    var phase = startPhase || 'title';
    var mode = (modeOverride === 'chaos' || modeOverride === 'campaign')
      ? modeOverride
      : (meta.lastMode === 'chaos' ? 'chaos' : 'campaign');
    var diffId = (difficultyId && CONFIG.DIFFICULTIES[difficultyId])
      ? difficultyId
      : ((meta.lastDifficultyId && CONFIG.DIFFICULTIES[meta.lastDifficultyId]) ? meta.lastDifficultyId : 'normal');
    var chosenHeroId = 'squire';
    if (heroId && CONFIG.HEROES[heroId] && meta.unlockedHeroes.indexOf(heroId) !== -1) {
      chosenHeroId = heroId;
    } else if (meta.lastHeroId && CONFIG.HEROES[meta.lastHeroId] && meta.unlockedHeroes.indexOf(meta.lastHeroId) !== -1) {
      chosenHeroId = meta.lastHeroId;
    }
    var chosenStageId = 1;
    if (stageId && stageId >= 1 && stageId <= meta.unlockedStage) {
      chosenStageId = stageId;
    } else if (meta.lastStageId && meta.lastStageId >= 1 && meta.lastStageId <= meta.unlockedStage) {
      chosenStageId = meta.lastStageId;
    }
    var diff = CONFIG.DIFFICULTIES[diffId];
    var hero = CONFIG.HEROES[chosenHeroId];
    var stage = CONFIG.STAGES[chosenStageId - 1] || CONFIG.STAGES[0];
    var keepMaxHp = CONFIG.KEEP.maxHp + (hero.keepHpBonus || 0);
    var chaosMutator = (mode === 'chaos') ? rollChaosMutator(null) : null;
    var bloodMoon = isBloodMoonDay(1, diff, stage);
    var wavePlan = buildWavePlan(1, diff, bloodMoon, stage, mode, chaosMutator);
    var chaosBonusCoins = (mode === 'chaos') ? CONFIG.CHAOS_CONFIG.startCoinsBonus : 0;

    return {
      phase: phase,
      mode: mode,
      chaosClears: meta.chaosClears || 0,
      chaosMutator: chaosMutator,
      pendingDrafts: (mode === 'chaos' && phase === 'day') ? 2 : 0,
      paused: false,
      endless: false,
      difficultyId: diffId,
      heroId: chosenHeroId,
      stageId: chosenStageId,
      unlockedStage: meta.unlockedStage,
      clearedStages: meta.clearedStages.slice(),
      defeatedEnemies: Object.assign({}, meta.defeatedEnemies || {}),
      almanac: {
        tab: 'hero',
        selectedIndex: 0
      },
      firstClearAwarded: false,
      day: 1,
      phaseTimer: phase === 'day' ? diff.dayDuration : 0,
      time: 0,

      coins: diff.startCoins + (hero.startCoinsBonus || 0) + (stage.startCoinsBonus || 0) + chaosBonusCoins,
      score: 0,
      kills: 0,
      bestDay: meta.bestDay,
      highScore: meta.highScore,
      gems: meta.gems,
      unlockedHeroes: meta.unlockedHeroes.slice(),
      heroStars: Object.assign({}, meta.heroStars),
      pityCount: meta.pityCount,
      runGemsEarned: 0,
      gameOverReason: '',

      gacha: {
        animTimer: 0,
        pendingResult: null,
        lastResult: null,
        message: ''
      },

      isBloodMoon: bloodMoon,
      bossType: wavePlan.bossType,
      bossSide: wavePlan.bossSide,
      bossDefeatedLastNight: false,

      cards: {},
      cardList: [],
      cardChoices: [],
      selectedCardIndex: 0,
      cardReason: '',

      king: {
        x: 0,
        y: CONFIG.GROUND_Y,
        vx: 0,
        facing: 1,
        animTime: 0,
        hitCooldown: 0,
        hurtFlash: 0,
        bowTimer: 0,
        crownLost: false,
        shinobi: {
          titanTimer: 0,
          state: 'idle',
          stateTimer: 0,
          meteorStage: 0, // 0=none, 1=cast, 2=drop1, 3=drop2, 4=impact_burn
          meteorTimer: 0,
          meteorX: 0,
          meteorFacing: 1,
          burnZoneTimer: 0,
          burnZoneX: 0,
          burnZoneTick: 0,
          powerMult: 1
        },
        solarius: {
          state: 'idle',
          stateTimer: 0
        }
      },

      keep: {
        x: 0,
        hp: keepMaxHp,
        maxHp: keepMaxHp,
        fireTimer: 0,
        hitFlash: 0
      },

      rally: {
        activeTimer: 0,
        cooldown: 0
      },

      slots: createSlots(),
      enemies: [],
      arrows: [],
      boulders: [],
      enemyProjectiles: [],
      droppedCoins: [],
      particles: [],
      vfx: [],
      floatingTexts: [],

      waveQueue: wavePlan.queue,
      waveTotal: wavePlan.total,
      waveSides: wavePlan.sides,
      spawnTimer: 0,

      camera: {
        x: -CONFIG.WIDTH / 2,
        shake: 0
      },

      announcement: {
        text: phase === 'day' ? 'STAGE ' + stage.id + ': ' + stage.shortName : '',
        subtext: phase === 'day' ? 'DAY 1 - THREAT: ' + formatSideHint(wavePlan.sides) : '',
        timer: phase === 'day' ? 2.8 : 0,
        duration: 2.8
      },

      stars: createStars(38)
    };
  }

  return {
    loadMeta: loadMeta,
    saveMeta: saveMeta,
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    getDifficulty: getDifficulty,
    getHero: getHero,
    getStage: getStage,
    isStageUnlocked: isStageUnlocked,
    isStageCleared: isStageCleared,
    isHeroUnlocked: isHeroUnlocked,
    getHeroStars: getHeroStars,
    isEnemyDefeated: isEnemyDefeated,
    getEnemyKillCount: getEnemyKillCount,
    rollGachaHero: rollGachaHero,
    getCardStacks: getCardStacks,
    isBloodMoonDay: isBloodMoonDay,
    getDiscountedCost: getDiscountedCost,
    getWallMaxHp: getWallMaxHp,
    createState: createState,
    buildWavePlan: buildWavePlan,
    rollChaosMutator: rollChaosMutator,
    formatSideHint: formatSideHint,
    getSlotAction: getSlotAction,
    rollCardChoices: rollCardChoices
  };
})();
