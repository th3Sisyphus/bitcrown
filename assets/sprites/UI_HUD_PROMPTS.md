# Bitcrown — Prompt 16-Bit Real Pixel UI (Topbar, Minimap & Boss Healthbar)

Dokumen ini berisi prompt siap tempel untuk Nano Banana agar Anda bisa membuat **aset UI 16-bit asli** (bukan `fillRect` polos) untuk:
1. **Topbar HUD Frame** (bingkai utama, bingkai potret hero diamond, frame bar HP, badge koin, tombol skill `[Q]`, tombol pause `[II]`)
2. **Minimap Taktis Frame** (bingkai peta battlefield bawah topbar + ikon mini castle/boss/hero)
3. **Boss Healthbar Frame** (4 variasi tema boss: Warlord, Necromancer, Troll, Wyvern — kosong di bagian dalam agar HP fill tetap dinamis di dalam game!)

> **Tips Wajib:**
> - **Selalu lampirkan 1 gambar referensi 16-bit** (mis. `keep.png` atau `king.png` dari `hasil_nano_banana/`).
> - Pastikan **TIDAK ada teks, angka, atau isi bar hijau/merah yang sudah penuh** (*empty hollowed interior*) supaya Bitcrown bisa mengisi HP, nama, skor, dan titik minimap secara real-time di dalam frame.

---

## Bagian 1: Global Style Prefix (UI Frames)

```text
True 16-bit SNES/GBA pixel art fantasy RPG user interface asset kit on a flat solid #7a869a background (no grid lines, no labels, no text, no numbers, no letters, no drop shadows). Crisp chunky square pixel blocks upscaled cleanly with nearest-neighbor, limited 16-color indexed palette, ornate medieval wrought iron, dark slate stone, and brushed gold trim, 1-pixel dark outline (#12101a), sharp beveled highlights and rivets. Hollow dark empty recessed bar interiors ready for dynamic game rendering. STRICTLY NO anti-aliasing, NO smooth gradients, NO soft glow or bloom, NO mixels, NO text, NO numbers.
```

---

## Bagian 2: Prompt Sheet 1 — Topbar HUD & Tombol-Tombol

```text
[TEMPEL GLOBAL STYLE PREFIX - UI FRAMES]

Subject: Medieval fantasy 16-bit game Topbar HUD component kit.
Layout: 4 horizontal rows, evenly spaced, NO text, NO numbers, NO icons inside frames:

- Row 1 (1 very wide horizontal bar, aspect ~16:1): Ornate medieval top HUD banner frame spanning wide, dark gunmetal slate steel plating with thin brushed-gold top/bottom trim, subtle corner iron rivets, symmetrical beveled edges, flat dark empty interior.
- Row 2 (3 left-side HUD widgets, spaced widely):
  1. Large ornate diamond-shaped hero portrait medallion frame (thick dark iron & bright gold beveled border, empty dark hollow center for hero portrait).
  2. Wide empty horizontal healthbar casing frame (iron bezel, dark recessed empty interior, slightly beveled left/right end caps, NO green fill).
  3. Small pill-shaped recessed coin counter badge frame (dark interior with gold-rimmed round coin slot on left side).
- Row 3 (2 button frames, spaced widely):
  1. Wide horizontal Skill Button frame (rich dark bronze-gold ornate medieval button frame with glowing gold trim corners, empty interior ready for text).
  2. Square Pause Button frame (sturdy beveled iron-and-slate square button with subtle gold corner rivets, empty interior).
- Row 4 (2 small header status frames):
  1. Horizontal slim Day/Wave progress bar casing (dark recessed empty trough with thin gold end caps, NO yellow fill).
  2. Small rectangular Score plaque tag (iron beveled nameplate frame, empty dark center).
```

---

## Bagian 3: Prompt Sheet 2 — Minimap Taktis & Ikon Map

```text
[TEMPEL GLOBAL STYLE PREFIX - UI FRAMES]

Subject: Medieval fantasy 16-bit tactical minimap HUD kit.
Layout: 2 horizontal rows, evenly spaced, NO text, NO numbers:

- Row 1 (1 wide slim horizontal map bar, aspect ~10:1): Ornate dark iron-and-brass rectangular minimap frame with riveted corner brackets, tiny gold compass diamond accents at left and right ends, and a clean hollow dark slate interior simulating an empty battlefield horizon strip.
- Row 2 (6 tiny crisp 16-bit minimap marker icons, generously spaced):
  1. Tiny miniature grey stone castle keep silhouette with tiny gold crown roof (center keep marker).
  2. Tiny glowing gold knight chevron/shield pin (hero marker).
  3. Tiny emerald green fortress wall pip icon (wall marker).
  4. Tiny sky-blue mini archer tower pip icon (tower marker).
  5. Tiny fiery orange mini catapult wheel pip icon (catapult marker).
  6. Tiny crimson horned skull boss marker icon (boss radar marker).
```

---

## Bagian 4: Prompt Sheet 3 — Boss Healthbar (4 Tema Boss)

> Buat **1 gambar** berisi 4 bar horizontal panjang kosong (*empty recessed dark trough*), lengkap dengan ornamen khas masing-masing boss di ujung kiri/kanan dan bingkai medali potret kosong di sisi kiri.

```text
[TEMPEL GLOBAL STYLE PREFIX - UI FRAMES]

Subject: Epic 16-bit medieval RPG Boss Healthbar frame kit (4 unique themed boss HP bar casings).
Layout: 4 stacked wide horizontal boss healthbar frames (aspect ~10:1 each), generously spaced vertically, EVERY bar must have a HOLLOW DARK EMPTY recessed interior trough (NO red/purple/blue HP fill inside!) and a small empty circular/square boss portrait medallion socket on the far LEFT edge:

- Row 1 (WARLORD theme): Heavy dark iron and rusted bronze boss healthbar frame with sharp iron axe-blade spikes at both ends, bolted metal rivets, and small crimson corner accents. Empty dark bar interior.
- Row 2 (NECROMANCER theme): Ornate dark obsidian and deep violet bone-trimmed boss healthbar frame with gnarled twisted violet arcane horns/tendrils curling around the ends and tiny glowing green rune notches. Empty dark bar interior.
- Row 3 (SIEGE TROLL theme): Rugged dark stone and frosted steel boss healthbar frame wrapped with jagged bright cyan ice crystal icicles hanging from the bottom and icy spikes on the ends. Empty dark bar interior.
- Row 4 (WYVERN theme): Grand royal dark-crimson and gleaming forged-gold dragon-scale boss healthbar frame with curved golden dragon wing/horn crests flaring from both ends. Empty dark bar interior.
```

---

## Tata Letak File Setelah Dipotong (`assets/sprites/ui/`)

Nanti setelah Anda generate dan simpan di `D:\Private\Coding\Game\bitcrown\hasil_nano_banana`, saya akan memotong & meletakkannya rapi ke:
- `assets/sprites/ui/topbar_bg.png`
- `assets/sprites/ui/hero_crest.png`
- `assets/sprites/ui/hp_frame.png`
- `assets/sprites/ui/coin_badge.png`
- `assets/sprites/ui/skill_btn.png`
- `assets/sprites/ui/pause_btn.png`
- `assets/sprites/ui/day_bar.png`
- `assets/sprites/ui/score_tag.png`
- `assets/sprites/ui/minimap_frame.png`
- `assets/sprites/ui/map_icon_*.png` (`keep`, `hero`, `wall`, `tower`, `catapult`, `boss`)
- `assets/sprites/ui/bossbar_warlord.png`, `bossbar_necromancer.png`, `bossbar_troll.png`, `bossbar_wyvern.png`

Beri tahu saya setelah semua gambar UI-nya selesai digenerate — langsung saya potong rapi & integrasikan menggantikan `fillRect` polos di `js/ui.js`!
