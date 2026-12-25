# SKYDIVE: First Jump

A single-player skydiving game set in Vale das Agulhas. All player-facing text is Brazilian Portuguese. The game runs independently or inside the Doorverse portal.

## Run

From this repository run `python -m http.server 8000` and open `http://localhost:8000/`. The application has no build step or runtime network dependencies. Use a browser with WebGL enabled. Lower the graphics setting for a lower frame rate, lower pixel density and fewer clouds.

## Play

Equip the jumpsuit, helmet, goggles and pack. Walk to the aircraft, ride through takeoff, then choose whether to jump. You can stay on board, jump later or finish the sightseeing flight. During free fall, deploy in the highlighted altitude interval. Steer against the wind toward the concentric landing target. The reserve opens automatically at low altitude.

Use WASD, arrow keys, the on-screen stick or drag the scenery to move. Space deploys. Escape pauses. A compatible gamepad supports the left stick, directional pad, A and Start. Arrow keys move focus in menus and Enter activates buttons. Jump results account for opening altitude, distance from the target and route efficiency. Completed jumps, personal best and settings are stored locally when storage is available.

## Deployment

Publish this directory as the root of its own Git repository named `skydive-first-jump`. In GitHub Pages select deployment from the main branch and root directory. All script and stylesheet paths are relative.

## Integration

The parent supplies a per-launch `session` query parameter. Messages contain `type`, `gameId`, `version` and `session`. Completion additionally includes a numeric `score`. The game emits GAME_READY, GAME_STARTED, GAME_PAUSED, GAME_RESUMED, GAME_OVER and PORTAL_EXIT_REQUEST. The host owns iframe navigation and removal. It can send PORTAL_PAUSE and PORTAL_RESUME.

Use an HTTP(S) parent with a referrer policy that transmits its origin. The game targets the referrer's origin and verifies both parent window and origin on incoming messages. The companion portal validates the source window, configured game origin and session. Its sandbox preserves the game origin for storage and origin validation. Host trusted games only, or deploy games to separate origins for browser-enforced isolation. An opaque-origin sandbox is outside this integration contract.

## Implementation and credits

Three.js r149 is vendored in `vendor/` under the included MIT license. Terrain, aircraft, characters and canopy are generated locally in `js/world.js`. The score, wind, motor and interaction sounds use Web Audio synthesis in `js/audio.js` and start after user input. Simulation, controls, menus, storage and embedding are implemented in `js/game.js`. All flight values are tuned for arcade play.

