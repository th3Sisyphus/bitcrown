window.Bitcrown = window.Bitcrown || {};

Bitcrown.Sprites = (function () {
  var PALETTES = {
    squire: {
      'H': '#7d5b42', // Plain cap / hair
      'D': '#4f3828', // Dark cloth
      'T': '#a8906b', // Simple tunic
      'B': '#635341', // Pants / belt
      'S': '#f0c4a0', // Skin
      'E': '#1c1b29'  // Eyes / boots
    },
    alchemist: {
      'H': '#543c2c', // Hair / leather
      'G': '#f0b93d', // Brass goggles
      'L': '#80f5ff', // Goggle lens
      'C': '#313a4d', // Coat
      'D': '#1d2230', // Dark coat
      'P': '#43f07a', // Emerald potion
      'W': '#e8f5ff', // Flask glass
      'S': '#f0c29e', // Skin
      'E': '#181c24'  // Boots
    },
    pyromancer: {
      'H': '#9c1f32', // Crimson hood
      'D': '#5c111e', // Dark robe
      'R': '#d93848', // Robe trim
      'O': '#ff9f43', // Flame orange
      'Y': '#ffe66d', // Flame core
      'W': '#7a4b2a', // Staff wood
      'S': '#f0c29e', // Skin
      'E': '#1c141a'  // Eyes / boots
    },
    valkyrie: {
      'G': '#ffd24a', // Gold helm/trim
      'O': '#c9891f', // Gold shadow
      'W': '#f5f7ff', // Wings / armor
      'L': '#c7d6f5', // Wing shade
      'B': '#426fc4', // Royal sash
      'C': '#80f5ff', // Spear glow
      'S': '#f5cbb0', // Skin
      'E': '#1b1d2b'  // Eyes / boots
    },
    gem: {
      'W': '#e0ffff',
      'L': '#64f4ff',
      'M': '#1cb8d9',
      'D': '#0d6e8f'
    },
    king: {
      'G': '#ffd24a', // Crown gold
      'O': '#c9891f', // Crown shadow
      'S': '#f3c6a5', // Skin
      'E': '#1c1b29', // Eyes / boots
      'H': '#593e2e', // Beard / hair
      'R': '#c82b3b', // Royal cape / tunic
      'D': '#8f1b2b', // Cape shadow
      'B': '#34559a', // Tunic blue
      'W': '#f5f2e6'  // Belt / trim
    },
    warden: {
      'H': '#aeb9cc', // Steel helm
      'D': '#5b667a', // Dark steel
      'L': '#dfe6f2', // Silver shine
      'B': '#2f5aa8', // Blue tabard
      'G': '#f4c542', // Gold cross / trim
      'E': '#181c24', // Visor / boots
      'S': '#8ea0b5'  // Shield body
    },
    ranger: {
      'H': '#2f6e4a', // Hood green
      'D': '#1b422c', // Dark cloak
      'L': '#58a86f', // Highlight green
      'S': '#f0c29e', // Skin
      'E': '#181c24', // Eyes / boots
      'B': '#8c5830', // Leather / bow
      'Y': '#e8c468'  // Clasp
    },
    garcher: {
      'G': '#6ab04c',
      'D': '#3e7030',
      'E': '#ff5252',
      'R': '#9e2a3b',
      'B': '#6d4c3d',
      'W': '#a87444',
      'T': '#e8e2cc'
    },
    mage: {
      'P': '#5c2d91',
      'D': '#30144d',
      'L': '#9b5de5',
      'E': '#ff9f43',
      'G': '#ffd24a',
      'S': '#211c2b'
    },
    necromancer: {
      'P': '#4a1c6e',
      'D': '#210a33',
      'L': '#b06ef3',
      'W': '#e8eef2',
      'E': '#ff2e63',
      'G': '#60f0ff',
      'B': '#4f3a61'
    },
    wyvern: {
      'R': '#c82b3b',
      'D': '#6b1420',
      'L': '#ff5c5c',
      'O': '#ff9f43',
      'Y': '#ffe66d',
      'W': '#f5ecd8',
      'E': '#180c12'
    },
    crown: {
      'G': '#ffd24a',
      'O': '#c9891f',
      'R': '#d93848'
    },
    slime: {
      'L': '#8ff073',
      'M': '#43c559',
      'D': '#217a3d',
      'W': '#e9ffe0',
      'E': '#132418'
    },
    goblin: {
      'G': '#6ab04c',
      'D': '#3e7030',
      'E': '#f23c3c',
      'B': '#6d4c3d',
      'L': '#9b745d',
      'C': '#4a3022',
      'T': '#e8e2cc'
    },
    skeleton: {
      'W': '#eef2f5',
      'G': '#b8c4cf',
      'D': '#626f80',
      'S': '#8ea0b5',
      'I': '#434d5c',
      'E': '#181c24'
    },
    bat: {
      'P': '#6e4591',
      'D': '#3e2359',
      'L': '#9c6cc4',
      'E': '#ff4d6d'
    },
    sapper: {
      'G': '#78b852',
      'D': '#3f6e2d',
      'E': '#ffdd59',
      'B': '#3a2b28',
      'R': '#d93848',
      'O': '#ff9f43',
      'Y': '#ffe66d'
    },
    warlord: {
      'G': '#4c8f38',
      'D': '#28541c',
      'E': '#ff3838',
      'A': '#5a647a',
      'L': '#9ba6bd',
      'R': '#b52236',
      'H': '#e8dfc5',
      'O': '#f0b93d'
    },
    troll: {
      'S': '#6d7a82',
      'L': '#8fa0ab',
      'D': '#434e57',
      'E': '#ff5252',
      'C': '#7a4b2a',
      'B': '#4f301b',
      'T': '#ede6d3'
    },
    archer: {
      'H': '#2f6c47',
      'D': '#1e472f',
      'S': '#f0c09b',
      'E': '#1b1d2b',
      'W': '#8b5a36',
      'B': '#c9935b'
    },
    coin: {
      'Y': '#ffe66d',
      'G': '#f4b41b',
      'O': '#b87014',
      'W': '#fff7c2'
    },
    hud: {
      'Y': '#ffd24a',
      'O': '#e08b22',
      'W': '#f5f2e6',
      'B': '#9db4ff',
      'S': '#6d7ca6',
      'G': '#f4b41b',
      'D': '#b87014',
      'R': '#c82b3b'
    }
  };

  var KING_IDLE = [
    '..G..G..G...',
    '..GGGGGGG...',
    '..OOOOOOO...',
    '..SSSSSSS...',
    '..SEESEES...',
    '..SHHHHHS...',
    '.DRRRRRR....',
    '.DRBBBBBW...',
    '.DRBBBBBR...',
    '.DRBBBBBD...',
    '.DRGGGGGD...',
    '..BBBBBB....',
    '..BB..BB....',
    '..BB..BB....',
    '..EE..EE....',
    '..EE..EE....'
  ];

  var KING_WALK_1 = [
    '..G..G..G...',
    '..GGGGGGG...',
    '..OOOOOOO...',
    '..SSSSSSS...',
    '..SEESEES...',
    '..SHHHHHS...',
    'DDRRRRRR....',
    'DDRBBBBBW...',
    'DDRBBBBBR...',
    '.DRBBBBBD...',
    '.DRGGGGGD...',
    '..BBBBBB....',
    '.BB....BB...',
    '.BB....BB...',
    '.EE.....EE..',
    '............'
  ];

  var KING_WALK_2 = [
    '............',
    '..G..G..G...',
    '..GGGGGGG...',
    '..OOOOOOO...',
    '..SSSSSSS...',
    '..SEESEES...',
    '..SHHHHHS...',
    '.DRRRRRR....',
    '.DRBBBBBW...',
    '.DRBBBBBR...',
    '.DRGGGGGD...',
    '..BBBBBB....',
    '...BB.BB....',
    '..BB...BB...',
    '..EE...EE...',
    '............'
  ];

  var WARDEN_IDLE = [
    '...LLLLLL...',
    '..LHHHHHHL..',
    '..HHGHHGHH..',
    '..HEEEEEHH..',
    '..HDDDDDHH..',
    '.DHHBBBBHSL.',
    '.DHBBBBBGSL.',
    '.DHBBGGGBSL.',
    '.DHBBBBBGSL.',
    '.DHBBBBBHSL.',
    '..DDGGGGDSL.',
    '..BBBBBBDD..',
    '..DD..DD....',
    '..HH..HH....',
    '..EE..EE....',
    '..EE..EE....'
  ];

  var WARDEN_WALK_1 = [
    '...LLLLLL...',
    '..LHHHHHHL..',
    '..HHGHHGHH..',
    '..HEEEEEHH..',
    '..HDDDDDHH..',
    'DDHHBBBBHSL.',
    'DDHBBBBBGSL.',
    '.DHBBGGGBSL.',
    '.DHBBBBBGSL.',
    '.DHBBBBBHSL.',
    '..DDGGGGDSL.',
    '..BBBBBBDD..',
    '.DD....DD...',
    '.HH....HH...',
    '.EE.....EE..',
    '............'
  ];

  var WARDEN_WALK_2 = [
    '............',
    '...LLLLLL...',
    '..LHHHHHHL..',
    '..HHGHHGHH..',
    '..HEEEEEHH..',
    '..HDDDDDHH..',
    '.DHHBBBBHSL.',
    '.DHBBBBBGSL.',
    '.DHBBGGGBSL.',
    '.DHBBBBBGSL.',
    '.DHBBBBBHSL.',
    '..DDGGGGDSL.',
    '...BB.BBDD..',
    '..HH...HH...',
    '..EE...EE...',
    '............'
  ];

  var RANGER_IDLE = [
    '...LLLLL....',
    '..LHHHHHL...',
    '.DHHSSSHD...',
    '.DHSEESHD.B.',
    '..DHHHHD..BB',
    '.DDHHHHD..B.',
    '.DDHHYHD..B.',
    '.DDHHHHDBBB.',
    '.DDHHHHH..B.',
    '.DDHHHHH..BB',
    '..DDDDDD..B.',
    '..BB..BB....',
    '..HH..HH....',
    '..BB..BB....',
    '..EE..EE....',
    '............'
  ];

  var RANGER_WALK_1 = [
    '...LLLLL....',
    '..LHHHHHL...',
    '.DHHSSSHD...',
    '.DHSEESHD.B.',
    '..DHHHHD..BB',
    'DDDHHHHD..B.',
    'DDDHHYHD..B.',
    '.DDHHHHDBBB.',
    '.DDHHHHH..B.',
    '.DDHHHHH..BB',
    '..DDDDDD..B.',
    '.BB....BB...',
    '.HH....HH...',
    '.EE.....EE..',
    '............',
    '............'
  ];

  var RANGER_WALK_2 = [
    '............',
    '...LLLLL....',
    '..LHHHHHL...',
    '.DHHSSSHD...',
    '.DHSEESHD.B.',
    '..DHHHHD..BB',
    '.DDHHHHD..B.',
    '.DDHHYHD..B.',
    '.DDHHHHDBBB.',
    '.DDHHHHH..B.',
    '.DDHHHHH..BB',
    '..DDDDDD..B.',
    '...HH.HH....',
    '..BB...BB...',
    '..EE...EE...',
    '............'
  ];

  var SQUIRE_IDLE = [
    '............',
    '...HHHHH....',
    '..HHHHHHH...',
    '..DSSSSSD...',
    '..DSEESED...',
    '..DSSSSSD...',
    '..TTTTTTT...',
    '.DTTTTTTTD..',
    '.DTTBBTTTD..',
    '.DTTTTTTTD..',
    '..BBBBBBB...',
    '..BB...BB...',
    '..DD...DD...',
    '..EE...EE...',
    '..EE...EE...',
    '............'
  ];

  var SQUIRE_WALK_1 = [
    '............',
    '...HHHHH....',
    '..HHHHHHH...',
    '..DSSSSSD...',
    '..DSEESED...',
    '..DSSSSSD...',
    '..TTTTTTT...',
    'DDTTTTTTT...',
    'DDTTBBTTTD..',
    '.DTTTTTTTD..',
    '..BBBBBBB...',
    '.BB.....BB..',
    '.DD.....DD..',
    '.EE......EE.',
    '............',
    '............'
  ];

  var SQUIRE_WALK_2 = [
    '............',
    '............',
    '...HHHHH....',
    '..HHHHHHH...',
    '..DSSSSSD...',
    '..DSEESED...',
    '..DSSSSSD...',
    '..TTTTTTT...',
    '.DTTBBTTTD..',
    '.DTTTTTTTD..',
    '..BBBBBBB...',
    '...BB.BB....',
    '..DD...DD...',
    '..EE...EE...',
    '............',
    '............'
  ];

  var ALCHEMIST_IDLE = [
    '...GG.GG....',
    '..GLLGLLG...',
    '..HHHHHHH...',
    '..SSSSSSS...',
    '..SEESEES...',
    '..SHHHHHS...',
    '.DCCCCCCC.W.',
    '.DCCGGGCDWPW',
    '.DCCCCCCDWPP',
    '.DCCCCCCDWPP',
    '.DDDDDDDD.W.',
    '..CCCCCC....',
    '..DD..DD....',
    '..EE..EE....',
    '..EE..EE....',
    '............'
  ];

  var ALCHEMIST_WALK_1 = [
    '...GG.GG....',
    '..GLLGLLG...',
    '..HHHHHHH...',
    '..SSSSSSS...',
    '..SEESEES...',
    '..SHHHHHS...',
    'DDCCCCCCC.W.',
    'DDCCGGGCDWPW',
    '.DCCCCCCDWPP',
    '.DCCCCCCDWPP',
    '..DDDDDDD.W.',
    '.CC....CC...',
    '.DD....DD...',
    '.EE.....EE..',
    '............',
    '............'
  ];

  var ALCHEMIST_WALK_2 = [
    '............',
    '...GG.GG....',
    '..GLLGLLG...',
    '..HHHHHHH...',
    '..SSSSSSS...',
    '..SEESEES...',
    '..SHHHHHS...',
    '.DCCCCCCC.W.',
    '.DCCGGGCDWPW',
    '.DCCCCCCDWPP',
    '..DDDDDDD.W.',
    '...CC.CC....',
    '..DD...DD...',
    '..EE...EE...',
    '............',
    '............'
  ];

  var PYRO_IDLE = [
    '....HHHH....',
    '...HHHHHH.Y.',
    '..HHRRRRHOYO',
    '..HHSSSSHOOO',
    '..HHSEESHHW.',
    '..HHRRRRHHW.',
    '.DRRRRRRDRW.',
    '.DRROOORDRW.',
    '.DRRRRRRDRW.',
    '.DRRRRRRDRW.',
    '.DDRRRRRDDW.',
    '..DDDDDDDD..',
    '..DD....DD..',
    '..EE....EE..',
    '..EE....EE..',
    '............'
  ];

  var PYRO_WALK_1 = [
    '....HHHH..Y.',
    '...HHHHHHOYO',
    '..HHRRRRHOOO',
    '..HHSSSSHHW.',
    '..HHSEESHHW.',
    '..HHRRRRHHW.',
    'DDRRRRRRDRW.',
    'DDRROOORDRW.',
    '.DRRRRRRDRW.',
    '.DRRRRRRDRW.',
    '..DDDDDDDDW.',
    '.DD.....DD..',
    '.EE......EE.',
    '............',
    '............',
    '............'
  ];

  var PYRO_WALK_2 = [
    '............',
    '....HHHH....',
    '...HHHHHH.Y.',
    '..HHRRRRHOYO',
    '..HHSSSSHOOO',
    '..HHSEESHHW.',
    '..HHRRRRHHW.',
    '.DRRRRRRDRW.',
    '.DRROOORDRW.',
    '.DRRRRRRDRW.',
    '..DDDDDDDDW.',
    '...DD..DD...',
    '..EE....EE..',
    '..EE....EE..',
    '............',
    '............'
  ];

  var VALKYRIE_IDLE = [
    '.WG..GG..GW.',
    '..GGGGGGGG..',
    '..GOSSSSOG.C',
    '..GOSEESOGCC',
    'WW.OSSSSO.CC',
    'WLWGGGGGG.GC',
    'WLLWBBBBW.G.',
    '.WLWGGGGW.G.',
    '.W.WBBBBW.G.',
    '...WBBBBW.G.',
    '...GG..GG.G.',
    '...LL..LL...',
    '...GG..GG...',
    '...EE..EE...',
    '...EE..EE...',
    '............'
  ];

  var VALKYRIE_WALK_1 = [
    '.WG..GG..GW.',
    '..GGGGGGGG..',
    '..GOSSSSOG.C',
    '..GOSEESOGCC',
    'WW.OSSSSO.CC',
    'WLWGGGGGG.GC',
    'WLLWBBBBW.G.',
    '.WLWGGGGW.G.',
    '.W.WBBBBW.G.',
    '...WBBBBW.G.',
    '..GG....GG..',
    '..LL....LL..',
    '..EE.....EE.',
    '............',
    '............',
    '............'
  ];

  var VALKYRIE_WALK_2 = [
    '............',
    '.WG..GG..GW.',
    '..GGGGGGGG..',
    '..GOSSSSOG.C',
    '..GOSEESOGCC',
    'WW.OSSSSO.CC',
    'WLWGGGGGG.GC',
    'WLLWBBBBW.G.',
    '.WLWGGGGW.G.',
    '...WBBBBW.G.',
    '...GG..GG.G.',
    '..LL...LL...',
    '..EE...EE...',
    '............',
    '............',
    '............'
  ];

  var GARCHER_1 = [
    '..GG..GG....',
    '.GGGGGGGG...',
    '..GERRRGG.W.',
    '..GGGGGGG.WW',
    '...GGTTGG.W.',
    '..RRRRRRR.W.',
    '.DRRRRRRWWWB',
    '..BBBBBBB.W.',
    '..DDDDDDD.WW',
    '..DD...DD.W.',
    '..DD...DD...',
    '..BB...BB...',
    '..BB...BB...',
    '............',
    '............'
  ];

  var GARCHER_2 = [
    '............',
    '..GG..GG....',
    '.GGGGGGGG...',
    '..GERRRGG.W.',
    '..GGGGGGG.WW',
    '...GGTTGG.W.',
    '..RRRRRRR.W.',
    '.DRRRRRRWWWB',
    '..BBBBBBB.W.',
    '..DDDDDDD.WW',
    '...DD.DD..W.',
    '..DD...DD...',
    '..BB...BB...',
    '............',
    '............'
  ];

  var MAGE_1 = [
    '....LLLL....',
    '...LPPPPL...',
    '..LLPPPPLL..',
    '..PPPPPPPP..',
    '..PSEESEPP.G',
    '..PSSSSSPP.G',
    '...PPPPPP..G',
    '..PPPPPPPP.G',
    '.DPPGPPPGPDG',
    '.DPPPPPPPPDG',
    '.DPPPPPPPPD.',
    '..DDDDDDDD..',
    '..PPPPPPPP..',
    '..DD....DD..',
    '..DD....DD..',
    '............'
  ];

  var MAGE_2 = [
    '............',
    '....LLLL....',
    '...LPPPPL...',
    '..LLPPPPLL..',
    '..PPPPPPPP.E',
    '..PSEESEPP.G',
    '..PSSSSSPP.G',
    '...PPPPPP..G',
    '..PPPPPPPP.G',
    '.DPPGPPPGPDG',
    '.DPPPPPPPPD.',
    '.DPPPPPPPPD.',
    '..DDDDDDDD..',
    '...PP..PP...',
    '..DD....DD..',
    '............'
  ];

  var NECRO_1 = [
    '......LLLLLL......',
    '....LLPPPPPPLL....',
    '...LPPPPPPPPPPL...',
    '...PPWWWWWWWWPP...',
    '...PPWWEEWWEEPP.GG',
    '...PPWWWWWGGWPP.GG',
    '..DPPPWWWWWWPPPD.B',
    '..DPPPBBBBBBPPPD.B',
    '.DDPPPPPLLLPPPPD.B',
    '.DDPPPPPPPPPPPPD.B',
    '.DDPPPPPLLLPPPPD.B',
    '.DDPPBBBBBBBBPPD.B',
    '..DDPPPPPPPPPPDD.B',
    '..DDPPPPPPPPPPDD.B',
    '..DDPPPPPPPPPPDD.B',
    '..DDDDDDDDDDDDDD.B',
    '...PPPPP..PPPPP..B',
    '...PPPPP..PPPPP...',
    '...DDDDD..DDDDD...',
    '...DDDDD..DDDDD...',
    '..................',
    '..................'
  ];

  var NECRO_2 = [
    '..................',
    '......LLLLLL......',
    '....LLPPPPPPLL....',
    '...LPPPPPPPPPPL.GG',
    '...PPWWWWWWWWPP.GG',
    '...PPWWEEWWEEPP..B',
    '...PPWWWWWGGWPP..B',
    '..DPPPWWWWWWPPPD.B',
    '..DPPPBBBBBBPPPD.B',
    '.DDPPPPPLLLPPPPD.B',
    '.DDPPPPPPPPPPPPD.B',
    '.DDPPPPPLLLPPPPD.B',
    '.DDPPBBBBBBBBPPD.B',
    '..DDPPPPPPPPPPDD.B',
    '..DDPPPPPPPPPPDD.B',
    '..DDPPPPPPPPPPDD.B',
    '..DDDDDDDDDDDDDD.B',
    '...PPPPP..PPPPP...',
    '..PPPPP....PPPPP..',
    '..DDDDD....DDDDD..',
    '..................',
    '..................'
  ];

  var WYVERN_1 = [
    'DDDD................WWWW',
    'DRRRDD............WWRRR.',
    '.DRRRRDDD..LLLL..WWRRRO.',
    '..DRRRRRRRRRRRRRRRRRRYY.',
    '...DRRRRRRRRRRRERRRROOY.',
    '....DDRRRRRRRRRRRRRRRO..',
    '.....DDRRRRLLRRRRRRDD...',
    '......DDDDRRRRRRRDDD....',
    '....DDD...DRRRRRDD......',
    '..DDD......DRRRDD.......',
    '.DD.........DRDD........',
    '.............DD.........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................'
  ];

  var WYVERN_2 = [
    '........................',
    '........................',
    '....................WWWW',
    '..................WWRRR.',
    '...........LLLL..WWRRRO.',
    '....RRRRRRRRRRRRRRRRRYY.',
    '...RRRRRRRRRRRRERRRROOY.',
    '..DDRRRRRRRRRRRRRRRRRO..',
    '.DRRRRDDDDDLLRRRRRRDD...',
    'DRRRRDDDDDDRRRRRRDDD....',
    'DRRRDD....DRRRRRDD......',
    '.DDDD......DRRRDD.......',
    '..DD........DRDD........',
    '.............DD.........',
    '........................',
    '........................',
    '........................',
    '........................'
  ];

  var CROWN = [
    'G..G..G',
    'GGGGGGG',
    'GRGRGRG',
    'GGGGGGG',
    'OOOOOOO'
  ];

  var SLIME_1 = [
    '....MMMM....',
    '..MMLLLLMM..',
    '.MLWWLLLLMM.',
    '.MLWLLLLLLM.',
    'MLLLLEELLLLM',
    'MLLLLEELLLLM',
    'MMMMLLLLMMMM',
    'DMMMMMMMMMMD',
    'DDDDDDDDDDDD',
    '.DDDDDDDDDD.'
  ];

  var SLIME_2 = [
    '............',
    '............',
    '..MMMMMMMM..',
    '.MLLWWLLLLM.',
    'MLLLLEELLLLM',
    'MLLLLEELLLLM',
    'MMMMLLLLMMMM',
    'DMMMMMMMMMMD',
    'DDDDDDDDDDDD',
    'DDDDDDDDDDDD'
  ];

  var GOBLIN_1 = [
    '..GG....GG..',
    '.GGGGGGGGGG.',
    '..GGGDDGGG..',
    '..GEGGGGGE..',
    '..GGGGGGGG..',
    '...GGTTGG...',
    '..BBBBBBBB..',
    '.CBBBBBBBBC.',
    'CCBBLLLLBBCC',
    '.CBBBBBBBB..',
    '..DDDDDDDD..',
    '..DD....DD..',
    '..DD....DD..',
    '..CC....CC..',
    '............'
  ];

  var GOBLIN_2 = [
    '............',
    '..GG....GG..',
    '.GGGGGGGGGG.',
    '..GGGDDGGG..',
    '..GEGGGGGE..',
    '..GGGGGGGG..',
    '...GGTTGG...',
    '..BBBBBBBB..',
    '.CBBBBBBBBC.',
    '.CBBLLLLBBC.',
    '..BBBBBBBB..',
    '..DDDDDDDD..',
    '...DD..DD...',
    '..CC....CC..',
    '..CC....CC..'
  ];

  var ARCHER = [
    '..HHHH..',
    '.HHHHHH.',
    '.HHSSSH.',
    '.HHSEEB.',
    '..HHHHB.',
    '.DDDDDB.',
    '.DDDDDB.',
    '.DDDDWB.',
    '..DDDD..',
    '..DD.D..',
    '..EE.E..',
    '........'
  ];

  var COIN_1 = [
    '.YYYY.',
    'YWWGGY',
    'YWGGGY',
    'YGGGGO',
    'YGGGOO',
    '.OOOO.'
  ];

  var COIN_2 = [
    '..YY..',
    '.YWGY.',
    '.YWGY.',
    '.YGGO.',
    '.YGGO.',
    '..OO..'
  ];

  var ICON_SUN = [
    '..Y.Y..',
    '.YYYYY.',
    'YYOOYYY',
    '.YYYYY.',
    'YYOYYYY',
    '.YYYYY.',
    '..Y.Y..'
  ];

  var ICON_MOON = [
    '..BBB..',
    '.BBWBB.',
    '.BB....',
    '.BB....',
    '.BB..S.',
    '.BBBB..',
    '..BBB..'
  ];

  var ICON_COIN = [
    '.YYYY.',
    'YWGGGY',
    'YWGGGO',
    'YGGGGO',
    'YGGGOO',
    '.OOOO.'
  ];

  var ICON_SKULL = [
    '.WWWWW.',
    'WWWWWWW',
    'WRRWRRW',
    'WWWWWWW',
    '.WWRWW.',
    '.W.W.W.',
    '.......'
  ];

  var ICON_GEM = [
    '.WLLW.',
    'WLMMMW',
    'LMMMMD',
    '.LMMD.',
    '..MD..',
    '..DD..'
  ];

  var SKELETON_1 = [
    '...WWWWW....',
    '..WWWWWWW...',
    '..WEEWEEW...',
    '...WGGGW.SS.',
    '..GGGIGG.SSS',
    '..GWWWWG.SWS',
    '..GIIIGG.SWS',
    '..GGWGGG.SWS',
    '...GWG...SSS',
    '...W.W...SSS',
    '...W.W...SS.',
    '...G.G...II.',
    '..WW.WW..II.',
    '..GG.GG.....',
    '............',
    '............'
  ];

  var SKELETON_2 = [
    '............',
    '...WWWWW....',
    '..WWWWWWW...',
    '..WEEWEEW...',
    '...WGGGW.SS.',
    '..GGGIGG.SSS',
    '..GWWWWG.SWS',
    '..GIIIGG.SWS',
    '..GGWGGG.SWS',
    '...GWG...SSS',
    '..WW..WW.SSS',
    '..GG..GG.SS.',
    '..W...W..II.',
    '.GG...GG.II.',
    '............',
    '............'
  ];

  var BAT_1 = [
    'DD........DD',
    'DPP.PPPP.PPD',
    'DPPPPLLLPPPD',
    '.DPPELLEPPD.',
    '..DPPPPPPD..',
    '...DDPPDD...',
    '....D..D....',
    '............',
    '............'
  ];

  var BAT_2 = [
    '............',
    '............',
    '....PPPP....',
    '...PPPLPP...',
    '.DDPELLEPDD.',
    'DPPPPLLLPPPD',
    'DD..PPPP..DD',
    '....D..D....',
    '............'
  ];

  var SAPPER_1 = [
    '.........OY.',
    '..GG..GG.O..',
    '.GGGGGGGG...',
    '..GEGGGE....',
    '..GGGGGG.RRR',
    '..BBBBBB.RBR',
    '.GBBBBBB.RBR',
    '..BBBBBB.RRR',
    '..DDDDDD.RRR',
    '..DD..DD....',
    '..DD..DD....',
    '..BB..BB....',
    '............',
    '............'
  ];

  var SAPPER_2 = [
    '.........YO.',
    '.........O..',
    '..GG..GG....',
    '.GGGGGGGG...',
    '..GEGGGE.RRR',
    '..GGGGGG.RBR',
    '..BBBBBB.RBR',
    '.GBBBBBB.RRR',
    '..BBBBBB.RRR',
    '..DDDDDD....',
    '...DD.DD....',
    '..DD...DD...',
    '..BB...BB...',
    '............'
  ];

  var WARLORD_1 = [
    '.HH..........HH...',
    '.HHA.OOOOOO.AHH...',
    '..AAALLLLLLAAA....',
    '..AGGDDDDDDGGA....',
    '..AGGEGGGGEGGA..LL',
    '..AGGGGGGGGGGA..LA',
    '.RRGGHHHHHHGG..LLA',
    '.RRAAAAAAAAAALLAAA',
    '.RRAAALLLAAAAA.AA.',
    '.RRAAAAAAAAAAL..A.',
    '.RRDDAAAAAAADD..A.',
    '..DDDDDDDDDDDD..A.',
    '...AAAA..AAAA...A.',
    '...AAAA..AAAA...A.',
    '...LLLL..LLLL.....',
    '...AAAA..AAAA.....',
    '...DDDD..DDDD.....',
    '...DD......DD.....',
    '..AAA......AAA....',
    '..AAA......AAA....',
    '..................',
    '..................'
  ];

  var WARLORD_2 = [
    '..................',
    '.HH..........HH...',
    '.HHA.OOOOOO.AHH...',
    '..AAALLLLLLAAA....',
    '..AGGDDDDDDGGA..LL',
    '..AGGEGGGGEGGA..LA',
    '..AGGGGGGGGGGA.LLA',
    '.RRGGHHHHHHGGLLAAA',
    '.RRAAAAAAAAAAA.AA.',
    '.RRAAALLLAAAAL..A.',
    '.RRAAAAAAAAAAD..A.',
    '.RRDDAAAAAAADD..A.',
    '..DDDDDDDDDDDD..A.',
    '...AAAA..AAAA...A.',
    '..AAAA....AAAA..A.',
    '..LLLL....LLLL....',
    '..AAAA....AAAA....',
    '..DDDD....DDDD....',
    '.AAA........AAA...',
    '.AAA........AAA...',
    '..................',
    '..................'
  ];

  var TROLL_1 = [
    '......LLLLLL..........',
    '....LLSSSSSSLL........',
    '...LSSDDDDDDSSL.......',
    '...LSEESSSSEESL...CCC.',
    '...LSSSSSSSSSSL..CCCCC',
    '..LSSSSSTTTTSSSL.CCBCC',
    '..LLSSSSSSSSSSLL.CCBCC',
    '.LLSSSSSSSSSSSSLLCCBCC',
    '.LSSLLSSSSSSLLSSLCCBCC',
    'LSSSLLSSSSSSLLSSL.CBC.',
    'LSSSSSSSSSSSSSSSL.CBC.',
    'LSSSSSSSSSSSSSSSL.BBB.',
    'DSSSDDSSSSSSDDSSD.BBB.',
    'DSSD..DDDDDD..SSD..B..',
    'DDDD..SSSSSS..DDD..B..',
    '......SSSSSS.......B..',
    '.....SSS..SSS......B..',
    '.....SSS..SSS.........',
    '.....DDD..DDD.........',
    '.....SSS..SSS.........',
    '.....SSS..SSS.........',
    '....DDDD..DDDD........',
    '....DDDD..DDDD........',
    '....BBBB..BBBB........',
    '......................',
    '......................'
  ];

  var TROLL_2 = [
    '......................',
    '......LLLLLL..........',
    '....LLSSSSSSLL........',
    '...LSSDDDDDDSSL...CCC.',
    '...LSEESSSSEESL..CCCCC',
    '...LSSSSSSSSSSL..CCBCC',
    '..LSSSSSTTTTSSSL.CCBCC',
    '..LLSSSSSSSSSSLL.CCBCC',
    '.LLSSSSSSSSSSSSLLCCBCC',
    '.LSSLLSSSSSSLLSSL.CBC.',
    'LSSSLLSSSSSSLLSSL.CBC.',
    'LSSSSSSSSSSSSSSSL.BBB.',
    'LSSSSSSSSSSSSSSSL.BBB.',
    'DSSSDDSSSSSSDDSSD..B..',
    'DSSD..DDDDDD..SSD..B..',
    'DDDD..SSSSSS..DDD..B..',
    '.....SSS..SSS......B..',
    '.....SSS..SSS......B..',
    '....SSS....SSS........',
    '....DDD....DDD........',
    '....SSS....SSS........',
    '....SSS....SSS........',
    '...DDDD....DDDD.......',
    '...DDDD....DDDD.......',
    '...BBBB....BBBB.......',
    '......................'
  ];

  // Crisp 4x5 pixel bitmap font
  var FONT = {
    'A': ['0110', '1001', '1111', '1001', '1001'],
    'B': ['1110', '1001', '1110', '1001', '1110'],
    'C': ['0111', '1000', '1000', '1000', '0111'],
    'D': ['1110', '1001', '1001', '1001', '1110'],
    'E': ['1111', '1000', '1110', '1000', '1111'],
    'F': ['1111', '1000', '1110', '1000', '1000'],
    'G': ['0111', '1000', '1011', '1001', '0111'],
    'H': ['1001', '1001', '1111', '1001', '1001'],
    'I': ['1110', '0100', '0100', '0100', '1110'],
    'J': ['0011', '0001', '0001', '1001', '0110'],
    'K': ['1001', '1010', '1100', '1010', '1001'],
    'L': ['1000', '1000', '1000', '1000', '1111'],
    'M': ['1001', '1111', '1111', '1001', '1001'],
    'N': ['1001', '1101', '1011', '1001', '1001'],
    'O': ['0110', '1001', '1001', '1001', '0110'],
    'P': ['1110', '1001', '1110', '1000', '1000'],
    'Q': ['0110', '1001', '1001', '1011', '0111'],
    'R': ['1110', '1001', '1110', '1010', '1001'],
    'S': ['0111', '1000', '0110', '0001', '1110'],
    'T': ['1111', '0100', '0100', '0100', '0100'],
    'U': ['1001', '1001', '1001', '1001', '0110'],
    'V': ['1001', '1001', '1001', '0110', '0110'],
    'W': ['1001', '1001', '1111', '1111', '1001'],
    'X': ['1001', '0110', '0110', '0110', '1001'],
    'Y': ['1001', '1001', '0110', '0100', '0100'],
    'Z': ['1111', '0010', '0100', '1000', '1111'],
    '0': ['0110', '1011', '1101', '1001', '0110'],
    '1': ['0100', '1100', '0100', '0100', '1110'],
    '2': ['1110', '0001', '0110', '1000', '1111'],
    '3': ['1110', '0001', '0110', '0001', '1110'],
    '4': ['1001', '1001', '1111', '0001', '0001'],
    '5': ['1111', '1000', '1110', '0001', '1110'],
    '6': ['0111', '1000', '1110', '1001', '0110'],
    '7': ['1111', '0001', '0010', '0100', '0100'],
    '8': ['0110', '1001', '0110', '1001', '0110'],
    '9': ['0110', '1001', '0111', '0001', '1110'],
    ' ': ['0000', '0000', '0000', '0000', '0000'],
    ':': ['0000', '0100', '0000', '0100', '0000'],
    '/': ['0001', '0010', '0100', '1000', '0000'],
    '-': ['0000', '0000', '1110', '0000', '0000'],
    '+': ['0000', '0100', '1110', '0100', '0000'],
    '!': ['0100', '0100', '0100', '0000', '0100'],
    '?': ['0110', '1001', '0010', '0000', '0010'],
    '.': ['0000', '0000', '0000', '0000', '0100'],
    ',': ['0000', '0000', '0000', '0100', '1000'],
    '[': ['0110', '0100', '0100', '0100', '0110'],
    ']': ['0110', '0010', '0010', '0010', '0110'],
    '>': ['1000', '0100', '0010', '0100', '1000'],
    '<': ['0010', '0100', '1000', '0100', '0010'],
    '%': ['1001', '0010', '0100', '1001', '0000'],
    '|': ['0100', '0100', '0100', '0100', '0100'],
    '&': ['0110', '1001', '0110', '1010', '0101'],
    '*': ['0100', '1110', '0100', '1010', '0000'],
    '\'': ['0100', '0100', '0000', '0000', '0000']
  };

  function drawSprite(ctx, matrix, palette, x, y, flipX, flashWhite) {
    var height = matrix.length;
    var width = matrix[0].length;
    var ix = Math.round(x);
    var iy = Math.round(y);

    for (var row = 0; row < height; row++) {
      var line = matrix[row];
      for (var col = 0; col < width; col++) {
        var ch = line[col];
        if (ch === '.') {
          continue;
        }
        var color = flashWhite ? '#ffffff' : palette[ch];
        if (!color) {
          continue;
        }
        var drawCol = flipX ? (width - 1 - col) : col;
        ctx.fillStyle = color;
        ctx.fillRect(ix + drawCol, iy + row, 1, 1);
      }
    }
  }

  function drawScaledSprite(ctx, matrix, palette, x, y, scale, flipX, solidColor) {
    var height = matrix.length;
    var width = matrix[0].length;
    var s = scale || 1;
    var ix = Math.round(x);
    var iy = Math.round(y);

    for (var row = 0; row < height; row++) {
      var line = matrix[row];
      for (var col = 0; col < width; col++) {
        var ch = line[col];
        if (ch === '.') {
          continue;
        }
        var color = solidColor || palette[ch];
        if (!color) {
          continue;
        }
        var drawCol = flipX ? (width - 1 - col) : col;
        ctx.fillStyle = color;
        ctx.fillRect(ix + drawCol * s, iy + row * s, s, s);
      }
    }
  }

  function measureText(text, scale) {
    var s = scale || 1;
    if (!text) {
      return 0;
    }
    var str = String(text);
    if (Bitcrown.I18n && Bitcrown.I18n.t) {
      str = Bitcrown.I18n.t(str);
    }
    return (str.length * 5 - 1) * s;
  }

  function drawText(ctx, text, x, y, color, align, scale, shadowColor) {
    var raw = String(text);
    if (Bitcrown.I18n && Bitcrown.I18n.t) {
      raw = Bitcrown.I18n.t(raw);
    }
    var str = raw.toUpperCase();
    var s = scale || 1;
    var totalWidth = (str.length * 5 - 1) * s;
    var startX = Math.round(x);

    if (align === 'center') {
      startX = Math.round(x - totalWidth / 2);
    } else if (align === 'right') {
      startX = Math.round(x - totalWidth);
    }

    var startY = Math.round(y);

    function paintGlyphs(offsetX, offsetY, fill) {
      ctx.fillStyle = fill;
      for (var i = 0; i < str.length; i++) {
        var glyph = FONT[str[i]] || FONT[' '];
        var gx = startX + i * 5 * s + offsetX;
        for (var r = 0; r < 5; r++) {
          var rowStr = glyph[r];
          for (var c = 0; c < 4; c++) {
            if (rowStr[c] === '1') {
              ctx.fillRect(gx + c * s, startY + r * s + offsetY, s, s);
            }
          }
        }
      }
    }

    if (shadowColor) {
      paintGlyphs(s, s, shadowColor);
    }
    paintGlyphs(0, 0, color || '#ffffff');
  }

  var CARD_ICONS = {
    golden_harvest: {
      palette: { K: '#24170a', Y: '#ffe66d', G: '#f2b632', O: '#b87314', W: '#fff9c4', E: '#6bbf59', D: '#3b7d32' },
      rows: [
        '.......YY.......',
        '......YWWY......',
        '....YY.YG.YY....',
        '...YWWYGOYWWY...',
        '....YYGGGOYY....',
        '...YY.GOGG.YY...',
        '..YWWYGOGGYWWY..',
        '...YY.GGOG.YY...',
        '....E.GOGG.E....',
        '...EE.GOGG.EE...',
        '..DEE.GOGG.EED..',
        '..DDD..OO..DDD..',
        '...DD..OO..DD...',
        '....KGGGGGGK....',
        '.....KOOOOK.....',
        '......KKKK......'
      ]
    },
    bounty_hunter: {
      palette: { K: '#1f130c', Y: '#ffe66d', G: '#f5b841', O: '#a86919', W: '#fff8d6', B: '#8c5332', R: '#d93848' },
      rows: [
        '.....YYYYYY.....',
        '....YWWWWGGY....',
        '....YWWGGGGY....',
        '....KGGGGGGK....',
        '....KOOOOOOK....',
        '...KBBBBBBBBK...',
        '..KBBGGGGGGGBK..',
        '.KBBGYYYYYYGGBK.',
        '.KBBGYWWWWYGGBK.',
        '.KBBGYWGGWYGGBK.',
        '.KBBGYYYYYYGGBK.',
        '.KBBGGOOOOGGBBK.',
        '..KBBBBBBBBBBK..',
        '..KBRRRRRRRRBK..',
        '...KBBBBBBBBK...',
        '....KKKKKKKK....'
      ]
    },
    royal_discount: {
      palette: { K: '#141221', Y: '#ffe66d', G: '#f5b841', O: '#b87314', B: '#3ca4f2', L: '#9ee8ff', W: '#ffffff' },
      rows: [
        '......KKKKK.....',
        '.....KYYYYYK....',
        '....KYWLLLWYK...',
        '...KBBBBBBBBK...',
        '..KBLLBBBBBBBK..',
        '..KBLWBBBBBBBK..',
        '.KBBBBBBBBBBBBK.',
        '.KBBBYWBBBYBBBK.',
        '.KBBYBBWBYBBBBK.',
        '.KBBBBYWWBBBBBK.',
        '.KBBBYWWBBYBBBK.',
        '..KBBWYBBYBBBK..',
        '..KBBBBBBBBBBK..',
        '...KBBBBBBBBK...',
        '....KGGGGGGK....',
        '.....KKKKKK.....'
      ]
    },
    keen_eye: {
      palette: { K: '#101421', W: '#ffffff', L: '#9ee8ff', B: '#3ca4f2', D: '#1b4f8c', Y: '#ffe66d', R: '#ff4d5e' },
      rows: [
        '................',
        '................',
        '.....KKKKKK.....',
        '...KKWWWWWWKK...',
        '..KWWWLLLLWWWKK.',
        '.KWWLLBBBBLLWWWK',
        'KWWLLBKKKKBLLWWK',
        'KWWLLBKRRKBLLWWK',
        'KWWLLBKWYKBLLWWK',
        'KWWLLBKRRKBLLWWK',
        'KWWLLBKKKKBLLWWK',
        '.KWWLLBBBBLLWWWK',
        '..KWWLLLLLLWWKK.',
        '...KKWWWWWWKK...',
        '.....KKKKKK.....',
        '................'
      ]
    },
    heavy_boulders: {
      palette: { K: '#151824', L: '#cfd8e8', G: '#8894ab', D: '#4d576e', O: '#ff9f43', Y: '#ffe66d', R: '#d93848' },
      rows: [
        '..O...Y.........',
        '...O.Y..R.......',
        '....KKKKKK......',
        '..KKLLLLLLKK....',
        '.KLLGGGGGGGLK...',
        '.KLGGGGGGGGGK...',
        'KLGGLLGGGGGDK...',
        'KLGGGGGGGGDDK...',
        'KGGGGGGGGDDDK...',
        'KGGGGGGGDDDDK.O.',
        'KDGDDDDDDDDDK.Y.',
        '.KDDDDDDDDDK.R..',
        '.KKDDDDDDDKK....',
        '..KKKKKKKKK.....',
        '....R.O.Y.O.....',
        '................'
      ]
    },
    blazing_oil: {
      palette: { K: '#1c0b0e', R: '#d93848', O: '#ff7b29', Y: '#ffd24a', W: '#fffad1', D: '#7a1924' },
      rows: [
        '.R..O...........',
        '..DR.O..O.......',
        '...DROOYYO......',
        '.R..OYYYYYO.....',
        '..DROYYYYYYO....',
        '...OYYWWWWYYO...',
        '..OYYWWWWWYYYO..',
        '..OYYWWWWWWYYO..',
        '..OYYWWWWWWYYO..',
        '...OYYWWWWYYYO..',
        '...ORYYYYYYYO...',
        '....OROOOOOO....',
        '.....DRRRRD.....',
        '......DDDD......',
        '................',
        '................'
      ]
    },
    twin_volley: {
      palette: { K: '#14111f', W: '#fff9e6', Y: '#ffd24a', O: '#c97e1c', B: '#8c5332', R: '#ff5252' },
      rows: [
        '............KKK.',
        '...........KWWK.',
        '..........KWWWK.',
        '.........KYYK.K.',
        '....KKK.KYYK....',
        '...KWWKKYYK.....',
        '..KWWWKYBK......',
        '.KYYK.KBK..KKK..',
        'KYYK..RK..KWWK..',
        'KBK..RR..KWWWK..',
        'KBK.....KYYK.K..',
        'RK.....KYYK.....',
        'RR....KBK.......',
        '.....KBK........',
        '....RK..........',
        '....RR..........'
      ]
    },
    thick_mortar: {
      palette: { K: '#141824', L: '#d7e0f0', G: '#8894ab', D: '#4d576e', S: '#2e3547', Y: '#ffd24a' },
      rows: [
        '.KKK..KKKK..KKK.',
        '.KLK..KLLK..KLK.',
        '.KGK..KGGK..KGK.',
        'KGGKKKKKKKKKKGGK',
        'KLLLLLLLLLLLLLLK',
        'KGGGGKGGGGKGGGGK',
        'KDDDDKDDDDKDDDDK',
        'KGGKGGGGGGGGKGGK',
        'KDDKDDDDDDDDKDDK',
        'KGGGGKGGGGKGGGGK',
        'KSSSKSSSSSSKSSSK',
        'KGGKGGYYYYGGKGGK',
        'KDDKDDYDDYDDKDDK',
        'KSSSSKSSSSKSSSSK',
        'KDDDDDDDDDDDDDDK',
        'KKKKKKKKKKKKKKKK'
      ]
    },
    masonry_regen: {
      palette: { K: '#121a24', G: '#46c76d', L: '#9ef5b2', D: '#227a44', W: '#e8f5e9', S: '#7c879e' },
      rows: [
        '......KKKK......',
        '.....KGLLGK.....',
        '.....KGLWGK.....',
        '.....KGGGGK.....',
        '.KKKKKGGGGKKKKK.',
        'KGLLLLWWWWLLLLGK',
        'KGGGGGWWWWGGGGGK',
        'KDDDDGWWWWGDDDDK',
        '.KKKKKGGGGKKKKK.',
        '.....KGGGGK.....',
        '.....KDDDDK.....',
        '.....KDDDDK.....',
        '....SSKKKKSS....',
        '...SSSSSSKSSS...',
        '..SSSSSSSSSSSS..',
        '................'
      ]
    },
    war_horn: {
      palette: { K: '#1c120d', Y: '#ffe66d', G: '#f5b841', O: '#b87314', B: '#8c5332', W: '#fff8d6', L: '#70d6ff' },
      rows: [
        '................',
        '............KK..',
        '...........KYYK.',
        '..........KYYWYK',
        '.........KYYWWYK',
        '........KYYGGOYK',
        '.......KYYGGOGK.',
        '......KGGGOOGK..',
        '.....KGGGOOKK...',
        '....KBBBOOK.L...',
        '...KBBGOOK...L..',
        '..KYGGOOK..L..L.',
        '.KWWGGKK....L...',
        '.KGGKK..........',
        '..KK............',
        '................'
      ]
    },
    royal_guard: {
      palette: { K: '#121424', Y: '#ffe66d', G: '#f5b841', O: '#b87314', B: '#3469c7', L: '#78b0ff', W: '#ffffff' },
      rows: [
        '..K..K...K..K...',
        '..KYYK...KYYK...',
        '..KKKKKKKKKKK...',
        '.KBBBBBBBBBBBK..',
        '.KBLWWBBBBBBBK..',
        '.KBLWBBYYBBBBK..',
        '.KBBBBYWWYBBBK..',
        '.KBBBYYYYYYBBK..',
        '.KBBGGOYYOGGBK..',
        '..KBBBBYYBBBK...',
        '..KBBBBYYBBBK...',
        '...KBBBOOBBK....',
        '...KBBBBBBBK....',
        '....KBBBBBK.....',
        '.....KBBBK......',
        '......KKK.......'
      ]
    },
    blood_pact: {
      palette: { K: '#120814', R: '#ff4d6d', M: '#c9184a', D: '#6b0f2a', P: '#e066ff', W: '#ffd6e0', Y: '#ffe66d' },
      rows: [
        '......KKK.......',
        '.....KWWWK......',
        '....KWRRRWK.....',
        '....KRRRRRK.....',
        '...KRRMMMRRK....',
        '...KRMDDMRRK.P..',
        '..KRRMDDMRRRK...',
        '..KRRRRRRRRRK...',
        '.KRWWRRRRMRRRK..',
        '.KRRRRMMRRRRRK..',
        '.KRRRRMMMMRRRK..',
        '..KDRRRRRRRDK...',
        '...KDRRRRRDK..P.',
        '....KDDDDDK.....',
        '.....KKKKK......',
        '................'
      ]
    },
    frost_arrows: {
      palette: { K: '#0c1626', W: '#ffffff', L: '#a6ecff', B: '#3ca4f2', D: '#1b4f8c' },
      rows: [
        '............KKK.',
        '...........KWWK.',
        '..........KWLLK.',
        '.........KLLBK..',
        '........KBBBK...',
        '.......KBLBK....',
        '..KK..KBBBK.....',
        '.KLLKKBBBK......',
        'KWWLLBBBK.......',
        '.KKKBLBK........',
        '...KBBK..K..K...',
        '..KBBK..KLLKLK..',
        '.KDBK...KLWWLK..',
        'KDDK.....KKKK...',
        '.KK.............',
        '................'
      ]
    },
    iron_thorns: {
      palette: { K: '#11141f', W: '#eef2fa', G: '#8b94ab', D: '#49526b', R: '#ff6b6b' },
      rows: [
        '................',
        '...K...K...K....',
        '..KWK.KWK.KWK...',
        '..KWK.KWK.KWK...',
        '.KWGKKWGKKWGK...',
        '.KGGKKGGKKGGK...',
        'KGGGGGGGGGGGGK..',
        'KWWGGGRRGGGWWK..',
        'KGGDDGRRGDDGGK..',
        'KDDDDDDDDDDDDK..',
        'KGGDDGGGGDDGGK..',
        'KGGGGGGGGGGGGK..',
        'KDDDDDDDDDDDDK..',
        'KKKKKKKKKKKKKK..',
        '................',
        '................'
      ]
    },
    golden_tax: {
      palette: { K: '#1c1208', W: '#fff9c4', Y: '#ffe66d', G: '#f5b841', O: '#b87314', E: '#6bbf59' },
      rows: [
        '.....KKKKKK.....',
        '...KKYYYYYYKK...',
        '..KYWWGGGGWWYK..',
        '.KYWGGGGGGGGWYK.',
        '.KYGGYYYYYYGGYK.',
        '.KYGGYWWWWYGGYK.',
        '.KYGGYWGGWYGGYK.',
        '.KYGGYWWWWYGGYK.',
        '.KYGGYYYYYYGGYK.',
        '..KYGGGGGGGGYK..',
        '...KKGOOOOGKK...',
        '..KKEEEOOEEEKK..',
        '.KEEEEWWWWEEEEK.',
        '..KKKKKKKKKKKK..',
        '................',
        '................'
      ]
    },
    arcane_surge: {
      palette: { K: '#120821', W: '#ffffff', P: '#e066ff', B: '#70a1ff', Y: '#ffe66d' },
      rows: [
        '........KKKK....',
        '.......KWWWK....',
        '......KWWPPK....',
        '.....KWWPPK.....',
        '....KWWPPK......',
        '...KWWPPPPPPK...',
        '..KWWYYYYYWWWK..',
        '..KPPBBBBWWPPK..',
        '...KKKKKWWPPK...',
        '.......KWWPK....',
        '......KWWPK.....',
        '.....KWWPK......',
        '....KWWPK.......',
        '....KPPK........',
        '.....KK.........',
        '................'
      ]
    },
    glass_crown: {
      palette: { K: '#14060d', W: '#ffffff', R: '#ff4d6d', M: '#c9184a', P: '#ff94b8', L: '#a6ecff' },
      rows: [
        '................',
        '..K....KK....K..',
        '.KPK..KWWK..KPK.',
        '.KRRKKRLLRKKRRK.',
        '.KRRRKRRRRKRRRK.',
        '.KRRRRRMMRRRRRK.',
        '.KRRWWRKRRWWRRK.',
        '.KRRLLRKRRLLRRK.',
        '.KRRRRKRRRRRRRK.',
        '.KMMMMKMMMMMMMK.',
        '.KMMKKKKKKKKMMK.',
        '..KKKKKKKKKKKK..',
        '....K..K..K.....',
        '.......R..M.....',
        '................',
        '................'
      ]
    }
  };

  return {
    PALETTES: PALETTES,
    CARD_ICONS: CARD_ICONS,
    SQUIRE_IDLE: SQUIRE_IDLE,
    SQUIRE_WALK_1: SQUIRE_WALK_1,
    SQUIRE_WALK_2: SQUIRE_WALK_2,
    ALCHEMIST_IDLE: ALCHEMIST_IDLE,
    ALCHEMIST_WALK_1: ALCHEMIST_WALK_1,
    ALCHEMIST_WALK_2: ALCHEMIST_WALK_2,
    PYRO_IDLE: PYRO_IDLE,
    PYRO_WALK_1: PYRO_WALK_1,
    PYRO_WALK_2: PYRO_WALK_2,
    VALKYRIE_IDLE: VALKYRIE_IDLE,
    VALKYRIE_WALK_1: VALKYRIE_WALK_1,
    VALKYRIE_WALK_2: VALKYRIE_WALK_2,
    KING_IDLE: KING_IDLE,
    KING_WALK_1: KING_WALK_1,
    KING_WALK_2: KING_WALK_2,
    WARDEN_IDLE: WARDEN_IDLE,
    WARDEN_WALK_1: WARDEN_WALK_1,
    WARDEN_WALK_2: WARDEN_WALK_2,
    RANGER_IDLE: RANGER_IDLE,
    RANGER_WALK_1: RANGER_WALK_1,
    RANGER_WALK_2: RANGER_WALK_2,
    CROWN: CROWN,
    SLIME_1: SLIME_1,
    SLIME_2: SLIME_2,
    GOBLIN_1: GOBLIN_1,
    GOBLIN_2: GOBLIN_2,
    GARCHER_1: GARCHER_1,
    GARCHER_2: GARCHER_2,
    MAGE_1: MAGE_1,
    MAGE_2: MAGE_2,
    SKELETON_1: SKELETON_1,
    SKELETON_2: SKELETON_2,
    BAT_1: BAT_1,
    BAT_2: BAT_2,
    SAPPER_1: SAPPER_1,
    SAPPER_2: SAPPER_2,
    WARLORD_1: WARLORD_1,
    WARLORD_2: WARLORD_2,
    NECRO_1: NECRO_1,
    NECRO_2: NECRO_2,
    TROLL_1: TROLL_1,
    TROLL_2: TROLL_2,
    WYVERN_1: WYVERN_1,
    WYVERN_2: WYVERN_2,
    ARCHER: ARCHER,
    COIN_1: COIN_1,
    COIN_2: COIN_2,
    ICON_SUN: ICON_SUN,
    ICON_MOON: ICON_MOON,
    ICON_COIN: ICON_COIN,
    ICON_SKULL: ICON_SKULL,
    ICON_GEM: ICON_GEM,
    drawSprite: drawSprite,
    drawScaledSprite: drawScaledSprite,
    measureText: measureText,
    drawText: drawText
  };
})();
