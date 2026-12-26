# The Doorverse

A browser game portal where each door leads to a different universe. The portal and its games are independent static applications, with player-facing text in Brazilian Portuguese.

- [Portal](doorverse-portal/) — game catalog, search and iframe player.
- [Universe 001 · SkyDive: First Jump](skydive-first-jump/) — a 3D skydiving adventure from the runway to landing.
- [Universe 002 · Dono da Casa](house-cat/) — play as Pudim, a mischievous house cat, in a side-scrolling 3D apartment.
- [Universe 003 · Até as seis](midnight-tape/) — guard the wardrobe and bed until dawn in a VHS-style bedroom horror game.
- [Universe 004 · Rota da Ilha](driving-school/) — practice parking and follow a fictional category B driving examination in Maranhão.
- [Universe 005 · A Protetora da Floresta](forest-guardian/) — follow a guardian, her parrot and Jade through ten forest stages toward Barra do Corda.
- [Universe 005 · Dental Practice](dental-simulator/) — welcome a patient, remove deposits from the 3D dental model and finish with a polish.
- [Universe 006 · A Última Tábua](sawmill-13/) — explore a haunted sawmill, cut planks by hand and build a barricade in first person.

## Run locally

From the repository root, run `python -m http.server 8000` and visit `http://localhost:8000/`. Each application can also be opened directly through its own directory.

## GitHub Pages

Select the main branch and the root directory as the Pages publishing source. The root entry opens the portal. The catalog resolves game URLs relative to the portal directory.
