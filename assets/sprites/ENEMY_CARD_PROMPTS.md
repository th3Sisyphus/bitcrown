# Bitcrown — Prompt 16-Bit Enemy Biasa & Kartu Power-Up (Nano Banana)

Dokumen ini melanjutkan gaya **16-bit SNES/GBA autentik** yang sudah terbukti berhasil pada 10 hero Bitcrown sebelumnya (`hasil_nano_banana/`).

> **Tips Wajib:** Selalu lampirkan **1 gambar referensi 16-bit** (misalnya salah satu hasil hero terbaik Anda seperti `squire.png` atau `king.png`) dan gunakan **Global Style Prefix** di bawah agar ukuran piksel, ketebalan outline 1px (`#181425`), dan kontras warnanya tetap 100% seragam.

---

## Bagian 1: Global Style Prefix

### A. Prefix untuk Enemy Biasa (Spritesheet)
```text
True 16-bit SNES/GBA pixel art game spritesheet on a flat solid #7a869a background (no grid lines, no labels, no text, no ground shadows). Crisp chunky 32x32 pixel character design upscaled cleanly with nearest-neighbor so every square pixel block is clearly visible and uniform in size. Limited 16-color indexed palette, flat hard-edged color clusters, 1-pixel dark outline (#181425), side-view 2D platformer perspective, character facing RIGHT in every frame, feet aligned cleanly on a straight horizontal baseline per row, generous empty spacing between every frame and every row. STRICTLY NO anti-aliasing, NO smooth gradients, NO soft bloom or airbrush glow, NO mixels, NO painterly illustration style, NO high-res thin lineart.
```

### B. Prefix untuk Kartu Power-Up (Icon Art 32×32)
```text
True 16-bit SNES/GBA pixel art game item icon spritesheet on a flat solid #7a869a background (no grid lines, no card frames, no text, no labels, no drop shadows). Crisp chunky 32x32 pixel icon design upscaled cleanly with nearest-neighbor, visible uniform square pixel blocks, centered composition with generous empty padding around every icon. Limited 12-16 color palette per icon, bold flat hard-edged shading, 1-pixel dark outline (#181425), iconic readable silhouette from afar. STRICTLY NO anti-aliasing, NO smooth gradients, NO soft bloom, NO mixels, NO realistic textures, NO borders or text.
```

---

## Bagian 2: Prompt Lengkap 7 Enemy Biasa

Supaya **tidak terlalu padat** dan tetap 16-bit tajam, bagi 7 enemy menjadi **2 gambar sheet** (atau 1 sheet per enemy jika ingin super detail). Di bawah ini saya siapkan **format per enemy** (mudah dipotong otomatis) agar setiap musuh punya animasi lengkap: `Move`, `Attack`, dan `Death/VFX`.

### 1. SLIME (Forest Blob)
*Palette: bright lime green `#7bed9f`, emerald body `#2ed573`, deep green shadow `#1b6e3c`, white shine `#e8fff0`, dark eyes `#181425`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ENEMY]

Subject: Cute-but-menacing Forest Slime enemy (translucent-looking glossy green jelly blob with flat chunky 3-tone shading, dark little eyes, tiny white highlight pixel).
Layout: 3 horizontal animation rows, evenly spaced:
- Row 1 (6 frames): Bouncy hopping/slithering move cycle to the right (squash down, stretch up mid-hop, land squash).
- Row 2 (4 frames): Headbutt lunge attack to the right with tiny green slime splash droplets.
- Row 3 (4 frames): Defeat/splat animation — compresses flat and bursts into chunky green pixel droplets.
```

### 2. GOBLIN (Greedy Raider)
*Palette: goblin green skin `#6ab04c` & `#3e7030`, ragged brown loincloth `#6d4c3d`, rusty jagged dagger `#aeb9cc`, dark eyes `#ff5252` or `#181425`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ENEMY]

Subject: Medieval Goblin Raider enemy (small hunched green-skinned goblin with pointy ears, ragged brown cloth loincloth, grinning teeth, clutching a rusty notched dagger).
Layout: 3 horizontal animation rows, evenly spaced:
- Row 1 (6 frames): Fast hunched scurrying run cycle to the right, dagger bouncing.
- Row 2 (4 frames): Quick forward dagger slash attack with a crisp 2-color white/grey pixel slash arc.
- Row 3 (4 frames): Stagger backward and collapse defeat animation.
```

### 3. SKELETON (Armored Undead — 45% Arrow Resist)
*Palette: warm bone white `#e8e2cc`, bone shade `#a69e8a`, tarnished steel shield/helm `#6c7a89`, dark rust `#4a352f`, hollow glowing cyan/red eye `#70d6ff`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ENEMY]

Subject: Armored Undead Skeleton soldier (cracked iron half-helm, bare ribcage and skull, carrying a round battered steel shield and notched short sword, faintly glowing eyes).
Layout: 3 horizontal animation rows, evenly spaced:
- Row 1 (6 frames): Slow heavy marching cycle to the right, shield held slightly forward.
- Row 2 (4 frames): Overhand rusty sword chop attack forward.
- Row 3 (4 frames): Crumbling defeat animation — bones scatter cleanly into a small pile.
```

### 4. NIGHT BAT (Fast Flying Pest)
*Palette: dark indigo-violet fur `#3b2d54`, shadow plum `#1e162e`, lighter wing membrane `#6c4f8f`, glowing crimson eyes `#ff3838`, tiny white fangs.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ENEMY]

Subject: Night Bat flying monster (compact dark violet bat with jagged membrane wings, pointed ears, glowing red eyes, small white fangs). Center every frame vertically.
Layout: 3 horizontal animation rows, evenly spaced:
- Row 1 (6 frames): Snappy wing-flap flying cycle facing right (wings high, mid, tucked down).
- Row 2 (4 frames): Aggressive forward swoop-bite lunge facing right.
- Row 3 (4 frames): Mid-air hit recoil dissolving into dark purple feather/pixel puffs.
```

### 5. SAPPER (Demolition Goblin with Keg Bomb)
*Palette: goblin green skin `#6ab04c`, red bandana `#c0392b`, dark wood powder keg `#5c3820`, iron bands `#7f8c8d`, bright orange/yellow fuse spark `#ff9f43` & `#ffe66d`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ENEMY]

Subject: Goblin Sapper bomber enemy (frantic green goblin wearing a red bandana, carrying a strapped wooden gunpowder keg barrel over his head with a lit fizzing fuse spark).
Layout: 3 horizontal animation rows, evenly spaced:
- Row 1 (6 frames): Frantic fast sprint cycle to the right holding the smoking keg overhead, fuse sparks flickering.
- Row 2 (4 frames): Suicide lunge slam throwing the keg forward.
- Row 3 (4 frames, isolated VFX explosion): Crisp 16-bit fiery keg explosion expanding in orange/yellow/white chunks, fading dark smoke puff.
```

### 6. GOBLIN ARCHER (`garcher` — Ranged Sniper)
*Palette: goblin green skin `#6ab04c` & `#3e7030`, dark crimson hood `#9e2a3b`, brown leather quiver & bow `#8c5830`, dark feathered arrow with red tip `#ff3838`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ENEMY]

Subject: Goblin Archer sniper enemy (small hunched green goblin in a tattered dark red hood, leather quiver on back, wooden shortbow).
Layout: 4 horizontal animation rows, evenly spaced:
- Row 1 (6 frames): Nimble sneaking/walking cycle to the right carrying shortbow.
- Row 2 (4 frames): Aim & fire shot — draws bowstring (f1-f2), releases arrow with recoil (f3), recovers (f4).
- Row 3 (4 frames): Defeat recoil dropping bow.
- Row 4 (2 frames, isolated VFX): Dark wooden arrow with glowing red arrowhead flying right (f1), small red spark hit burst (f2).
```

### 7. DARK MAGE (`mage` — Arcane Fireball Caster)
*Palette: deep violet hooded robe `#5c2d91`, dark shadow `#30144d`, bright lavender trim `#9b5de5`, glowing orange eyes `#ff9f43`, golden rune orb staff `#ffd24a`.*
```text
[TEMPEL GLOBAL STYLE PREFIX - ENEMY]

Subject: Dark Mage cultist enemy (tall pointed dark purple hooded robe concealing face except glowing orange eyes, lavender trim, gnarled dark staff topped with a fiery purple-orange orb).
Layout: 4 horizontal animation rows, evenly spaced:
- Row 1 (6 frames): Eerie floating/marching walk cycle to the right, robe trailing.
- Row 2 (4 frames): Cast fireball — raises staff charging flame (f1-f2), thrusts staff forward releasing orb (f3), recovers (f4).
- Row 3 (4 frames): Defeat animation collapsing into purple smoke.
- Row 4 (2 frames, isolated VFX): Flying purple-orange fireball projectile facing right (f1), fiery purple-orange burst impact (f2).
```

---

## Bagian 3: Prompt Lengkap 17 Kartu Power-Up (Item Icons)

Karena ada **17 kartu**, paling rapi dan tajam jika dibagi menjadi **2 sheet** (tidak perlu background kartu/bingkai — game sudah menggambar bingkai rarity sendiri! Cukup ikon objek 16-bit yang kontras & ikonik):
- **Sheet A (9 ikon):** Eco (4) + Defense (5)
- **Sheet B (8 ikon):** Offense (6) + Cursed (2)

Setelah digenerate & dipotong, file disimpan otomatis ke `assets/sprites/cards/<cardId>.png` sesuai nama ID di `js/config.js`!

### Sheet A — Kartu Eco (4) + Defense (5) [Grid 3×3]
```text
[TEMPEL GLOBAL STYLE PREFIX - CARD ICONS]

Layout: 3 horizontal rows x 3 columns (9 distinct centered 32x32 pixel item icons, generously spaced, NO borders, NO text):

Row 1 (ECO - Gold & Emerald accents):
- Col 1 (golden_harvest): Lush sheaf of bright golden wheat tied with a green ribbon, tiny sparkling pixel gold glints.
- Col 2 (bounty_hunter): Crossed iron hunting blade behind a shining golden coin stamped with a crown.
- Col 3 (royal_discount): Crimson royal wax-sealed parchment scroll with a small gold coin discount emblem.

Row 2 (ECO + DEFENSE):
- Col 1 (golden_tax): Heavy iron-bound wooden treasure chest overflowing with bright stacked gold coins.
- Col 2 (thick_mortar): Sturdy grey stone castle wall block reinforced with glowing blue steel corner brackets.
- Col 3 (masonry_regen): Cracked stone brick glowing with warm emerald-green healing sparkles and a small mason trowel.

Row 3 (DEFENSE - Steel, Blue & Gold accents):
- Col 1 (war_horn): Curved brass-and-gold medieval battle war horn emitting 2 chunky yellow soundwave arcs.
- Col 2 (royal_guard): Golden royal crown resting atop two crossed silver shields and halberds.
- Col 3 (iron_thorns): Dark steel barricade studded with sharp gleaming metallic spikes.
```

### Sheet B — Kartu Offense (6) + Cursed (2) [Grid 4×2]
```text
[TEMPEL GLOBAL STYLE PREFIX - CARD ICONS]

Layout: 2 horizontal rows x 4 columns (8 distinct centered 32x32 pixel item icons, generously spaced, NO borders, NO text):

Row 1 (OFFENSE - Crimson, Orange, Cyan):
- Col 1 (keen_eye): Sharp glowing golden eagle eye motif behind a gleaming steel arrowhead crosshair.
- Col 2 (heavy_boulders): Massive cracked dark granite catapult boulder wreathed in fiery orange speed streaks.
- Col 3 (blazing_oil): Tipped wooden clay oil flask spilling blazing chunky red/orange/yellow pixel flames.
- Col 4 (twin_volley): Two parallel gleaming steel-tipped arrows flying diagonally upward together with crisp white motion lines.

Row 2 (OFFENSE + CURSED - Cyan, Violet, Crimson-Pink):
- Col 1 (frost_arrows): Sharp arrow encased in gleaming bright cyan ice crystals with tiny white snowflake pixels.
- Col 2 (arcane_surge): Jagged electric violet-and-white lightning bolt arcing between two glowing arcane orbs.
- Col 3 (blood_pact): Cursed crimson goblet overflowing with glowing magenta-red blood essence and a tiny gold skull glint.
- Col 4 (glass_crown): Fragile translucent-looking glowing magenta-white crystalline crown with sharp jagged cracks radiating dark pink aura.
```

---

## Checklist Penamaan Output (Sesuai `js/assets.js` & `js/config.js`)

- **Enemy folders:** `assets/sprites/enemies/<id>/{strips,particles}/`
  - `slime`, `goblin`, `skeleton`, `bat`, `sapper`, `garcher`, `mage`
- **Card icon files (otomatis terdeteksi game!):** `assets/sprites/cards/<cardId>.png`
  - Eco: `golden_harvest`, `bounty_hunter`, `royal_discount`, `golden_tax`
  - Offense: `keen_eye`, `heavy_boulders`, `blazing_oil`, `twin_volley`, `frost_arrows`, `arcane_surge`
  - Defense: `thick_mortar`, `masonry_regen`, `war_horn`, `royal_guard`, `iron_thorns`
  - Cursed: `blood_pact`, `glass_crown`

Kalau semua gambar sudah selesai Anda generate di Nano Banana, cukup simpan di folder `hasil_nano_banana` lalu beri tahu saya — saya akan potong otomatis per strip/partikel/ikon, verifikasi visual, dan integrasikan langsung ke Bitcrown.
