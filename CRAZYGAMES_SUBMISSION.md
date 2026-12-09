# Grime & Gleam 3D — CrazyGames Developer Submission Guide

## 1. Upload Build & Visual Listing Kit
Upload `grime-and-gleam-3d-crazygames.zip` (generated from `dist/`) directly to the **CrazyGames Developer Portal**, along with the full high-CTR cover & icon kit:
- **Landscape Cover (16:9):** `cover_16x9.jpg` (`1376×768`)
- **Portrait Cover (2:3):** `cover_2x3.jpg` (`832×1248`)
- **Square Icon / Cover (1:1):** `cover_1x1.jpg` (`1024×1024`)
- **Browser Favicon:** `public/favicon.png` (bundled into `dist/favicon.png`)

### CrazyGames QA & SDK v3 Compliance Checklist
- **Ultra-Fast Load:** Single lightweight ZIP (~210 KB), zero blocking external SDK wait (concurrent init), direct texel brush updates & throttled wetness upload for 60 FPS even on modest laptops/Chromebooks.
- **1-Click Instant Play:** Clicking `START WORKSHOP`, clicking anywhere on the live 3D title screen, or pressing `Space` / `Enter` drops straight into spraying.
- **Fully Responsive:** Tested across Desktop (`1280×720`), CrazyGames compact iframe (`800×450`), Mobile Landscape, and Mobile Portrait (`390×844`) with adaptive 3D camera framing and 2-finger touch rotation.
- **CrazyGames SDK v3 (`https://sdk.crazygames.com/crazygames-sdk-v3.js`):**
  - `SDK.init()`, `loadingStart()`, `loadingStop()`
  - `gameplayStart()`, `gameplayStop()`, `happytime()`
  - Portal Mute Sync via `SDK.game.settings.muteAudio` + `addSettingsChangeListener`
  - `ad.requestAd('midgame')` (natural breaks only, starting after Contract #2)
  - `ad.requestAd('rewarded')` (2x Contract Payout & Free 45s Super Pressure Surge)
  - Automatic audio mute on `adStarted` and `visibilitychange`, resume on `adFinished` / `adError`
  - `SDK.data` cloud save + `localStorage` fallback
- **Web Hygiene:** Relative asset paths (`base: './'`), `e.preventDefault()` on Arrow/Space keys (no host page scroll), zero external links, `user-select: none`, `touch-action: none`, delta-time clamped physics.

## 2. Suggested CrazyGames Portal Metadata
- **Title:** `Grime & Gleam 3D`
- **Short Description:** `Power-wash mud, melt heavy rust with active foam, and restore 8 forgotten 3D relics in an atmospheric artisan workshop.`
- **Full Description:**
  Step into an atmospheric restoration workshop in **Grime & Gleam 3D**, a tactile 3D power-washing and relic restoration simulator. Mount mud-caked antiques on your hydraulic turntable, blast away thick grime with pressurized water jets, coat stubborn rust and sea moss in fizzing active foam, and uncover gleaming brass, glazed ceramic, and forged bronze underneath.

  **Features:**
  - Real-time 3D multi-layer dirt, rust, moss, and foam erasure with reflective PBR materials.
  - 8 handcrafted multi-part relics across 3 tiers: Courtyard Yard, Maritime Salvage, and Royal Museum.
  - 4 specialized tools: Water Jet, Active Foam, Turbo Rotary Lance, and Mirror Buffer Polisher.
  - Dirt Radar (`Q`) highlights remaining specks in gold so you never get stuck.
  - Workshop Upgrades, Rush Mode contracts (2x payout), Evening Forge & Sunlit Courtyard themes, and satisfying realistic water & workshop foley audio.
- **Suggested Tags:** `3D`, `Simulation`, `Relaxing`, `Cleaning`, `Upgrade`, `Casual`, `Mouse`, `Mobile`
- **Controls:**
  - `Left Click / Touch Drag` — Spray active tool
  - `Right Drag / 2-Finger Drag / A & D / Arrow Keys` — Rotate turntable
  - `Scroll / V` — Adjust camera angle & zoom
  - `1–4` — Switch tools (Water Jet, Active Foam, Turbo Jet, Polisher)
  - `Q` — Dirt Radar pulse
  - `R` — Toggle auto-rotate turntable
  - `M` — Mute sound
