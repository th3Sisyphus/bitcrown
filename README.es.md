<div align="center">

<img src="assets/sprites/crown.png" alt="Emblema de Bitcrown" width="84" style="image-rendering: pixelated;" />

# BITCROWN

**Un Roguelite 2D de Micro-Defensa del Reino Pixel Art con Gacha de Héroes y Campaña de 5 Biomas**

[![Plataforma](https://img.shields.io/badge/Plataforma-Navegador%20Web-ffd24a?style=for-the-badge&logo=html5&logoColor=140d0a)](index.html)
[![JavaScript](https://img.shields.io/badge/Vanilla%20JS-Sin%20Deps-f5b841?style=for-the-badge&logo=javascript&logoColor=140d0a)](js/)
[![Canvas](https://img.shields.io/badge/Pixel%20Art-640%C3%97360-3ca4f2?style=for-the-badge)](#estructura-del-proyecto)
[![Sprites](https://img.shields.io/badge/Sprites%20Pixelorama-28%20PNG-63d471?style=for-the-badge)](#enciclopedia-real)
[![Audio](https://img.shields.io/badge/Audio-32%20SFX%20%2B%204%20BGM-c92a42?style=for-the-badge)](#caracter%C3%ADsticas)

[Características](#caracter%C3%ADsticas) · [Inicio Rápido](#inicio-r%C3%A1pido) · [Controles](#controles) · [Enciclopedia](#enciclopedia-real) · [Arquitectura](#arquitectura) · [GDD](GDD.md)

🌐 [English](README.md) · [Bahasa Indonesia](README.id.md) · **Español** · [日本語](README.ja.md)

</div>

---

## Sobre el Juego

**Bitcrown** es un juego *roguelite* 2D de desplazamiento lateral y defensa de reino hecho puramente con **HTML5 Canvas** y **Vanilla JavaScript** — sin *build step*, sin *bundler* y sin dependencias externas. Abre `index.html` directamente y defiende la Corona.

Cada partida sigue el ciclo **Día → Anochecer → Noche → Amanecer**:
- **Día (Day):** Recolecta monedas de las granjas, construye o mejora Murallas, Torres de Arqueros y Catapultas en ambos lados y revisa por qué lado llegará la siguiente oleada.
- **Anochecer (Dusk):** Un estandarte anuncia la amenaza entrante — **Oleada Normal**, **Luna de Sangre** o **Noche de Jefe**.
- **Noche (Night):** Resiste enemigos cuerpo a cuerpo, con escudo, voladores, *sappers* explosivos y magos a distancia mientras lanzas la habilidad de tu héroe.
- **Amanecer (Dawn):** Recibe bonificaciones y **Gemas**, repara tu Fortaleza y elige **Cartas Reales** para potenciar tu estrategia.

---

## Características

- **Campaña de 5 Biomas + Modo Infinito** — *Greenvale*, *Duskwood*, *Frostpeak*, *Ashlands* y *Obsidian Citadel*, cada uno con paletas propias y noches de jefe.
- **7 Héroes Jugables y Altar Gacha** — Comienza con el **Squire** sin mejoras pasivas, gana Gemas e invoca héroes **Rare / Epic / Legend** con **pity garantizado Epic+ en 5 tiradas** y subida de estrellas (`*1` → `*3`).
- **12 Cartas Reales (4 Bordes de Rareza)** — Cartas pixel-art ornamentadas: **Common** *(Hierro)*, **Rare** *(Zafiro)*, **Epic** *(Oro Real)* y **Cursed** *(Carmesí)*.
- **4 Jefes Únicos con Barras de Vida Personalizadas** — *Orc Warlord*, *Lich Necromancer*, *Siege Troll* y *Crimson Wyvern*.
- **VFX de Fuego y Magia Multi-Frame** — Explosiones, pilares de fuego, anillos arcanos, esquirlas de hielo, espirales de viento, nubes en movimiento y antorchas animadas.
- **Audio Dinámico** — 4 pistas BGM en bucle (`menu`, `day`, `night`, `boss`), 32 SFX con *pooling* y respaldo sintetizado de 8 bits vía Web Audio API.
- **HTML Multipágina y 100% Offline (`file://`)** — Dividido en `index.html`, `stage.html`, `gacha.html` y `game.html` con progreso guardado en `localStorage`.

---

## Galería de Sprites

<div align="center">

| Squire | King | Warden | Alchemist | Ranger | Pyromancer | Valkyrie |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="assets/sprites/squire.png" alt="Squire" height="48" /> | <img src="assets/sprites/king.png" alt="King" height="48" /> | <img src="assets/sprites/warden.png" alt="Warden" height="48" /> | <img src="assets/sprites/alchemist.png" alt="Alchemist" height="48" /> | <img src="assets/sprites/ranger.png" alt="Ranger" height="48" /> | <img src="assets/sprites/pyromancer.png" alt="Pyromancer" height="48" /> | <img src="assets/sprites/valkyrie.png" alt="Valkyrie" height="48" /> |

| Orc Warlord | Lich Necromancer | Siege Troll | Crimson Wyvern |
| :---: | :---: | :---: | :---: |
| <img src="assets/sprites/warlord.png" alt="Orc Warlord" height="64" /> | <img src="assets/sprites/necromancer.png" alt="Lich Necromancer" height="64" /> | <img src="assets/sprites/troll.png" alt="Siege Troll" height="64" /> | <img src="assets/sprites/wyvern.png" alt="Crimson Wyvern" height="64" /> |

<sub>Los 28 spritesheets PNG fueron creados en <a href="https://www.pixelorama.org/">Pixelorama</a> y se cargan mediante <code>js/assets.js</code> con respaldo procedural automático.</sub>

</div>

---

## Inicio Rápido

1. Clona o descarga este repositorio.
2. Haz doble clic en **`index.html`** para jugar directamente en tu navegador (o ejecuta `npx serve .` / `python -m http.server 8080`).

---

## Controles

| Página | Tecla / Acción | Función |
| :--- | :--- | :--- |
| **Menú Principal (`index.html`)** | `A` / `D` o `←` / `→` | Cambiar héroe |
| | `1` / `2` / `3` | Seleccionar dificultad (`Normal` / `Hard` / `Nightmare`) |
| | `Space` / `Enter` | Ir a selección de fase |
| | `G` | Abrir Altar Gacha |
| **Fases (`stage.html`)** | `1`–`5` o `A` / `D` | Seleccionar fase |
| | `Space` / `Enter` | Iniciar fase |
| | `G` / `Esc` | Gacha / Volver al menú principal |
| **Gacha (`gacha.html`)** | `Space` / `Enter` | Invocar héroe (`100 Gems`) |
| | `G` / `Esc` | Volver al menú principal |
| **Juego (`game.html`)** | `A` / `D` o `←` / `→` | Mover héroe |
| | `E` / `Space` | Construir, mejorar o reparar |
| | `Q` / `Shift` | Usar habilidad del héroe |
| | `1` / `2` / `3` | Elegir Carta Real |
| | `N` | Saltar el día |
| | `P` / `Esc` | Pausa (o botón `II` superior derecho) |
| | `R` | Reiniciar fase |
| **Todas** | `M` (o botón `SND`/`MUTE`) | Silenciar / activar audio |

---

## Enciclopedia Real

<details>
<summary><strong>Campaña de 5 Fases</strong></summary>

| Fase | Bioma | Días | Jefe | Escala HP / DMG | Gemas (1.ª vez) |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **1** | **GREENVALE** | 5 | Warlord | `1.00× / 1.00×` | `+40` (`+30`) |
| **2** | **DUSKWOOD** | 6 | Necromancer | `1.10× / 1.05×` | `+55` (`+45`) |
| **3** | **FROSTPEAK** | 7 | Siege Troll | `1.22× / 1.12×` | `+70` (`+60`) |
| **4** | **ASHLANDS** | 8 | Crimson Wyvern | `1.35× / 1.20×` | `+90` (`+80`) |
| **5** | **OBSIDIAN CITADEL** | 10 | Warlord + Wyvern | `1.50× / 1.28×` | `+130` (`+120`) |

</details>

<details>
<summary><strong>7 Héroes y Probabilidades Gacha</strong></summary>

- **Coste:** `100 Gems` · **Pity:** **Epic+** garantizado en la tirada `5` · **Duplicado:** `+50 Gems` + Star Up (`*1` → `*3`).

| Héroe | Rareza | Probabilidad | Rol | Habilidad (`Q`) |
| :--- | :---: | :---: | :--- | :--- |
| **Squire** | Starter | Inicial | Recruit | `SHOVE` |
| **King** | Rare | 26% | Commander | `RALLY` |
| **Warden** | Rare | 26% | Paladin | `AEGIS` |
| **Alchemist** | Rare | 26% | Brewer | `BOMB` |
| **Ranger** | Epic | 8% | Archer | `ARROWS` |
| **Pyro** | Epic | 8% | Mage | `METEOR` |
| **Valkyrie** | Legend | 6% | Champion | `SMITE` |

</details>

---

## Arquitectura

```mermaid
flowchart LR
    T["index.html\n(Menú Principal)"] <--> G["gacha.html\n(Altar Gacha)"]
    T <--> S["stage.html\n(Mapa de 5 Fases)"]
    S --> P["game.html\n(Partida, Pausa,\nVictoria, Derrota)"]
    P --> S
    P --> T
    P --> G
```

### Estructura del Proyecto
`index.html`, `stage.html`, `gacha.html`, `game.html`, `styles.css`, `GDD.md`, `assets/sprites/` (28 PNG), `assets/audio/` (32 SFX + 4 BGM), y `js/` (10 módulos Vanilla JS).

Consulta [GDD.md](GDD.md) para el documento completo de diseño.
