window.Bitcrown = window.Bitcrown || {};

Bitcrown.I18n = (function () {
  var STORAGE_KEY = 'bitcrown_lang';
  var ORDER = ['en', 'id', 'es'];

  var DICTS = {
    en: {},
    id: {
      // Title & menus
      '2D PIXEL KINGDOM DEFENSE': 'PERTAHANAN KERAJAAN PIXEL',
      'PLAY / STAGES': 'MAIN / STAGE',
      'HERO LOCKED': 'HERO TERKUNCI',
      'G: GACHA': 'G: GACHA',
      'B: ALMANAC': 'B: ALMANAK',
      'ROYAL ALMANAC': 'ALMANAK KERAJAAN',
      'ESC:BACK': 'ESC:KEMBALI',
      'WASD:SELECT   TAB:BOOKMARK   ESC:BACK': 'WASD:PILIH  TAB:BOOKMARK  ESC:KEMBALI',
      'LOCKED - GACHA': 'TERKUNCI-GACHA',
      'LOCKED! SUMMON IN GACHA': 'TERKUNCI! SUMMON DI GACHA',

      // Stage select
      'KINGDOM STAGES': 'STAGE KERAJAAN',
      'SPACE: START STAGE': 'SPACE: MULAI STAGE',
      'LOCKED': 'TERKUNCI',
      'OPEN': 'BUKA',
      'CLEAR': 'SELESAI',
      'LOCK': 'KUNCI',
      'ESC: BACK': 'ESC: KEMBALI',
      '1-5 / A-D: SELECT   G: GACHA': '1-5 / A-D: PILIH   G: GACHA',

      // Gacha
      'HERO ALTAR': 'ALTAR HERO',
      'SUMMONING...': 'MEMANGGIL...',
      'NEW HERO UNLOCKED!': 'HERO BARU TERBUKA!',
      'G/ESC: BACK': 'G/ESC: KEMBALI',
      'RARE 78%  EPIC 16%  LEG 6%': 'RARE 78%  EPIC 16%  LEG 6%',
      'R68 E20 L7 M3 A2%': 'R68 E20 L7 M3 A2%',
      'CAMPAIGN': 'KAMPANYE',
      'CHAOS REALM': 'CHAOS REALM',
      'CHAOS CLEARED!': 'CHAOS SELESAI!',
      'CHAOS DRAFT 1/2': 'DRAFT CHAOS 1/2',
      'CHAOS DRAFT 2/2 (EPIC/CURSED)': 'DRAFT 2/2 (EPIC/KUTUK)',
      'PITY GUARANTEES EPIC+ AT 5': 'PITY DIJAMIN EPIC+ DI 5',

      // Pause
      'PAUSED': 'JEDA',
      'RESUME': 'LANJUT',
      'RESTART': 'ULANG',
      'STAGE MENU': 'MENU STAGE',
      'MAIN MENU': 'MENU UTAMA',
      'SOUND ON': 'SUARA ON',
      'SOUND OFF': 'SUARA OFF',
      'P/ESC:RESUME  R:RESTART': 'P/ESC:LANJUT  R:ULANG',

      // Victory & Game Over
      'NEXT STAGE': 'STAGE BERIKUT',
      'ENDLESS MODE': 'MODE ENDLESS',
      'N: ENDLESS': 'N: ENDLESS',
      'R: STAGES': 'R: STAGE',
      'ALL STAGES CONQUERED!': 'SEMUA STAGE TAMAT!',
      'GAME OVER': 'KALAH',
      'THE KINGDOM FELL': 'KERAJAAN RUNTUH',
      'KEEP DESTROYED!': 'KASTIL HANCUR!',
      'CROWN LOST!': 'MAHKOTA HILANG!',
      'RETRY': 'ULANG',
      'STAGES': 'STAGE',
      'SPACE:RETRY  ESC:STAGES  G:GACHA': 'SPACE:ULANG ESC:STAGE G:GACHA',

      // Gameplay HUD & Banners
      'DEFEND!': 'BERTAHAN!',
      'BOSS WAVE': 'WAVE BOSS',
      'BLOOD MOON': 'BULAN DARAH',
      'BLOOD MOON!': 'BULAN DARAH!',
      'BLOOD MOON TONIGHT!': 'BULAN DARAH MALAM INI!',
      'DUSK FALLS': 'SENJA TIBA',
      'SLAY THE BOSS!': 'KALAHKAN BOSS!',
      'DEFEND THE KINGDOM!': 'LINDUNGI KERAJAAN!',
      'DAWN!': 'FAJAR!',
      'CHOOSE A ROYAL CARD': 'PILIH KARTU KERAJAAN',
      'BOSS REWARD! PICK A CARD': 'HADIAH BOSS! PILIH KARTU',
      '[1] [2] [3]  OR CLICK CARD': '[1] [2] [3]  ATAU KLIK KARTU',
      'WALL BREACHED!': 'TEMBOK JEBOL!',
      'BLOCKED!': 'TERTANGKIS!',
      'REPAIR COOLDOWN': 'JEDA PERBAIKAN',
      'BOSS SLAIN!': 'BOSS KALAH!',
      'SUMMON!': 'PANGGIL!',
      'ECO': 'EKO',
      'OFFENSE': 'SERANG',
      'DEFENSE': 'TAHAN',
      'CURSED': 'KUTUK',
      'MUTE': 'BISU',
      'SND': 'SUARA'
    },
    es: {
      // Title & menus
      '2D PIXEL KINGDOM DEFENSE': 'DEFENSA DE REINO PIXEL 2D',
      'PLAY / STAGES': 'JUGAR / FASES',
      'HERO LOCKED': 'BLOQUEADO',
      'G: GACHA': 'G: GACHA',
      'B: ALMANAC': 'B: ALMANAQUE',
      'ROYAL ALMANAC': 'ALMANAQUE REAL',
      'ESC:BACK': 'ESC:ATRAS',
      'WASD:SELECT   TAB:BOOKMARK   ESC:BACK': 'WASD:ELEGIR  TAB:MARCADOR  ESC:ATRAS',
      'LOCKED - GACHA': 'BLOQ - GACHA',
      'LOCKED! SUMMON IN GACHA': 'BLOQUEADO! USA GACHA',

      // Stage select
      'KINGDOM STAGES': 'FASES DEL REINO',
      'SPACE: START STAGE': 'SPACE: INICIAR',
      'LOCKED': 'BLOQUEADO',
      'OPEN': 'LIBRE',
      'CLEAR': 'LISTO',
      'LOCK': 'BLOQ',
      'ESC: BACK': 'ESC: ATRAS',
      '1-5 / A-D: SELECT   G: GACHA': '1-5 / A-D: ELEGIR  G: GACHA',

      // Gacha
      'HERO ALTAR': 'ALTAR HEROES',
      'SUMMONING...': 'INVOCANDO...',
      'NEW HERO UNLOCKED!': 'NUEVO HEROE!',
      'G/ESC: BACK': 'G/ESC: ATRAS',
      'RARE 78%  EPIC 16%  LEG 6%': 'RARO 78%  EPIC 16%  LEG 6%',
      'R69% E21% L7% MYTH 3%': 'R69% E21% L7% MIT 3%',
      'CAMPAIGN': 'CAMPANA',
      'CHAOS REALM': 'REINO CAOS',
      'CHAOS CLEARED!': 'CAOS SUPERADO!',
      'CHAOS DRAFT 1/2': 'DRAFT CAOS 1/2',
      'CHAOS DRAFT 2/2 (EPIC/CURSED)': 'DRAFT 2/2 (EPIC/MALD)',
      'PITY GUARANTEES EPIC+ AT 5': 'PITY EPIC+ ASEGURADO EN 5',

      // Pause
      'PAUSED': 'PAUSA',
      'RESUME': 'SEGUIR',
      'RESTART': 'REINICIAR',
      'STAGE MENU': 'MENU FASES',
      'MAIN MENU': 'MENU INICIO',
      'SOUND ON': 'AUDIO ON',
      'SOUND OFF': 'AUDIO OFF',
      'P/ESC:RESUME  R:RESTART': 'P/ESC:SEGUIR  R:REINICIAR',

      // Victory & Game Over
      'NEXT STAGE': 'SIGUIENTE',
      'ENDLESS MODE': 'MODO SIN FIN',
      'N: ENDLESS': 'N: SIN FIN',
      'R: STAGES': 'R: FASES',
      'ALL STAGES CONQUERED!': 'TODO CONQUISTADO!',
      'GAME OVER': 'DERROTA',
      'THE KINGDOM FELL': 'EL REINO CAYO',
      'KEEP DESTROYED!': 'CASTILLO CAIDO!',
      'CROWN LOST!': 'CORONA PERDIDA!',
      'RETRY': 'REINTENTAR',
      'STAGES': 'FASES',
      'SPACE:RETRY  ESC:STAGES  G:GACHA': 'SPACE:REINT ESC:FASES G:GACHA',

      // Gameplay HUD & Banners
      'DEFEND!': 'DEFIENDE!',
      'BOSS WAVE': 'OLEADA JEFE',
      'BLOOD MOON': 'LUNA SANGRE',
      'BLOOD MOON!': 'LUNA SANGRE!',
      'BLOOD MOON TONIGHT!': 'LUNA SANGRE HOY!',
      'DUSK FALLS': 'ANOCHECE',
      'SLAY THE BOSS!': 'VENCE AL JEFE!',
      'DEFEND THE KINGDOM!': 'DEFIENDE EL REINO!',
      'DAWN!': 'AMANECER!',
      'CHOOSE A ROYAL CARD': 'ELIGE UNA CARTA REAL',
      'BOSS REWARD! PICK A CARD': 'PREMIO JEFE! ELIGE CARTA',
      '[1] [2] [3]  OR CLICK CARD': '[1] [2] [3]  O CLIC CARTA',
      'WALL BREACHED!': 'MURO ROTO!',
      'BLOCKED!': 'BLOQUEADO!',
      'REPAIR COOLDOWN': 'ESPERA REPARAR',
      'BOSS SLAIN!': 'JEFE CAIDO!',
      'SUMMON!': 'INVOCAR!',
      'ECO': 'ECO',
      'OFFENSE': 'ATAQUE',
      'DEFENSE': 'DEFENSA',
      'CURSED': 'MALDITA',
      'MUTE': 'MUDO',
      'SND': 'SON'
    }
  };

  var current = 'en';
  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && ORDER.indexOf(saved) !== -1) {
      current = saved;
    }
  } catch (e) {
    current = 'en';
  }

  function getLang() {
    return current;
  }

  function setLang(code) {
    if (ORDER.indexOf(code) === -1) {
      return current;
    }
    current = code;
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {
      // Ignore storage errors
    }
    if (Bitcrown.Audio) {
      Bitcrown.Audio.play('ui_click');
    }
    return current;
  }

  function cycleLang() {
    var idx = ORDER.indexOf(current);
    var next = ORDER[(idx + 1) % ORDER.length];
    return setLang(next);
  }

  function t(input) {
    if (current === 'en' || input === null || input === undefined) {
      return String(input);
    }
    var key = String(input).toUpperCase();
    var dict = DICTS[current];
    if (dict && dict[key]) {
      return dict[key];
    }

    // Dynamic prefix/pattern translations
    if (current === 'id') {
      if (key.indexOf('DAY ') === 0) return 'HARI ' + key.slice(4);
      if (key.indexOf('NIGHT ') === 0) return 'MALAM ' + key.slice(6);
      if (key.indexOf('FOES:') === 0) return 'MUSUH:' + key.slice(5);
      if (key.indexOf('COST: ') === 0) return 'BIAYA: ' + key.slice(6);
      if (key.indexOf('NEED ') === 0) return 'PERLU ' + key.slice(5);
      if (key.indexOf('SPACE: SUMMON ') === 0) return 'SPACE: SUMMON ' + key.slice(14);
      if (key.indexOf('SCORE: ') === 0) return 'SKOR: ' + key.slice(7);
      var m1 = key.match(/^STAGE (\d+) CLEARED!$/);
      if (m1) return 'STAGE ' + m1[1] + ' SELESAI!';
      var m2 = key.match(/^STAGE (\d+) UNLOCKED!$/);
      if (m2) return 'STAGE ' + m2[1] + ' TERBUKA!';
    } else if (current === 'es') {
      if (key.indexOf('DAY ') === 0) return 'DIA ' + key.slice(4);
      if (key.indexOf('NIGHT ') === 0) return 'NOCHE ' + key.slice(6);
      if (key.indexOf('FOES:') === 0) return 'ENEM:' + key.slice(5);
      if (key.indexOf('COST: ') === 0) return 'COSTE: ' + key.slice(6);
      if (key.indexOf('NEED ') === 0) return 'FALTA ' + key.slice(5);
      if (key.indexOf('SCORE: ') === 0) return 'PUNTOS: ' + key.slice(7);
      var s1 = key.match(/^STAGE (\d+) CLEARED!$/);
      if (s1) return 'FASE ' + s1[1] + ' LISTA!';
      var s2 = key.match(/^STAGE (\d+) UNLOCKED!$/);
      if (s2) return 'FASE ' + s2[1] + ' ABIERTA!';
    }

    return String(input);
  }

  return {
    ORDER: ORDER,
    getLang: getLang,
    setLang: setLang,
    cycleLang: cycleLang,
    t: t
  };
})();
