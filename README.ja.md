<div align="center">

<img src="assets/sprites/crown.png" alt="Bitcrown エンブレム" width="84" style="image-rendering: pixelated;" />

# BITCROWN

**ヒーローガチャ＆全5バイオームのステージ制を備えた2Dピクセル王国ディフェンス・ローグライト**

[![Platform](https://img.shields.io/badge/Platform-Web%20Browser-ffd24a?style=for-the-badge&logo=html5&logoColor=140d0a)](index.html)
[![JavaScript](https://img.shields.io/badge/Vanilla%20JS-Zero%20Deps-f5b841?style=for-the-badge&logo=javascript&logoColor=140d0a)](js/)
[![Canvas](https://img.shields.io/badge/Pixel%20Art-640%C3%97360-3ca4f2?style=for-the-badge)](#プロジェクト構成)
[![Sprites](https://img.shields.io/badge/Pixelorama-28%20PNG-63d471?style=for-the-badge)](#王立百科事典)
[![Audio](https://img.shields.io/badge/Audio-32%20SFX%20%2B%204%20BGM-c92a42?style=for-the-badge)](#主な特徴)

[特徴](#主な特徴) · [クイックスタート](#クイックスタート) · [操作方法](#操作方法) · [百科事典](#王立百科事典) · [アーキテクチャ](#アーキテクチャ) · [GDD](GDD.md)

🌐 [English](README.md) · [Bahasa Indonesia](README.id.md) · [Español](README.es.md) · **日本語**

</div>

---

## ゲーム概要

**Bitcrown** は、**HTML5 Canvas** と **Vanilla JavaScript** のみで作られた横スクロール型2Dピクセルアート王国防衛ローグライトです。ビルドツールや外部依存関係は一切不要で、`index.html` をブラウザで開くだけですぐに遊べます。

ゲームは **昼 → 夕方 → 夜 → 夜明け** のサイクルで進行します：
- **昼 (Day)：** 農場からコインを収穫し、左右に壁・弓塔・カタパルトを建設・強化し、次のウェーブの進行方向を確認します。
- **夕方 (Dusk)：** バナーで **通常ウェーブ**、**ブラッドムーン**、または **ボス戦** の襲来を予告します。
- **夜 (Night)：** 近接・盾持ち・飛行・自爆・遠距離魔法の敵を迎撃しつつ、ヒーロースキルを発動して王城を守ります。
- **夜明け (Dawn)：** 生存ボーナスと **Gems** を獲得し、Keep を回復して **ロイヤルカード** を選択します。

---

## 主な特徴

- **全5ステージのバイオームキャンペーン＋エンドレスモード** — *Greenvale*、*Duskwood*、*Frostpeak*、*Ashlands*、*Obsidian Citadel*。
- **7人のヒーロー＆ガチャ祭壇** — 初期キャラ **Squire** から始まり、Gem で **Rare / Epic / Legend** を召喚（**5回でEpic+確定天井**、凸システム `*1` → `*3`）。
- **12枚のロイヤルカード（4段階レア枠）** — **Common** *(鉄)*、**Rare** *(サファイア)*、**Epic** *(黄金)*、**Cursed** *(深紅)* の装飾ピクセルフレーム。
- **4体のユニークボス＆専用HPバー** — *Orc Warlord*、*Lich Necromancer*、*Siege Troll*、*Crimson Wyvern*。
- **炎・魔法のマルチフレームVFX** — 爆発、炎柱、魔法陣、氷結破片、竜巻、流れる雲、松明のアニメーション。
- **ダイナミックオーディオ** — フェーズに応じて切り替わる4曲のBGMループと32種のSFX（8ビットWeb Audioフォールバック内蔵）。
- **マルチページHTML＆完全オフライン (`file://`)** — `index.html` / `stage.html` / `gacha.html` / `game.html` の4画面構成で、`localStorage` に自動保存されます。

---

## スプライト紹介

<div align="center">

| Squire | King | Warden | Alchemist | Ranger | Pyromancer | Valkyrie |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="assets/sprites/squire.png" alt="Squire" height="48" /> | <img src="assets/sprites/king.png" alt="King" height="48" /> | <img src="assets/sprites/warden.png" alt="Warden" height="48" /> | <img src="assets/sprites/alchemist.png" alt="Alchemist" height="48" /> | <img src="assets/sprites/ranger.png" alt="Ranger" height="48" /> | <img src="assets/sprites/pyromancer.png" alt="Pyromancer" height="48" /> | <img src="assets/sprites/valkyrie.png" alt="Valkyrie" height="48" /> |

| Orc Warlord | Lich Necromancer | Siege Troll | Crimson Wyvern |
| :---: | :---: | :---: | :---: |
| <img src="assets/sprites/warlord.png" alt="Orc Warlord" height="64" /> | <img src="assets/sprites/necromancer.png" alt="Lich Necromancer" height="64" /> | <img src="assets/sprites/troll.png" alt="Siege Troll" height="64" /> | <img src="assets/sprites/wyvern.png" alt="Crimson Wyvern" height="64" /> |

<sub>28枚のPNGスプライトはすべて <a href="https://www.pixelorama.org/">Pixelorama</a> で作成され、<code>js/assets.js</code> 経由で読み込まれます。</sub>

</div>

---

## クイックスタート

1. このリポジトリをクローンまたはダウンロードします。
2. **`index.html`** をダブルクリックしてブラウザで開きます（ローカルサーバーなら `npx serve .` や `python -m http.server 8080`）。

---

## 操作方法

| ページ | キー / 操作 | 機能 |
| :--- | :--- | :--- |
| **タイトル (`index.html`)** | `A` / `D` または `←` / `→` | ヒーロー選択 |
| | `1` / `2` / `3` | 難易度選択 (`Normal` / `Hard` / `Nightmare`) |
| | `Space` / `Enter` | ステージ選択へ |
| | `G` | ガチャ祭壇へ |
| **ステージ (`stage.html`)** | `1`–`5` または `A` / `D` | ステージ選択 |
| | `Space` / `Enter` | ゲーム開始 |
| | `G` / `Esc` | ガチャ / タイトルへ戻る |
| **ガチャ (`gacha.html`)** | `Space` / `Enter` | ヒーロー召喚 (`100 Gems`) |
| | `G` / `Esc` | タイトルへ戻る |
| **ゲーム (`game.html`)** | `A` / `D` または `←` / `→` | 左右移動 |
| | `E` / `Space` | 建設・強化・修理 |
| | `Q` / `Shift` | ヒーロースキル発動 |
| | `1` / `2` / `3` | カード選択 |
| | `N` | 昼をスキップ |
| | `P` / `Esc` | ポーズ（右上 `II` ボタンでも可） |
| | `R` | リスタート |
| **全ページ共通** | `M`（または右下 `SND`/`MUTE`） | ミュート切り替え |

---

## 王立百科事典

<details>
<summary><strong>全5ステージ一覧</strong></summary>

| Stage | バイオーム | 日数 | ボス | HP / DMG倍率 | Gems（初回） |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **1** | **GREENVALE** | 5 | Warlord | `1.00× / 1.00×` | `+40` (`+30`) |
| **2** | **DUSKWOOD** | 6 | Necromancer | `1.10× / 1.05×` | `+55` (`+45`) |
| **3** | **FROSTPEAK** | 7 | Siege Troll | `1.22× / 1.12×` | `+70` (`+60`) |
| **4** | **ASHLANDS** | 8 | Crimson Wyvern | `1.35× / 1.20×` | `+90` (`+80`) |
| **5** | **OBSIDIAN CITADEL** | 10 | Warlord + Wyvern | `1.50× / 1.28×` | `+130` (`+120`) |

</details>

<details>
<summary><strong>7人のヒーローとガチャ確率</strong></summary>

- **消費：** `100 Gems` ・ **天井：** `5`回目で **Epic+** 確定 ・ **重複：** `+50 Gems` ＋ スター強化 (`*1` → `*3`)。

| ヒーロー | レア度 | 確率 | ロール | スキル (`Q`) |
| :--- | :---: | :---: | :--- | :--- |
| **Squire** | Starter | 初期 | Recruit | `SHOVE` |
| **King** | Rare | 26% | Commander | `RALLY` |
| **Warden** | Rare | 26% | Paladin | `AEGIS` |
| **Alchemist** | Rare | 26% | Brewer | `BOMB` |
| **Ranger** | Epic | 8% | Archer | `ARROWS` |
| **Pyro** | Epic | 8% | Mage | `METEOR` |
| **Valkyrie** | Legend | 6% | Champion | `SMITE` |

</details>

---

## アーキテクチャ

```mermaid
flowchart LR
    T["index.html\n(タイトル)"] <--> G["gacha.html\n(ガチャ祭壇)"]
    T <--> S["stage.html\n(ステージ選択)"]
    S --> P["game.html\n(ゲーム本編 / ポーズ /\n勝利 / ゲームオーバー)"]
    P --> S
    P --> T
    P --> G
```

### プロジェクト構成
`index.html`, `stage.html`, `gacha.html`, `game.html`, `styles.css`, `GDD.md`, `assets/sprites/` (28 PNG), `assets/audio/` (32 SFX + 4 BGM), `js/` (10個のVanilla JSモジュール)。

詳細な設計資料は [GDD.md](GDD.md) をご覧ください。
