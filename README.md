# Grime & Gleam 3D — CrazyGames Web Edition

A tactile 3D WebGL power-washing & antique relic restoration game built with **Three.js**, **TypeScript**, **Vite**, and **CrazyGames SDK v3**.

![Grime & Gleam 3D Cover](./cover_16x9.jpg)

## Highlights
- **Real-Time 3D Grime & Restoration:** 256×256 non-premultiplied multi-channel dirt masks (mud, rust/moss/verdigris/tar, active foam, polish) with wet clearcoat sheen, fluid water-jet GLSL shaders, and GPU-baked PBR workshop textures.
- **8 Handcrafted 3D Antique Relics (100% Completable):** Harbor Brass Lantern, Enamel Hearth Kettle, Cobalt Garden Amphora, Maritime Bronze Cannon, Classic Alloy Wheel, Harbor Forged Anchor, Grand Brass Astrolabe, and Brass Steam Locomotive.
- **4 Specialized Tools & Upgrades:** Water Jet, Active Foam, Turbo Jet, and Mirror Polisher — plus Dirt Radar (auto-assists at 80%), Combo Streak Multiplier (up to 3.0x), and optional Rush Mode.
- **Evening Forge & Sunlit Courtyard Themes:** Defaults to atmospheric Evening Forge Dark with real-time theme switcher and 4x WebGL2 MSAA + Bloom + FXAA post-processing.
- **CrazyGames SDK v3 Ready:** Integrated `gameplayStart`, `gameplayStop`, `happytime`, midgame/rewarded ad breaks with automatic audio pause/resume, and local/cloud progress saving.
- **Non-Musical Realistic Foley Audio:** Synthesized Web Audio water jets, splashes, drips, metallic clinks, and ambient workshop foley (zero musical instruments).

## Development & Build
```bash
npm install
npm run dev      # Local dev server
npm run build    # Production build into dist/
npm run preview  # Preview production build
```

## CrazyGames Submission Package
- Upload bundle: [`grime-and-gleam-3d-crazygames.zip`](./grime-and-gleam-3d-crazygames.zip)
- 16:9 Cover art: [`cover_16x9.jpg`](./cover_16x9.jpg)
- Metadata & QA checklist: [`CRAZYGAMES_SUBMISSION.md`](./CRAZYGAMES_SUBMISSION.md)

## Related Repository
- **Google Play Store / Android Edition (F7 Developer):** https://github.com/fareza777/grime-gleam-3d
