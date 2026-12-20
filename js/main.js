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
    almanac: 'almanac.html',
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
    if (phase === 'almanac') {
      return 'almanac';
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
      lastMode: currentState.mode || 'campaign',
      chaosClears: currentState.chaosClears || 0,
      unlockedStage: currentState.unlockedStage || 1,
      clearedStages: currentState.clearedStages || [],
      lastStageId: World.isStageUnlocked(currentState, currentState.stageId) ? currentState.stageId : 1,
      defeatedEnemies: currentState.defeatedEnemies || {}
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
    almanac: false,
    tab: false,
    skipDay: false,
    pause: false,
    restart: false,
    confirm: false,
    leftStep: false,
    rightStep: false,
    upStep: false,
    downStep: false,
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
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'Tab' ||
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
    } else if (code === 'KeyW' || code === 'ArrowUp') {
      queuedActions.upStep = true;
    } else if (code === 'KeyS' || code === 'ArrowDown') {
      queuedActions.downStep = true;
    } else if (code === 'Tab') {
      queuedActions.tab = true;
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
    } else if (code === 'KeyB') {
      queuedActions.almanac = true;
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
        var activePointers = {};

        btn.addEventListener('contextmenu', function (e) {
          e.preventDefault();
        });

        btn.addEventListener('pointerdown', function (e) {
          e.preventDefault();
          if (Audio) {
            Audio.unlock();
          }
          activePointers[e.pointerId] = true;
          if (btn.setPointerCapture) {
            try {
              btn.setPointerCapture(e.pointerId);
            } catch (err) {}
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
          } else if (action === 'skipDay') {
            queuedActions.skipDay = true;
          }
        });

        function release(e) {
          if (e && e.pointerId !== undefined) {
            delete activePointers[e.pointerId];
          } else {
            activePointers = {};
          }
          if (Object.keys(activePointers).length === 0) {
            btn.classList.remove('is-active');
            if (action === 'left' || action === 'right') {
              touchHeld[action] = false;
            }
          }
        }

        btn.addEventListener('pointerup', release);
        btn.addEventListener('pointercancel', release);
        btn.addEventListener('lostpointercapture', release);
      })(buttons[i]);
    }
  }

  function bindFullscreenButton() {
    var fsBtn = document.querySelector('[data-action="fullscreen"]');
    if (!fsBtn) {
      return;
    }
    var docEl = document.documentElement;
    var reqFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    var exitFs = document.exitFullscreen || document.webkitExitFullscreen;
    if (!reqFs) {
      fsBtn.hidden = true;
      return;
    }

    function updateFsLabel() {
      var isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      fsBtn.textContent = isFs ? '✕' : '⛶';
      fsBtn.setAttribute('aria-label', isFs ? 'Exit Fullscreen' : 'Fullscreen');
    }

    fsBtn.addEventListener('click', function () {
      if (Audio) {
        Audio.unlock();
      }
      var isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (isFs && exitFs) {
        try {
          exitFs.call(document);
        } catch (err) {}
      } else {
        try {
          var p = reqFs.call(docEl);
          if (p && p.catch) {
            p.catch(function () {});
          }
        } catch (err) {}
      }
    });

    document.addEventListener('fullscreenchange', updateFsLabel);
    document.addEventListener('webkitfullscreenchange', updateFsLabel);
    updateFsLabel();
  }

  function handleCanvasTap(clientX, clientY) {
    if (Audio) {
      Audio.unlock();
    }
    var rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }
    var lx = Math.round(((clientX - rect.left) / rect.width) * CONFIG.WIDTH);
    var ly = Math.round(((clientY - rect.top) / rect.height) * CONFIG.HEIGHT);
    // Slightly enlarged touch-friendly hitboxes for bottom-right badges
    if (Audio && lx >= 292 && lx <= CONFIG.WIDTH && ly >= 162 && ly <= CONFIG.HEIGHT) {
      Audio.toggleMute();
      return;
    }
    if (I18n && lx >= 266 && lx <= 291 && ly >= 162 && ly <= CONFIG.HEIGHT) {
      I18n.cycleLang();
      return;
    }
    queuedActions.click = { x: lx, y: ly };
  }

  canvas.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });

  if (window.PointerEvent) {
    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      handleCanvasTap(e.clientX, e.clientY);
    });
  } else {
    canvas.addEventListener('click', function (e) {
      handleCanvasTap(e.clientX, e.clientY);
    });
  }

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  window.addEventListener('blur', handleBlur);
  bindTouchControls();
  bindFullscreenButton();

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
      almanac: queuedActions.almanac,
      tab: queuedActions.tab,
      skipDay: queuedActions.skipDay,
      pause: queuedActions.pause,
      restart: queuedActions.restart,
      confirm: queuedActions.confirm,
      leftStep: queuedActions.leftStep,
      rightStep: queuedActions.rightStep,
      upStep: queuedActions.upStep,
      downStep: queuedActions.downStep,
      pick: queuedActions.pick,
      click: queuedActions.click
    };

    queuedActions.interact = false;
    queuedActions.rally = false;
    queuedActions.gacha = false;
    queuedActions.almanac = false;
    queuedActions.tab = false;
    queuedActions.skipDay = false;
    queuedActions.pause = false;
    queuedActions.restart = false;
    queuedActions.confirm = false;
    queuedActions.leftStep = false;
    queuedActions.rightStep = false;
    queuedActions.upStep = false;
    queuedActions.downStep = false;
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
