# Game Design Document: **BITCROWN** (v5)

> **Status Pengembangan:** v5 (5-Stage Biome Campaign & Progression System + Hero Gacha + Ranged Enemies + 4 Bosses + Royal Cards) telah diimplementasikan di `D:\Private\coding\Game\bitcrown\`.

## 1. Ringkasan Game
| Elemen | Detail |
| :--- | :--- |
| **Judul** | **Bitcrown** |
| **Genre** | 2D Side-Scrolling Micro-Defense Roguelite + Hero Gacha + Stage Campaign |
| **Platform** | Web Browser (Desktop & Mobile responsif, HTML5 Canvas — tanpa dependensi eksternal) |
| **Tema & Visual** | 2D Pixel Art (kanvas **`640×360`** *crisp pixel scaling*, 5 biome berbeda + **drop-in Pixelorama PNG spritesheet loader** di `assets/sprites/`) |
| **Alur Utama** | Title Screen (Hero & Kesulitan) → **Stage Select** (5 Stage) → Pertempuran → Victory / Endless / Gacha |

---

## 2. Sistem 5 Stage (Biome Campaign)
Progress `unlockedStage`, `clearedStages`, dan `lastStageId` disimpan permanen di `localStorage` (`bitcrown_v4`, kompatibel dengan save lama). Stage berikutnya terbuka setelah menyelesaikan Stage sebelumnya.

| Stage | Biome | Hari | Boss | Skala HP / DMG | Hadiah Clear (1st Clear) | Karakteristik |
| :---: | :--- | :---: | :--- | :---: | :---: | :--- |
| **1** | **GREENVALE** | `5D` | Warlord | `1.00× / 1.00×` | `+40` (`+30`) Gems | Padang rumput klasik; pengenalan Slime, Goblin, Archer & Skeleton |
| **2** | **DUSKWOOD** | `6D` | Necromancer | `1.10× / 1.05×` | `+55` (`+45`) Gems | Hutan senja; memperkenalkan *Dark Mage* & *Night Bat* |
| **3** | **FROSTPEAK** | `7D` | Siege Troll | `1.22× / 1.12×` | `+70` (`+60`) Gems | Pegunungan salju (`+2G` modal); gelombang perisai & *Sapper* |
| **4** | **ASHLANDS** | `8D` | Crimson Wyvern | `1.35× / 1.20×` | `+90` (`+80`) Gems | Vulkanik (`+2G` modal, Blood Moon lebih sering); serbuan udara & api |
| **5** | **OBSIDIAN CITADEL** | `10D` | Warlord + Wyvern | `1.50× / 1.28×` | `+130` (`+120`) Gems | Benteng akhir (`+4G` modal, Blood Moon lebih sering); **2 malam Boss** |

Setelah menyelesaikan Stage mana pun, pemain dapat langsung memilih **Next Stage**, lanjut ke **Endless Mode** (dengan bonus kartu Epic jika Boss baru kalah), membuka **Gacha**, atau kembali ke **Stage Select**.

---

## 3. Daftar 7 Karakter Pemain & Gacha
- **Starter Default:** **`SQUIRE`** (karakter biasa polos, tanpa buff pasif).
- **Gacha (`100 Gems`/pull, Pity `5` dijamin Epic/Legend, Duplikat `+50 Gems` + Star Up `*1`→`*3`):**
  - **Rare (78%):** `KING`, `WARDEN`, `ALCHEMIST`
  - **Epic (16%):** `RANGER`, `PYRO`
  - **Legend (6%):** `VALKYRIE`

---

## 4. Musuh, Bangunan, Kesulitan & Kartu
- **Kesulitan:** `NORMAL`, `HARD`, `NIGHTMARE` (pengali HP/DMG/SPD, durasi Siang, regen Keep, & frekuensi Blood Moon).
- **Bangunan (4 slot simetris per sisi):** `Farm` (Lv 4), `Wall` (Lv 5), `Archer Tower` (Lv 5), `Catapult` (Lv 5).
- **Royal Cards:** 12 kartu muncul otomatis tiap Fajar 2 malam sekali + 1 kartu Epic setiap Boss dikalahkan.
- **Musuh:** Slime, Goblin, Goblin Archer *(ranged)*, Skeleton Shield, Night Bat *(flying)*, Dark Mage *(ranged arcing)*, Goblin Sapper *(ledak)*, serta 4 Boss (Warlord, Necromancer, Siege Troll, Crimson Wyvern).

---

## 5. Kontrol
- **Title Screen:** `A`/`D` atau `<`/`>` pilih Hero, `1`/`2`/`3` pilih Kesulitan, `G` buka Gacha, `Space`/`Enter` ke **Stage Select**.
- **Stage Select:** `1`–`5` / `A`/`D` / klik node pilih Stage, `Space`/`Enter`/klik `START` mulai, `G` Gacha, `Esc`/`P` kembali ke Title.
- **Dalam Game:** `A`/`D` gerak, `E`/`Space` bangun/upgrade/repair, `Q`/`Shift` skill karakter, `1`/`2`/`3` pilih kartu, `N` lewati siang, `P`/`Esc` pause, `M` mute/unmute audio (atau klik tombol `SND`/`MUTE` di pojok kanan bawah), `R` restart.
- **Victory / Game Over:** `Space` Next Stage (atau Retry), `N` Endless (di Victory), `G` Gacha, `R`/`Esc` Stage Select.

---

## 6. Sistem Audio (`js/audio.js` & `assets/audio/`)
- **BGM Dinamis (`4` track loop `.mp3`):** otomatis berpindah mengikuti fase (`bgm_menu` di Title/Stage Select/Gacha, `bgm_day` di Day/Dawn/Card Select, `bgm_night` di Night biasa, `bgm_boss` saat malam Boss atau Blood Moon), otomatis mengecil saat Pause, dan berhenti saat Victory/Game Over agar fanfare terdengar jelas.
- **SFX Lengkap (`32` efek `.mp3`):** mencakup UI/Gacha/Kartu, koin & gem, bangun/upgrade/upgrade defense/repair, serangan sihir & proyektil musuh, panah/ketapel/skill hero, serta event Dusk, Blood Moon, Boss Spawn, Dawn, Victory, dan Game Over.
- **Kompatibel `file://` & Fallback:** memakai `HTMLAudioElement` dengan pooling + anti-spam throttle, status Mute tersimpan di `localStorage` (`bitcrown_audio_muted`), serta fallback sintetis 8-bit Web Audio API jika ada file yang gagal dimuat.
