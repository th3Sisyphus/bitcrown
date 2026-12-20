(function () {
  var CONFIG = Bitcrown.CONFIG;
  var Audio = Bitcrown.Audio;
  var I18n = Bitcrown.I18n;
  var World = Bitcrown.World;
  var Game = Bitcrown.Game;
  var Renderer = Bitcrown.Renderer;

  var canvas = document.getElementById('game-canvas');
  var ctx = canvas.getContext('2d');
  canvas.width = CONFIG.CANVAS_WIDTH;
  canvas.height = CONFIG.CANVAS_HEIGHT;

  if (Bitcrown.Assets && Bitcrown.Assets.preloadAll) {
    Bitcrown.Assets.preloadAll();
  }
  if (Audio && Audio.preloadAll) {
    Audio.preloadAll();
  }

  var PAGE_MODE = window.BITCROWN_PAGE || 'title';
  var PAGE_FILES = {
    title: 'index.html',
    stage_select: 'stage.html',
    gacha: 'gacha.html',
    game: 'game.html'
  };

  function getPageForPhase(phase) {
    if (phase === 'title') {
      return 'title';
    }
    if (phase === 'stage_select') {
      return 'stage_select';
    }
    if (phase === 'gacha') {
      return 'gacha';
    }
    return 'game';
  }

  function persistBeforeNavigate(currentState) {
    World.saveMeta({
      bestDay: currentState.bestDay,
      highScore: currentState.highScore,
      gems: currentState.gems,
      unlockedHeroes: currentState.unlockedHeroes,
      heroStars: currentState.heroStars,
      pityCount: currentState.pityCount,
      lastHeroId: World.isHeroUnlocked(currentState, currentState.heroId) ? currentState.heroId : 'squire',
      lastDifficultyId: currentState.difficultyId || 'normal',
      unlockedStage: currentState.unlockedStage || 1,
      clearedStages: currentState.clearedStages || [],
      lastStageId: World.isStageUnlocked(currentState, currentState.stageId) ? currentState.stageId : 1
    });
  }

  var state = World.createState(PAGE_MODE === 'game' ? 'day' : PAGE_MODE);
  var navigating = false;

  var heldKeys = {
    left: false,
    right: false
  };

  var touchHeld = {
    left: false,
    right: false
  };

  var queuedActions = {
    interact: false,
    rally: false,
    gacha: false,
    skipDay: false,
    pause: false,
    restart: false,
    confirm: false,
    leftStep: false,
    rightStep: false,
    pick: 0,
    click: null
  };

  function handleKeyDown(e) {
    if (Audio) {
      Audio.unlock();
    }
    var code = e.code;
    if (
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'Space'
    ) {
      e.preventDefault();
    }

    if (code === 'KeyA' || code === 'ArrowLeft') {
      heldKeys.left = true;
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      heldKeys.right = true;
    }

    if (e.repeat) {
      return;
    }

    if (code === 'KeyA' || code === 'ArrowLeft') {
      queuedActions.leftStep = true;
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      queuedActions.rightStep = true;
    } else if (code === 'Digit1') {
      queuedActions.pick = 1;
    } else if (code === 'Digit2') {
      queuedActions.pick = 2;
    } else if (code === 'Digit3') {
      queuedActions.pick = 3;
    } else if (code === 'Digit4') {
      queuedActions.pick = 4;
    } else if (code === 'Digit5') {
      queuedActions.pick = 5;
    }

    if (code === 'KeyE' || code === 'Space') {
      queuedActions.interact = true;
      queuedActions.confirm = true;
    } else if (code === 'KeyG') {
      queuedActions.gacha = true;
    } else if (code === 'KeyQ' || code === 'ShiftLeft' || code === 'ShiftRight') {
      queuedActions.rally = true;
    } else if (code === 'Enter') {
      queuedActions.confirm = true;
    } else if (code === 'KeyN') {
      queuedActions.skipDay = true;
    } else if (code === 'KeyP' || code === 'Escape') {
      queuedActions.pause = true;
    } else if (code === 'KeyM') {
      if (Audio) {
        Audio.toggleMute();
      }
    } else if (code === 'KeyL') {
      if (I18n) {
        I18n.cycleLang();
      }
    } else if (code === 'KeyR') {
      queuedActions.restart = true;
    }
  }

  function handleKeyUp(e) {
    var code = e.code;
    if (code === 'KeyA' || code === 'ArrowLeft') {
      heldKeys.left = false;
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      heldKeys.right = false;
    }
  }

  function handleBlur() {
    heldKeys.left = false;
    heldKeys.right = false;
    touchHeld.left = false;
    touchHeld.right = false;
  }

  function bindTouchControls() {
    var buttons = document.querySelectorAll('.touch-btn');
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        var action = btn.getAttribute('data-action');

        btn.addEventListener('pointerdown', function (e) {
          e.preventDefault();
          if (Audio) {
            Audio.unlock();
          }
          btn.classList.add('is-active');
          if (action === 'left' || action === 'right') {
            touchHeld[action] = true;
          } else if (action === 'interact') {
            queuedActions.interact = true;
            queuedActions.confirm = true;
          } else if (action === 'rally') {
            queuedActions.rally = true;
          } else if (action === 'pause') {
            queuedActions.pause = true;
          }
        });

        function release() {
          btn.classList.remove('is-active');
          if (action === 'left' || action === 'right') {
            touchHeld[action] = false;
          }
        }

        btn.addEventListener('pointerup', release);
        btn.addEventListener('pointercancel', release);
        btn.addEventListener('pointerleave', release);
      })(buttons[i]);
    }
  }

  canvas.addEventListener('click', function (e) {
    if (Audio) {
      Audio.unlock();
    }
    var rect = canvas.getBoundingClientRect();
    var lx = Math.round(((e.clientX - rect.left) / rect.width) * CONFIG.WIDTH);
    var ly = Math.round(((e.clientY - rect.top) / rect.height) * CONFIG.HEIGHT);
    if (Audio && lx >= 292 && lx <= CONFIG.WIDTH && ly >= 166 && ly <= CONFIG.HEIGHT) {
      Audio.toggleMute();
      return;
    }
    if (I18n && lx >= 270 && lx <= 291 && ly >= 166 && ly <= CONFIG.HEIGHT) {
      I18n.cycleLang();
      return;
    }
    queuedActions.click = { x: lx, y: ly };
  });

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  window.addEventListener('blur', handleBlur);
  bindTouchControls();

  var lastTime = performance.now();

  function frame(now) {
    if (navigating) {
      return;
    }
    var dt = (now - lastTime) / 1000;
    lastTime = now;

    var input = {
      left: heldKeys.left || touchHeld.left,
      right: heldKeys.right || touchHeld.right,
      interact: queuedActions.interact,
      rally: queuedActions.rally,
      gacha: queuedActions.gacha,
      skipDay: queuedActions.skipDay,
      pause: queuedActions.pause,
      restart: queuedActions.restart,
      confirm: queuedActions.confirm,
      leftStep: queuedActions.leftStep,
      rightStep: queuedActions.rightStep,
      pick: queuedActions.pick,
      click: queuedActions.click
    };

    queuedActions.interact = false;
    queuedActions.rally = false;
    queuedActions.gacha = false;
    queuedActions.skipDay = false;
    queuedActions.pause = false;
    queuedActions.restart = false;
    queuedActions.confirm = false;
    queuedActions.leftStep = false;
    queuedActions.rightStep = false;
    queuedActions.pick = 0;
    queuedActions.click = null;

    Game.update(state, input, dt);

    var targetPage = getPageForPhase(state.phase);
    if (targetPage !== PAGE_MODE && PAGE_FILES[targetPage]) {
      navigating = true;
      persistBeforeNavigate(state);
      window.location.href = PAGE_FILES[targetPage];
      return;
    }

    if (Audio) {
      Audio.syncState(state);
    }
    Renderer.render(ctx, state);

    window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);
})();
