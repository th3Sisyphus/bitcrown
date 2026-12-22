window.Bitcrown = window.Bitcrown || {};

Bitcrown.Game = (function () {
  var CONFIG = Bitcrown.CONFIG;
  var World = Bitcrown.World;

  function playSfx(key, volumeScale) {
    if (Bitcrown.Audio) {
      Bitcrown.Audio.play(key, volumeScale);
    }
  }

  function spawnVfx(state, type, x, y, opts) {
    if (Bitcrown.Vfx) {
      Bitcrown.Vfx.spawn(state, type, x, y, opts);
    }
  }

  function setAnnouncement(state, text, subtext, duration) {
    state.announcement.text = text;
    state.announcement.subtext = subtext || '';
    state.announcement.duration = duration || 2.4;
    state.announcement.timer = state.announcement.duration;
  }

  function persistMeta(state) {
    World.saveMeta({
      bestDay: state.bestDay,
      highScore: state.highScore,
      gems: state.gems,
      unlockedHeroes: state.unlockedHeroes,
      heroStars: state.heroStars,
      pityCount: state.pityCount,
      lastHeroId: World.isHeroUnlocked(state, state.heroId) ? state.heroId : 'squire',
      lastDifficultyId: state.difficultyId || 'normal',
      lastMode: state.mode || 'campaign',
      chaosClears: state.chaosClears || 0,
      unlockedStage: state.unlockedStage || 1,
      clearedStages: state.clearedStages || [],
      lastStageId: World.isStageUnlocked(state, state.stageId) ? state.stageId : 1,
      defeatedEnemies: state.defeatedEnemies || {}
    });
  }

  function recordProgress(state) {
    var changed = false;
    if (state.day > state.bestDay) {
      state.bestDay = state.day;
      changed = true;
    }
    if (state.score > state.highScore) {
      state.highScore = state.score;
      changed = true;
    }
    if (changed) {
      persistMeta(state);
    }
  }

  function awardGems(state, amount, x, y) {
    if (!amount || amount <= 0) {
      return;
    }
    state.gems += amount;
    state.runGemsEarned += amount;
    playSfx('gem_collect');
    if (x !== undefined && y !== undefined) {
      addFloatingText(state, x, y, '+' + amount + ' GEMS', '#64f4ff');
    }
    persistMeta(state);
  }

  function getStarMult(state, hero) {
    var stars = World.getHeroStars(state, hero.id);
    return 1 + 0.1 * Math.max(0, stars - 1);
  }

  function resetIntoState(target, fresh) {
    var keys = Object.keys(fresh);
    for (var i = 0; i < keys.length; i++) {
      target[keys[i]] = fresh[keys[i]];
    }
  }

  function startNewGame(state, difficultyId, heroId, stageId) {
    var diffId = difficultyId || state.difficultyId || 'normal';
    var chosenHero = heroId || state.heroId || 'squire';
    if (!World.isHeroUnlocked(state, chosenHero)) {
      chosenHero = 'squire';
    }
    var chosenStage = stageId || state.stageId || 1;
    if (!World.isStageUnlocked(state, chosenStage)) {
      chosenStage = 1;
    }
    var chosenMode = state.mode === 'chaos' ? 'chaos' : 'campaign';
    state.difficultyId = diffId;
    state.heroId = chosenHero;
    state.stageId = chosenStage;
    state.mode = chosenMode;
    persistMeta(state);
    var fresh = World.createState('day', diffId, chosenHero, chosenStage, chosenMode);
    resetIntoState(state, fresh);
  }

  function continueEndless(state) {
    if (state.phase !== 'victory') {
      return;
    }
    state.endless = true;
    state.day = World.getStage(state).days + 1;
    if (state.bossDefeatedLastNight) {
      openCardSelect(state, true, 'BOSS REWARD! PICK A CARD');
    } else {
      startDayPhase(state);
      setAnnouncement(state, 'ENDLESS DAY ' + state.day, 'SURVIVE AS LONG AS YOU CAN', 2.8);
    }
  }

  function spawnCoins(state, x, y, count, spreadVx, pickupDelay) {
    var spread = spreadVx || 48;
    var delay = pickupDelay !== undefined ? pickupDelay : 0.25;
    for (var i = 0; i < count; i++) {
      var dir = i % 2 === 0 ? 1 : -1;
      var jitter = (Math.random() - 0.5) * 26;
      state.droppedCoins.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y,
        vx: dir * (16 + Math.random() * spread * 0.6) + jitter,
        vy: -(55 + Math.random() * 45),
        pickupDelay: delay,
        life: CONFIG.COIN_LIFE,
        anim: Math.random() * 6
      });
    }
  }

  function spawnParticles(state, x, y, color, count, speed, gravity) {
    var spd = speed || 55;
    var grav = gravity !== undefined ? gravity : 160;
    for (var i = 0; i < count; i++) {
      var angle = Math.random() * Math.PI * 2;
      var mag = 12 + Math.random() * spd;
      state.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * mag,
        vy: Math.sin(angle) * mag - 24,
        gravity: grav,
        color: color,
        size: Math.random() < 0.35 ? 2 : 1,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7
      });
    }
  }

  function addFloatingText(state, x, y, text, color) {
    state.floatingTexts.push({
      x: x,
      y: y,
      vy: -18,
      text: text,
      color: color || '#ffffff',
      life: 1.0,
      maxLife: 1.0
    });
  }

  function findActiveSlot(state) {
    var best = null;
    var bestDist = CONFIG.KING.interactRadius;
    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      var dist = Math.abs(state.king.x - slot.x);
      if (dist <= bestDist) {
        var act = World.getSlotAction(slot, state);
        if (act.action !== 'none') {
          best = slot;
          bestDist = dist;
        }
      }
    }
    return best;
  }

  function handleSlotInteraction(state) {
    var slot = findActiveSlot(state);
    if (!slot) {
      return;
    }

    var spec = CONFIG.BUILDINGS[slot.type];
    var act = World.getSlotAction(slot, state);

    if (act.action === 'none') {
      return;
    }
    if (act.action === 'cooldown') {
      playSfx('ui_error');
      addFloatingText(state, slot.x, CONFIG.GROUND_Y - 36, 'REPAIR COOLDOWN', '#ff9f43');
      return;
    }
    if (!act.canAfford) {
      playSfx('ui_error');
      addFloatingText(state, slot.x, CONFIG.GROUND_Y - 34, 'NEED ' + act.cost + 'G', '#ff6b6b');
      return;
    }

    state.coins -= act.cost;

    if (act.action === 'build') {
      slot.built = true;
      slot.level = 1;
      slot.fireTimer = 0.25;
      slot.shotCount = 0;
      slot.repairCooldown = 0;
      slot.outOfCombatTimer = 0;
      if (slot.type === 'wall') {
        slot.maxHp = World.getWallMaxHp(1, state);
        slot.hp = slot.maxHp;
      } else if (slot.type === 'farm' && spec.buildInstantCoins > 0) {
        spawnCoins(state, slot.x, CONFIG.GROUND_Y - 12, spec.buildInstantCoins, 34, 0.2);
      }
      state.score += 25;
      playSfx('build');
      spawnParticles(state, slot.x, CONFIG.GROUND_Y - 10, '#e3c07b', 10, 50, 140);
      addFloatingText(
        state,
        slot.x,
        CONFIG.GROUND_Y - 36,
        slot.type === 'farm' ? 'FARM +' + spec.buildInstantCoins + 'G!' : spec.name + ' BUILT!',
        '#ffd24a'
      );
    } else if (act.action === 'repair') {
      var prevHp = slot.hp;
      slot.hp = Math.min(slot.maxHp, slot.hp + spec.repairAmount);
      slot.repairCooldown = spec.repairCooldown;
      var healed = slot.hp - prevHp;
      playSfx('wall_repair');
      spawnVfx(state, 'wind_spiral', slot.x, CONFIG.GROUND_Y - 4, { scale: 0.9 });
      spawnParticles(state, slot.x, CONFIG.GROUND_Y - 14, '#9de3ff', 8, 45, 130);
      addFloatingText(state, slot.x, CONFIG.GROUND_Y - 34, '+' + healed + ' HP', '#8ff073');
    } else if (act.action === 'upgrade') {
      slot.level += 1;
      if (slot.type === 'wall') {
        slot.maxHp = World.getWallMaxHp(slot.level, state);
        slot.hp = slot.maxHp;
        slot.repairCooldown = 0;
      }
      state.score += 40 * slot.level;
      playSfx(slot.type === 'wall' || slot.type === 'tower' ? 'upgrade_defense' : 'upgrade');
      spawnParticles(state, slot.x, CONFIG.GROUND_Y - 16, '#ffd24a', 14, 60, 140);
      addFloatingText(state, slot.x, CONFIG.GROUND_Y - 38, spec.name + ' LV' + slot.level + '!', '#ffe66d');
    }
  }

  function openCardSelect(state, guaranteeEpic, reason, guaranteeChaos) {
    var choices = World.rollCardChoices(state, guaranteeEpic, guaranteeChaos);
    if (choices.length === 0) {
      state.bossDefeatedLastNight = false;
      startDayPhase(state);
      return;
    }
    state.phase = 'card_select';
    state.cardChoices = choices;
    state.selectedCardIndex = 0;
    state.cardReason = reason || 'CHOOSE A ROYAL CARD';
  }

  function applyCard(state, card) {
    if (!card) {
      return;
    }
    var current = state.cards[card.id] || 0;
    state.cards[card.id] = current + 1;
    if (state.cardList.indexOf(card.id) === -1) {
      state.cardList.push(card.id);
    }

    if (card.id === 'thick_mortar') {
      for (var i = 0; i < state.slots.length; i++) {
        var slot = state.slots[i];
        if (slot.type === 'wall' && slot.built && slot.level > 0) {
          var prevMax = slot.maxHp;
          slot.maxHp = World.getWallMaxHp(slot.level, state);
          slot.hp = Math.min(slot.maxHp, slot.hp + Math.max(0, slot.maxHp - prevMax));
        }
      }
    } else if (card.id === 'glass_crown') {
      state.keep.maxHp = Math.max(40, Math.round(state.keep.maxHp * 0.65));
      state.keep.hp = Math.min(state.keep.hp, state.keep.maxHp);
    }

    state.cardChoices = [];
    state.bossDefeatedLastNight = false;
    playSfx('card_pick');
    spawnParticles(state, state.king.x, CONFIG.GROUND_Y - 18, '#ffe66d', 16, 65, 110);
    addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 30, card.name + '!', '#ffe66d');

    if (state.pendingDrafts && state.pendingDrafts > 0) {
      state.pendingDrafts -= 1;
      if (state.pendingDrafts === 1) {
        openCardSelect(state, false, 'CHAOS DRAFT 2/2 (EPIC/CURSED)', true);
        return;
      }
    }
    startDayPhase(state);
  }

  function startDuskPhase(state) {
    if (state.waveQueue.length === 0) {
      var diff = World.getDifficulty(state);
      var stage = World.getStage(state);
      var plan = World.buildWavePlan(state.day, diff, state.isBloodMoon, stage, state.mode, state.chaosMutator);
      state.waveQueue = plan.queue;
      state.waveTotal = plan.total;
      state.waveSides = plan.sides;
      state.bossType = plan.bossType;
      state.bossSide = plan.bossSide;
    }
    state.phase = 'dusk';
    state.phaseTimer = CONFIG.DUSK_DURATION;
    state.spawnTimer = 0;

    var title = state.bossType
      ? 'BOSS NIGHT!'
      : state.isBloodMoon
        ? 'BLOOD MOON!'
        : 'DUSK FALLS';
    var sub = state.bossType
      ? CONFIG.ENEMIES[state.bossType].name + ' (' + state.bossSide.toUpperCase() + ')'
      : 'ENEMIES ' + World.formatSideHint(state.waveSides);
    setAnnouncement(state, title, sub, 2.8);
    if (state.bossType) {
      playSfx('boss_spawn');
    } else if (state.isBloodMoon) {
      playSfx('blood_moon');
    } else {
      playSfx('dusk_horn');
    }
  }

  function startNightPhase(state) {
    state.phase = 'night';
    state.phaseTimer = 0;
    state.spawnTimer = 0;
    setAnnouncement(
      state,
      state.isBloodMoon ? 'BLOOD NIGHT ' + state.day : 'NIGHT ' + state.day,
      state.bossType ? 'SLAY THE BOSS!' : 'DEFEND THE KINGDOM!',
      2.2
    );
  }

  function startDawnPhase(state) {
    var diff = World.getDifficulty(state);
    state.phase = 'dawn';
    state.phaseTimer = CONFIG.DAWN_DURATION;
    state.score += 100 * state.day;

    var leftover = state.droppedCoins.length;
    if (leftover > 0) {
      state.coins += leftover;
      state.droppedCoins = [];
      playSfx('coin_collect');
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 28, '+' + leftover + 'G COLLECTED', '#ffe66d');
    }

    var hero = World.getHero(state);
    var healAmount = diff.keepDawnHeal
      + (hero.dawnKeepHealBonus || 0)
      + (World.getCardStacks(state, 'royal_guard') > 0 ? 20 : 0);
    if (healAmount > 0 && state.keep.hp < state.keep.maxHp) {
      var prevKeepHp = state.keep.hp;
      state.keep.hp = Math.min(state.keep.maxHp, state.keep.hp + healAmount);
      var healedKeep = state.keep.hp - prevKeepHp;
      if (healedKeep > 0) {
        addFloatingText(state, state.keep.x, CONFIG.GROUND_Y - 64, '+' + healedKeep + ' KEEP HP', '#8ff073');
      }
    }

    var baseBonus = CONFIG.SURVIVAL_BONUS_BASE + Math.floor(state.day / 2);
    var bonus = state.isBloodMoon ? baseBonus * 2 : baseBonus;
    if (state.mode === 'chaos' && state.chaosMutator && state.chaosMutator.id === 'sapper_frenzy') {
      bonus += 3;
    }
    var taxStacks = World.getCardStacks(state, 'golden_tax');
    if (taxStacks > 0) {
      var interest = Math.min(12 * taxStacks, Math.floor(state.coins * 0.15 * taxStacks));
      if (interest > 0) {
        bonus += interest;
        addFloatingText(state, state.keep.x, CONFIG.GROUND_Y - 88, '+' + interest + 'G TAX', '#ffe66d');
      }
    }
    spawnCoins(state, state.keep.x, CONFIG.GROUND_Y - 22, bonus, 45, 0.3);
    addFloatingText(
      state,
      state.keep.x,
      CONFIG.GROUND_Y - 52,
      state.isBloodMoon ? '2X +' + bonus + 'G BONUS' : '+' + bonus + 'G BONUS',
      '#ffd24a'
    );
    var dawnGems = CONFIG.GACHA.DAWN_GEMS[diff.id] || 15;
    awardGems(state, dawnGems, state.keep.x, CONFIG.GROUND_Y - 76);
    recordProgress(state);
    playSfx('dawn_chime');
    setAnnouncement(state, 'DAWN!', 'NIGHT ' + state.day + ' SURVIVED', 2.2);
  }

  function startDayPhase(state) {
    var diff = World.getDifficulty(state);
    var stage = World.getStage(state);
    if (state.mode === 'chaos' && state.day > 1) {
      state.chaosMutator = World.rollChaosMutator(state.chaosMutator ? state.chaosMutator.id : null);
    }
    var bloodMoon = World.isBloodMoonDay(state.day, diff, stage);
    var plan = World.buildWavePlan(state.day, diff, bloodMoon, stage, state.mode, state.chaosMutator);

    state.phase = 'day';
    state.isBloodMoon = bloodMoon;
    state.phaseTimer = diff.dayDuration;
    state.waveQueue = plan.queue;
    state.waveTotal = plan.total;
    state.waveSides = plan.sides;
    state.bossType = plan.bossType;
    state.bossSide = plan.bossSide;
    state.spawnTimer = 0;

    // Harvest farms (2x in Golden Storm mutator)
    var farmSpec = CONFIG.BUILDINGS.farm;
    var bonusYield = World.getCardStacks(state, 'golden_harvest') * 2;
    var farmMult = (state.mode === 'chaos' && state.chaosMutator && state.chaosMutator.id === 'golden_storm') ? 2 : 1;
    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      if (slot.built && slot.type === 'farm' && slot.level > 0) {
        var yieldCoins = (farmSpec.levels[slot.level - 1].coinsPerDay + bonusYield) * farmMult;
        spawnCoins(state, slot.x, CONFIG.GROUND_Y - 14, yieldCoins, 34, 0.2);
        addFloatingText(state, slot.x, CONFIG.GROUND_Y - 26, '+' + yieldCoins + 'G', '#ffe66d');
      }
    }

    var title = (state.endless ? 'ENDLESS DAY ' : (state.mode === 'chaos' ? 'CHAOS DAY ' : 'DAY ')) + state.day;
    var sub = (state.mode === 'chaos' && state.chaosMutator)
      ? state.chaosMutator.label + ': ' + state.chaosMutator.desc
      : plan.bossType
        ? 'BOSS TONIGHT: ' + plan.bossSide.toUpperCase()
        : bloodMoon
          ? 'BLOOD MOON TONIGHT!'
          : 'THREAT: ' + World.formatSideHint(plan.sides);
    setAnnouncement(state, title, sub, 3.0);
  }

  function triggerGameOver(state, reason) {
    state.phase = 'gameover';
    state.gameOverReason = reason;
    state.paused = false;
    playSfx('game_over');
    recordProgress(state);
    persistMeta(state);
  }

  function triggerVictory(state) {
    var isChaos = state.mode === 'chaos';
    var stage = World.getStage(state);
    var isFirstClear = !World.isStageCleared(state, stage.id);
    if (isFirstClear) {
      state.clearedStages.push(stage.id);
    }
    if (stage.id < CONFIG.STAGES.length && state.unlockedStage < stage.id + 1) {
      state.unlockedStage = stage.id + 1;
    }
    state.firstClearAwarded = isFirstClear;
    var gemReward = 0;
    if (isChaos) {
      var isFirstChaos = (state.chaosClears || 0) === 0;
      state.chaosClears = (state.chaosClears || 0) + 1;
      gemReward = CONFIG.CHAOS_CONFIG.clearGems + (isFirstChaos ? CONFIG.CHAOS_CONFIG.firstClearGems : 0);
      state.score += 900;
    } else {
      state.score += 500 + stage.id * 150;
      gemReward = (stage.clearGems || CONFIG.GACHA.VICTORY_GEMS) + (isFirstClear ? (stage.firstClearGems || 0) : 0);
    }
    state.phase = 'victory';
    state.paused = false;
    playSfx('victory');
    spawnVfx(state, 'gold_burst', 90, 56, { screen: true, scale: 1.2 });
    spawnVfx(state, 'gold_burst', 230, 56, { screen: true, scale: 1.2 });
    awardGems(state, gemReward, state.keep.x, CONFIG.GROUND_Y - 76);
    recordProgress(state);
    persistMeta(state);
  }

  function spawnEnemy(state, type, side, elite, overrideX) {
    var spec = CONFIG.ENEMIES[type];
    var diff = World.getDifficulty(state);
    var stage = World.getStage(state);
    var dayIdx = Math.max(0, state.day - 1);
    var scaleHp = 1 + dayIdx * CONFIG.WAVE_SCALE.hpPerDay;
    var scaleDmg = 1 + dayIdx * CONFIG.WAVE_SCALE.dmgPerDay;
    var isElite = Boolean(elite && !spec.boss);

    var mutId = (state.mode === 'chaos' && state.chaosMutator) ? state.chaosMutator.id : null;
    var mutHpMult = mutId === 'iron_skins' ? 1.25 : mutId === 'swift_horde' ? 0.85 : 1;
    var mutDmgMult = mutId === 'hyper_skill' ? 1.2 : 1;
    var hp = Math.round(
      spec.hp * scaleHp * diff.hpMult * (stage.hpMult || 1) * (isElite ? CONFIG.WAVE_SCALE.eliteHpMult : 1) * mutHpMult
    );
    var dmg = Math.round(
      spec.damage * scaleDmg * diff.dmgMult * (stage.dmgMult || 1) * (isElite ? CONFIG.WAVE_SCALE.eliteDmgMult : 1) * mutDmgMult
    );

    var speedMult = diff.speedMult * (mutId === 'swift_horde' ? 1.25 : 1);
    if (state.isBloodMoon) {
      speedMult *= CONFIG.WAVE_SCALE.bloodMoonSpeedMult;
    }
    var bloodPactStacks = World.getCardStacks(state, 'blood_pact');
    if (bloodPactStacks > 0) {
      speedMult *= 1 + 0.15 * bloodPactStacks;
    }

    var dir = side === 'left' ? 1 : -1;
    var x = overrideX !== undefined ? overrideX : (side === 'left' ? -CONFIG.SPAWN_X : CONFIG.SPAWN_X);
    var y = spec.flying ? CONFIG.GROUND_Y - spec.flyAltitude : CONFIG.GROUND_Y;

    var enemy = {
      type: type,
      name: spec.name,
      side: side,
      dir: dir,
      x: x,
      y: y,
      hp: hp,
      maxHp: hp,
      speed: spec.speed * speedMult,
      damage: dmg,
      attackInterval: spec.attackInterval,
      attackTimer: 0.2,
      drop: spec.drop + (isElite ? 1 : 0),
      score: Math.round(spec.score * (isElite ? 1.5 : 1)),
      width: spec.width,
      height: spec.height,
      radius: spec.radius,
      flying: Boolean(spec.flying),
      ranged: Boolean(spec.ranged),
      attackRange: spec.attackRange || 0,
      projType: spec.projType || null,
      projSpeed: spec.projSpeed || 115,
      burstCount: spec.burstCount || 1,
      ignoreWall: Boolean(spec.ignoreWall),
      arrowResist: spec.arrowResist || 0,
      sapper: Boolean(spec.sapper),
      boss: Boolean(spec.boss),
      elite: isElite,
      summonType: spec.summonType || 'goblin',
      summonSteps: spec.summonSteps ? spec.summonSteps.slice() : [],
      summonedIndex: 0,
      stunTimer: 0,
      slowTimer: 0,
      burnTimer: 0,
      burnTick: 0,
      hitFlash: 0,
      animTime: Math.random() * 2
    };
    state.enemies.push(enemy);
    if (enemy.boss) {
      playSfx('boss_spawn');
    }
    return enemy;
  }

  function applyDamageToEnemy(state, enemy, rawDamage, opts) {
    var idx = state.enemies.indexOf(enemy);
    if (idx === -1) {
      return false;
    }
    var o = opts || {};
    var dmg = rawDamage;
    if (o.isArrow && !o.ignoreResist && enemy.arrowResist > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 - enemy.arrowResist)));
    }

    enemy.hp -= dmg;
    enemy.hitFlash = 0.12;
    if (o.slow) {
      var slowDur = typeof o.slow === 'number' ? o.slow : 2.4;
      enemy.slowTimer = Math.max(enemy.slowTimer, slowDur);
    }
    if (o.burn) {
      enemy.burnTimer = Math.max(enemy.burnTimer, 3.0);
    }

    // Boss summons escorts at HP thresholds
    if (enemy.boss && enemy.hp > 0 && enemy.summonedIndex < enemy.summonSteps.length) {
      var threshold = enemy.summonSteps[enemy.summonedIndex];
      if (enemy.hp / enemy.maxHp <= threshold) {
        enemy.summonedIndex += 1;
        if (enemy.boss) {
          enemy.animState = 'summon';
          enemy.animStateTimer = enemy.type === 'necromancer' ? 0.60 : 0.50;
        }
        var count = CONFIG.ENEMIES[enemy.type].summonCount || 2;
        var sType = enemy.summonType || 'goblin';
        for (var s = 0; s < count; s++) {
          var offset = (s + 1) * 14 * (-enemy.dir);
          spawnEnemy(state, sType, enemy.side, false, enemy.x + offset);
        }
        state.camera.shake = Math.max(state.camera.shake, 3);
        addFloatingText(state, enemy.x, enemy.y - enemy.height - 10, 'SUMMON!', '#ff6b6b');
      }
    }

    if (enemy.hp <= 0) {
      var killIdx = state.enemies.indexOf(enemy);
      if (killIdx !== -1) {
        state.enemies.splice(killIdx, 1);
      }
      state.kills += 1;
      state.score += enemy.score;
      if (!state.defeatedEnemies) {
        state.defeatedEnemies = {};
      }
      var prevKills = state.defeatedEnemies[enemy.type] || 0;
      state.defeatedEnemies[enemy.type] = prevKills + 1;
      if (prevKills === 0) {
        persistMeta(state);
      }

      var drop = enemy.drop;
      var hero = World.getHero(state);
      if (hero.bonusDropChance > 0 && Math.random() < hero.bonusDropChance) {
        drop += 1;
      }
      var bountyStacks = World.getCardStacks(state, 'bounty_hunter');
      if (bountyStacks > 0 && Math.random() < Math.min(0.9, 0.3 * bountyStacks)) {
        drop += 1;
      }
      var pactStacks = World.getCardStacks(state, 'blood_pact');
      if (pactStacks > 0) {
        drop = Math.ceil(drop * (1 + 0.5 * pactStacks));
      }
      var kMutId = (state.mode === 'chaos' && state.chaosMutator) ? state.chaosMutator.id : null;
      if (kMutId === 'iron_skins') {
        drop += 1;
      } else if (kMutId === 'flying_swarm' && enemy.flying) {
        drop += 1;
      } else if (kMutId === 'golden_storm') {
        drop = Math.ceil(drop * 1.5);
      }

      spawnParticles(
        state,
        enemy.x,
        enemy.y - enemy.height * 0.5,
        enemy.boss ? '#ffd24a' : enemy.type === 'slime' ? '#6be86b' : enemy.type === 'bat' ? '#a569bd' : '#c7cfe8',
        enemy.boss ? 26 : 10,
        enemy.boss ? 90 : 65,
        150
      );
      spawnCoins(state, enemy.x, enemy.y - 6, drop, enemy.boss ? 70 : 40, 0.2);

      if (enemy.boss) {
        state.bossDefeatedLastNight = true;
        state.camera.shake = 5;
        spawnVfx(state, 'gold_burst', enemy.x, enemy.y - enemy.height * 0.5, { scale: 1.6 });
        addFloatingText(state, enemy.x, enemy.y - enemy.height - 12, 'BOSS SLAIN!', '#ffe66d');
        awardGems(state, CONFIG.GACHA.BOSS_GEMS, enemy.x, enemy.y - enemy.height - 22);
      }
      return true;
    }
    return false;
  }

  function getBlockingWall(state, side) {
    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      if (slot.type === 'wall' && slot.side === side && slot.built && slot.hp > 0) {
        return slot;
      }
    }
    return null;
  }

  function updateKing(state, input, dt) {
    var king = state.king;
    var hero = World.getHero(state);
    var move = 0;
    if (input.left) {
      move -= 1;
    }
    if (input.right) {
      move += 1;
    }

    if (move !== 0) {
      king.facing = move;
      king.animTime += dt * 7.5;
    } else {
      king.animTime = 0;
    }

    if (Math.abs(king.vx) > 0.5) {
      king.vx *= Math.pow(0.001, dt);
    } else {
      king.vx = 0;
    }

    king.x += (move * hero.speed + king.vx) * dt;
    var minX = CONFIG.WORLD_MIN_X + 24;
    var maxX = CONFIG.WORLD_MAX_X - 24;
    if (king.x < minX) {
      king.x = minX;
    } else if (king.x > maxX) {
      king.x = maxX;
    }

    if (king.hitCooldown > 0) {
      king.hitCooldown = Math.max(0, king.hitCooldown - dt);
    }
    if (king.hurtFlash > 0) {
      king.hurtFlash = Math.max(0, king.hurtFlash - dt);
    }

    // Hero personal auto-weapon (Ranger bow, Pyro fire staff, Valkyrie spear, Lord Shinobi Fire Breath / 4-Arm Slash)
    if (hero.id === 'lord_shinobi' && king.shinobi) {
      updateLordShinobiState(state, hero, dt);
    }
    if (king.animStateTimer > 0) {
      king.animStateTimer = Math.max(0, king.animStateTimer - dt);
      if (king.animStateTimer === 0) {
        king.animState = null;
      }
    }
    if (hero.id === 'solarius' && king.solarius && king.solarius.stateTimer > 0) {
      king.solarius.stateTimer = Math.max(0, king.solarius.stateTimer - dt);
      if (king.solarius.stateTimer === 0) {
        king.solarius.state = 'idle';
      }
    }

    if (hero.autoWeapon) {
      var w = hero.autoWeapon;
      if (king.bowTimer > 0) {
        king.bowTimer = Math.max(0, king.bowTimer - dt);
      }
      if (king.bowTimer <= 0 && state.enemies.length > 0) {
        var isTitan = hero.id === 'lord_shinobi' && king.shinobi && king.shinobi.titanTimer > 0;
        var aRange = isTitan ? 78 : w.range;
        var autoTarget = findNearestEnemy(state, king.x, aRange, 0, w.allowFlying);
        if (autoTarget) {
          king.bowTimer = isTitan ? 0.72 : w.interval;
          var keenMult = 1 + 0.2 * World.getCardStacks(state, 'keen_eye');
          var oilStacks = World.getCardStacks(state, 'blazing_oil');
          var starMult = getStarMult(state, hero);
          var glassMult = World.getCardStacks(state, 'glass_crown') > 0 ? 1.4 : 1;
          var wDmg = Math.round(w.damage * keenMult * starMult * glassMult);
          if (hero.id === 'lord_shinobi' && king.shinobi) {
            king.facing = autoTarget.x >= king.x ? 1 : -1;
            if (isTitan) {
              // 4-Arm Energy Slash AOE!
              king.shinobi.state = 'titan_atk';
              king.shinobi.stateTimer = 0.57;
              playSfx('hero_shinobi_titan_slash');
              state.camera.shake = Math.max(state.camera.shake, 1.8);
              spawnParticles(state, king.x + king.facing * 26, CONFIG.GROUND_Y - 14, '#4668ff', 10, 65, 90);
              var sDmg = Math.round(wDmg * 1.45);
              var tSnap = state.enemies.slice();
              for (var ti = 0; ti < tSnap.length; ti++) {
                var te = tSnap[ti];
                var tdx = (te.x - king.x) * king.facing;
                if (tdx >= -10 && tdx <= 78) {
                  applyDamageToEnemy(state, te, sDmg, { ignoreResist: true, burn: true });
                }
              }
            } else {
              // Normal Mode: Fire Breath projectile + animation
              if (king.shinobi.meteorStage === 0) {
                king.shinobi.state = 'fire';
                king.shinobi.stateTimer = 0.5;
              }
              fireArrowAt(state, king.x + king.facing * 6, CONFIG.GROUND_Y - 14, autoTarget, wDmg, w.speed, true, true, false, 'hero_shinobi_fire');
            }
          } else {
            var autoSfx = hero.id === 'ranger' ? 'hero_ranger_bow'
              : hero.id === 'pyromancer' ? 'hero_pyro_fire'
              : hero.id === 'frostblade' ? 'hero_frost_slash'
              : hero.id === 'valkyrie' ? 'hero_valkyrie_spear'
              : hero.id === 'solarius' ? 'hero_solarius_lance'
              : 'arrow_shoot';
            var projSpr = hero.id === 'solarius' ? 'solar_lance_proj'
              : hero.id === 'ranger' ? 'ranger_arrow'
              : hero.id === 'pyromancer' ? 'pyromancer_fireball'
              : hero.id === 'frostblade' ? 'frostblade_wave'
              : hero.id === 'valkyrie' ? 'valkyrie_spear_proj'
              : null;
            if (hero.id === 'solarius') {
              king.facing = autoTarget.x >= king.x ? 1 : -1;
              if (!king.solarius) king.solarius = { state: 'idle', stateTimer: 0 };
              if (king.solarius.state !== 'nova') {
                king.solarius.state = 'lance';
                king.solarius.stateTimer = 0.50;
              }
            } else if (hero.id === 'ranger' || hero.id === 'pyromancer' || hero.id === 'frostblade' || hero.id === 'valkyrie') {
              king.facing = autoTarget.x >= king.x ? 1 : -1;
              if (king.animState !== 'skill') {
                king.animState = 'attack';
                king.animStateDur = 0.45;
                king.animStateTimer = 0.45;
              }
            }
            fireArrowAt(state, king.x + (hero.id === 'solarius' ? king.facing * 8 : 0), CONFIG.GROUND_Y - (hero.id === 'solarius' ? 14 : 10), autoTarget, wDmg, w.speed, w.fire || oilStacks > 0, w.burn || oilStacks > 0, Boolean(w.slow), autoSfx, projSpr);
          }
        }
      }
    }

    if (input.interact) {
      handleSlotInteraction(state);
    }
  }

  function updateHeroSkill(state, input, dt) {
    if (state.rally.activeTimer > 0) {
      state.rally.activeTimer = Math.max(0, state.rally.activeTimer - dt);
    }
    if (state.rally.cooldown > 0) {
      state.rally.cooldown = Math.max(0, state.rally.cooldown - dt);
    }

    if (!input.rally || state.rally.cooldown > 0) {
      return;
    }

    var hero = World.getHero(state);
    var hornStacks = World.getCardStacks(state, 'war_horn');
    var starMult = getStarMult(state, hero);
    var powerMult = (1 + 0.25 * hornStacks) * starMult;
    var glassMult = World.getCardStacks(state, 'glass_crown') > 0 ? 1.4 : 1;
    var skillDmgMult = powerMult * glassMult;
    var cd = Math.max(6, hero.skillCooldown - 4 * hornStacks);
    if (state.mode === 'chaos' && state.chaosMutator && state.chaosMutator.id === 'hyper_skill') {
      cd = Math.max(4, Math.round(cd * 0.6));
    }
    state.rally.cooldown = cd;

    if (hero.id === 'squire') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.45; state.king.animStateTimer = 0.45;
      playSfx('hero_squire_shove');
      spawnParticles(state, state.king.x + state.king.facing * 8, CONFIG.GROUND_Y - 8, '#e6e2d3', 6, 40, 120);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 24, 'SHOVE!', '#e6e2d3');
      var shDmg = Math.round(12 * skillDmgMult);
      var shSnap = state.enemies.slice();
      for (var sq = 0; sq < shSnap.length; sq++) {
        var se = shSnap[sq];
        if (!se.flying && Math.abs(se.x - state.king.x) <= 32) {
          se.x += (se.x >= state.king.x ? 1 : -1) * 18;
          applyDamageToEnemy(state, se, shDmg, { ignoreResist: true });
        }
      }
    } else if (hero.id === 'king') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.60; state.king.animStateTimer = 0.60;
      playSfx('hero_king_rally');
      spawnVfx(state, 'gold_burst', state.king.x, CONFIG.GROUND_Y - 14, { scale: 1.3 });
      state.rally.activeTimer = Math.round(hero.skillDuration * powerMult * 10) / 10;
      state.camera.shake = Math.max(state.camera.shake, 1.5);
      spawnParticles(state, state.king.x, CONFIG.GROUND_Y - 14, '#ffe66d', 12, 60, 120);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 26, 'ROYAL RALLY!', '#ffe66d');
      for (var i = 0; i < state.slots.length; i++) {
        var slot = state.slots[i];
        if (slot.built && (slot.type === 'tower' || slot.type === 'catapult')) {
          spawnParticles(state, slot.x, CONFIG.GROUND_Y - 30, '#ffe66d', 6, 40, 90);
        }
      }
    } else if (hero.id === 'warden') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.60; state.king.animStateTimer = 0.60;
      playSfx('hero_warden_aegis');
      spawnVfx(state, 'frost_shatter', state.king.x, CONFIG.GROUND_Y - 10, { scale: 1.5 });
      state.camera.shake = Math.max(state.camera.shake, 3.2);
      spawnParticles(state, state.king.x, CONFIG.GROUND_Y - 8, '#9db4ff', 18, 75, 130);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 26, 'AEGIS SLAM!', '#9db4ff');

      var slamDmg = Math.round(35 * skillDmgMult);
      var stunDur = 1.8 * (1 + 0.25 * hornStacks);
      var snap = state.enemies.slice();
      for (var j = 0; j < snap.length; j++) {
        var e = snap[j];
        if (!e.flying && Math.abs(e.x - state.king.x) <= 55) {
          var push = e.x >= state.king.x ? 1 : -1;
          e.x += push * 38;
          e.stunTimer = Math.max(e.stunTimer || 0, stunDur);
          applyDamageToEnemy(state, e, slamDmg, { ignoreResist: true });
        }
      }

      var nearestWall = null;
      var bestDist = 90;
      for (var wIdx = 0; wIdx < state.slots.length; wIdx++) {
        var ws = state.slots[wIdx];
        if (ws.type === 'wall' && ws.built && ws.hp < ws.maxHp) {
          var dist = Math.abs(ws.x - state.king.x);
          if (dist <= bestDist) {
            bestDist = dist;
            nearestWall = ws;
          }
        }
      }
      if (nearestWall) {
        var heal = Math.round(40 * powerMult);
        nearestWall.hp = Math.min(nearestWall.maxHp, nearestWall.hp + heal);
        spawnParticles(state, nearestWall.x, CONFIG.GROUND_Y - 16, '#8ff073', 8, 40, 110);
        addFloatingText(state, nearestWall.x, CONFIG.GROUND_Y - 36, '+' + heal + ' HP', '#8ff073');
      }
    } else if (hero.id === 'alchemist') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.55; state.king.animStateTimer = 0.55;
      playSfx('hero_alchemist_bomb');
      var bx = state.king.x + state.king.facing * 56;
      spawnVfx(state, 'alchemist_bomb_hit', bx, CONFIG.GROUND_Y - 6, { scale: 1.0 });
      state.camera.shake = Math.max(state.camera.shake, 2.4);
      spawnParticles(state, bx, CONFIG.GROUND_Y - 10, '#43f07a', 14, 65, 130);
      spawnParticles(state, bx, CONFIG.GROUND_Y - 12, '#ffe66d', 10, 50, 110);
      addFloatingText(state, bx, CONFIG.GROUND_Y - 26, 'GOLD BOMB!', '#43f07a');
      var bombDmg = Math.round(45 * skillDmgMult);
      var bSnap = state.enemies.slice();
      for (var bi = 0; bi < bSnap.length; bi++) {
        var be = bSnap[bi];
        if (!be.flying && Math.abs(be.x - bx) <= 42) {
          applyDamageToEnemy(state, be, bombDmg, { ignoreResist: true, burn: true });
        }
      }
      spawnCoins(state, bx, CONFIG.GROUND_Y - 10, 2, 42, 0.25);
    } else if (hero.id === 'ranger') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.55; state.king.animStateTimer = 0.55;
      playSfx('hero_ranger_arrows');
      state.camera.shake = Math.max(state.camera.shake, 2.0);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 26, 'ARROW RAIN!', '#ff9f43');
      var rKeen = 1 + 0.2 * World.getCardStacks(state, 'keen_eye');
      var arrowDmg = Math.round(18 * skillDmgMult * rKeen);
      var dir = state.king.facing;
      for (var a = 0; a < 8; a++) {
        var targetX = state.king.x + dir * (40 + a * 8.5);
        state.arrows.push({
          x: targetX - dir * 10,
          y: 18 + (a % 3) * 8,
          vx: dir * 24,
          vy: 165,
          gravity: 110,
          damage: arrowDmg,
          fireArrow: true,
          burn: true,
          projSprite: 'ranger_arrow_fire',
          life: 1.5
        });
      }
    } else if (hero.id === 'pyromancer') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.60; state.king.animStateTimer = 0.60;
      playSfx('hero_pyro_meteor');
      var mx = state.king.x + state.king.facing * 72;
      spawnVfx(state, 'pyromancer_explosion', mx, CONFIG.GROUND_Y - 6, { scale: 1.1 });
      state.camera.shake = Math.max(state.camera.shake, 2.8);
      addFloatingText(state, mx, CONFIG.GROUND_Y - 40, 'METEOR!', '#ff9f43');
      state.boulders.push({
        x: mx - state.king.facing * 18,
        y: 12,
        vx: state.king.facing * 40,
        vy: 170,
        gravity: 160,
        damage: Math.round(75 * skillDmgMult),
        splashRadius: 52,
        slow: false,
        fire: true,
        life: 1.6
      });
    } else if (hero.id === 'valkyrie') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.60; state.king.animStateTimer = 0.60;
      playSfx('hero_valkyrie_smite');
      spawnVfx(state, 'valkyrie_lightning', state.king.x, CONFIG.GROUND_Y, { scale: 1.1 });
      state.camera.shake = Math.max(state.camera.shake, 3.0);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 28, 'SMITE!', '#ffe66d');
      var smiteDmg = Math.round(55 * skillDmgMult);
      var candidates = state.enemies.filter(function (en) {
        return Math.abs(en.x - state.king.x) <= 170;
      });
      candidates.sort(function (a1, a2) {
        return Math.abs(a1.x - state.king.x) - Math.abs(a2.x - state.king.x);
      });
      var strikes = Math.min(4, candidates.length);
      for (var vi = 0; vi < strikes; vi++) {
        var ve = candidates[vi];
        ve.stunTimer = Math.max(ve.stunTimer || 0, 1.5);
        spawnParticles(state, ve.x, ve.y - 10, '#ffe66d', 12, 65, 100);
        spawnVfx(state, 'arcane_pillar', ve.x, ve.y, { scale: 1.1 });
        spawnParticles(state, ve.x, ve.y - 24, '#80f5ff', 6, 30, 80);
        applyDamageToEnemy(state, ve, smiteDmg, { ignoreResist: true });
      }
      if (state.keep.hp < state.keep.maxHp) {
        var prevK = state.keep.hp;
        state.keep.hp = Math.min(state.keep.maxHp, state.keep.hp + 15);
        var kh = state.keep.hp - prevK;
        if (kh > 0) {
          addFloatingText(state, state.keep.x, CONFIG.GROUND_Y - 64, '+' + kh + ' KEEP HP', '#8ff073');
        }
      }
    } else if (hero.id === 'frostblade') {
      state.king.animState = 'skill'; state.king.animStateDur = 0.60; state.king.animStateTimer = 0.60;
      playSfx('hero_frost_blizzard');
      spawnVfx(state, 'frostblade_shatter', state.king.x + state.king.facing * 40, CONFIG.GROUND_Y - 12, { scale: 1.1 });
      state.camera.shake = Math.max(state.camera.shake, 2.5);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 28, 'BLIZZARD!', '#70d6ff');
      var blizzDmg = Math.round(40 * skillDmgMult);
      var fSnap = state.enemies.slice();
      for (var fi = 0; fi < fSnap.length; fi++) {
        var fe = fSnap[fi];
        if (Math.abs(fe.x - state.king.x) <= 110) {
          fe.stunTimer = Math.max(fe.stunTimer || 0, 2.2);
          fe.slowTimer = Math.max(fe.slowTimer || 0, 4.0);
          spawnVfx(state, 'frost_shatter', fe.x, fe.y - 8, { scale: 0.9 });
          applyDamageToEnemy(state, fe, blizzDmg, { ignoreResist: true, slow: true });
        }
      }
    } else if (hero.id === 'solarius') {
      playSfx('hero_solarius_nova');
      if (!state.king.solarius) state.king.solarius = { state: 'idle', stateTimer: 0 };
      state.king.solarius.state = 'nova';
      state.king.solarius.stateTimer = 0.67;
      spawnVfx(state, 'gold_burst', state.king.x, CONFIG.GROUND_Y - 16, { scale: 1.7 });
      state.camera.shake = Math.max(state.camera.shake, 3.8);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 30, 'SOLAR NOVA!', '#ff2e93');
      var novaDmg = Math.round(85 * skillDmgMult);
      var nTargets = state.enemies.filter(function (en) {
        return Math.abs(en.x - state.king.x) <= 220;
      });
      nTargets.sort(function (a1, a2) {
        return Math.abs(a1.x - state.king.x) - Math.abs(a2.x - state.king.x);
      });
      var nCount = Math.min(5, nTargets.length);
      for (var si = 0; si < nCount; si++) {
        var solE = nTargets[si];
        solE.stunTimer = Math.max(solE.stunTimer || 0, 2.0);
        spawnVfx(state, 'solar_nova_pillar', solE.x, solE.y, { scale: 1.0 });
        applyDamageToEnemy(state, solE, novaDmg, { ignoreResist: true, burn: true });
      }
      if (state.keep.hp < state.keep.maxHp) {
        state.keep.hp = Math.min(state.keep.maxHp, state.keep.hp + 25);
        addFloatingText(state, state.keep.x, CONFIG.GROUND_Y - 64, '+25 KEEP HP', '#8ff073');
      }
      for (var sw = 0; sw < state.slots.length; sw++) {
        var sWall = state.slots[sw];
        if (sWall.type === 'wall' && sWall.built && sWall.hp < sWall.maxHp) {
          sWall.hp = Math.min(sWall.maxHp, sWall.hp + 35);
          addFloatingText(state, sWall.x, CONFIG.GROUND_Y - 34, '+35 HP', '#8ff073');
        }
      }
    } else if (hero.id === 'lord_shinobi') {
      if (!state.king.shinobi) {
        state.king.shinobi = {
          titanTimer: 0, state: 'idle', stateTimer: 0,
          meteorStage: 0, meteorTimer: 0, meteorX: 0, meteorFacing: 1,
          burnZoneTimer: 0, burnZoneX: 0, burnZoneTick: 0, powerMult: 1
        };
      }
      var sh = state.king.shinobi;
      sh.meteorStage = 1; // 1=q_cast -> 2=drop1 -> 3=drop2 -> 4=impact+transform
      sh.meteorTimer = 0.50;
      sh.meteorFacing = state.king.facing;
      sh.meteorX = state.king.x + state.king.facing * 64;
      sh.state = 'q_cast';
      sh.stateTimer = 0.50;
      sh.powerMult = skillDmgMult;
      state.rally.activeTimer = Math.round(hero.skillDuration * 10) / 10;
      playSfx('hero_shinobi_q_cast');
      spawnParticles(state, state.king.x, CONFIG.GROUND_Y - 12, '#4668ff', 14, 60, 80);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 34, 'TWIN METEOR!', '#ff4d2e');
      state.camera.shake = Math.max(state.camera.shake, 2.6);
    }
  }

  function updateLordShinobiState(state, hero, dt) {
    var king = state.king;
    var sh = king.shinobi;
    if (!sh) {
      return;
    }
    if (sh.stateTimer > 0) {
      sh.stateTimer = Math.max(0, sh.stateTimer - dt);
      if (sh.stateTimer === 0 && sh.meteorStage === 0) {
        sh.state = 'idle';
      }
    }
    if (sh.titanTimer > 0) {
      sh.titanTimer = Math.max(0, sh.titanTimer - dt);
      if (sh.titanTimer === 0) {
        addFloatingText(state, king.x, CONFIG.GROUND_Y - 30, 'AURA FADED', '#b8dcff');
      }
    }

    // Ongoing AOE Burn crater damage from Twin Meteor impact
    if (sh.burnZoneTimer > 0) {
      sh.burnZoneTimer = Math.max(0, sh.burnZoneTimer - dt);
      sh.burnZoneTick += dt;
      if (sh.burnZoneTick >= 0.75) {
        sh.burnZoneTick = 0;
        var bDmg = Math.round(12 * (sh.powerMult || 1));
        var bSnap = state.enemies.slice();
        for (var bi = 0; bi < bSnap.length; bi++) {
          var be = bSnap[bi];
          if (Math.abs(be.x - sh.burnZoneX) <= 58) {
            applyDamageToEnemy(state, be, bDmg, { ignoreResist: true, burn: true });
          }
        }
        spawnParticles(state, sh.burnZoneX + (Math.random() - 0.5) * 44, CONFIG.GROUND_Y - 3, '#ff9a1f', 4, 28, 70);
      }
    }

    // Twin Meteor Q sequence progression
    if (sh.meteorStage > 0) {
      sh.meteorTimer = Math.max(0, sh.meteorTimer - dt);
      if (sh.meteorTimer <= 0) {
        if (sh.meteorStage === 1) {
          // Stage 2: Meteor 1 dropping!
          sh.meteorStage = 2;
          sh.meteorTimer = 0.58;
          playSfx('catapult_launch');
          addFloatingText(state, sh.meteorX, CONFIG.GROUND_Y - 48, 'METEOR I!', '#ff9a1f');
        } else if (sh.meteorStage === 2) {
          // Meteor 1 impact -> start Stage 3: Meteor 2 dropping!
          playSfx('boulder_impact');
          spawnVfx(state, 'fire_burst', sh.meteorX, CONFIG.GROUND_Y - 6, { scale: 1.6 });
          spawnParticles(state, sh.meteorX, CONFIG.GROUND_Y - 4, '#ff6a1a', 16, 80, 150);
          state.camera.shake = Math.max(state.camera.shake, 4.0);
          var m1Dmg = Math.round(65 * (sh.powerMult || 1));
          var snap1 = state.enemies.slice();
          for (var i1 = 0; i1 < snap1.length; i1++) {
            var e1 = snap1[i1];
            if (Math.abs(e1.x - sh.meteorX) <= 60) {
              applyDamageToEnemy(state, e1, m1Dmg, { ignoreResist: true, burn: true });
            }
          }
          sh.meteorStage = 3;
          sh.meteorTimer = 0.58;
          addFloatingText(state, sh.meteorX, CONFIG.GROUND_Y - 56, 'METEOR II!', '#fff275');
        } else if (sh.meteorStage === 3) {
          // Meteor 2 collision -> HUGE AOE + Burn Zone + Transform into Titan's Aura!
          playSfx('hero_shinobi_meteor_drop');
          playSfx('hero_shinobi_titan_transform');
          spawnVfx(state, 'flame_pillar', sh.meteorX, CONFIG.GROUND_Y, { scale: 2.0 });
          spawnVfx(state, 'fire_burst', sh.meteorX, CONFIG.GROUND_Y - 12, { scale: 2.2 });
          spawnParticles(state, sh.meteorX, CONFIG.GROUND_Y - 8, '#fff275', 24, 100, 140);
          spawnParticles(state, sh.meteorX, CONFIG.GROUND_Y - 6, '#e6481e', 18, 90, 160);
          state.camera.shake = Math.max(state.camera.shake, 6.0);
          var m2Dmg = Math.round(95 * (sh.powerMult || 1));
          var snap2 = state.enemies.slice();
          for (var i2 = 0; i2 < snap2.length; i2++) {
            var e2 = snap2[i2];
            if (Math.abs(e2.x - sh.meteorX) <= 78) {
              e2.stunTimer = Math.max(e2.stunTimer || 0, 2.0);
              applyDamageToEnemy(state, e2, m2Dmg, { ignoreResist: true, burn: true });
            }
          }
          sh.burnZoneX = sh.meteorX;
          sh.burnZoneTimer = 5.0;
          sh.burnZoneTick = 0;
          sh.meteorStage = 4;
          sh.meteorTimer = 0.83; // 10-frame impact_burn animation
          // Transform into Titan's Aura Form!
          sh.titanTimer = hero.skillDuration || 12;
          sh.state = 'transform';
          sh.stateTimer = 0.67;
          spawnParticles(state, king.x, CONFIG.GROUND_Y - 16, '#4668ff', 22, 80, 90);
          addFloatingText(state, king.x, CONFIG.GROUND_Y - 38, "TITAN'S AURA!", '#4668ff');
        } else if (sh.meteorStage === 4) {
          sh.meteorStage = 0;
        }
      }
    }
  }

  function fireArrowAt(state, startX, startY, target, damage, arrowSpeed, fireArrow, burn, slow, sfxKey, projSprite) {
    var gravity = 240;
    var targetX = target.x + target.dir * 3;
    var targetY = target.y - target.height * 0.5;
    var dx = targetX - startX;
    var dy = targetY - startY;
    var flightTime = Math.max(0.16, Math.abs(dx) / arrowSpeed);
    var vx = dx / flightTime;
    var vy = (dy - 0.5 * gravity * flightTime * flightTime) / flightTime;

    state.arrows.push({
      x: startX,
      y: startY,
      vx: vx,
      vy: vy,
      gravity: gravity,
      damage: damage,
      fireArrow: Boolean(fireArrow),
      burn: Boolean(burn),
      slow: typeof slow === 'number' ? slow : (slow ? 2.4 : 0),
      projSprite: projSprite || null,
      life: flightTime + 0.65
    });
    playSfx(sfxKey || 'arrow_shoot');
  }

  function fireBoulderAt(state, startX, startY, target, damage, splashRadius, speed, slow, fire) {
    var gravity = 220;
    var targetX = target.x + target.dir * 8;
    var targetY = CONFIG.GROUND_Y - 4;
    var dx = targetX - startX;
    var dy = targetY - startY;
    var flightTime = Math.max(0.35, Math.abs(dx) / speed);
    var vx = dx / flightTime;
    var vy = (dy - 0.5 * gravity * flightTime * flightTime) / flightTime;

    state.boulders.push({
      x: startX,
      y: startY,
      vx: vx,
      vy: vy,
      gravity: gravity,
      damage: damage,
      splashRadius: splashRadius,
      slow: Boolean(slow),
      fire: Boolean(fire),
      life: flightTime + 0.8
    });
    playSfx('catapult_launch');
  }

  function findNearestEnemy(state, originX, maxRange, minRange, allowFlying) {
    var target = null;
    var bestDist = maxRange;
    var minR = minRange || 0;
    for (var j = 0; j < state.enemies.length; j++) {
      var enemy = state.enemies[j];
      if (!allowFlying && enemy.flying) {
        continue;
      }
      var dist = Math.abs(enemy.x - originX);
      if (dist >= minR && dist <= bestDist) {
        bestDist = dist;
        target = enemy;
      }
    }
    return target;
  }

  function updateStructures(state, dt) {
    var towerSpec = CONFIG.BUILDINGS.tower;
    var catSpec = CONFIG.BUILDINGS.catapult;
    var keepSpec = CONFIG.KEEP;
    var hero = World.getHero(state);
    var baseSpeedMult = (hero.id === 'king' && state.rally.activeTimer > 0) ? CONFIG.RALLY.speedMultiplier : 1;
    var keenMult = 1 + 0.2 * World.getCardStacks(state, 'keen_eye');
    var oilStacks = World.getCardStacks(state, 'blazing_oil');
    var frostStacks = World.getCardStacks(state, 'frost_arrows');
    var frostArrows = frostStacks > 0 ? (2.4 + (frostStacks - 1) * 1.4) : 0;
    var arcaneSurge = World.getCardStacks(state, 'arcane_surge') > 0;
    var glassMult = World.getCardStacks(state, 'glass_crown') > 0 ? 1.4 : 1;
    var heavyMult = (1 + 0.25 * World.getCardStacks(state, 'heavy_boulders')) * glassMult;
    var twinVolley = World.getCardStacks(state, 'twin_volley') > 0;
    var royalGuard = World.getCardStacks(state, 'royal_guard') > 0;
    var regenStacks = World.getCardStacks(state, 'masonry_regen');

    function speedMultAt(worldX) {
      var m = baseSpeedMult;
      if (hero.inspireRadius > 0 && Math.abs(state.king.x - worldX) <= hero.inspireRadius) {
        m *= hero.inspireMult;
      }
      return m;
    }

    // Keep emergency auto-archer
    if (state.keep.fireTimer > 0) {
      state.keep.fireTimer -= dt * speedMultAt(state.keep.x);
    }
    var keepTarget = findNearestEnemy(state, state.keep.x, keepSpec.range, 0, true);
    if (keepTarget && state.keep.fireTimer <= 0) {
      state.keep.fireTimer = keepSpec.fireInterval;
      var kDmg = Math.round(keepSpec.damage * keenMult * glassMult);
      fireArrowAt(state, state.keep.x, CONFIG.GROUND_Y - 44, keepTarget, kDmg, keepSpec.arrowSpeed, oilStacks > 0, oilStacks > 0, frostArrows);
      if (royalGuard) {
        fireArrowAt(state, state.keep.x + 6, CONFIG.GROUND_Y - 47, keepTarget, kDmg, keepSpec.arrowSpeed + 12, oilStacks > 0, oilStacks > 0, frostArrows);
      }
    }

    for (var i = 0; i < state.slots.length; i++) {
      var slot = state.slots[i];
      if (slot.hitFlash > 0) {
        slot.hitFlash = Math.max(0, slot.hitFlash - dt);
      }
      if (slot.repairCooldown > 0) {
        slot.repairCooldown = Math.max(0, slot.repairCooldown - dt);
      }

      if (!slot.built || slot.level <= 0) {
        continue;
      }

      if (slot.type === 'wall') {
        slot.outOfCombatTimer += dt;
        if (regenStacks > 0 && slot.outOfCombatTimer >= 4 && slot.hp < slot.maxHp) {
          slot.hp = Math.min(slot.maxHp, slot.hp + 3 * regenStacks * dt);
        }
        continue;
      }

      if (slot.type === 'tower') {
        var lvlSpec = towerSpec.levels[slot.level - 1];
        if (slot.fireTimer > 0) {
          slot.fireTimer -= dt * speedMultAt(slot.x);
        }

        var target = findNearestEnemy(state, slot.x, towerSpec.range, 0, true);
        if (target && slot.fireTimer <= 0) {
          slot.fireTimer = lvlSpec.fireInterval;
          slot.shotCount += 1;
          var isFire = lvlSpec.fireArrow || oilStacks > 0;
          var hasBurn = lvlSpec.burn || oilStacks > 0;
          var shotDmg = Math.round(lvlSpec.damage * keenMult * glassMult);
          var startY = CONFIG.GROUND_Y - (slot.level >= 4 ? 41 : slot.level >= 2 ? 38 : 34);

          fireArrowAt(state, slot.x, startY, target, shotDmg, towerSpec.arrowSpeed, isFire, hasBurn, frostArrows);
          if (lvlSpec.doubleShot) {
            fireArrowAt(state, slot.x + 4, startY - 3, target, shotDmg, towerSpec.arrowSpeed + 10, isFire, hasBurn, frostArrows);
          }
          if (twinVolley && slot.shotCount % 3 === 0) {
            fireArrowAt(state, slot.x - 4, startY - 2, target, shotDmg, towerSpec.arrowSpeed + 16, isFire, hasBurn, frostArrows);
          }
          if (arcaneSurge && slot.shotCount % 5 === 0) {
            var aSnap = state.enemies.filter(function (en) {
              return Math.abs(en.x - slot.x) <= towerSpec.range + 20;
            });
            for (var ai = 0; ai < Math.min(2, aSnap.length); ai++) {
              spawnVfx(state, 'arcane_pillar', aSnap[ai].x, aSnap[ai].y, { scale: 0.75 });
              applyDamageToEnemy(state, aSnap[ai], Math.round(24 * glassMult), { ignoreResist: true });
            }
          }
        }
      } else if (slot.type === 'catapult') {
        var cSpec = catSpec.levels[slot.level - 1];
        if (slot.fireTimer > 0) {
          slot.fireTimer -= dt * speedMultAt(slot.x);
        }

        var cTarget = findNearestEnemy(state, slot.x, catSpec.range, catSpec.minRange, false);
        if (cTarget && slot.fireTimer <= 0) {
          slot.fireTimer = cSpec.fireInterval;
          fireBoulderAt(
            state,
            slot.x,
            CONFIG.GROUND_Y - 18,
            cTarget,
            Math.round(cSpec.damage * heavyMult),
            Math.round(cSpec.splashRadius * heavyMult),
            catSpec.boulderSpeed,
            cSpec.slow,
            cSpec.fire || oilStacks > 0
          );
        }
      }
    }
  }

  function updateArrows(state, dt) {
    for (var i = state.arrows.length - 1; i >= 0; i--) {
      var arrow = state.arrows[i];
      arrow.vy += arrow.gravity * dt;
      arrow.x += arrow.vx * dt;
      arrow.y += arrow.vy * dt;
      arrow.life -= dt;

      var hit = false;
      for (var j = state.enemies.length - 1; j >= 0; j--) {
        var enemy = state.enemies[j];
        var hitX = Math.abs(arrow.x - enemy.x) <= enemy.radius + 3;
        var hitY = arrow.y >= enemy.y - enemy.height - 4 && arrow.y <= enemy.y + 3;
        if (hitX && hitY) {
          hit = true;
          var impactX = arrow.x;
          if (arrow.projSprite === 'solar_lance_proj') {
            spawnVfx(state, 'solar_hit_spark', arrow.x, arrow.y, { scale: 0.9 });
          }
          spawnParticles(
            state,
            arrow.x,
            arrow.y,
            arrow.fireArrow ? '#ff9f43' : '#e8f5e9',
            arrow.fireArrow ? 7 : 4,
            45,
            120
          );

          applyDamageToEnemy(state, enemy, arrow.damage, {
            isArrow: true,
            ignoreResist: arrow.fireArrow,
            burn: arrow.burn,
            slow: arrow.slow
          });

          if (arrow.fireArrow) {
            var splashCopy = state.enemies.slice();
            for (var k = 0; k < splashCopy.length; k++) {
              var other = splashCopy[k];
              if (other === enemy || other.flying) {
                continue;
              }
              if (Math.abs(other.x - impactX) <= 16) {
                applyDamageToEnemy(state, other, 6, {
                  isArrow: false,
                  ignoreResist: true,
                  burn: arrow.burn
                });
              }
            }
          }
          break;
        }
      }

      if (hit || arrow.y >= CONFIG.GROUND_Y + 1 || arrow.life <= 0) {
        if (!hit && arrow.y >= CONFIG.GROUND_Y) {
          spawnParticles(state, arrow.x, CONFIG.GROUND_Y, '#b8a07a', 2, 25, 120);
        }
        state.arrows.splice(i, 1);
      }
    }
  }

  function explodeBoulder(state, boulder) {
    playSfx('boulder_impact');
    spawnVfx(state, boulder.fire ? 'boulder_impact' : (boulder.slow ? 'frost_shatter' : 'boulder_impact'), boulder.x, CONFIG.GROUND_Y - 4, { scale: boulder.fire ? 1.1 : 0.85 });
    spawnParticles(state, boulder.x, CONFIG.GROUND_Y - 4, boulder.fire ? '#ff9f43' : '#b2bec3', 14, 75, 160);
    if (boulder.fire) {
      spawnParticles(state, boulder.x, CONFIG.GROUND_Y - 6, '#ffe66d', 8, 55, 110);
    }
    state.camera.shake = Math.max(state.camera.shake, 2.4);

    var snapshot = state.enemies.slice();
    for (var i = 0; i < snapshot.length; i++) {
      var enemy = snapshot[i];
      if (enemy.flying) {
        continue;
      }
      if (Math.abs(enemy.x - boulder.x) <= boulder.splashRadius + enemy.radius) {
        applyDamageToEnemy(state, enemy, boulder.damage, {
          isArrow: false,
          ignoreResist: true,
          slow: boulder.slow,
          burn: boulder.fire
        });
      }
    }
  }

  function updateBoulders(state, dt) {
    for (var i = state.boulders.length - 1; i >= 0; i--) {
      var b = state.boulders[i];
      b.vy += b.gravity * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;

      var impacted = false;
      for (var j = 0; j < state.enemies.length; j++) {
        var e = state.enemies[j];
        if (e.flying) {
          continue;
        }
        if (Math.abs(b.x - e.x) <= e.radius + 4 && b.y >= e.y - e.height - 2) {
          impacted = true;
          break;
        }
      }

      if (impacted || b.y >= CONFIG.GROUND_Y || b.life <= 0) {
        explodeBoulder(state, b);
        state.boulders.splice(i, 1);
      }
    }
  }

  function damageWall(state, wall, amount, isBlast) {
    var wallSpec = CONFIG.BUILDINGS.wall.levels[wall.level - 1];
    var finalDmg = isBlast ? Math.round(amount * (1 - wallSpec.blastResist)) : amount;
    wall.hp -= finalDmg;
    wall.hitFlash = 0.14;
    wall.outOfCombatTimer = 0;
    state.camera.shake = Math.max(state.camera.shake, isBlast ? 3.5 : 1.8);
    spawnParticles(state, wall.x, CONFIG.GROUND_Y - 12, isBlast ? '#ff9f43' : '#a87444', isBlast ? 14 : 5, 55, 150);

    if (wall.hp <= 0) {
      wall.hp = 0;
      wall.maxHp = 0;
      wall.level = 0;
      wall.built = false;
      wall.repairCooldown = 0;
      playSfx('wall_breach');
      spawnParticles(state, wall.x, CONFIG.GROUND_Y - 14, '#c48d56', 16, 70, 170);
      addFloatingText(state, wall.x, CONFIG.GROUND_Y - 34, 'WALL BREACHED!', '#ff7675');
    } else {
      playSfx(isBlast ? 'enemy_fireball_hit' : 'wall_hit');
    }
    return (wallSpec.thorns || 0) + World.getCardStacks(state, 'iron_thorns') * 6;
  }

  function hitKingWithHazard(state, sourceX) {
    if (state.king.hitCooldown > 0) {
      return false;
    }
    if (state.coins > 0) {
      var lost = Math.min(2, state.coins);
      state.coins -= lost;
      state.king.hitCooldown = CONFIG.KING.hitCooldown;
      state.king.hurtFlash = 0.35;
      var pushDir = state.king.x >= sourceX ? 1 : -1;
      state.king.vx = pushDir * CONFIG.KING.knockback;
      state.camera.shake = Math.max(state.camera.shake, 3);
      playSfx('king_hit');
      spawnCoins(state, state.king.x, CONFIG.GROUND_Y - 12, lost, 60, 0.85);
      addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 24, '-' + lost + 'G', '#ff6b6b');
      return false;
    }
    state.king.crownLost = true;
    state.camera.shake = 5;
    spawnParticles(state, state.king.x, CONFIG.GROUND_Y - 12, '#ffd24a', 14, 75, 160);
    triggerGameOver(state, 'CROWN LOST!');
    return true;
  }

  function isWallBetween(wall, x1, x2) {
    if (!wall) {
      return false;
    }
    var minX = Math.min(x1, x2);
    var maxX = Math.max(x1, x2);
    return wall.x > minX && wall.x < maxX;
  }

  function fireEnemyProjectile(state, enemy, wall, canTargetKing, reachedStructure) {
    var startX = enemy.x;
    var startY = enemy.y - enemy.height * 0.65;
    var burst = enemy.burstCount || 1;
    var isArcing = enemy.projType === 'fireball' || enemy.projType === 'wyvern_fire';
    var targetKing = false;

    var baseTargetX = 0;
    var baseTargetY = CONFIG.GROUND_Y - 18;
    if (isArcing) {
      if (Math.abs(state.king.x) <= 140 && Math.random() < 0.45) {
        baseTargetX = state.king.x;
        baseTargetY = CONFIG.GROUND_Y - 8;
        targetKing = true;
      } else {
        baseTargetX = state.keep.x;
        baseTargetY = CONFIG.GROUND_Y - 16;
      }
    } else if (enemy.type === 'garcher' && canTargetKing && (!reachedStructure || Math.random() < 0.5)) {
      baseTargetX = state.king.x;
      baseTargetY = CONFIG.GROUND_Y - 10;
      targetKing = true;
    } else if (wall && !enemy.ignoreWall) {
      baseTargetX = wall.x;
      baseTargetY = CONFIG.GROUND_Y - 14;
    } else {
      baseTargetX = state.keep.x;
      baseTargetY = CONFIG.GROUND_Y - 16;
    }

    var gravity = isArcing ? 190 : (targetKing ? 65 : 35);
    var projSpeed = (targetKing && !isArcing) ? Math.min(enemy.projSpeed, 120) : enemy.projSpeed;

    if (enemy.projType === 'void_orb') {
      playSfx('enemy_void_orb');
    } else if (isArcing) {
      playSfx('enemy_magic_cast');
    } else {
      playSfx('arrow_shoot', 0.75);
    }

    for (var b = 0; b < burst; b++) {
      var spread = burst > 1 ? (b - (burst - 1) / 2) * 14 : 0;
      var tx = baseTargetX + spread;
      var ty = baseTargetY - (burst > 1 ? b * 3 : 0);
      var dx = tx - startX;
      var dy = ty - startY;
      var t = Math.max(0.28, Math.abs(dx) / projSpeed);
      var vx = dx / t;
      var vy = (dy - 0.5 * gravity * t * t) / t;

      state.enemyProjectiles.push({
        type: enemy.projType || 'dark_arrow',
        side: enemy.side,
        x: startX,
        y: startY,
        vx: vx,
        vy: vy,
        gravity: gravity,
        damage: enemy.damage,
        ignoreWall: Boolean(enemy.ignoreWall),
        targetX: isArcing ? tx : null,
        life: t + 0.9
      });
    }
  }

  function updateEnemyProjectiles(state, dt) {
    var hero = World.getHero(state);
    var wallHalfW = CONFIG.BUILDINGS.wall.width * 0.5;
    var keepHalfW = CONFIG.KEEP.width * 0.5;

    for (var i = state.enemyProjectiles.length - 1; i >= 0; i--) {
      var p = state.enemyProjectiles[i];
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;

      var removed = false;

      // Check hero collision / Warden shield block
      if (Math.abs(p.x - state.king.x) <= 7 && p.y >= CONFIG.GROUND_Y - 17 && p.y <= CONFIG.GROUND_Y + 2) {
        var facingProj = Math.sign(p.vx) === -state.king.facing || Math.abs(p.vx) < 25;
        if (hero.shieldBlock && facingProj) {
          var blockSfx = hero.id === 'lord_shinobi' ? 'hero_shinobi_gunbai'
            : hero.id === 'warden' ? 'hero_warden_block'
            : 'shield_block';
          playSfx(blockSfx);
          spawnParticles(state, state.king.x + state.king.facing * 6, p.y, '#dfe6f2', 7, 45, 110);
          addFloatingText(state, state.king.x, CONFIG.GROUND_Y - 24, hero.id === 'lord_shinobi' ? 'GUNBAI BLOCK!' : 'BLOCKED!', hero.id === 'lord_shinobi' ? '#ff9a1f' : '#9db4ff');
          if (hero.id === 'lord_shinobi' && state.king.shinobi) {
            state.king.shinobi.state = state.king.shinobi.titanTimer > 0 ? 'titan_blk' : 'block';
            state.king.shinobi.stateTimer = 0.42;
          } else if (hero.id === 'solarius') {
            if (!state.king.solarius) state.king.solarius = { state: 'idle', stateTimer: 0 };
            state.king.solarius.state = 'block';
            state.king.solarius.stateTimer = 0.40;
            spawnVfx(state, 'solar_hit_spark', state.king.x + state.king.facing * 8, p.y, { scale: 0.85 });
          } else if (hero.id === 'warden' || hero.id === 'valkyrie') {
            state.king.animState = 'block';
            state.king.animStateDur = 0.40;
            state.king.animStateTimer = 0.40;
          }
          removed = true;
        } else if (state.king.hitCooldown <= 0) {
          var died = hitKingWithHazard(state, p.x);
          removed = true;
          if (died) {
            state.enemyProjectiles.splice(i, 1);
            return;
          }
        }
      }

      // Check blocking wall collision
      if (!removed && !p.ignoreWall) {
        var wall = getBlockingWall(state, p.side);
        if (wall && Math.abs(p.x - wall.x) <= wallHalfW + 3 && p.y >= CONFIG.GROUND_Y - 34 && p.y <= CONFIG.GROUND_Y + 2) {
          damageWall(state, wall, p.damage, p.type === 'fireball' || p.type === 'wyvern_fire');
          removed = true;
        }
      }

      // Check Keep collision
      if (!removed && Math.abs(p.x - state.keep.x) <= keepHalfW + 2 && p.y >= CONFIG.GROUND_Y - 40 && p.y <= CONFIG.GROUND_Y + 2) {
        state.keep.hp = Math.max(0, state.keep.hp - p.damage);
        state.keep.hitFlash = 0.16;
        state.camera.shake = Math.max(state.camera.shake, 2.2);
        playSfx(p.type === 'fireball' || p.type === 'wyvern_fire' || p.type === 'void_orb' ? 'enemy_fireball_hit' : 'wall_hit');
        if (p.type === 'void_orb') {
          spawnVfx(state, 'necro_void_hit', p.x, p.y, { scale: 1.0 });
        } else if (p.type === 'wyvern_fire') {
          spawnVfx(state, 'wyvern_fire_hit', p.x, p.y, { scale: 1.0 });
        } else if (p.type === 'fireball') {
          spawnVfx(state, 'fire_burst', p.x, p.y, { scale: 1.0 });
        }
        spawnParticles(state, p.x, p.y, p.type === 'void_orb' ? '#b06ef3' : '#ff9f43', 6, 40, 120);
        removed = true;
        if (state.keep.hp <= 0) {
          triggerGameOver(state, 'KEEP DESTROYED!');
          return;
        }
      }

      if (!removed && (p.y >= CONFIG.GROUND_Y || p.life <= 0)) {
        if (p.type === 'fireball' || p.type === 'wyvern_fire' || p.type === 'void_orb') {
          playSfx('enemy_fireball_hit', 0.7);
        }
        spawnParticles(state, p.x, CONFIG.GROUND_Y - 2, p.type === 'void_orb' ? '#b06ef3' : '#ff9f43', 4, 30, 100);
        removed = true;
      }

      if (removed) {
        state.enemyProjectiles.splice(i, 1);
      }
    }
  }

  function updateEnemies(state, dt) {
    var wallHalfW = CONFIG.BUILDINGS.wall.width * 0.5;
    var keepHalfW = CONFIG.KEEP.width * 0.5;
    var burnDmg = 2 * Math.max(1, World.getCardStacks(state, 'blazing_oil'));

    for (var i = state.enemies.length - 1; i >= 0; i--) {
      var enemy = state.enemies[i];
      if (!enemy) {
        continue;
      }

      if (enemy.slowTimer > 0) {
        enemy.slowTimer = Math.max(0, enemy.slowTimer - dt);
      }
      if (enemy.burnTimer > 0) {
        enemy.burnTimer = Math.max(0, enemy.burnTimer - dt);
        enemy.burnTick += dt;
        if (enemy.burnTick >= 1.0) {
          enemy.burnTick = 0;
          spawnParticles(state, enemy.x, enemy.y - enemy.height * 0.6, '#ff9f43', 3, 25, 60);
          var burnedDead = applyDamageToEnemy(state, enemy, burnDmg, { ignoreResist: true });
          if (burnedDead) {
            continue;
          }
        }
      }

      if (enemy.hitFlash > 0) {
        enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);
      }
      if (enemy.animStateTimer > 0) {
        enemy.animStateTimer = Math.max(0, enemy.animStateTimer - dt);
        if (enemy.animStateTimer === 0) {
          enemy.animState = 'move';
        }
      }

      if (enemy.stunTimer > 0) {
        enemy.stunTimer = Math.max(0, enemy.stunTimer - dt);
        continue;
      }

      var slowFactor = enemy.slowTimer > 0 ? 0.68 : 1;
      enemy.animTime += dt * (enemy.sapper ? 10 : enemy.type === 'bat' ? 9 : enemy.boss ? 4 : 6) * slowFactor;

      // Ground enemies threaten the King
      if (
        !enemy.flying &&
        state.king.hitCooldown <= 0 &&
        Math.abs(enemy.x - state.king.x) <= enemy.radius + 5
      ) {
        if (hitKingWithHazard(state, enemy.x)) {
          return;
        }
      }

      // Flying enemies ignore walls and head straight to Keep
      var wall = (enemy.flying || enemy.ignoreWall) ? null : getBlockingWall(state, enemy.side);
      var baseStopX = enemy.side === 'left' ? -keepHalfW - enemy.radius : keepHalfW + enemy.radius;
      var attackingWall = false;

      if (wall) {
        var wallStopX = enemy.side === 'left'
          ? wall.x - wallHalfW - enemy.radius
          : wall.x + wallHalfW + enemy.radius;
        if (
          (enemy.side === 'left' && enemy.x <= wallStopX + 2) ||
          (enemy.side === 'right' && enemy.x >= wallStopX - 2)
        ) {
          baseStopX = wallStopX;
          attackingWall = true;
        }
      }

      var targetStopX = baseStopX;
      if (enemy.ranged) {
        targetStopX = enemy.side === 'left'
          ? baseStopX - enemy.attackRange
          : baseStopX + enemy.attackRange;
      }

      var reachedStructure =
        (enemy.dir > 0 && enemy.x >= targetStopX) ||
        (enemy.dir < 0 && enemy.x <= targetStopX);
      var canTargetKing = (
        enemy.type === 'garcher' &&
        Math.abs(state.king.x - enemy.x) <= enemy.attackRange &&
        !isWallBetween(attackingWall ? wall : null, enemy.x, state.king.x)
      );
      var reachedTarget = reachedStructure || canTargetKing;

      if (!reachedTarget) {
        enemy.x += enemy.dir * enemy.speed * slowFactor * dt;
      } else {
        if (!enemy.ranged) {
          enemy.x = targetStopX;
        }

        if (enemy.sapper) {
          playSfx('sapper_explode');
          spawnVfx(state, 'fire_burst', enemy.x, CONFIG.GROUND_Y - 10, { scale: 1.5 });
          if (attackingWall && wall) {
            damageWall(state, wall, enemy.damage, true);
          } else {
            state.keep.hp = Math.max(0, state.keep.hp - enemy.damage);
            state.keep.hitFlash = 0.2;
            state.camera.shake = Math.max(state.camera.shake, 4);
            spawnParticles(state, state.keep.x, CONFIG.GROUND_Y - 18, '#ff9f43', 16, 75, 140);
            if (state.keep.hp <= 0) {
              triggerGameOver(state, 'KEEP DESTROYED!');
              return;
            }
          }
          var sIdx = state.enemies.indexOf(enemy);
          if (sIdx !== -1) {
            state.enemies.splice(sIdx, 1);
          }
          continue;
        }

        enemy.attackTimer -= dt;
        if (enemy.attackTimer <= 0) {
          enemy.attackTimer = enemy.attackInterval;
          if (enemy.boss) {
            enemy.animState = 'attack';
            enemy.animStateTimer = 0.60;
          }
          if (enemy.ranged) {
            fireEnemyProjectile(state, enemy, attackingWall ? wall : null, canTargetKing, reachedStructure);
          } else if (attackingWall && wall) {
            if (enemy.type === 'troll') {
              spawnVfx(state, 'troll_slam_vfx', wall.x, CONFIG.GROUND_Y - 2, { scale: 0.9 });
            } else if (enemy.type === 'warlord') {
              spawnVfx(state, 'warlord_slam_vfx', wall.x, CONFIG.GROUND_Y - 2, { scale: 0.95 });
            }
            var thornsDmg = damageWall(state, wall, enemy.damage, false);
            if (thornsDmg > 0) {
              applyDamageToEnemy(state, enemy, thornsDmg, { ignoreResist: true });
            }
          } else {
            if (enemy.type === 'troll') {
              spawnVfx(state, 'troll_slam_vfx', enemy.x + enemy.dir * 12, CONFIG.GROUND_Y - 2, { scale: 0.95 });
            } else if (enemy.type === 'warlord') {
              spawnVfx(state, 'warlord_slam_vfx', enemy.x + enemy.dir * 10, CONFIG.GROUND_Y - 2, { scale: 0.95 });
            }
            state.keep.hp = Math.max(0, state.keep.hp - enemy.damage);
            state.keep.hitFlash = 0.16;
            state.camera.shake = Math.max(state.camera.shake, enemy.boss ? 3.5 : 2.5);
            playSfx('wall_hit');
            spawnParticles(state, state.keep.x, CONFIG.GROUND_Y - 16, '#c4c7d4', 6, 45, 150);
            if (state.keep.hp <= 0) {
              triggerGameOver(state, 'KEEP DESTROYED!');
              return;
            }
          }
        }
      }
    }
  }

  function updateCoins(state, dt) {
    var gravity = 280;
    for (var i = state.droppedCoins.length - 1; i >= 0; i--) {
      var c = state.droppedCoins[i];
      c.anim += dt * 7;
      c.life -= dt;
      if (c.pickupDelay > 0) {
        c.pickupDelay -= dt;
      }

      c.vy += gravity * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;

      if (c.y >= CONFIG.GROUND_Y - 3) {
        c.y = CONFIG.GROUND_Y - 3;
        if (Math.abs(c.vy) > 26) {
          c.vy = -c.vy * 0.42;
          c.vx *= 0.68;
        } else {
          c.vy = 0;
          c.vx *= 0.8;
        }
      }

      if (c.x < CONFIG.WORLD_MIN_X + 16) {
        c.x = CONFIG.WORLD_MIN_X + 16;
        c.vx = Math.abs(c.vx);
      } else if (c.x > CONFIG.WORLD_MAX_X - 16) {
        c.x = CONFIG.WORLD_MAX_X - 16;
        c.vx = -Math.abs(c.vx);
      }

      if (c.pickupDelay <= 0) {
        var dx = state.king.x - c.x;
        var absDx = Math.abs(dx);
        if (absDx <= CONFIG.KING.pickupRadius + 10) {
          c.x += Math.sign(dx) * 90 * dt;
        }
        if (absDx <= CONFIG.KING.pickupRadius * 0.7 && Math.abs(c.y - (CONFIG.GROUND_Y - 6)) <= 16) {
          state.coins += 1;
          state.score += 5;
          playSfx('coin_collect');
          spawnParticles(state, c.x, c.y, '#ffe66d', 4, 30, 80);
          state.droppedCoins.splice(i, 1);
          continue;
        }
      }

      if (c.life <= 0) {
        state.droppedCoins.splice(i, 1);
      }
    }
  }

  function updateParticlesAndTexts(state, dt) {
    for (var i = state.particles.length - 1; i >= 0; i--) {
      var p = state.particles[i];
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.y > CONFIG.GROUND_Y) {
        p.y = CONFIG.GROUND_Y;
        p.vy *= -0.3;
        p.vx *= 0.6;
      }
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      }
    }

    for (var j = state.floatingTexts.length - 1; j >= 0; j--) {
      var ft = state.floatingTexts[j];
      ft.y += ft.vy * dt;
      ft.life -= dt;
      if (ft.life <= 0) {
        state.floatingTexts.splice(j, 1);
      }
    }
  }

  function updateCamera(state, dt) {
    var targetCamX = state.king.x - CONFIG.WIDTH / 2;
    var minCamX = CONFIG.WORLD_MIN_X;
    var maxCamX = CONFIG.WORLD_MAX_X - CONFIG.WIDTH;
    if (targetCamX < minCamX) {
      targetCamX = minCamX;
    } else if (targetCamX > maxCamX) {
      targetCamX = maxCamX;
    }

    var lerp = 1 - Math.exp(-8 * dt);
    state.camera.x += (targetCamX - state.camera.x) * lerp;
    if (state.camera.shake > 0) {
      state.camera.shake = Math.max(0, state.camera.shake - 12 * dt);
    }
  }

  function handleTitleInput(state, input) {
    var diffOrder = CONFIG.DIFFICULTY_ORDER;
    var heroOrder = CONFIG.HERO_ORDER;
    var curHeroIdx = heroOrder.indexOf(state.heroId);
    if (curHeroIdx === -1) {
      curHeroIdx = 0;
    }

    if (input.leftStep) {
      state.heroId = heroOrder[(curHeroIdx + heroOrder.length - 1) % heroOrder.length];
      state.gacha.message = '';
      playSfx('ui_click');
    } else if (input.rightStep) {
      state.heroId = heroOrder[(curHeroIdx + 1) % heroOrder.length];
      state.gacha.message = '';
      playSfx('ui_click');
    } else if (input.pick >= 1 && input.pick <= 3) {
      state.difficultyId = diffOrder[input.pick - 1];
      playSfx('ui_click');
    }

    if (input.gacha) {
      state.phase = 'gacha';
      state.gacha.message = '';
      playSfx('ui_confirm');
      return;
    }
    if (input.almanac) {
      state.phase = 'almanac';
      state.gacha.message = '';
      playSfx('ui_confirm');
      return;
    }

    if (input.click) {
      var cx = input.click.x;
      var cy = input.click.y;
      // Hero carousel arrows (y: 69..93, x: 68..88 & 232..252)
      if (cy >= 67 && cy <= 95) {
        if (cx >= 66 && cx <= 90) {
          state.heroId = heroOrder[(curHeroIdx + heroOrder.length - 1) % heroOrder.length];
          state.gacha.message = '';
          playSfx('ui_click');
          return;
        }
        if (cx >= 230 && cx <= 254) {
          state.heroId = heroOrder[(curHeroIdx + 1) % heroOrder.length];
          state.gacha.message = '';
          playSfx('ui_click');
          return;
        }
      }
      // Difficulty pills row (y: 102..116)
      if (cy >= 100 && cy <= 118) {
        if (cx >= 52 && cx <= 120) {
          state.difficultyId = 'normal';
          playSfx('ui_click');
          return;
        }
        if (cx >= 126 && cx <= 194) {
          state.difficultyId = 'hard';
          playSfx('ui_click');
          return;
        }
        if (cx >= 200 && cx <= 268) {
          state.difficultyId = 'nightmare';
          playSfx('ui_click');
          return;
        }
      }
      // Action buttons row (y: 129..147): PLAY (28..112), GACHA (118..202), ALMANAC (208..292)
      if (cy >= 127 && cy <= 149) {
        if (cx >= 208 && cx <= 292) {
          state.phase = 'almanac';
          state.gacha.message = '';
          playSfx('ui_confirm');
          return;
        }
        if (cx >= 118 && cx <= 202) {
          state.phase = 'gacha';
          state.gacha.message = '';
          playSfx('ui_confirm');
          return;
        }
        if (cx >= 28 && cx <= 112) {
          if (World.isHeroUnlocked(state, state.heroId)) {
            if (!World.isStageUnlocked(state, state.stageId)) {
              state.stageId = state.unlockedStage || 1;
            }
            state.phase = 'stage_select';
            state.gacha.message = '';
            playSfx('ui_confirm');
          } else {
            state.gacha.message = 'LOCKED! SUMMON IN GACHA';
            playSfx('ui_error');
          }
          return;
        }
      }
      return;
    }

    if (input.confirm || input.interact) {
      if (World.isHeroUnlocked(state, state.heroId)) {
        if (!World.isStageUnlocked(state, state.stageId)) {
          state.stageId = state.unlockedStage || 1;
        }
        state.phase = 'stage_select';
        state.gacha.message = '';
        playSfx('ui_confirm');
      } else {
        state.gacha.message = 'LOCKED! SUMMON IN GACHA';
        playSfx('ui_error');
      }
    }
  }

  function handleStageSelectInput(state, input) {
    var maxStages = CONFIG.STAGES.length;
    if (input.leftStep) {
      state.stageId = state.stageId <= 1 ? maxStages : state.stageId - 1;
      state.gacha.message = '';
      playSfx('ui_click');
    } else if (input.rightStep) {
      state.stageId = state.stageId >= maxStages ? 1 : state.stageId + 1;
      state.gacha.message = '';
      playSfx('ui_click');
    } else if (input.pick >= 1 && input.pick <= maxStages) {
      state.stageId = input.pick;
      state.gacha.message = '';
      playSfx('ui_click');
    }

    if (input.gacha) {
      state.phase = 'gacha';
      state.gacha.message = '';
      playSfx('ui_confirm');
      return;
    }
    if (input.almanac) {
      state.phase = 'almanac';
      state.gacha.message = '';
      playSfx('ui_confirm');
      return;
    }
    if (input.pause) {
      state.phase = 'title';
      state.gacha.message = '';
      playSfx('ui_click');
      return;
    }

    if (input.click) {
      var cx = input.click.x;
      var cy = input.click.y;
      // Mode toggle pills (y: 12..28, x: 18..96 = CAMPAIGN, x: 100..186 = CHAOS)
      if (cy >= 10 && cy <= 30) {
        if (cx >= 18 && cx <= 96) {
          state.mode = 'campaign';
          state.gacha.message = '';
          persistMeta(state);
          playSfx('ui_click');
          return;
        }
        if (cx >= 100 && cx <= 186) {
          state.mode = 'chaos';
          state.gacha.message = '';
          persistMeta(state);
          playSfx('ui_click');
          return;
        }
      }
      // 5 stage nodes: y 40..78, x: 24 + i * 56, w: 48
      if (cy >= 38 && cy <= 80) {
        for (var i = 0; i < maxStages; i++) {
          var nx = 24 + i * 56;
          if (cx >= nx && cx <= nx + 48) {
            state.stageId = i + 1;
            state.gacha.message = '';
            playSfx('ui_click');
            return;
          }
        }
      }
      // Buttons row: y 138..154
      if (cy >= 136 && cy <= 156) {
        if (cx >= 42 && cx <= 166) {
          if (World.isStageUnlocked(state, state.stageId)) {
            playSfx('ui_confirm');
            startNewGame(state, state.difficultyId, state.heroId, state.stageId);
          } else {
            state.gacha.message = 'CLEAR STAGE ' + (state.stageId - 1) + ' FIRST!';
            playSfx('ui_error');
          }
          return;
        }
        if (cx >= 176 && cx <= 278) {
          state.phase = 'title';
          state.gacha.message = '';
          playSfx('ui_click');
          return;
        }
      }
      return;
    }

    if (input.confirm || input.interact) {
      if (World.isStageUnlocked(state, state.stageId)) {
        playSfx('ui_confirm');
        startNewGame(state, state.difficultyId, state.heroId, state.stageId);
      } else {
        state.gacha.message = 'CLEAR STAGE ' + (state.stageId - 1) + ' FIRST!';
        playSfx('ui_error');
      }
    }
  }

  function triggerGachaPull(state) {
    if (state.gacha.animTimer > 0) {
      return;
    }
    if (state.gems < CONFIG.GACHA.PULL_COST) {
      state.gacha.message = 'NEED ' + CONFIG.GACHA.PULL_COST + ' GEMS - PLAY TO EARN!';
      playSfx('ui_error');
      return;
    }
    state.gacha.message = '';
    state.gacha.pendingResult = World.rollGachaHero(state);
    state.gacha.animTimer = 0.85;
    playSfx('gacha_roll');
    spawnVfx(state, 'arcane_ring', 160, 81, { screen: true, scale: 1.5 });
  }

  function handleGachaInput(state, input, dt) {
    if (state.gacha.animTimer > 0) {
      state.gacha.animTimer = Math.max(0, state.gacha.animTimer - dt);
      if (state.gacha.animTimer <= 0 && state.gacha.pendingResult) {
        state.gacha.lastResult = state.gacha.pendingResult;
        state.gacha.pendingResult = null;
        playSfx('gacha_reveal');
        spawnVfx(state, state.gacha.lastResult.hero.rarity === 'rare' ? 'frost_shatter' : 'gold_burst', 76, 81, { screen: true, scale: 1.4 });
        if (state.gacha.lastResult.isNew) {
          state.heroId = state.gacha.lastResult.hero.id;
          persistMeta(state);
        }
      }
      return;
    }

    if (input.gacha || input.pause) {
      state.phase = 'title';
      state.gacha.message = '';
      playSfx('ui_click');
      return;
    }

    if (input.click) {
      var cx = input.click.x;
      var cy = input.click.y;
      if (cy >= 132 && cy <= 148) {
        if (cx >= 42 && cx <= 166) {
          triggerGachaPull(state);
          return;
        }
        if (cx >= 176 && cx <= 278) {
          state.phase = 'title';
          state.gacha.message = '';
          playSfx('ui_click');
          return;
        }
      }
      return;
    }

    if (input.confirm) {
      triggerGachaPull(state);
    } else if (input.interact) {
      state.phase = 'title';
      state.gacha.message = '';
      playSfx('ui_click');
    }
  }

  function getAlmanacList(tab) {
    if (tab === 'enemy') {
      return CONFIG.ENEMY_ORDER || [];
    }
    if (tab === 'boss') {
      return CONFIG.BOSS_ORDER || [];
    }
    return CONFIG.HERO_ORDER || [];
  }

  function handleAlmanacInput(state, input) {
    if (!state.almanac) {
      state.almanac = { tab: 'hero', selectedIndex: 0 };
    }
    var tabs = ['hero', 'enemy', 'boss'];
    var list = getAlmanacList(state.almanac.tab);
    var count = list.length;

    if (input.almanac || input.pause) {
      state.phase = 'title';
      playSfx('ui_click');
      return;
    }

    if (input.tab || input.rally) {
      var ti = tabs.indexOf(state.almanac.tab);
      state.almanac.tab = tabs[(ti + 1) % tabs.length];
      state.almanac.selectedIndex = 0;
      playSfx('ui_click');
      return;
    }

    if (count > 0) {
      var idx = Math.max(0, Math.min(count - 1, state.almanac.selectedIndex || 0));
      if (input.leftStep) {
        state.almanac.selectedIndex = (idx + count - 1) % count;
        playSfx('ui_click');
      } else if (input.rightStep) {
        state.almanac.selectedIndex = (idx + 1) % count;
        playSfx('ui_click');
      } else if (input.upStep) {
        state.almanac.selectedIndex = idx >= 3 ? idx - 3 : idx;
        playSfx('ui_click');
      } else if (input.downStep) {
        state.almanac.selectedIndex = idx + 3 < count ? idx + 3 : count - 1;
        playSfx('ui_click');
      }
    }

    if (input.click) {
      var cx = input.click.x;
      var cy = input.click.y;
      // Top-left [ESC] BACK button (x: 4..50, y: 2..15)
      if (cx >= 4 && cx <= 52 && cy >= 2 && cy <= 16) {
        state.phase = 'title';
        playSfx('ui_click');
        return;
      }
      // 3 Right-side Bookmark Ribbon Tabs (x: 280..319)
      if (cx >= 280 && cx <= 319) {
        if (cy >= 24 && cy <= 56) {
          state.almanac.tab = 'hero';
          state.almanac.selectedIndex = 0;
          playSfx('ui_click');
          return;
        }
        if (cy >= 60 && cy <= 92) {
          state.almanac.tab = 'enemy';
          state.almanac.selectedIndex = 0;
          playSfx('ui_click');
          return;
        }
        if (cy >= 96 && cy <= 128) {
          state.almanac.tab = 'boss';
          state.almanac.selectedIndex = 0;
          playSfx('ui_click');
          return;
        }
      }
      // Left-page 3x4 index grid cards (x0=27, y0=36, cell 36x27, gap 4x3)
      for (var i = 0; i < count; i++) {
        var col = i % 3;
        var row = Math.floor(i / 3);
        var gx = 27 + col * 40;
        var gy = 36 + row * 30;
        if (cx >= gx && cx <= gx + 36 && cy >= gy && cy <= gy + 27) {
          state.almanac.selectedIndex = i;
          playSfx('ui_click');
          return;
        }
      }
    }
  }

  function handleCardSelectInput(state, input) {
    var count = state.cardChoices.length;
    if (count === 0) {
      startDayPhase(state);
      return;
    }

    if (input.leftStep) {
      state.selectedCardIndex = (state.selectedCardIndex + count - 1) % count;
      playSfx('ui_click');
    } else if (input.rightStep) {
      state.selectedCardIndex = (state.selectedCardIndex + 1) % count;
      playSfx('ui_click');
    } else if (input.pick >= 1 && input.pick <= count) {
      applyCard(state, state.cardChoices[input.pick - 1]);
      return;
    }

    if (input.click) {
      var cx = input.click.x;
      var cy = input.click.y;
      // Cards rendered at y: 26..144, x: [18..106], [116..204], [214..302]
      if (cy >= 24 && cy <= 148) {
        var starts = [18, 116, 214];
        for (var i = 0; i < count; i++) {
          if (cx >= starts[i] && cx <= starts[i] + 88) {
            applyCard(state, state.cardChoices[i]);
            return;
          }
        }
      }
    }

    if (input.confirm || input.interact) {
      applyCard(state, state.cardChoices[state.selectedCardIndex]);
    }
  }

  function update(state, input, rawDt) {
    var dt = Math.min(rawDt, 0.05);
    state.time += dt;
    if (Bitcrown.Vfx) {
      Bitcrown.Vfx.update(state, dt);
    }

    if (state.phase === 'title') {
      handleTitleInput(state, input);
      return;
    }

    if (state.phase === 'stage_select') {
      handleStageSelectInput(state, input);
      return;
    }

    if (state.phase === 'gacha') {
      handleGachaInput(state, input, dt);
      return;
    }

    if (state.phase === 'almanac') {
      handleAlmanacInput(state, input);
      return;
    }

    if (state.phase === 'card_select') {
      handleCardSelectInput(state, input);
      return;
    }

    if (state.phase === 'gameover') {
      updateParticlesAndTexts(state, dt);
      if (input.gacha) {
        state.phase = 'gacha';
        state.gacha.message = '';
      } else if (input.pause) {
        state.phase = 'stage_select';
        state.gacha.message = '';
      } else if (input.click) {
        var gx = input.click.x;
        var gy = input.click.y;
        // 3 buttons at y: 118..136
        if (gy >= 116 && gy <= 138) {
          if (gx >= 46 && gx <= 120) {
            playSfx('ui_confirm');
            startNewGame(state, state.difficultyId, state.heroId, state.stageId);
          } else if (gx >= 126 && gx <= 196) {
            playSfx('ui_click');
            state.phase = 'stage_select';
            state.gacha.message = '';
          } else if (gx >= 202 && gx <= 274) {
            playSfx('ui_click');
            state.phase = 'gacha';
            state.gacha.message = '';
          }
        }
      } else if (input.restart || input.confirm || input.interact) {
        startNewGame(state, state.difficultyId, state.heroId, state.stageId);
      }
      return;
    }

    if (state.phase === 'victory') {
      updateParticlesAndTexts(state, dt);
      var vStage = World.getStage(state);
      var hasNext = vStage.id < CONFIG.STAGES.length;
      if (input.gacha) {
        state.phase = 'gacha';
        state.gacha.message = '';
      } else if (input.restart) {
        state.phase = 'stage_select';
        state.gacha.message = '';
      } else if (input.skipDay) {
        continueEndless(state);
      } else if (input.click) {
        var vx = input.click.x;
        var vy = input.click.y;
        if (vy >= 116 && vy <= 138) {
          if (vx >= 46 && vx <= 156) {
            playSfx('ui_confirm');
            if (hasNext) {
              startNewGame(state, state.difficultyId, state.heroId, vStage.id + 1);
            } else {
              continueEndless(state);
            }
          } else if (vx >= 164 && vx <= 274) {
            playSfx('ui_click');
            if (hasNext) {
              continueEndless(state);
            } else {
              state.phase = 'stage_select';
              state.gacha.message = '';
            }
          }
        } else if (vy >= 139 && vy <= 156 && vx >= 114 && vx <= 206) {
          playSfx('ui_click');
          state.phase = 'gacha';
          state.gacha.message = '';
        }
      } else if (input.confirm || input.interact) {
        if (hasNext) {
          startNewGame(state, state.difficultyId, state.heroId, vStage.id + 1);
        } else {
          continueEndless(state);
        }
      }
      return;
    }

    if (input.restart) {
      startNewGame(state, state.difficultyId, state.heroId, state.stageId);
      return;
    }

    if (input.pause) {
      state.paused = !state.paused;
      playSfx('ui_click');
      return;
    }

    if (state.paused) {
      if (input.click) {
        var px = input.click.x;
        var py = input.click.y;
        // 4 stacked stone buttons: x 92..228
        if (px >= 92 && px <= 228) {
          if (py >= 56 && py <= 71) {
            state.paused = false;
            playSfx('ui_click');
            return;
          }
          if (py >= 74 && py <= 89) {
            playSfx('ui_confirm');
            startNewGame(state, state.difficultyId, state.heroId, state.stageId);
            return;
          }
          if (py >= 92 && py <= 107) {
            state.paused = false;
            state.phase = 'stage_select';
            state.gacha.message = '';
            playSfx('ui_click');
            return;
          }
          if (py >= 110 && py <= 125) {
            state.paused = false;
            state.phase = 'title';
            state.gacha.message = '';
            playSfx('ui_click');
            return;
          }
        }
        // Audio mute button (x 92..112, y 131..149)
        if (px >= 90 && px <= 145 && py >= 130 && py <= 150) {
          if (Bitcrown.Audio) {
            Bitcrown.Audio.toggleMute();
          }
          return;
        }
      }
      return;
    }

    // HUD top-right Pause button click (x 300..316, y 3..18)
    if (input.click && input.click.x >= 298 && input.click.x <= 318 && input.click.y >= 1 && input.click.y <= 20) {
      state.paused = true;
      playSfx('ui_click');
      return;
    }

    if (state.announcement.timer > 0) {
      state.announcement.timer = Math.max(0, state.announcement.timer - dt);
    }
    if (state.keep.hitFlash > 0) {
      state.keep.hitFlash = Math.max(0, state.keep.hitFlash - dt);
    }

    updateKing(state, input, dt);
    updateHeroSkill(state, input, dt);
    updateStructures(state, dt);
    updateArrows(state, dt);
    updateBoulders(state, dt);
    updateEnemyProjectiles(state, dt);
    if (state.phase === 'gameover') {
      return;
    }
    updateCoins(state, dt);
    updateParticlesAndTexts(state, dt);
    updateCamera(state, dt);

    if (state.phase === 'day') {
      if (state.pendingDrafts === 2 && state.day === 1) {
        openCardSelect(state, false, 'CHAOS DRAFT 1/2', false);
        return;
      }
      if (input.skipDay) {
        startDuskPhase(state);
        return;
      }
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        startDuskPhase(state);
      }
    } else if (state.phase === 'dusk') {
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        startNightPhase(state);
      }
    } else if (state.phase === 'night') {
      if (state.waveQueue.length > 0) {
        state.spawnTimer -= dt;
        if (state.spawnTimer <= 0) {
          var nextSpawn = state.waveQueue.shift();
          spawnEnemy(state, nextSpawn.type, nextSpawn.side, nextSpawn.elite);
          state.spawnTimer = state.waveQueue.length > 0 ? state.waveQueue[0].delay : 0;
        }
      }

      updateEnemies(state, dt);
      if (state.phase === 'gameover') {
        return;
      }

      if (state.waveQueue.length === 0 && state.enemies.length === 0) {
        var curStage = World.getStage(state);
        var maxDays = curStage.days;
        if (!state.endless && state.day >= maxDays) {
          triggerVictory(state);
        } else {
          startDawnPhase(state);
        }
      }
    } else if (state.phase === 'dawn') {
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        state.day += 1;
        if (state.bossDefeatedLastNight) {
          openCardSelect(state, true, 'BOSS REWARD! PICK A CARD');
        } else if (state.mode === 'chaos' || (state.day >= 3 && state.day % 2 === 1)) {
          openCardSelect(state, false, 'CHOOSE A ROYAL CARD');
        } else {
          startDayPhase(state);
        }
      }
    }
  }

  return {
    startNewGame: startNewGame,
    continueEndless: continueEndless,
    findActiveSlot: findActiveSlot,
    update: update
  };
})();
