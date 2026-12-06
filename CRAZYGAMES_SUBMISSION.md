# Grime & Gleam 3D — CrazyGames Developer Submission Guide

## 1. Upload Build
Upload `grime-and-gleam-3d-crazygames.zip` (generated from `dist/`) directly to the **CrazyGames Developer Portal**.
- All asset paths are relative (`base: './'`).
- CrazyGames SDK v3 (`https://sdk.crazygames.com/crazygames-sdk-v3.js`) is integrated in `index.html` and `src/sdk/CrazyGamesBridge.ts`:
  - `SDK.init()`, `loadingStart()`, `loadingStop()`
  - `gameplayStart()`, `gameplayStop()`, `happytime()`
  - `ad.requestAd('midgame')` (natural breaks only, starting after Contract #2)
  - `ad.requestAd('rewarded')` (2x Contract Payout & Free 45s Super Pressure Surge)
  - Automatic audio mute on `adStarted` and resume on `adFinished` / `adError`
  - `SDK.data` cloud save + `localStorage` fallback
- Zero external links, `user-select: none`, `touch-action: none`, delta-time clamped physics (consistent at 60Hz–240Hz).

## 2. Suggested CrazyGames Portal Metadata
- **Title:** `Grime & Gleam 3D`
- **Short Description:** `Power-wash mud, melt heavy rust with active foam, and restore 8 forgotten 3D relics in a sunlit artisan workshop.`
- **Full Description:**
  Step into a sunlit restoration workshop in **Grime & Gleam 3D**, a tactile 3D power-washing and relic restoration simulator. Mount mud-caked antiques on your hydraulic turntable, blast away thick grime with pressurized water jets, coat stubborn rust and sea moss in fizzing active foam, and uncover gleaming brass, glazed ceramic, and forged bronze underneath.

  **Features:**
  - Real-time 3D multi-layer dirt, rust, moss, and foam erasure with reflective PBR materials.
  - 8 handcrafted multi-part relics across 3 tiers: Courtyard Yard, Maritime Salvage, and Royal Museum.
  - 4 specialized tools: Water Jet, Active Foam, Turbo Rotary Lance, and Mirror Buffer Polisher.
  - Dirt Radar (`Q`) highlights remaining specks in gold so you never get stuck.
  - Workshop Upgrades, Rush Mode contracts (2x payout), Light & Dusk workshop themes, and satisfying realistic water & workshop foley audio.
- **Suggested Tags:** `3D`, `Simulation`, `Relaxing`, `Cleaning`, `Upgrade`, `Casual`, `Mouse`, `Mobile`
- **Controls:**
  - `Left Click / Touch Drag` — Spray active tool
  - `Right Drag / A & D / Arrow Keys` — Rotate turntable
  - `Scroll / V` — Adjust camera angle & zoom
  - `1–4` — Switch tools (Water Jet, Active Foam, Turbo Jet, Polisher)
  - `Q` — Dirt Radar pulse
  - `R` — Toggle auto-rotate turntable
  - `M` — Mute sound
