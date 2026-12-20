<div align="center">

<img src="assets/sprites/crown.png" alt="Emblem Bitcrown" width="84" style="image-rendering: pixelated;" />

# BITCROWN

**Game 2D Pixel Kingdom Micro-Defense Roguelite dengan Hero Gacha & Kampanye 5 Stage Biome**

[![Platform](https://img.shields.io/badge/Platform-Web%20Browser-ffd24a?style=for-the-badge&logo=html5&logoColor=140d0a)](index.html)
[![JavaScript](https://img.shields.io/badge/Vanilla%20JS-Zero%20Deps-f5b841?style=for-the-badge&logo=javascript&logoColor=140d0a)](js/)
[![Canvas](https://img.shields.io/badge/Pixel%20Art-640%C3%97360-3ca4f2?style=for-the-badge)](#struktur-proyek)
[![Sprites](https://img.shields.io/badge/Sprite%20Pixelorama-28%20PNG-63d471?style=for-the-badge)](#ensiklopedia-kerajaan)
[![Audio](https://img.shields.io/badge/Audio-32%20SFX%20%2B%204%20BGM-c92a42?style=for-the-badge)](#fitur-utama)

[Fitur](#fitur-utama) · [Mulai Cepat](#mulai-cepat) · [Kontrol](#kontrol) · [Ensiklopedia](#ensiklopedia-kerajaan) · [Arsitektur](#arsitektur) · [GDD](GDD.md)

🌐 [English](README.md) · **Bahasa Indonesia** · [Español](README.es.md) · [日本語](README.ja.md)

</div>

---

<!-- Opsional: Tambahkan screenshot atau GIF gameplay di sini!
<div align="center">
  <img src="assets/screenshots/gameplay.png" alt="Gameplay Bitcrown" width="640" />
</div>
-->

## Tentang Game

**Bitcrown** adalah game *side-scrolling* 2D pixel-art pertahanan kerajaan roguelite yang dibuat murni menggunakan **HTML5 Canvas** dan **Vanilla JavaScript** — tanpa *build step*, tanpa *bundler*, dan tanpa dependensi eksternal. Cukup buka `index.html` langsung di browser dan pertahankan Mahkota!

Setiap permainan mengikuti siklus **Siang → Senja → Malam → Fajar**:
- **Siang (Day):** Panen koin dari ladang, bangun atau upgrade Tembok, Menara Pemanah, dan Ketapel di kedua sisi, serta pantau arah datangnya gelombang berikutnya.
- **Senja (Dusk):** Pita heraldik mengumumkan ancaman yang mendekat — **Gelombang Biasa**, **Blood Moon**, atau **Malam Boss**.
- **Malam (Night):** Tahan serangan musuh jarak dekat, perisai, terbang, pengebom (*sapper*), dan penyihir jarak jauh sambil mengaktifkan skill Hero.
- **Fajar (Dawn):** Kumpulkan bonus bertahan hidup dan **Gems**, pulihkan HP Keep, lalu pilih **Royal Cards** untuk memperkuat strategimu.

---

## Fitur Utama

- **Kampanye 5 Stage Biome + Endless Mode** — Jelajahi *Greenvale*, *Duskwood*, *Frostpeak*, *Ashlands*, dan *Obsidian Citadel*, masing-masing dengan palet langit/tanah unik, peningkatan skala wave, dan malam boss.
- **7 Karakter Hero & Altar Gacha** — Mulai dengan **Squire** polos tanpa buff, kumpulkan Gems setiap fajar dan kemenangan, lalu lakukan summon hero **Rare / Epic / Legend** dengan **pity 5 pull dijamin Epic+** serta Star Up (`*1` → `*3`).
- **12 Royal Cards (4 Warna Border Rarity)** — Kartu pixel-art berukir dengan bingkai berbeda per tingkatan: **Common** *(Iron)*, **Rare** *(Sapphire)*, **Epic** *(Royal Gold)*, dan **Cursed** *(Blood Crimson)*.
- **4 Boss Unik & Boss Health Bar Khusus** — *Orc Warlord*, *Lich Necromancer*, *Siege Troll*, dan *Crimson Wyvern*, lengkap dengan bingkai bar HP, emblem tengah, dan partikel animasi tersendiri.
- **VFX Api & Sihir Pixel-Art** — Efek ledakan multi-frame prosedural, pilar api, cincin/pilar sihir, pecahan es, pusaran angin, awan bergerak, obor kastil hidup, serta ekor api pada proyektil.
- **Sistem Audio Dinamis** — 4 track BGM loop (`menu`, `day`, `night`, `boss`) yang berpindah otomatis mengikuti fase, mengecil saat Pause, dipadukan dengan 32 SFX *pooled* serta fallback sintetis 8-bit Web Audio API.
- **Multi-Page HTML & 100% Offline (`file://`)** — Terpisah rapi ke `index.html`, `stage.html`, `gacha.html`, dan `game.html` dengan penyimpanan otomatis `localStorage`.

---

## Galeri Sprite

<div align="center">

| Squire | King | Warden | Alchemist | Ranger | Pyromancer | Valkyrie |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="assets/sprites/squire.png" alt="Squire" height="48" /> | <img src="assets/sprites/king.png" alt="King" height="48" /> | <img src="assets/sprites/warden.png" alt="Warden" height="48" /> | <img src="assets/sprites/alchemist.png" alt="Alchemist" height="48" /> | <img src="assets/sprites/ranger.png" alt="Ranger" height="48" /> | <img src="assets/sprites/pyromancer.png" alt="Pyromancer" height="48" /> | <img src="assets/sprites/valkyrie.png" alt="Valkyrie" height="48" /> |

| Orc Warlord | Lich Necromancer | Siege Troll | Crimson Wyvern |
| :---: | :---: | :---: | :---: |
| <img src="assets/sprites/warlord.png" alt="Orc Warlord" height="64" /> | <img src="assets/sprites/necromancer.png" alt="Lich Necromancer" height="64" /> | <img src="assets/sprites/troll.png" alt="Siege Troll" height="64" /> | <img src="assets/sprites/wyvern.png" alt="Crimson Wyvern" height="64" /> |

<sub>Seluruh 28 PNG spritesheet dibuat menggunakan <a href="https://www.pixelorama.org/">Pixelorama</a> dan dimuat melalui <code>js/assets.js</code> dengan fallback prosedural otomatis.</sub>

</div>

---

## Mulai Cepat

### Main Langsung (Tanpa Server)
1. Clone atau unduh repositori ini.
2. Klik dua kali **`index.html`** untuk membuka Bitcrown di browser modern.

### Opsional: Jalankan dengan Server Lokal
```bash
# Menggunakan Node.js
npx serve .

# Atau Python 3
python -m http.server 8080
```
Lalu buka `http://localhost:8080/index.html`.

---

## Kontrol

| Halaman | Tombol / Aksi | Fungsi |
| :--- | :--- | :--- |
| **Menu Utama (`index.html`)** | `A` / `D` atau `←` / `→` | Pilih Hero |
| | `1` / `2` / `3` | Pilih kesulitan (`Normal` / `Hard` / `Nightmare`) |
| | `Space` / `Enter` | Buka Menu Stage |
| | `G` | Buka Altar Gacha |
| **Menu Stage (`stage.html`)** | `1`–`5` atau `A` / `D` | Pilih node stage |
| | `Space` / `Enter` | Mulai stage terpilih |
| | `G` / `Esc` | Buka Gacha / Kembali ke Menu Utama |
| **Gacha (`gacha.html`)** | `Space` / `Enter` | Summon hero (`100 Gems`) |
| | `G` / `Esc` | Kembali ke Menu Utama |
| **Game (`game.html`)** | `A` / `D` atau `←` / `→` | Gerak kiri / kanan |
| | `E` / `Space` | Bangun, upgrade, atau perbaiki bangunan |
| | `Q` / `Shift` | Aktifkan skill hero |
| | `1` / `2` / `3` | Pilih Royal Card |
| | `N` | Lewati Siang (langsung menuju Senja) |
| | `P` / `Esc` | Pause (atau klik tombol `II` di kanan atas) |
| | `R` | Ulang stage saat ini |
| **Semua Halaman** | `M` (atau badge `SND`/`MUTE` di kanan bawah) | Mute/Unmute audio (tersimpan di `localStorage`) |

> Tombol sentuh mobile & tablet (`←`, `→`, `II`, `SKILL`, `AKSI`) tersedia di `game.html`.

---

## Ensiklopedia Kerajaan

<details>
<summary><strong>Kampanye 5 Stage Biome</strong></summary>

| Stage | Biome | Hari | Boss | Skala HP / DMG | Gems (Bonus Clear Pertama) |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **1** | **GREENVALE** | 5 | Warlord | `1.00× / 1.00×` | `+40` (`+30`) |
| **2** | **DUSKWOOD** | 6 | Necromancer | `1.10× / 1.05×` | `+55` (`+45`) |
| **3** | **FROSTPEAK** | 7 | Siege Troll | `1.22× / 1.12×` | `+70` (`+60`) |
| **4** | **ASHLANDS** | 8 | Crimson Wyvern | `1.35× / 1.20×` | `+90` (`+80`) |
| **5** | **OBSIDIAN CITADEL** | 10 | Warlord + Wyvern | `1.50× / 1.28×` | `+130` (`+120`) |

</details>

<details>
<summary><strong>7 Hero & Peluang Gacha</strong></summary>

- **Biaya Pull:** `100 Gems` · **Batas Pity:** Dijamin **Epic+** pada pull ke-`5` · **Duplikat:** `+50 Gems` + Star Up (`*1` → `*3`).

| Hero | Rarity | Peluang | Role | Skill Aktif (`Q`) | Keunggulan |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Squire** | Starter | Default | Recruit | `SHOVE` | Hero awal polos tanpa buff pasif |
| **King** | Rare | 26% | Commander | `RALLY` | `+2G` awal, menara sekitar menembak 15% lebih cepat |
| **Warden** | Rare | 26% | Paladin | `AEGIS` | Tangkis proyektil dengan perisai, biaya repair `-1G` |
| **Alchemist** | Rare | 26% | Brewer | `BOMB` | 25% peluang drop `+1G`, heal Keep `+5` saat fajar |
| **Ranger** | Epic | 8% | Archer | `ARROWS` | Auto-bow, gerak tercepat, skill hujan panah |
| **Pyro** | Epic | 8% | Mage | `METEOR` | Tongkat api (*burn*), skill meteor AoE |
| **Valkyrie** | Legend | 6% | Champion | `SMITE` | Tombak + petir *smite* & heal Keep |

</details>

<details>
<summary><strong>4 Bangunan Kerajaan (Simetris Kiri & Kanan)</strong></summary>

| Bangunan | Level Maks | Fungsi |
| :--- | :---: | :--- |
| **Farm** | Lv 4 | Menghasilkan koin setiap fajar (+bonus instan saat dibangun) |
| **Wall** | Lv 5 | Menahan musuh darat & ledakan (`Wood` → `Bastion`, *thorns* & *blast resist* di Lv 4–5) |
| **Archer Tower** | Lv 5 | Menembak musuh darat & terbang (mendapat panah api, tembakan ganda, & *burn*) |
| **Catapult** | Lv 5 | Senjata AoE jarak jauh (mendapat efek *slow* & batu api) |

</details>

<details>
<summary><strong>Musuh & 4 Boss</strong></summary>

- **Musuh Biasa:** Slime, Goblin, Goblin Archer *(ranged)*, Skeleton Shield *(tahan panah)*, Night Bat *(terbang, lewati tembok)*, Dark Mage *(bola api melengkung)*, Goblin Sapper *(meledak)*.
- **Boss:**
  - **Orc Warlord** — bar besi-krimson; petarung jarak dekat & pemanggil pengawal.
  - **Lich Necromancer** — bar ungu sihir; penembak *void orb* & pemanggil pasukan.
  - **Siege Troll** — bar kristal es; tank penghancur tembok.
  - **Crimson Wyvern** — bar emas-naga; naga terbang penyembur api.

</details>

---

## Arsitektur

### Alur Navigasi Multi-Page
```mermaid
flowchart LR
    T["index.html\n(Menu Utama & Hero/Kesulitan)"] <--> G["gacha.html\n(Altar Summon Hero)"]
    T <--> S["stage.html\n(Peta 5 Stage Biome)"]
    S --> P["game.html\n(Gameplay, Pause,\nVictory, Game Over)"]
    P -->|"Pause / Victory / Retry"| S
    P -->|"Menu Utama"| T
    P -->|"Tombol Gacha"| G
```

Semua pilihan lintas halaman (`lastHeroId`, `lastDifficultyId`, `lastStageId`), progres meta (`gems`, `unlockedHeroes`, `heroStars`, `pityCount`, `unlockedStage`, `clearedStages`, `bestDay`, `highScore`), dan status mute tersimpan otomatis di `localStorage`.

### Struktur Proyek
```text
bitcrown/
├── index.html          # Menu Utama (Carousel Hero & kesulitan)
├── stage.html          # Peta Pemilihan Stage (5 biome)
├── gacha.html          # Altar Summon Hero
├── game.html           # Gameplay Utama (Kanvas + kontrol sentuh)
├── styles.css          # Layout kabinet retro gelap & scaling pixel
├── GDD.md              # Game Design Document lengkap
├── README.md           # Dokumentasi (English)
├── README.id.md        # Dokumentasi (Bahasa Indonesia)
├── README.es.md        # Dokumentasi (Español)
├── README.ja.md        # Dokumentasi (日本語)
├── assets/
│   ├── sprites/        # 28 spritesheet PNG Pixelorama
│   └── audio/          # 32 SFX + 4 BGM loop (.mp3)
└── js/
    ├── config.js       # Balancing, stage, hero, kartu & palet warna
    ├── sprites.js      # Matriks sprite prosedural, bitmap font & ikon kartu
    ├── assets.js       # Loader PNG aman file:// dengan fallback
    ├── audio.js        # HTMLAudioElement pooling + fallback synth 8-bit
    ├── vfx.js          # Efek partikel api & sihir multi-frame
    ├── world.js        # State factory, wave builder, gacha & localStorage
    ├── game.js         # Simulasi inti, combat, AI, skill & hitbox
    ├── ui.js           # Top bar HUD, banner stage, 4 boss bar & 6 menu
    ├── renderer.js     # Renderer berlapis & kartu Royal Cards berukir
    └── main.js         # Game loop, input & routing multi-page
```

---

## Teknologi

- **HTML5 Canvas (`640×360` output, grid pixel logis `320×180` @ 2× scaling)**
- **Vanilla JavaScript (ES5/classic `<script defer>` pada namespace `window.Bitcrown`)**
- **HTML5 Audio + Web Audio API 8-bit synth fallback**
- **Pixelorama** untuk aset spritesheet pixel-art
- **LocalStorage** untuk penyimpanan progres & pengaturan

---

## Dokumentasi

Untuk tabel balancing lebih mendalam, rumus wave, dan catatan desain, baca [Game Design Document (GDD.md)](GDD.md).
