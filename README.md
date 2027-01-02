# Atlas

The Learning Web: subjects written as small linked concept pages. Each page lists what you need to know first, so a reader can follow a gap back to its roots.

Live site (GitHub Pages): https://jsphyg.github.io/rootward/

## Layout

- `engine/`: the page engine (one HTML template) and vendored KaTeX for math.
- `build/`: the build script and checker. See `build/README.md`.
- Repository root: the Calculus subject (`subject.md`, `concepts/`, `glossary.md`, `widgets/`).
- `subjects/algebra/` covers foundations through Algebra II, with a path into precalculus.
- `subjects/geometry/`: Geometry, between Algebra and Precalculus. All 11 units are written (68 pages). The plan is `path.md`.
- `subjects/precalculus/`: Precalculus and Trigonometry, the bridge from Algebra to Calculus. All 12 units are written (88 pages). The plan is `path.md`.
- `subjects/statistics/`: Statistics and Probability. All 12 units are written (89 pages). The plan is `path.md`.
- `subjects/world-history/`: the World History subject (75 pages).
- `subjects/physics-astronomy/`: the Physics subject (93 pages). The folder and web address keep the old name so links and saved progress still work.
- `subjects/astronomy/`: the Astronomy subject (30 pages), which builds on Physics.
- `subjects/greek-mythology/`: Greek Mythology. All 13 units are written (71 pages), with timelines, family trees, journey maps and a story-order game. The plan is `path.md`.
- `subjects/macbeth/`: Macbeth with help, the whole play with a plain version and notes. Built by its own `source/build.py` and copied to `docs/macbeth/` during publication. See its `README.md`.
- `subjects/shakespeare/`: the other annotated plays and the shelf page. Built by its own `publish.py` into `docs/shakespeare/` during publication. See its `README.md`.
- `subjects/vocabulary-myths/`: Vocabulary Myths, 103 short stories that teach 524 SAT words, with a review quiz. Built by its own `source/build.sh` and copied to `docs/vocabulary-myths/` during publication. See its `README.md`.
- `subjects/memorization/`: Memorization (34 pages).
- `subjects/weather-book/`: The Weather Book, 20 chapters shown as a plain reader (not concept pages yet). Pick-up notes: `project/notes/weather-book.md`.
- `calculus-concept-list.md`: the Calculus plan (44 pages). Each other subject keeps its plan in its own folder.
- `style-and-rules.md`: the writing rulebook every page follows (current version).
- `practice-sets/`: Calculus practice problem sets.
- `project/originals/`: the first documents the project started from (rulebook, engine spec, concept list, prototype page).
- `project/notes/`: the project's working notes (decisions, standing rules, how pages are built and published). Read `project/notes/MEMORY.md` first when picking the project back up.
- `subjects/banjo/`: Banjo Practice Path, a standalone practice app copied to `docs/banjo/` during publication.
- `subjects/fiddle/`: Fiddle Practice Path, a beginner folk fiddle course with a tuner and listening. `site/` is copied to `docs/fiddle/` during publication. See its `README.md` for the checks.
- `subjects/roam/`: Roam interactive world atlas and geography quiz, copied to `docs/roam/` during publication. `build/roam-facts.py` rebuilds its `facts.json`.
- `subjects/focus-timer/`: Focus Timer meditation app, copied to `docs/focus-timer/` during publication.
- `subjects/motion-chimes/`: Motion Chimes, a page where movement seen by the camera plays wind chimes. Copied to `docs/motion-chimes/` during publication.
- `subjects/theremin/`: Air Theremin, a camera-played theremin page. Copied to `docs/theremin/` during publication.
- `subjects/loopboard/`: Loopboard, a circuit simulator with thirty missions. `site/` is copied to `docs/loopboard/` during publication. Check it with `node subjects/loopboard/tests/engine.test.js` and `node subjects/loopboard/tests/missions.test.js`.
- `subjects/see-through-synth/`: See-through Synth, a synthesizer that draws its own sound, with twelve lessons. `site/` is copied to `docs/see-through-synth/` during publication. Check it with `node subjects/see-through-synth/tests/engine.test.js`.
- `subjects/pendulum-clock/`: Build a Clock, a game where you build a weight-driven pendulum clock one part at a time (`index.html`), with the 3D scroll walkthrough beside it (`walkthrough.html`). `site/` is copied to `docs/pendulum-clock/` during publication. Check it with `node subjects/pendulum-clock/tests/physics.test.js`.
- `subjects/gravity-clock-lab/`: Gravity Clock Lab, where you design falling-weight clocks and compare how long they run and how well they keep time. Many of its figures are estimates, marked `EST` in `site/model.js`. `site/` is copied to `docs/gravity-clock-lab/` during publication. Check it with `node subjects/gravity-clock-lab/tests/model.test.js`.
- `subjects/car-engine/`: Anatomy of a Car Engine, a scroll story with a 3D engine that comes apart. `site/` is copied to `docs/car-engine/` during publication. See its `README.md`.
- `subjects/small-hours/`: Small Hours, nine calm games on one page (tide, lantern river, slow snow, night train, sand garden, one line, stone stack, night pond, singing bowl), with no scores or timers. `site/` is copied to `docs/small-hours/` during publication. Check it with `node subjects/small-hours/tests/rules.test.js`.
- `subjects/allsorts/`: Allsorts Synth, an all-in-one synthesizer for a MIDI keyboard. `site/` is copied to `docs/allsorts/` during publication. Check it with `node subjects/allsorts/tests/synth.test.js`. The sound code is C++ in `engine/`; see its README to rebuild.
- `subjects/by-ear/`: By Ear, which listens to a song and finds its tempo, key, chords and notes in the browser. `site/` is copied to `docs/by-ear/` during publication. Check it with `node subjects/by-ear/tests/theory.test.js`. The beat, key and chord models in `site/model/` are CC BY-NC-SA 4.0 (non-commercial use only).
- `subjects/marble-run/`: Marble Run Maker, build a marble run and watch it. `site/` is copied to `docs/marble-run/` during publication. Check it with `node subjects/marble-run/tests/sim.test.js`.
- `subjects/pencil-steps/`: Pencil Steps, drawing lessons on real paper with the reason for each line, three eye games and a daily sketch. `site/` is copied to `docs/pencil-steps/` during publication.
- `subjects/star-map/`: Star Map, a live map of the sky and the web version of the Android app in `jsphyg/star-map`. `site/` is copied to `docs/star-map/` during publication. Check it with `node subjects/star-map/tests/sky.test.js`; its README has the rest.
- `docs/`: the built site that GitHub Pages serves. Do not edit by hand.

## Picking the project back up

1. Clone this repository.
2. Read `project/notes/MEMORY.md`, then `style-and-rules.md`.
3. Build one subject: `python3 build/build.py --subject subjects/world-history` (Calculus: `python3 build/build.py`). It needs only Python 3.

## Publish

```sh
sh build/publish-site.sh
git add -A && git commit -m "Update site" && git push
```
