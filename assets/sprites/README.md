# Panduan Aset Pixelorama — Bitcrown (`640×360`)

Letakkan file `.png` hasil ekspor **Pixelorama** langsung ke folder ini (`D:\Private\coding\Game\bitcrown\assets\sprites\`).

Game menggunakan **Drop-in PNG Loader dengan Fallback Otomatis**:
- Aset PNG yang ada di folder ini akan **langsung menggantikan sprite bawaan** secara otomatis (termasuk saat membuka `index.html` langsung lewat `file://`).
- Aset yang belum kamu buat tetap aman memakai sprite bawaan, jadi kamu bisa menggantinya satu per satu.

---

## Aturan Ekspor di Pixelorama
1. **Orientasi Karakter & Musuh:** Semua menghadap **KANAN (`→`)** (game otomatis membalik ke kiri saat berjalan ke kiri).
2. **Posisi Kaki (*Anchor*):** Tempelkan telapak kaki tepat di **baris piksel paling bawah** dan rata tengah secara horizontal.
3. **Export Spritesheet:**
   - `File → Export → Spritesheet`
   - **Orientation:** `Rows` (1 baris memanjang ke kanan / *horizontal strip*)
   - **File Type:** `.png` (background transparan, **scale 100% / 1×**)
4. **Resolusi Native:** Kanvas game kini **`640×360`**, sehingga setiap piksel dari PNG di bawah ini akan tampil tajam **1:1**.

---

## Daftar File & Ukuran Spritesheet

### 7 Hero (3 Frame: `Idle`, `Walk 1`, `Walk 2`)
| File | Ukuran / Frame | Total PNG |
| :--- | :---: | :---: |
| `squire.png` | `32×32` | `96×32` |
| `king.png` | `32×32` | `96×32` |
| `warden.png` | `32×32` | `96×32` |
| `alchemist.png` | `32×32` | `96×32` |
| `ranger.png` | `32×32` | `96×32` |
| `pyromancer.png` | `32×32` | `96×32` |
| `valkyrie.png` | `32×32` | `96×32` |

### 7 Musuh Biasa (2 Frame: `Move 1`, `Move 2`)
| File | Ukuran / Frame | Total PNG |
| :--- | :---: | :---: |
| `slime.png` | `32×32` | `64×32` |
| `goblin.png` | `32×32` | `64×32` |
| `garcher.png` | `32×32` | `64×32` |
| `skeleton.png` | `32×32` | `64×32` |
| `bat.png` | `32×32` | `64×32` |
| `mage.png` | `32×32` | `64×32` |
| `sapper.png` | `32×32` | `64×32` |

### 4 Boss (2 Frame: `Move 1`, `Move 2`)
| File | Ukuran / Frame | Total PNG |
| :--- | :---: | :---: |
| `warlord.png` | `48×48` | `96×48` |
| `necromancer.png` | `48×48` | `96×48` |
| `troll.png` | `64×64` | `128×64` |
| `wyvern.png` | `64×64` | `128×64` |

### Bangunan & Pemanah
| File | Frame | Ukuran / Frame | Total PNG |
| :--- | :---: | :---: | :---: |
| `keep.png` | 1 | `96×128` | `96×128` |
| `farm.png` | 4 (`Lv 1–4`) | `64×48` | `256×48` |
| `wall.png` | 5 (`Lv 1–5`) | `48×88` | `240×88` |
| `tower.png` | 5 (`Lv 1–5`) | `56×96` | `280×96` |
| `catapult.png` | 5 (`Lv 1–5`) | `56×48` | `280×48` |
| `archer.png` | 1 | `24×24` | `24×24` |

### Koin & Ikon
| File | Frame | Ukuran / Frame | Total PNG |
| :--- | :---: | :---: | :---: |
| `coin.png` | 2 (putar) | `16×16` | `32×16` |
| `gem.png` | 1 | `16×16` | `16×16` |
| `crown.png` | 1 | `16×16` | `16×16` |
| `skull.png` | 1 | `16×16` | `16×16` |

> **Tips Cepat:** Saat masih dalam tahap sketsa 1 frame (mis. `squire.png` berukuran `32×32` saja), loader otomatis mendeteksi gambar 1 frame sehingga tetap bisa langsung diuji di game sebelum kamu melengkapi animasi jalannya.
