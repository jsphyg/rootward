# Anatomy of a car engine

A scroll story about how a four-cylinder gasoline engine works, with a live 3D engine that comes apart as you read.

- `site/`: the page, copied to `docs/car-engine/` during publication. The words are in `index.html` (tables in `page.js`), the callouts in `labels.js`, the camera views in `live.js`, and the movement and materials in `parts.js`.
- `source/build.mjs`: models every solid part and writes `site/model.js`. To rebuild: `cd source && npm i manifold-3d@4.0.0 && node build.mjs`.
- `site/img/`: still pictures, shown while the 3D loads or where it can't run.

The layout, page script and renderer (`engine.js`, `live.js`, `page.js`) are adapted from "Anatomy of a watch" by Anthony Morris & Claude. Sizes are typical of a 2.0-liter engine, not taken from a real one.
