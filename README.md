<div align="center">

<img src="assets/sprites/crown.png" alt="Bitcrown Emblem" width="84" style="image-rendering: pixelated;" />

# BITCROWN

**A 2D Pixel Kingdom Micro-Defense Roguelite with Hero Gacha & 5-Stage Biome Campaign**

[![Platform](https://img.shields.io/badge/Platform-Web%20Browser-ffd24a?style=for-the-badge&logo=html5&logoColor=140d0a)](index.html)
[![JavaScript](https://img.shields.io/badge/Vanilla%20JS-Zero%20Deps-f5b841?style=for-the-badge&logo=javascript&logoColor=140d0a)](js/)
[![Canvas](https://img.shields.io/badge/Pixel%20Art-640%C3%97360-3ca4f2?style=for-the-badge)](#project-structure)
[![Sprites](https://img.shields.io/badge/Pixelorama%20Sprites-28%20PNGs-63d471?style=for-the-badge)](#royal-encyclopedia)
[![Audio](https://img.shields.io/badge/Audio-32%20SFX%20%2B%204%20BGM-c92a42?style=for-the-badge)](#features)

[Features](#features) · [Quick Start](#quick-start) · [Controls](#controls) · [Encyclopedia](#royal-encyclopedia) · [Architecture](#architecture) · [GDD](GDD.md)

🌐 **English** · [Bahasa Indonesia](README.id.md) · [Español](README.es.md) · [日本語](README.ja.md)

</div>

---

<!-- Optional: Add gameplay screenshots or GIFs here!
<div align="center">
  <img src="assets/screenshots/gameplay.png" alt="Bitcrown Gameplay" width="640" />
</div>
-->

## About the Game

**Bitcrown** is a side-scrolling 2D pixel-art kingdom defense roguelite built purely with **HTML5 Canvas** and **Vanilla JavaScript** — no build step, no bundler, and zero external dependencies. Open `index.html` directly from disk and defend the Crown!

Each run follows a tense **Day → Dusk → Night → Dawn** cycle:
- **Day:** Harvest coins from farms, construct or upgrade Walls, Archer Towers, and Catapults on both flanks, and check which side the next wave approaches from.
- **Dusk:** A heraldic banner announces incoming threats — **Normal Waves**, **Blood Moons**, or **Boss Nights**.
- **Night:** Hold the line against melee, shield, flying, sapper, and ranged magic enemies while casting your active Hero's skill.
- **Dawn:** Collect survival bonuses and **Gems**, heal your Keep, and draft **Royal Cards** to shape your build.

---

## Features

- **5-Stage Biome Campaign + Endless Mode** — Fight through *Greenvale*, *Duskwood*, *Frostpeak*, *Ashlands*, and *Obsidian Citadel*, each with custom sky/ground palettes, scaling waves, and boss nights.
- **7 Playable Heroes & Gacha Summon Altar** — Start with the plain **Squire**, earn Gems every dawn and victory, and summon **Rare / Epic / Legend** heroes with a **5-pull Epic+ pity** and Star Up (`*1` → `*3`).
- **12 Royal Cards (4 Rarity Borders)** — Ornate pixel-art cards framed by tier: **Common** *(Iron)*, **Rare** *(Sapphire)*, **Epic** *(Royal Gold)*, and **Cursed** *(Blood Crimson)*.
- **4 Unique Bosses & Custom Boss Health Bars** — *Orc Warlord*, *Lich Necromancer*, *Siege Troll*, and *Crimson Wyvern*, each with a distinct sculpted boss bar, center emblem, and particle aura.
- **Pixel-Art Fire & Arcane VFX** — Multi-frame procedural bursts, flame pillars, lightning/arcane rings, frost shatters, wind spirals, drifting clouds, animated Keep torches, and glowing projectile trails.
- **Dynamic Audio System** — 4 looping BGM tracks (`menu`, `day`, `night`, `boss`) that switch automatically by phase, duck during pause, and pair with 32 pooled SFX plus a built-in Web Audio 8-bit synth fallback.
- **Multi-Page HTML & 100% Offline (`file://`)** — Cleanly split across `index.html`, `stage.html`, `gacha.html`, and `game.html` with seamless `localStorage` persistence.

---

## Sprite Showcase

<div align="center">

| Squire | King | Warden | Alchemist | Ranger | Pyromancer | Valkyrie |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="assets/sprites/squire.png" alt="Squire" height="48" /> | <img src="assets/sprites/king.png" alt="King" height="48" /> | <img src="assets/sprites/warden.png" alt="Warden" height="48" /> | <img src="assets/sprites/alchemist.png" alt="Alchemist" height="48" /> | <img src="assets/sprites/ranger.png" alt="Ranger" height="48" /> | <img src="assets/sprites/pyromancer.png" alt="Pyromancer" height="48" /> | <img src="assets/sprites/valkyrie.png" alt="Valkyrie" height="48" /> |

| Orc Warlord | Lich Necromancer | Siege Troll | Crimson Wyvern |
| :---: | :---: | :---: | :---: |
| <img src="assets/sprites/warlord.png" alt="Orc Warlord" height="64" /> | <img src="assets/sprites/necromancer.png" alt="Lich Necromancer" height="64" /> | <img src="assets/sprites/troll.png" alt="Siege Troll" height="64" /> | <img src="assets/sprites/wyvern.png" alt="Crimson Wyvern" height="64" /> |

<sub>All 28 custom PNG spritesheets were crafted in <a href="https://www.pixelorama.org/">Pixelorama</a> and load dynamically via <code>js/assets.js</code> with automatic procedural fallback.</sub>

</div>

---

## Quick Start

### Play Instantly (No Server Needed)
1. Clone or download this repository.
2. Double-click **`index.html`** to open Bitcrown in any modern browser.

### Optional: Run with a Local Server
```bash
# Using Node.js
npx serve .

# Or Python 3
python -m http.server 8080
```
Then visit `http://localhost:8080/index.html`.

---

## Controls

| Page | Key / Action | Function |
| :--- | :--- | :--- |
| **Title (`index.html`)** | `A` / `D` or `←` / `→` | Cycle unlocked & locked heroes |
| | `1` / `2` / `3` | Select difficulty (`Normal` / `Hard` / `Nightmare`) |
| | `Space` / `Enter` | Open Stage Select |
| | `G` | Open Hero Gacha Altar |
| **Stage Select (`stage.html`)** | `1`–`5` or `A` / `D` | Select a stage node |
| | `Space` / `Enter` | Start selected stage |
| | `G` / `Esc` | Go to Gacha / Back to Title |
| **Gacha (`gacha.html`)** | `Space` / `Enter` | Summon a hero (`100 Gems`) |
| | `G` / `Esc` | Back to Title |
| **Game (`game.html`)** | `A` / `D` or `←` / `→` | Move hero left / right |
| | `E` / `Space` | Build, upgrade, or repair nearby structure |
| | `Q` / `Shift` | Cast active hero skill |
| | `1` / `2` / `3` | Draft a Royal Card |
| | `N` | Skip Day (trigger Dusk early) |
| | `P` / `Esc` | Pause (also clickable top-right `II` button) |
| | `R` | Restart current stage |
| **All Pages** | `M` (or bottom-right `SND`/`MUTE`) | Toggle audio mute (saved in `localStorage`) |

> Mobile & tablet touch buttons (`←`, `→`, `II`, `SKILL`, `AKSI`) are included on `game.html`.

---

## Royal Encyclopedia

<details>
<summary><strong>5-Stage Biome Campaign</strong></summary>

| Stage | Biome | Days | Boss | HP / DMG Scale | Gems (1st Clear Bonus) |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **1** | **GREENVALE** | 5 | Warlord | `1.00× / 1.00×` | `+40` (`+30`) |
| **2** | **DUSKWOOD** | 6 | Necromancer | `1.10× / 1.05×` | `+55` (`+45`) |
| **3** | **FROSTPEAK** | 7 | Siege Troll | `1.22× / 1.12×` | `+70` (`+60`) |
| **4** | **ASHLANDS** | 8 | Crimson Wyvern | `1.35× / 1.20×` | `+90` (`+80`) |
| **5** | **OBSIDIAN CITADEL** | 10 | Warlord + Wyvern | `1.50× / 1.28×` | `+130` (`+120`) |

</details>

<details>
<summary><strong>7 Heroes & Gacha Rates</strong></summary>

- **Pull Cost:** `100 Gems` · **Pity Limit:** Guaranteed **Epic+** at pull `5` · **Duplicate Refund:** `+50 Gems` + Star Up (`*1` → `*3`).

| Hero | Rarity | Rate | Role | Active Skill (`Q`) | Highlights |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Squire** | Starter | Default | Recruit | `SHOVE` | Plain starter hero with no passive buffs |
| **King** | Rare | 26% | Commander | `RALLY` | `+2G` start, nearby towers shoot 15% faster |
| **Warden** | Rare | 26% | Paladin | `AEGIS` | Shield block vs projectiles, `-1G` repair cost |
| **Alchemist** | Rare | 26% | Brewer | `BOMB` | 25% bonus gold drop, `+5` Keep heal at dawn |
| **Ranger** | Epic | 8% | Archer | `ARROWS` | Auto-bow, fastest speed, arrow rain |
| **Pyro** | Epic | 8% | Mage | `METEOR` | Auto fire staff with burn, meteor AoE |
| **Valkyrie** | Legend | 6% | Champion | `SMITE` | Spear + lightning smite & Keep heal |

</details>

<details>
<summary><strong>4 Kingdom Buildings (Symmetrical Left & Right)</strong></summary>

| Building | Max Level | Role |
| :--- | :---: | :--- |
| **Farm** | Lv 4 | Generates coins every dawn (+instant bonus on build) |
| **Wall** | Lv 5 | Blocks ground enemies & absorbs blasts (`Wood` → `Bastion`, gains thorns & blast resist at Lv 4–5) |
| **Archer Tower** | Lv 5 | Fires arrows at ground & flying foes (gains fire arrows, double shot, and burn at higher levels) |
| **Catapult** | Lv 5 | Long-range AoE boulder siege weapon (gains slow and blazing fire boulders) |

</details>

<details>
<summary><strong>Enemies & 4 Bosses</strong></summary>

- **Regular Enemies:** Slime, Goblin, Goblin Archer *(ranged)*, Skeleton Shield *(arrow resist)*, Night Bat *(flying, ignores walls)*, Dark Mage *(arcing fireballs)*, Goblin Sapper *(explosive suicide runner)*.
- **Bosses:**
  - **Orc Warlord** — Iron/crimson war-helm boss bar; heavy melee bruiser & escort summoner.
  - **Lich Necromancer** — Arcane violet boss bar; ranged void orb caster & summoner.
  - **Siege Troll** — Frost-crystal boss bar; massive wall-breaker tank.
  - **Crimson Wyvern** — Molten-gold dragon boss bar; flying ranged fire-breather.

</details>

---

## Architecture

### Multi-Page Navigation Flow
```mermaid
flowchart LR
    T["index.html\n(Title & Hero/Difficulty)"] <--> G["gacha.html\n(Hero Summon Altar)"]
    T <--> S["stage.html\n(5-Stage Biome Map)"]
    S --> P["game.html\n(Active Run, Pause,\nVictory, Game Over)"]
    P -->|"Pause / Victory / Retry"| S
    P -->|"Main Menu"| T
    P -->|"Gacha Button"| G
```

All cross-page selections (`lastHeroId`, `lastDifficultyId`, `lastStageId`), meta progression (`gems`, `unlockedHeroes`, `heroStars`, `pityCount`, `unlockedStage`, `clearedStages`, `bestDay`, `highScore`), and audio mute preference persist automatically in `localStorage`.

### Project Structure
```text
bitcrown/
├── index.html          # Main Menu (Hero carousel & difficulty)
├── stage.html          # Kingdom Stage Select (5 biomes)
├── gacha.html          # Hero Summon Altar
├── game.html           # Main Gameplay (Canvas + touch controls)
├── styles.css          # Dark retro cabinet layout & pixelated scaling
├── GDD.md              # Full Game Design Document
├── README.md
├── assets/
│   ├── sprites/        # 28 Pixelorama PNG spritesheets
│   └── audio/          # 32 SFX + 4 looping BGM (.mp3)
└── js/
    ├── config.js       # Balancing, stages, heroes, cards, palettes
    ├── sprites.js      # Procedural sprite matrices, bitmap font & card icons
    ├── assets.js       # file://-safe PNG loader with fallback
    ├── audio.js        # Pooled HTMLAudioElement + 8-bit synth fallback
    ├── vfx.js          # Multi-frame fire & arcane particle effects
    ├── world.js        # State factory, wave builder, gacha & localStorage
    ├── game.js         # Core simulation, combat, AI, skills & hitboxes
    ├── ui.js           # Top bar HUD, stage banners, 4 boss bars & 6 menus
    ├── renderer.js     # Layered canvas renderer & ornate Royal Cards
    └── main.js         # Game loop, input bindings & multi-page routing
```

---

## Tech Stack

- **HTML5 Canvas (`640×360` output, `320×180` logical pixel grid @ 2× crisp scaling)**
- **Vanilla JavaScript (ES5/classic `<script defer>` under `window.Bitcrown` namespace)**
- **HTML5 Audio + Web Audio API 8-bit synth fallback**
- **Pixelorama** for custom pixel-art spritesheets
- **LocalStorage** for persistent progression and settings

---

## Documentation

For deeper balance tables, wave formulas, and design notes, see the [Game Design Document (GDD.md)](GDD.md).
