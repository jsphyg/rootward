# Fiddle Practice Path

A beginner course in folk fiddle (the violin), a companion to the banjo course. Thirty-one short lessons, a microphone tuner, 13 folk tunes and 9 warm-ups with play-along and "Listen to me", and a practice room (Finger finder, Steady bow, an ear game). Plain HTML, CSS and JavaScript with no build step; `site/` is copied to `docs/fiddle/` during publication.

- `site/pitch.js`: pitch detection, tuner advice and the note follower. No browser needed, so the tests can run it.
- `site/tunes.js`: the tunes as text, their chords, and the shuffle and drone versions. All tunes are public domain, in simple versions of our own.
- `site/lessons.js`: the lessons. `site/art.js`: every picture, drawn as SVG. `site/audio.js`: sound out. `site/app.js`: the screens.
- `site/audio/`: real violin notes from VSCO 2 Community Edition (CC0), see its README.

Check it with `node subjects/fiddle/tests/pitch.test.js`, `node subjects/fiddle/tests/follow.test.js`, `node subjects/fiddle/tests/vibrato.test.js`, `node subjects/fiddle/tests/tuner.test.js`, `node subjects/fiddle/tests/tuner-mix.test.js` and `node subjects/fiddle/tests/tunes.test.js`.

The microphone sound is analyzed in the page and never recorded or sent. Progress is kept in the browser under `fiddle-path-v1`.

The tuner has one safety rule: never say tighten unless a clean, single string is a little low. Anything mixed, far off or unclear says so instead. `tuner.test.js` and `tuner-mix.test.js` guard it, so run both before changing `tuneLook`, `tuner` or `tuneAdvice`.
