window.Bitcrown = window.Bitcrown || {};

Bitcrown.Assets = (function () {
  var CONFIG = Bitcrown.CONFIG;

  // All custom Pixelorama PNG spritesheets live in assets/sprites/<key>.png
  // Horizontal strip (Rows orientation), transparent PNG, 100% scale, facing RIGHT.
  var MANIFEST = {
    // 10 Heroes (hi-res animated strips + particles in assets/sprites/heroes/)
    squire: { src: 'assets/sprites/heroes/squire/strips/squire_idle.png', frames: 4 },
    squire_move: { src: 'assets/sprites/heroes/squire/strips/squire_walk.png', frames: 6 },
    squire_skill: { src: 'assets/sprites/heroes/squire/strips/squire_shove.png', frames: 4 },

    king: { src: 'assets/sprites/heroes/king/strips/king_idle.png', frames: 4 },
    king_move: { src: 'assets/sprites/heroes/king/strips/king_walk.png', frames: 6 },
    king_skill: { src: 'assets/sprites/heroes/king/strips/king_rally.png', frames: 5 },

    warden: { src: 'assets/sprites/heroes/warden/strips/warden_idle.png', frames: 4 },
    warden_move: { src: 'assets/sprites/heroes/warden/strips/warden_walk.png', frames: 6 },
    warden_block: { src: 'assets/sprites/heroes/warden/strips/warden_block.png', frames: 4 },
    warden_skill: { src: 'assets/sprites/heroes/warden/strips/warden_aegis.png', frames: 5 },

    alchemist: { src: 'assets/sprites/heroes/alchemist/strips/alchemist_idle.png', frames: 4 },
    alchemist_move: { src: 'assets/sprites/heroes/alchemist/strips/alchemist_walk.png', frames: 6 },
    alchemist_skill: { src: 'assets/sprites/heroes/alchemist/strips/alchemist_bomb.png', frames: 5 },
    alchemist_bomb_proj: { src: 'assets/sprites/heroes/alchemist/particles/alchemist_bomb_proj.png', frames: 1 },
    alchemist_bomb_hit: { src: 'assets/sprites/heroes/alchemist/particles/alchemist_bomb_hit.png', frames: 3 },

    ranger: { src: 'assets/sprites/heroes/ranger/strips/ranger_idle.png', frames: 4 },
    ranger_move: { src: 'assets/sprites/heroes/ranger/strips/ranger_walk.png', frames: 6 },
    ranger_attack: { src: 'assets/sprites/heroes/ranger/strips/ranger_bow.png', frames: 5 },
    ranger_skill: { src: 'assets/sprites/heroes/ranger/strips/ranger_arrow_rain.png', frames: 5 },
    ranger_arrow: { src: 'assets/sprites/heroes/ranger/particles/ranger_arrow.png', frames: 1 },
    ranger_arrow_fire: { src: 'assets/sprites/heroes/ranger/particles/ranger_arrow_fire.png', frames: 1 },
    ranger_arrow_hit: { src: 'assets/sprites/heroes/ranger/particles/ranger_arrow_hit.png', frames: 1 },

    pyromancer: { src: 'assets/sprites/heroes/pyromancer/strips/pyromancer_idle.png', frames: 4 },
    pyromancer_move: { src: 'assets/sprites/heroes/pyromancer/strips/pyromancer_walk.png', frames: 6 },
    pyromancer_attack: { src: 'assets/sprites/heroes/pyromancer/strips/pyromancer_attack.png', frames: 5 },
    pyromancer_skill: { src: 'assets/sprites/heroes/pyromancer/strips/pyromancer_meteor_cast.png', frames: 5 },
    pyromancer_fireball: { src: 'assets/sprites/heroes/pyromancer/particles/pyromancer_fireball.png', frames: 1 },
    pyromancer_meteor: { src: 'assets/sprites/heroes/pyromancer/particles/pyromancer_meteor.png', frames: 1 },
    pyromancer_explosion: { src: 'assets/sprites/heroes/pyromancer/particles/pyromancer_explosion.png', frames: 1 },
    pyromancer_smoke: { src: 'assets/sprites/heroes/pyromancer/particles/pyromancer_smoke.png', frames: 1 },

    frostblade: { src: 'assets/sprites/heroes/frostblade/strips/frostblade_idle.png', frames: 4 },
    frostblade_move: { src: 'assets/sprites/heroes/frostblade/strips/frostblade_walk.png', frames: 6 },
    frostblade_attack: { src: 'assets/sprites/heroes/frostblade/strips/frostblade_slash.png', frames: 5 },
    frostblade_skill: { src: 'assets/sprites/heroes/frostblade/strips/frostblade_blizzard.png', frames: 5 },
    frostblade_wave: { src: 'assets/sprites/heroes/frostblade/particles/frostblade_wave.png', frames: 2 },
    frostblade_shatter: { src: 'assets/sprites/heroes/frostblade/particles/frostblade_shatter.png', frames: 1 },
    frostblade_snow: { src: 'assets/sprites/heroes/frostblade/particles/frostblade_snow.png', frames: 1 },

    valkyrie: { src: 'assets/sprites/heroes/valkyrie/strips/valkyrie_idle.png', frames: 4 },
    valkyrie_move: { src: 'assets/sprites/heroes/valkyrie/strips/valkyrie_walk.png', frames: 6 },
    valkyrie_attack: { src: 'assets/sprites/heroes/valkyrie/strips/valkyrie_thrust.png', frames: 5 },
    valkyrie_block: { src: 'assets/sprites/heroes/valkyrie/strips/valkyrie_block.png', frames: 4 },
    valkyrie_skill: { src: 'assets/sprites/heroes/valkyrie/strips/valkyrie_smite.png', frames: 5 },
    valkyrie_spear_proj: { src: 'assets/sprites/heroes/valkyrie/particles/valkyrie_spear_proj.png', frames: 1 },
    valkyrie_lightning: { src: 'assets/sprites/heroes/valkyrie/particles/valkyrie_lightning.png', frames: 1 },
    valkyrie_spark_burst: { src: 'assets/sprites/heroes/valkyrie/particles/valkyrie_spark_burst.png', frames: 1 },
    valkyrie_spark_ring: { src: 'assets/sprites/heroes/valkyrie/particles/valkyrie_spark_ring.png', frames: 1 },

    solarius: { src: 'assets/sprites/heroes/solarius/strips/solarius_idle.png', frames: 6 },
    solarius_move: { src: 'assets/sprites/heroes/solarius/strips/solarius_move.png', frames: 6 },
    solarius_lance: { src: 'assets/sprites/heroes/solarius/strips/solarius_lance.png', frames: 5 },
    solarius_block: { src: 'assets/sprites/heroes/solarius/strips/solarius_block.png', frames: 4 },
    solarius_nova: { src: 'assets/sprites/heroes/solarius/strips/solarius_nova.png', frames: 6 },
    solar_lance_proj: { src: 'assets/sprites/heroes/solarius/particles/solarius_lance_proj.png', frames: 2 },
    solar_nova_pillar: { src: 'assets/sprites/heroes/solarius/particles/solarius_nova_pillar.png', frames: 2 },
    solar_hit_spark: { src: 'assets/sprites/heroes/solarius/particles/solarius_hit_spark.png', frames: 1 },

    lord_shinobi: { src: 'assets/sprites/heroes/lord_shinobi/strips/normal_idle.png', frames: 4 },
    lord_shinobi_move: { src: 'assets/sprites/heroes/lord_shinobi/strips/normal_move.png', frames: 6 },
    lord_shinobi_fire: { src: 'assets/sprites/heroes/lord_shinobi/strips/normal_fire_breath.png', frames: 6 },
    lord_shinobi_block: { src: 'assets/sprites/heroes/lord_shinobi/strips/normal_gunbai_block.png', frames: 4 },
    lord_shinobi_q_cast: { src: 'assets/sprites/heroes/lord_shinobi/strips/normal_q_cast.png', frames: 5 },
    lord_shinobi_met1: { src: 'assets/sprites/heroes/lord_shinobi/particles/meteor_drop.png', frames: 2 },
    lord_shinobi_met2: { src: 'assets/sprites/heroes/lord_shinobi/particles/meteor_drop.png', frames: 2 },
    lord_shinobi_impact: { src: 'assets/sprites/heroes/lord_shinobi/particles/meteor_impact.png', frames: 2 },
    lord_shinobi_burn: { src: 'assets/sprites/heroes/lord_shinobi/particles/meteor_burn.png', frames: 1 },
    lord_shinobi_transform: { src: 'assets/sprites/heroes/lord_shinobi/strips/titan_transform.png', frames: 5 },
    lord_shinobi_titan_idle: { src: 'assets/sprites/heroes/lord_shinobi/strips/titan_idle.png', frames: 4 },
    lord_shinobi_titan_atk: { src: 'assets/sprites/heroes/lord_shinobi/strips/titan_attack.png', frames: 6 },
    lord_shinobi_titan_blk: { src: 'assets/sprites/heroes/lord_shinobi/strips/titan_block.png', frames: 4 },

    // 7 Regular Enemies (hi-res animated strips + particles in assets/sprites/enemies/)
    slime: { src: 'assets/sprites/enemies/slime/strips/slime_move.png', frames: 6 },
    slime_attack: { src: 'assets/sprites/enemies/slime/strips/slime_attack.png', frames: 4 },
    slime_death: { src: 'assets/sprites/enemies/slime/strips/slime_death.png', frames: 4 },
    goblin: { src: 'assets/sprites/enemies/goblin/strips/goblin_move.png', frames: 6 },
    goblin_attack: { src: 'assets/sprites/enemies/goblin/strips/goblin_attack.png', frames: 4 },
    goblin_death: { src: 'assets/sprites/enemies/goblin/strips/goblin_death.png', frames: 4 },
    garcher: { src: 'assets/sprites/enemies/garcher/strips/garcher_move.png', frames: 6 },
    garcher_attack: { src: 'assets/sprites/enemies/garcher/strips/garcher_attack.png', frames: 4 },
    garcher_death: { src: 'assets/sprites/enemies/garcher/strips/garcher_death.png', frames: 4 },
    garcher_arrow: { src: 'assets/sprites/enemies/garcher/particles/garcher_arrow.png', frames: 1 },
    garcher_hit: { src: 'assets/sprites/enemies/garcher/particles/garcher_hit.png', frames: 1 },
    skeleton: { src: 'assets/sprites/enemies/skeleton/strips/skeleton_move.png', frames: 6 },
    skeleton_attack: { src: 'assets/sprites/enemies/skeleton/strips/skeleton_attack.png', frames: 4 },
    skeleton_death: { src: 'assets/sprites/enemies/skeleton/strips/skeleton_death.png', frames: 4 },
    bat: { src: 'assets/sprites/enemies/bat/strips/bat_move.png', frames: 6 },
    bat_attack: { src: 'assets/sprites/enemies/bat/strips/bat_attack.png', frames: 4 },
    bat_death: { src: 'assets/sprites/enemies/bat/strips/bat_death.png', frames: 4 },
    mage: { src: 'assets/sprites/enemies/mage/strips/mage_move.png', frames: 6 },
    mage_attack: { src: 'assets/sprites/enemies/mage/strips/mage_attack.png', frames: 4 },
    mage_death: { src: 'assets/sprites/enemies/mage/strips/mage_death.png', frames: 4 },
    mage_fireball: { src: 'assets/sprites/enemies/mage/particles/mage_fireball.png', frames: 1 },
    mage_hit: { src: 'assets/sprites/enemies/mage/particles/mage_hit.png', frames: 1 },
    sapper: { src: 'assets/sprites/enemies/sapper/strips/sapper_move.png', frames: 6 },
    sapper_attack: { src: 'assets/sprites/enemies/sapper/strips/sapper_attack.png', frames: 4 },
    sapper_explosion: { src: 'assets/sprites/enemies/sapper/particles/sapper_explosion.png', frames: 4 },

    // 4 Bosses (hi-res animated strips + particles)
    warlord: { src: 'assets/sprites/bosses/warlord/strips/warlord_move.png', frames: 6 },
    warlord_attack: { src: 'assets/sprites/bosses/warlord/strips/warlord_attack.png', frames: 6 },
    warlord_summon: { src: 'assets/sprites/bosses/warlord/strips/warlord_summon.png', frames: 5 },
    warlord_slam: { src: 'assets/sprites/bosses/warlord/strips/warlord_slam.png', frames: 4 },
    warlord_slam_vfx: { src: 'assets/sprites/bosses/warlord/particles/warlord_slam_vfx.png', frames: 4 },
    necromancer: { src: 'assets/sprites/bosses/necromancer/strips/necromancer_move.png', frames: 6 },
    necromancer_attack: { src: 'assets/sprites/bosses/necromancer/strips/necromancer_attack.png', frames: 6 },
    necromancer_summon: { src: 'assets/sprites/bosses/necromancer/strips/necromancer_summon.png', frames: 6 },
    necro_void_orb: { src: 'assets/sprites/bosses/necromancer/particles/necro_void_orb.png', frames: 1 },
    necro_void_hit: { src: 'assets/sprites/bosses/necromancer/particles/necro_void_hit.png', frames: 3 },
    troll: { src: 'assets/sprites/bosses/troll/strips/troll_move.png', frames: 6 },
    troll_attack: { src: 'assets/sprites/bosses/troll/strips/troll_attack.png', frames: 6 },
    troll_summon: { src: 'assets/sprites/bosses/troll/strips/troll_summon.png', frames: 5 },
    troll_slam: { src: 'assets/sprites/bosses/troll/strips/troll_slam.png', frames: 5 },
    troll_slam_vfx: { src: 'assets/sprites/bosses/troll/particles/troll_slam_vfx.png', frames: 5 },
    wyvern: { src: 'assets/sprites/bosses/wyvern/strips/wyvern_move.png', frames: 6 },
    wyvern_attack: { src: 'assets/sprites/bosses/wyvern/strips/wyvern_attack.png', frames: 6 },
    wyvern_summon: { src: 'assets/sprites/bosses/wyvern/strips/wyvern_summon.png', frames: 5 },
    wyvern_fire_proj: { src: 'assets/sprites/bosses/wyvern/particles/wyvern_fire_proj.png', frames: 4 },
    wyvern_fire_hit: { src: 'assets/sprites/bosses/wyvern/particles/wyvern_fire_hit.png', frames: 5 },

    // Buildings & Defenders (hi-res in assets/sprites/buildings/)
    keep: { src: 'assets/sprites/buildings/keep.png', frames: 1 },
    keep_flag: { src: 'assets/sprites/buildings/keep_flag.png', frames: 2 },
    archer: { src: 'assets/sprites/buildings/archer.png', frames: 4 },
    farm_1: { src: 'assets/sprites/buildings/farm_1.png', frames: 1 },
    farm_2: { src: 'assets/sprites/buildings/farm_2.png', frames: 1 },
    farm_3: { src: 'assets/sprites/buildings/farm_3.png', frames: 1 },
    farm_4: { src: 'assets/sprites/buildings/farm_4.png', frames: 1 },
    wall_1: { src: 'assets/sprites/buildings/wall_1.png', frames: 1 },
    wall_2: { src: 'assets/sprites/buildings/wall_2.png', frames: 1 },
    wall_3: { src: 'assets/sprites/buildings/wall_3.png', frames: 1 },
    wall_4: { src: 'assets/sprites/buildings/wall_4.png', frames: 1 },
    wall_5: { src: 'assets/sprites/buildings/wall_5.png', frames: 1 },
    tower_1: { src: 'assets/sprites/buildings/tower_1.png', frames: 1 },
    tower_2: { src: 'assets/sprites/buildings/tower_2.png', frames: 1 },
    tower_3: { src: 'assets/sprites/buildings/tower_3.png', frames: 1 },
    tower_4: { src: 'assets/sprites/buildings/tower_4.png', frames: 1 },
    tower_5: { src: 'assets/sprites/buildings/tower_5.png', frames: 1 },
    catapult_1: { src: 'assets/sprites/buildings/catapult_1.png', frames: 1 },
    catapult_2: { src: 'assets/sprites/buildings/catapult_2.png', frames: 1 },
    catapult_3: { src: 'assets/sprites/buildings/catapult_3.png', frames: 1 },
    catapult_4: { src: 'assets/sprites/buildings/catapult_4.png', frames: 1 },
    catapult_5: { src: 'assets/sprites/buildings/catapult_5.png', frames: 1 },
    boulder: { src: 'assets/sprites/buildings/boulder.png', frames: 1 },
    boulder_frost: { src: 'assets/sprites/buildings/boulder_frost.png', frames: 1 },
    boulder_fire: { src: 'assets/sprites/buildings/boulder_fire.png', frames: 1 },
    boulder_impact: { src: 'assets/sprites/buildings/boulder_impact.png', frames: 1 },

    // Stage Environments (5 stages: greenvale, duskwood, frostpeak, ashlands, citadel)
    stage_greenvale_parallax: { src: 'assets/sprites/stages/greenvale/parallax.png', frames: 1 },
    stage_greenvale_grass: { src: 'assets/sprites/stages/greenvale/ground_grass.png', frames: 1 },
    stage_greenvale_road: { src: 'assets/sprites/stages/greenvale/ground_road.png', frames: 1 },
    stage_greenvale_prop_1: { src: 'assets/sprites/stages/greenvale/prop_1.png', frames: 1 },
    stage_greenvale_prop_2: { src: 'assets/sprites/stages/greenvale/prop_2.png', frames: 1 },
    stage_greenvale_prop_3: { src: 'assets/sprites/stages/greenvale/prop_3.png', frames: 1 },
    stage_greenvale_cloud_1: { src: 'assets/sprites/stages/greenvale/cloud_1.png', frames: 1 },
    stage_greenvale_cloud_2: { src: 'assets/sprites/stages/greenvale/cloud_2.png', frames: 1 },
    stage_greenvale_cloud_3: { src: 'assets/sprites/stages/greenvale/cloud_3.png', frames: 1 },

    stage_duskwood_parallax: { src: 'assets/sprites/stages/duskwood/parallax.png', frames: 1 },
    stage_duskwood_grass: { src: 'assets/sprites/stages/duskwood/ground_grass.png', frames: 1 },
    stage_duskwood_road: { src: 'assets/sprites/stages/duskwood/ground_road.png', frames: 1 },
    stage_duskwood_prop_1: { src: 'assets/sprites/stages/duskwood/prop_1.png', frames: 1 },
    stage_duskwood_prop_2: { src: 'assets/sprites/stages/duskwood/prop_2.png', frames: 1 },
    stage_duskwood_prop_3: { src: 'assets/sprites/stages/duskwood/prop_3.png', frames: 1 },
    stage_duskwood_cloud_1: { src: 'assets/sprites/stages/duskwood/cloud_1.png', frames: 1 },
    stage_duskwood_cloud_2: { src: 'assets/sprites/stages/duskwood/cloud_2.png', frames: 1 },
    stage_duskwood_cloud_3: { src: 'assets/sprites/stages/duskwood/cloud_3.png', frames: 1 },

    stage_frostpeak_parallax: { src: 'assets/sprites/stages/frostpeak/parallax.png', frames: 1 },
    stage_frostpeak_grass: { src: 'assets/sprites/stages/frostpeak/ground_grass.png', frames: 1 },
    stage_frostpeak_road: { src: 'assets/sprites/stages/frostpeak/ground_road.png', frames: 1 },
    stage_frostpeak_prop_1: { src: 'assets/sprites/stages/frostpeak/prop_1.png', frames: 1 },
    stage_frostpeak_prop_2: { src: 'assets/sprites/stages/frostpeak/prop_2.png', frames: 1 },
    stage_frostpeak_prop_3: { src: 'assets/sprites/stages/frostpeak/prop_3.png', frames: 1 },
    stage_frostpeak_cloud_1: { src: 'assets/sprites/stages/frostpeak/cloud_1.png', frames: 1 },
    stage_frostpeak_cloud_2: { src: 'assets/sprites/stages/frostpeak/cloud_2.png', frames: 1 },
    stage_frostpeak_cloud_3: { src: 'assets/sprites/stages/frostpeak/cloud_3.png', frames: 1 },

    stage_ashlands_parallax: { src: 'assets/sprites/stages/ashlands/parallax.png', frames: 1 },
    stage_ashlands_grass: { src: 'assets/sprites/stages/ashlands/ground_grass.png', frames: 1 },
    stage_ashlands_road: { src: 'assets/sprites/stages/ashlands/ground_road.png', frames: 1 },
    stage_ashlands_prop_1: { src: 'assets/sprites/stages/ashlands/prop_1.png', frames: 1 },
    stage_ashlands_prop_2: { src: 'assets/sprites/stages/ashlands/prop_2.png', frames: 1 },
    stage_ashlands_prop_3: { src: 'assets/sprites/stages/ashlands/prop_3.png', frames: 1 },
    stage_ashlands_cloud_1: { src: 'assets/sprites/stages/ashlands/cloud_1.png', frames: 1 },
    stage_ashlands_cloud_2: { src: 'assets/sprites/stages/ashlands/cloud_2.png', frames: 1 },
    stage_ashlands_cloud_3: { src: 'assets/sprites/stages/ashlands/cloud_3.png', frames: 1 },

    stage_citadel_parallax: { src: 'assets/sprites/stages/citadel/parallax.png', frames: 1 },
    stage_citadel_grass: { src: 'assets/sprites/stages/citadel/ground_grass.png', frames: 1 },
    stage_citadel_road: { src: 'assets/sprites/stages/citadel/ground_road.png', frames: 1 },
    stage_citadel_prop_1: { src: 'assets/sprites/stages/citadel/prop_1.png', frames: 1 },
    stage_citadel_prop_2: { src: 'assets/sprites/stages/citadel/prop_2.png', frames: 1 },
    stage_citadel_prop_3: { src: 'assets/sprites/stages/citadel/prop_3.png', frames: 1 },
    stage_citadel_cloud_1: { src: 'assets/sprites/stages/citadel/cloud_1.png', frames: 1 },
    stage_citadel_cloud_2: { src: 'assets/sprites/stages/citadel/cloud_2.png', frames: 1 },
    stage_citadel_cloud_3: { src: 'assets/sprites/stages/citadel/cloud_3.png', frames: 1 },

    // Pickups & Icons (16x16/frame)
    coin: { src: 'assets/sprites/coin.png', frames: 2 },
    gem: { src: 'assets/sprites/gem.png', frames: 1 },
    crown: { src: 'assets/sprites/crown.png', frames: 1 },
    skull: { src: 'assets/sprites/skull.png', frames: 1 },
    almanac_book: { src: 'assets/sprites/almanac_book.png', frames: 1 },

    // Real 16-bit UI HUD frames (assets/sprites/ui/)
    ui_topbar_bg: { src: 'assets/sprites/ui/topbar_bg.png', frames: 1 },
    ui_hero_crest: { src: 'assets/sprites/ui/hero_crest.png', frames: 1 },
    ui_hp_frame: { src: 'assets/sprites/ui/hp_frame.png', frames: 1 },
    ui_coin_badge: { src: 'assets/sprites/ui/coin_badge.png', frames: 1 },
    ui_skill_btn: { src: 'assets/sprites/ui/skill_btn.png', frames: 1 },
    ui_pause_btn: { src: 'assets/sprites/ui/pause_btn.png', frames: 1 },
    ui_day_bar: { src: 'assets/sprites/ui/day_bar.png', frames: 1 },
    ui_score_tag: { src: 'assets/sprites/ui/score_tag.png', frames: 1 },
    ui_minimap_frame: { src: 'assets/sprites/ui/minimap_frame.png', frames: 1 },
    ui_map_keep: { src: 'assets/sprites/ui/map_icon_keep.png', frames: 1 },
    ui_map_hero: { src: 'assets/sprites/ui/map_icon_hero.png', frames: 1 },
    ui_map_wall: { src: 'assets/sprites/ui/map_icon_wall.png', frames: 1 },
    ui_map_tower: { src: 'assets/sprites/ui/map_icon_tower.png', frames: 1 },
    ui_map_catapult: { src: 'assets/sprites/ui/map_icon_catapult.png', frames: 1 },
    ui_map_boss: { src: 'assets/sprites/ui/map_icon_boss.png', frames: 1 },
    ui_bossbar_warlord: { src: 'assets/sprites/ui/bossbar_warlord.png', frames: 1 },
    ui_bossbar_necromancer: { src: 'assets/sprites/ui/bossbar_necromancer.png', frames: 1 },
    ui_bossbar_troll: { src: 'assets/sprites/ui/bossbar_troll.png', frames: 1 },
    ui_bossbar_wyvern: { src: 'assets/sprites/ui/bossbar_wyvern.png', frames: 1 }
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

  function getImage(key) {
    var record = cache[key];
    return (record && record.ready && record.img.naturalWidth > 0) ? record.img : null;
  }

  return {
    MANIFEST: MANIFEST,
    preloadAll: preloadAll,
    isReady: isReady,
    getImage: getImage,
    drawFrame: drawFrame,
    drawCardArt: drawCardArt
  };
})();
