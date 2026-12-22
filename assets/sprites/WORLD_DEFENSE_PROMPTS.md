# Bitcrown — Prompt 16-Bit Environment, Bangunan Pertahanan & Archer (Nano Banana)

Dokumen ini berisi prompt lengkap bergaya **16-bit SNES/GBA autentik** (seragam dengan 10 hero & enemy/kartu sebelumnya) untuk merombak:
1. **Environment / Pemandangan** (tanah tileable, pohon, awan, pegunungan parallax) untuk **5 stage** (`GREENVALE`, `DUSKWOOD`, `FROSTPEAK`, `ASHLANDS`, `OBSIDIAN CITADEL`)
2. **Bangunan Pertahanan** lengkap semua level upgrade (`keep`, `farm` Lv1–4, `wall` Lv1–5, `tower` Lv1–5, `catapult` Lv1–5)
3. **Defender `archer`** (animasi Idle + Shoot + Arrow)

> **Tips Wajib:** Selalu lampirkan **1 gambar referensi hero 16-bit** (mis. `squire.png` atau `king.png` dari `hasil_nano_banana/`) di Nano Banana supaya ukuran kotak piksel, outline 1px (`#181425`), dan kontras warnanya tetap 100% seragam.

---

## Bagian 1: Global Style Prefix

### A. Prefix untuk Aset Sprite (Bangunan, Pohon, Awan, Archer)
```text
True 16-bit SNES/GBA pixel art game spritesheet on a flat solid #7a869a background (no grid lines, no labels, no text, no ground drop shadows). Crisp chunky pixel art upscaled cleanly with nearest-neighbor so every square pixel block is clearly visible and uniform in size. Limited 16-color indexed palette, flat hard-edged color clusters, 1-pixel dark outline (#181425), side-view 2D perspective, all buildings/trees aligned cleanly on a straight horizontal baseline per row, generous empty spacing between every object. STRICTLY NO anti-aliasing, NO smooth gradients, NO soft bloom or airbrush glow, NO mixels, NO painterly illustration style, NO high-res thin lineart.
```

### B. Prefix untuk Tile Tanah & Layer Pemandangan Parallax
```text
True 16-bit SNES/GBA pixel art 2D side-scrolling game environment asset, crisp chunky square pixel blocks upscaled cleanly with nearest-neighbor, limited 16-color indexed palette, flat hard-edged color clusters, clean pixel dithering allowed for subtle sky/depth transitions. Seamlessly horizontally tileable on left and right edges, NO text, NO characters, NO UI, NO anti-aliasing, NO blur, NO smooth modern gradients, NO mixels.
```

---

## Bagian 2: Bangunan Pertahanan (Semua Level) + Archer

Agar tetap **tajam 16-bit** dan mudah dipotong otomatis, bagi menjadi **4 sheet**.

### Sheet 1 — KEEP (Istana Utama) & ARCHER (Defender)
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Layout: 3 horizontal rows, evenly spaced:
- Row 1 (1 large building, KEEP): Grand medieval royal stone castle keep, sturdy grey-blue stone blocks, arched iron-reinforced oak gate, tall central battlements with golden crown crest emblem, two glowing torch braziers, waving crimson royal banner flag on top. Side-view 2D game building.
- Row 2 (2 frames, KEEP FLAG/GATE accents — optional or leave single keep): Small fluttering crimson royal castle banner flag (2 animation frames).
- Row 3 (4 frames, ARCHER defender): Loyal medieval castle archer wearing steel cap, green tunic, brown cloak, holding wooden recurve bow facing RIGHT — f1 idle ready, f2 drawing bowstring, f3 releasing arrow with crisp white snap line, f4 recovering.
```

### Sheet 2 — WALL (Lv 1–5) & FARM (Lv 1–4)
*Sesuai tier di `config.js`: Wall = `WOOD`, `STONE`, `IRON`, `STEEL`, `BASTION`; Farm = Lv 1–4.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Layout: 2 horizontal rows, evenly spaced, every building seated cleanly on a flat bottom baseline:
- Row 1 (5 buildings, WALL Lv1 -> Lv5, progressive upgrade from left to right, tall narrow side-view barricade):
  - Lv1 (WOOD): Simple sharpened oak timber palisade wall bound with rope.
  - Lv2 (STONE): Thick grey cobblestone castle wall with small crenellations.
  - Lv3 (IRON): Reinforced dark slate iron-plated wall with sharp top iron spikes.
  - Lv4 (STEEL): Heavy fortress steel bastion wall with horizontal metal spikes facing right and glowing blue corner rivets.
  - Lv5 (BASTION): Grand obsidian-and-steel citadel wall trimmed with bright gold bands, heavy iron spikes, and crowned battlements.
- Row 2 (4 buildings, FARM Lv1 -> Lv4, progressive upgrade from left to right, low wide medieval homestead):
  - Lv1: Small patch of green wheat sprouts with a rustic wooden fence.
  - Lv2: Lush golden wheat field with a small wooden watering bucket and hay bales.
  - Lv3: Thriving tall golden wheat farm with a cozy timber barn shed and wooden scarecrow.
  - Lv4: Royal prosperous windmill farm with rotating wooden windmill sails, golden wheat beds, and stone silo trim.
```

### Sheet 3 — ARCHER TOWER (Lv 1–5)
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Layout: 1 horizontal row (5 tall buildings, TOWER Lv1 -> Lv5, progressive upgrade from left to right, flat wooden/stone platform at top so archers can stand on it):
- Lv1: Simple rustic timber wooden watchtower on 4 wooden stilts with short plank parapet.
- Lv2: Sturdy wooden watchtower built atop a solid grey stone base foundation.
- Lv3: Tall reinforced grey cobblestone turret tower with wooden platform, battlements, and 1 glowing orange torch brazier.
- Lv4: Heavy armored dark-stone bastion tower with iron trim, wider double-archer top deck, and 2 glowing orange torches.
- Lv5: Grand royal obsidian-and-gold fortress tower with gilded trim, spiked crenellations, crimson banner pennants, and 2 blazing golden braziers.
```

### Sheet 4 — CATAPULT (Lv 1–5)
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Layout: 1 horizontal row (5 siege engines, CATAPULT Lv1 -> Lv5 facing RIGHT, progressive upgrade from left to right, seated on flat wheels):
- Lv1: Basic crude wooden medieval catapult on small spoked wheels holding a single grey rock boulder.
- Lv2: Stronger reinforced dark-wood oak catapult with iron brackets and larger boulder.
- Lv3: Heavy steel-banded siege catapult with iron wheels and a glowing icy frost-tinted boulder.
- Lv4: Heavy dark-iron war catapult with armored chassis and a blazing orange-yellow flaming boulder.
- Lv5: Masterwork obsidian-and-gold royal siege catapult with gilded wheel rims, spiked iron frame, and a massive roaring golden-orange fire boulder.
```

---

## Bagian 3: Tanah, Pohon, Awan & Pemandangan per Stage (5 Level)

Setiap stage memiliki **palet warna khas Bitcrown** dari `config.js`. Buat **1 sheet environment per stage** berisi 3 baris:
- **Row 1:** Strip tanah tileable (lapisan rumput/salju/abu + tanah bawah + jalan batu tengah)
- **Row 2:** 3 variasi pohon / props khas stage
- **Row 3:** 3 variasi awan + 1 elemen pemandangan/siluet pegunungan jauh

> Jika Anda ingin **gunung parallax lebar layar penuh (`320×90`)**, Anda bisa generate terpisah per stage memakai prompt *Parallax Background* di bawahnya.

### Stage 1 — GREENVALE (Grassland)
*Palette: bright grass `#479445` / `#2d6b38` / `#5fb350`, rich brown soil `#4c3424` / `#332218`, slate road `#6f7382`, green pines `#1d3b2b` / `#13261d`, crisp white-blue clouds, blue-grey mountains `#3e5f8a`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Subject: Greenvale Grassland 16-bit environment asset kit.
Layout: 3 horizontal rows, evenly spaced:
- Row 1 (2 seamlessly tileable ground blocks, side-view cross-section): lush bright green grass top with chunky pixel grass tufts over rich dark brown layered soil and pebbles (block 1); flat medieval grey cobblestone road top over brown soil (block 2).
- Row 2 (3 medieval grassland trees & props): tall layered green pine tree (left), lush leafy oak tree (center), small green mossy bush with wildflower pixels (right).
- Row 3 (3 fluffy pixel clouds, flat bottom edge): small puffy white cloud with pale blue underside (left), wide layered white-cream cloud (center), tall billowing cumulus cloud (right).
```
*(Optional Parallax Gunung Stage 1 — aspect 16:9 / wide strip):*
`[TEMPEL GLOBAL STYLE PREFIX - PARALLAX] Horizontally tileable distant rolling blue-grey mountain peaks (#3e5f8a) and lush dark green distant pine forest silhouettes (#234a3a) on a flat solid #67a9f2 sky background, crisp 16-bit SNES style, layered depth.`

---

### Stage 2 — DUSKWOOD (Dark Forest)
*Palette: moody teal-green grass `#336e50` / `#214d3a`, dark plum-brown soil `#36272a` / `#24181c`, cool grey road `#5f6170`, dark pine `#21453e` / `#122925`, misty sage clouds `#87a89f`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Subject: Duskwood Haunted Dark Forest 16-bit environment asset kit.
Layout: 3 horizontal rows, evenly spaced:
- Row 1 (2 seamlessly tileable ground blocks): muted teal-moss forest grass with fallen twig pixels over dark plum-brown soil (block 1); weathered cracked grey stone path over dark soil (block 2).
- Row 2 (3 dark forest trees & props): tall crooked dark teal pine tree (left), twisted dead gnarled oak tree with hanging moss pixels (center), glowing miniature cyan forest mushroom cluster & mossy stump (right).
- Row 3 (3 moody misty clouds): thin drifting slate-sage cloud wisp (left), wide shadowy overcast cloud (center), thick fog bank cloud (right).
```
*(Optional Parallax Gunung Stage 2):*
`[TEMPEL GLOBAL STYLE PREFIX - PARALLAX] Horizontally tileable jagged dark blue-slate mountain silhouettes (#2c3d4f) and dense eerie dark teal forest treeline (#1c3b36) on a flat solid #40606e misty sky background, crisp 16-bit SNES style.`

---

### Stage 3 — FROSTPEAK (Snow Peaks)
*Palette: crisp snow top `#e3f0fa` / `#b5cfe6` / `#ffffff`, icy slate soil `#4c5b6e` / `#333e4d`, frosted road `#94a6ba`, snow-laden pines `#9cc8db` / `#26424a`, pale frost accent `#a8e6ff`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Subject: Frostpeak Snowy Mountains 16-bit environment asset kit.
Layout: 3 horizontal rows, evenly spaced:
- Row 1 (2 seamlessly tileable ground blocks): thick sparkling white-blue snow drift top over cold slate frozen rocky soil (block 1); frosted grey-blue cobblestone road dusted with white snow pixels (block 2).
- Row 2 (3 winter trees & props): snow-covered evergreen pine tree heavily laden with white-blue snow chunks (left), taller frost-tipped alpine spruce (center), jagged glowing cyan ice crystal boulder (right).
- Row 3 (3 cold winter clouds): crisp pale blue-white wind cloud (left), broad snowy overcast cloud (center), wispy icy frost cloud (right).
```
*(Optional Parallax Gunung Stage 3):*
`[TEMPEL GLOBAL STYLE PREFIX - PARALLAX] Horizontally tileable sharp snow-capped alpine mountain peaks (#6d83a3 with #e3f0fa snow caps) and frosted teal pine silhouettes (#375966) on a flat solid #83b4de winter sky background, crisp 16-bit SNES style.`

---

### Stage 4 — ASHLANDS (Volcano)
*Palette: dark ash ground `#52403c` / `#3b2b29`, volcanic soil `#2e1d1c` / `#1f1212`, basalt road `#5c4b47`, charred dead trees `#4d2b24` / `#1c1212`, bright magma accent `#ff6b2b`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Subject: Ashlands Volcanic Wasteland 16-bit environment asset kit.
Layout: 3 horizontal rows, evenly spaced:
- Row 1 (2 seamlessly tileable ground blocks): cracked dark ash-grey rock crust with tiny glowing orange lava fissure pixels over deep charcoal volcanic soil (block 1); dark basalt cobblestone road dusted with ash pixels (block 2).
- Row 2 (3 volcanic trees & props): charred leafless burnt tree trunk with glowing ember cracks (left), jagged dark obsidian rock spire with orange magma base (center), tiny bubbling lava vent rock pile (right).
- Row 3 (3 volcanic smoke clouds): dark charcoal-brown ash cloud (left), wide smoky cloud tinted warm amber-orange underneath (center), rising volcanic ember plume cloud (right).
```
*(Optional Parallax Gunung Stage 4):*
`[TEMPEL GLOBAL STYLE PREFIX - PARALLAX] Horizontally tileable dramatic dark volcanic mountain ridges and a smoking volcano peak with tiny glowing orange magma cracks (#ff6b2b) on a flat solid #734232 dusky amber sky background, crisp 16-bit SNES style.`

---

### Stage 5 — OBSIDIAN CITADEL (Final Fortress)
*Palette: dark indigo-slate ground `#3e3554` / `#2a223b`, obsidian soil `#211a30` / `#151021`, violet stone road `#585070`, eerie violet pines `#342652` / `#161124`, arcane purple accent `#c56cf0`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ASET]

Subject: Obsidian Citadel Dark Arcane Fortress 16-bit environment asset kit.
Layout: 3 horizontal rows, evenly spaced:
- Row 1 (2 seamlessly tileable ground blocks): dark violet-slate stone ground with glowing purple rune crack pixels over deep obsidian soil (block 1); ornate dark violet-grey citadel flagstone road (block 2).
- Row 2 (3 dark citadel trees & props): eerie twisted dark purple pine tree (left), tall jagged obsidian monolith pillar glowing with purple runes `#c56cf0` (center), dark iron spiked brazier lit with purple arcane flame (right).
- Row 3 (3 dark storm clouds): deep indigo storm cloud (left), wide bruised-violet ominous cloud (center), glowing purple-rimmed thundercloud (right).
```
*(Optional Parallax Gunung Stage 5):*
`[TEMPEL GLOBAL STYLE PREFIX - PARALLAX] Horizontally tileable jagged dark obsidian mountain peaks and distant dark fortress spire silhouettes (#221b38) with faint violet glow (#c56cf0) on a flat solid #3c2e5e twilight purple sky background, crisp 16-bit SNES style.`

---

## Ringkasan Daftar File yang Akan Dibutuhkan Nanti
- **Bangunan & Archer:** `assets/sprites/buildings/` (`keep`, `farm_1..4`, `wall_1..5`, `tower_1..5`, `catapult_1..5`, `archer`)
- **Environment per Stage:** `assets/sprites/stages/<stage_id>/` (`greenvale`, `duskwood`, `frostpeak`, `ashlands`, `citadel`): `ground_grass.png`, `ground_road.png`, `trees.png`, `clouds.png`, `parallax.png`

Setelah selesai di-generate di Nano Banana, simpan semua file ke `D:\Private\Coding\Game\bitcrown\hasil_nano_banana` lalu beri tahu saya — saya potong otomatis dan integrasikan ke semua 5 level Bitcrown.
