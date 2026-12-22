# Bitcrown — Panduan 16-Bit & Prompt Generasi Sprite Semua Hero (Nano Banana)

---

## Bagian 1: Kenapa Hasil Sebelumnya Tidak 16-Bit & Apa yang Perlu Disiapkan

Pada spritesheet boss sebelumnya (`1344×756`), Nano Banana menghasilkan gaya **ilustrasi HD bergaya retro** (*high-res painterly pixel / mixels*) — bukan **16-bit pixel art asli** (era SNES / GBA seperti *Metal Slug*, *Castlevania: Aria of Sorrow*, *Kingdom: Two Crowns*, *Celeste*). Ciri utamanya: ukuran piksel tidak seragam, tepi agak halus (*anti-aliased*), gradasi cahaya/glow terlalu lembut, dan proporsi detail setara resolusi `180×180px` per karakter.

Agar Nano Banana menghasilkan **16-bit pixel art yang autentik dan konsisten**, siapkan **5 hal berikut** sebelum generate:

### 1. Siapkan 1 Gambar Referensi Gaya (*Style Anchor Image*) — Paling Penting!
- Ambil 1 sprite 16-bit asli berukuran `32×32` atau `48×48` (misalnya sprite hero Bitcrown yang sudah ada di `assets/sprites/king.png` atau `warden.png`), lalu **upscale 8× dengan metode Nearest-Neighbor** (tanpa blur) agar kotak pikselnya terlihat besar dan tegas.
- **Selalu lampirkan gambar referensi ini** di setiap sesi generate Nano Banana, dan tambahkan instruksi:
  > *"Match the exact chunky pixel block size, 1-pixel dark outline, flat color clusters, and 16-bit SNES/GBA sprite aesthetic of the attached reference image."*

### 2. Kunci Ukuran Grid Virtual & Larang Efek Modern (*Negative Rules*)
- Jangan hanya menulis `"pixel art"`. Tuliskan secara eksplisit:
  - **Target grid:** `true 16-bit SNES/GBA sprite art, 32x32 pixel character grid (or 48x48 for Mythical/Apex), upscaled cleanly with nearest-neighbor, visible uniform square pixel blocks`
  - **Larangan keras:** `STRICTLY NO anti-aliasing, NO smooth gradients, NO soft glow or bloom, NO painterly brushstrokes, NO mixels (no mixed pixel sizes), NO sub-pixel detail, NO thin vector outlines, NO floor drop shadows`

### 3. Batasi Palet Warna (12–16 Warna per Hero)
- Sprite 16-bit sejati hanya memakai **3–4 tingkat gelap-terang per warna** (highlight, base, shadow, outline gelap — bukan outline hitam pekat `#000000`, melainkan dark navy/plum `#181425`).
- Sebutkan palet warna spesifik di setiap prompt agar semua animasi (Idle, Walk, Attack, Skill) memakai warna baju & kulit yang 100% konsisten.

### 4. Gunakan Background Solid Kontras & Maksimal 4–5 Baris per Sheet
- Minta background **1 warna flat solid** yang **tidak dipakai di tubuh hero** (misal solid flat `#6b7a8f` atau `#202436` untuk hero terang, atau solid flat `#c8d2dc` untuk hero gelap). Jangan pakai checkerboard!
- **Jangan memaksakan terlalu banyak frame dalam 1 gambar** (maksimal 5–6 kolom × 4–5 baris). Jika terlalu padat, Nano Banana akan mengecilkan karakter dan kehilangan bentuk pikselnya. Khusus **Lord Shinobi**, pecah menjadi **2 sheet** (Normal Mode & Titan's Aura).

### 5. Post-Processing Wajib: Snap ke Grid Asli + Kuantisasi Palet
- Karena Nano Banana selalu mengeluarkan gambar beresolusi tinggi (sekitar `1344×756` JPG/PNG), hasil mentahnya tetap memiliki kompresi atau tepi tidak persis 1×1 piksel.
- Setelah semua sheet selesai digenerate, kita cukup menjalankan 1 skrip otomatis untuk:
  1. Memotong per strip transparan (seperti boss tadi),
  2. **Downscale ke grid asli (`32×32` / `48×48` / `64×64`)** dengan *pixel-grid snapping*,
  3. **Quantize ke 16–24 warna** agar hasilnya 100% tajam, seragam, dan benar-benar 16-bit di dalam game Bitcrown.

---

## Bagian 2: Global Style Prefix (Tempel di Awal Setiap Prompt)

Salin blok ini di bagian **paling atas** setiap prompt hero di Nano Banana (lampirkan juga gambar referensi 16-bit Anda):

```text
True 16-bit SNES/GBA pixel art game spritesheet on a flat solid #7a869a background (no grid lines, no labels, no text, no ground shadows). Crisp chunky 32x32 pixel character design upscaled cleanly with nearest-neighbor so every square pixel block is clearly visible and uniform in size. Limited 16-color indexed palette, flat hard-edged color clusters, 1-pixel dark outline (#181425), side-view 2D platformer perspective, character facing RIGHT in every frame, feet aligned cleanly on a straight horizontal baseline per row, generous empty spacing between every frame and every row. STRICTLY NO anti-aliasing, NO smooth gradients, NO soft bloom or airbrush glow, NO mixels, NO painterly illustration style, NO high-res thin lineart.
```

> **Catatan untuk Solarius (Mythical) & Lord Shinobi (Apex):** Ubah `32x32 pixel character design` menjadi `48x48 pixel character design` agar efek sayap/aura/meteor tetap terbaca jelas tanpa kehilangan gaya 16-bit.

---

## Bagian 3: Prompt Lengkap Semua 10 Hero Bitcrown

### 1. SQUIRE (Starter — Militia)
*Role: Frontline recruit | Skill: Shove | Palette: tan tunic `#a8906b`, brown cap & hair `#7d5b42`, dark leather belt/pants `#4f3828`, warm skin `#f0c4a0`, dark boots `#1c1b29`, wooden buckler/spear.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Medieval militia Squire (young brave recruit, brown cloth cap, tan wool tunic, leather belt, dark boots, carrying a small wooden buckler shield and short iron-tipped spear).
Layout: 3 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Idle breathing stance, holding short spear upright and small wooden shield at side, subtle chest rise and knee bounce.
- Row 2 (6 frames): Brisk walking/running cycle to the right, pumping legs and swinging spear cleanly.
- Row 3 (4 frames): "SHOVE" skill animation — braces forward (f1), lunges and slams wooden shield forward with chunky 3-color white/tan pixel impact lines (f2-f3), recovers stance (f4).
```

---

### 2. KING (Rare — Commander)
*Role: Commander | Skill: Rally (+Attack Speed aura) | Palette: bright gold crown `#ffd24a`, royal crimson cape `#c82b3b`, dark red shade `#8f1b2b`, royal blue tunic `#34559a`, cream trim `#f5f2e6`, brown beard `#593e2e`.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Medieval Pixel King (golden crown, brown beard, royal blue tunic with white trim, flowing crimson cape, carrying a golden royal scepter).
Layout: 3 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Regal idle stance, holding golden scepter upright, crimson cape gently billowing.
- Row 2 (6 frames): Confident marching/walking cycle to the right, cape flowing behind, scepter held steady.
- Row 3 (5 frames): "RALLY" skill animation — bends knees (f1), raises golden scepter high overhead (f2), bursts crisp pixel-art golden crown sparkles and a sharp 2-color yellow/white shockwave ring around him (f3-f4), lowers scepter back to stance (f5).
```

---

### 3. WARDEN (Rare — Paladin)
*Role: Shield Paladin | Skill: Aegis | Palette: bright steel helm/armor `#aeb9cc`, silver shine `#dfe6f2`, dark steel `#5b667a`, royal blue tabard `#2f5aa8`, gold cross trim `#f4c542`.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Heavy Steel Paladin Warden (visored silver knight helmet, steel plate armor, royal blue tabard with gold cross emblem, huge silver-and-gold kite shield, short warhammer).
Layout: 4 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Heavy sturdy idle stance holding kite shield in front and warhammer at side.
- Row 2 (6 frames): Heavy armored march cycle to the right, steady grounded footwork.
- Row 3 (4 frames): "SHIELD BLOCK" stance — plants boots firmly and raises large kite shield forward with a crisp 2-color cyan/white pixel ward glint on the shield face.
- Row 4 (5 frames): "AEGIS" skill animation — raises shield and hammer (f1-f2), slams kite shield into the ground creating a crisp golden pixel barrier dome and gold pixel sparks (f3-f4), stands tall (f5).
```

---

### 4. ALCHEMIST (Rare — Brewer)
*Role: Gold Brewer | Skill: Gold Bomb | Palette: dark slate coat `#313a4d`, brass goggles `#f0b93d`, cyan lenses `#80f5ff`, brown leather satchels `#543c2c`, glowing emerald & gold potion flasks `#43f07a` / `#ffd24a`.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Medieval Fantasy Alchemist (brass goggles with cyan lenses, dark slate long coat, leather belt with potion vials, holding a glowing emerald glass flask).
Layout: 4 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Idle stance gently swirling a glowing emerald potion flask in one hand.
- Row 2 (6 frames): Nimble brisk walking cycle to the right, coat tails fluttering.
- Row 3 (5 frames): "GOLD BOMB" skill animation — pulls out a round golden-glass bomb flask (f1), winds arm back (f2), hurls flask forward in an arc (f3-f4), recovers balance (f5).
- Row 4 (4 frames, isolated VFX particles): Spinning golden potion bomb flask in flight (f1), crisp 16-bit golden-emerald splash burst expanding with pixel coin sparkles (f2-f3), fading pixel bubbles (f4).
```

---

### 5. RANGER (Epic — Archer)
*Role: Swift Archer | Auto-Bow + Skill: Flaming Arrow Rain | Palette: forest green hood `#2f6e4a`, dark green cloak `#1b422c`, light green trim `#58a86f`, brown leather & recurve bow `#8c5830`, gold clasp `#e8c468`.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Elven/Forest Ranger Archer (pointed forest green hood and cloak, brown leather tunic and quiver on back, wooden recurve bow).
Layout: 5 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Agile crouched idle stance holding recurve bow ready.
- Row 2 (6 frames): Fast light-footed sprint/run cycle to the right, green cloak streaming back.
- Row 3 (5 frames): "AUTO-BOW SHOT" attack — nocks arrow (f1), pulls bowstring full draw (f2), releases arrow with crisp bow recoil (f3-f4), lowers bow (f5).
- Row 4 (5 frames): "ARROW RAIN" skill — aims bow sharply upward toward the sky (f1-f2), ignites a bundle of arrows with chunky orange/yellow pixel fire (f3), fires flaming volley skyward (f4), recovers (f5).
- Row 5 (3 frames, isolated VFX projectiles): Straight wooden pixel arrow flying right (f1), flaming pixel arrow with chunky 3-color orange/yellow fire tail (f2), crisp small fire impact spark burst (f3).
```

---

### 6. PYROMANCER (Epic — Flame Mage)
*Role: Flame Mage | Auto-Fire Staff + Skill: Meteor | Palette: crimson hood `#9c1f32`, dark maroon robe `#5c111e`, red trim `#d93848`, bright orange `#ff9f43`, yellow core `#ffe66d`, wooden fire staff `#7a4b2a`.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Crimson Flame Pyromancer (pointed crimson mage hood casting shadow over glowing yellow eyes, dark maroon robe with red trim, tall wooden staff topped with a crisp chunky pixel flame).
Layout: 5 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Idle stance holding fire staff, flame on staff tip flickering in chunky 3-color pixels.
- Row 2 (6 frames): Flowing robe walking cycle to the right, staff held diagonally.
- Row 3 (5 frames): "FIRE STAFF" auto-attack — leans back charging staff flame (f1-f2), thrusts staff forward releasing a burst of pixel fire (f3-f4), recovers (f5).
- Row 4 (5 frames): "METEOR CALL" skill — raises staff with both hands to the sky (f1-f2), summons fiery crimson/gold pixel runes around feet (f3-f4), slams staff down (f5).
- Row 5 (4 frames, isolated VFX particles): Chunky pixel fireball flying right (f1), falling flaming pixel meteor rock (f2), fiery orange/yellow pixel explosion burst (f3), dark red smoke puff (f4).
```

---

### 7. FROSTBLADE (Epic — Ice Knight)
*Role: Ice Knight | Auto-Frost Slash + Skill: Blizzard AoE | Palette: icy steel armor `#a8d8f0`, deep frost blue `#2b5b84`, bright cyan crystal blade `#64f4ff`, white ice highlight `#e8ffff`, dark navy cloak `#1b2a4a`.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Frostblade Ice Knight (horned silver-blue knight helm, frosty steel plate armor, dark navy shoulder cloak, wielding a glowing cyan crystal greatsword).
Layout: 5 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Calm warrior idle stance holding icy crystal greatsword angled forward.
- Row 2 (6 frames): Swift armored stride cycle to the right, navy cloak trailing.
- Row 3 (5 frames): "FROST SLASH" attack — pulls crystal sword back (f1-f2), unleashes a wide horizontal cyan/white pixel slash arc (f3-f4), follow-through stance (f5).
- Row 4 (5 frames): "BLIZZARD" skill — raises sword overhead (f1-f2), plunges crystal blade into the ground triggering jagged cyan/white pixel ice spikes erupting around him (f3-f4), pulls sword up (f5).
- Row 5 (4 frames, isolated VFX particles): Flying cyan crescent frost slash wave (f1-f2), bursting pixel ice crystal shatter (f3), dissipating white snow/frost flecks (f4).
```

---

### 8. VALKYRIE (Legend — Divine Champion)
*Role: Spear + Shield + Sky Lightning | Palette: gold winged helm `#ffd24a`, warm gold shadow `#c9891f`, white feathered wings & armor `#f5f7ff`, sky blue sash `#426fc4`, electric cyan spear tip `#80f5ff`.*

```text
[TEMPEL GLOBAL STYLE PREFIX]

Subject: Divine Valkyrie Champion (golden winged helmet, white-and-gold armor, small crisp white feathered wings on back, royal blue sash, carrying a golden round shield and glowing cyan-tipped spear).
Layout: 6 horizontal animation rows (or split Row 6 into a second small image), evenly spaced:
- Row 1 (4 frames): Heroic idle stance, white wings gently fluttering, spear and golden shield ready.
- Row 2 (6 frames): Swift gliding run cycle to the right, wings angled back.
- Row 3 (5 frames): "SPEAR THRUST" attack — pulls spear back behind shield (f1-f2), lunges forward with a crisp cyan pixel thrust streak (f3-f4), recovers (f5).
- Row 4 (4 frames): "SHIELD BLOCK" stance — tucks behind golden shield with crisp gold/white pixel spark ward.
- Row 5 (5 frames): "SKY SMITE" skill — leaps slightly with wings spread wide, thrusts spear skyward calling down a jagged 2-color cyan/white pixel lightning bolt (f2-f4), lands heroically (f5).
- Row 6 (4 frames, isolated VFX): Flying golden-cyan energy spear projectile (f1), vertical jagged pixel lightning strike bolt (f2-f3), electric pixel spark ring (f4).
```

---

### 9. SOLARIUS (Mythical — Archon of Solar Flame)
*Gunakan `48x48 pixel character design` di Global Style Prefix.*
*Role: Solar Archon | Solar Lance + Solar Block + Solar Nova | Palette: royal magenta/crimson cape `#ff2e93` & `#9e1946`, radiant gold armor & halo `#ffd24a`, fiery orange `#ff7b29`, pure white core `#fff9c4`, dark obsidian undersuit `#1b1429`.*

```text
[TEMPEL GLOBAL STYLE PREFIX — ubah 32x32 menjadi 48x48]

Subject: Mythical Archon Solarius (radiant golden armored sun deity, floating golden sun-halo behind helmet, glowing crimson-magenta energy cape, wielding a golden Solar Lance polearm and radiant sun-crest buckler).
Layout: 6 horizontal animation rows (disarankan bagi jadi 2 gambar: Row 1-3 dan Row 4-6 agar kotak piksel 48x48 tetap super tajam):

[GAMBAR 1 — GERAKAN UTAMA]
- Row 1 (6 frames): Levitating/regal idle stance, golden sun-halo pulsing gently, magenta cape flowing.
- Row 2 (6 frames): Swift hovering glide/dash to the right, lance angled forward, trailing tiny gold pixel embers.
- Row 3 (5 frames): "SOLAR LANCE" attack — charges lance tip with white/gold pixel sunfire (f1-f2), thrusts lance forward shooting a solar energy beam (f3-f4), recovers (f5).

[GAMBAR 2 — BLOCK, ULTIMATE & PARTIKEL]
- Row 1 (4 frames): "SOLAR BLOCK" — raises golden sun-crest shield projecting a crisp hexagonal gold/magenta pixel barrier.
- Row 2 (6 frames): "SOLAR NOVA" skill — ascends slightly crossing arms (f1-f2), unleashes arms wide summoning a massive fiery magenta-and-gold pixel sun eruption around him (f3-f5), descends smoothly (f6).
- Row 3 (5 frames, isolated VFX): Flying golden-white solar lance projectile (f1-f2), tall vertical magenta-gold solar pillar eruption (f3-f4), crisp gold star hit spark (f5).
```

---

### 10. LORD SHINOBI (Apex — Warlord, 2 Fase)
*Gunakan `48x48 pixel character design` di Global Style Prefix. **Wajib dibagi 2 gambar** agar Fase Normal dan Fase Titan's Aura sama-sama detail dan 16-bit murni.*
*Palette: spiky dark navy-black hair `#1b1f33`, crimson samurai armor plates `#c82838` & `#7a1522`, dark grey shinobi undersuit `#3d4252`, white/dark-purple Gunbai war fan `#d8d8e6` with dark tomoe marks, glowing crimson eyes `#ff3838`, Titan Aura electric violet-blue `#6c4dff` & `#70d6ff`.*

#### Sheet 10A — Lord Shinobi (Normal Mode)
```text
[TEMPEL GLOBAL STYLE PREFIX — ubah 32x32 menjadi 48x48]

Subject: Apex Warlord Lord Shinobi (long wild spiky dark blue-black hair, glowing red eyes, layered crimson samurai plate armor over dark grey shinobi outfit, wielding a large gourd-shaped white-and-black Gunbai war fan with a chain).
Layout: 5 horizontal animation rows, evenly spaced:
- Row 1 (4 frames): Commanding idle stance, arms crossed or resting Gunbai fan on shoulder, spiky hair swaying slightly.
- Row 2 (6 frames): Swift shinobi dash/run cycle leaning forward to the right, Gunbai fan held back.
- Row 3 (6 frames): "FIRE BREATH" attack — weaves hand seal at chest (f1-f2), leans forward exhaling a massive chunky 3-color red/orange/yellow pixel fire stream to the right (f3-f5), closes stance (f6).
- Row 4 (4 frames): "GUNBAI BLOCK" — plants feet and swings the huge Gunbai war fan vertically in front as a shield, with a crisp white/violet pixel deflect ripple on the fan face.
- Row 5 (5 frames): "Q-CAST TWIN METEOR" — crosses arms solemnly (f1), raises both hands weaving double hand seals as purple/red pixel chakra rings rise around his feet (f2-f4), gazes skyward (f5).
```

#### Sheet 10B — Lord Shinobi (Titan's Aura Mode & Twin Meteor VFX)
```text
[TEMPEL GLOBAL STYLE PREFIX — ubah 32x32 menjadi 48x48]

Subject: Apex Warlord Lord Shinobi in "TITAN'S AURA" awakened form — the same crimson-armored spiky-haired shinobi surrounded by a towering translucent-style 16-bit spectral ribcage and four-armed ethereal samurai titan armor made of chunky electric indigo-blue and cyan pixel flames (#4a2cff, #70d6ff, #e8ffff).
Layout: 5 horizontal animation rows, evenly spaced:
- Row 1 (5 frames): "TRANSFORM" — crimson shinobi surges with indigo/cyan pixel aura (f1-f2), ethereal spectral titan ribcage and 4 glowing energy arms manifest around him (f3-f5).
- Row 2 (4 frames): "TITAN IDLE" — towering spectral 4-armed indigo/cyan samurai aura floating around Lord Shinobi, pixel flames flickering cleanly.
- Row 3 (6 frames): "4-ARM ENERGY SLASH" attack — all 4 spectral energy arms draw glowing cyan/indigo energy blades back (f1-f2), unleash massive overlapping crescent pixel slashes forward (f3-f5), reset blades (f6).
- Row 4 (4 frames): "TITAN BLOCK" — spectral titan crosses its 4 armored energy arms in front forming a solid cyan/indigo pixel energy fortress guard.
- Row 5 (5 frames, isolated VFX): Giant jagged dark-brown and magma-cracked pixel meteor descending (f1-f2), twin meteor collision shockwave blast in chunky orange/yellow/red pixels (f3-f4), lingering burning pixel ground embers (f5).
```

---

## Ringkasan Workflow Cepat

1. Siapkan 1 gambar **Style Anchor** (sprite 32×32 di-upscale 8× Nearest-Neighbor).
2. Generate 1 hero per sesi di Nano Banana dengan **Style Anchor + Global Style Prefix + Prompt Hero**.
3. Upload hasil sheet ke sini — saya akan potong otomatis per strip, **snap ke grid 16-bit asli** (32×32 / 48×48), kuantisasi palet 16–24 warna, dan langsung integrasikan ke Bitcrown.
