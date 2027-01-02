# Allsorts synth
One synth, eight ways of making sound, up to four layers, played from a MIDI keyboard in Chrome.

- `site/index.html` is the finished synth for Atlas, copied to `docs/allsorts/` during publication. `dist/Allsorts synth.html` is the same thing without the Atlas link, to keep and open from your own disk.
- `engine/synth.cpp` is all the sound code. It has no page or browser code, so a plugin could use the same file. Its outside interface is the `s_...` functions at the bottom.
- `engine/params.py` is the one list of knobs. It writes `engine/params.h` and `web/params.js`.
- `engine/presets.py` holds the ready-made sounds. It plays each new or changed one, evens out the loudness and writes `web/presets.js`. The first argument of `S(...)` is the folder, with `/` for a folder inside a folder (`'Keys/Organs'`), as deep as you like. Using a new name makes the folder.
- `web/lessons.js` is the course: 137 lessons in 17 chapters, each with the sound it starts from, what to point at, and the test for having done it. `web/learn.js` runs it on the real knobs. Run `node web/levels.js` after changing a lesson's sound; it evens out the loudness. The first 12 lessons of See-through Synth are in it, and its ticks carry over.
- `engine/shapes.py` holds the sounds made with the newer wave sets, the bends and the moved tones. `engine/keyboards.py` holds the organs, electric pianos and string machines. `engine/classics.py` holds the sounds built on locked waves, the third wave, folding, age and the newer filters. `engine/library.py` holds most of the ready-made sounds (the first 55 are in `presets.py`), in short forms: `cl` `fm` `wt` `gr` `ha` `ph` `vo` are the seven sound types, `lp` a filter, `E` a volume shape. `tests/library.py` checks every sound (silence, tuning, clipping, hanging notes, near copies).
- `web/` is the page: `core.js` (sound side), `host.js` (speakers, microphone, MIDI), `app.js` (screen), `looks.js` and `looks.css` (colors, knobs and the layer picture of eight looks; the one in use is `data-look` in `index.html`), `build.py` (puts it all in one file; `--looks` also writes a page to switch between the looks).

Build: `./build.sh && python3 engine/presets.py && python3 web/build.py` (needs clang, and ziglang, numpy and scipy from pip).

Tests: `tests/tuning.py` (in tune?), `alias.py` (false tones), `clicks.py` (clicks, stuck notes), `talk.py` (robot voice), `fuzz.py` (1,000 random sounds), `synth.test.js` (quick check with Node alone), `lessons.test.js` (measures whether the sound does what each lesson says), `speed.mjs` (processor use), `sheet.py` (a picture of every sound), `browser/` (the page in headless Chromium, `folders.mjs` for the folders of sounds, `lessons.mjs` does every lesson, with a pretend MIDI keyboard; needs @sparticuz/chromium and playwright-core).

Knob order is part of saved sounds only by name, so adding knobs is safe; renaming one drops it from old saves.

Rules that keep old and shared sounds working: add new knobs at the end of the list in `engine/params.py`, with a default that changes nothing. Add new choices at the end of a knob's list. Saved sounds (version 2) store a choice by its place in the list; version 1 stored a fraction, and `OLD` in `web/app.js` knows how long each list was then. New code in the sound engine must not draw random numbers unless its own knob is up, or every other sound changes a little.
