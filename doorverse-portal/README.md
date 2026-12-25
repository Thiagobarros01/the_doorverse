# The Doorverse

A static portal for independently published browser games. The first door opens SKYDIVE: First Jump in an iframe. The portal owns the player frame, fullscreen and exit controls. Game code and assets live in the game's own repository.

## Local development

Keep `doorverse-portal/` and `skydive-first-jump/` alongside each other. Run `python -m http.server 8000` from their parent directory. Open `http://localhost:8000/doorverse-portal/` for the portal or `http://localhost:8000/skydive-first-jump/` for the standalone game.

## Publish

Publish each folder as its own GitHub repository. For each, configure GitHub Pages to serve the root of the main branch. When both are project sites under the same account, the relative game URL in `catalog.js` resolves to the sibling project. For other repository names, custom domains or hosting layouts, set the game's published URL there. Serve the game with framing permitted for the portal origin.

The iframe integration contract is documented in the game's README. The browser requires a user gesture for fullscreen and audible playback.

