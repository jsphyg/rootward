# Star Map

A live map of the sky for the browser. It is the web version of Joe's Android app (jsphyg/star-map):
same stars, constellations, sky maths, drawing and settings, rewritten in plain JavaScript. No build step.

| File | What it is |
|---|---|
| `site/index.html` | The page and its styles |
| `site/sky.js` | The astronomy, with no drawing in it. Ported from `Astronomy.kt` and `Catalog.kt` |
| `site/app.js` | Drawing, touch, phone sensors, place, search, settings. Follows `SkyView.kt` and `MainActivity.kt` |
| `site/stars.csv`, `site/constellations.json` | The Android app's own data files, in another shape |
| `site/towns.csv` | Larger towns, for people who don't share their location. Shortened from GeoNames (CC BY 4.0) |
| `site/magnet.json` | World Magnetic Model 2025, to turn compass north into true north. Good until late 2029 |
| `tools/build-data.py` | Makes the four data files |

Different from the Android app: planets' brightness is worked out for the day, a tap prefers the brighter of two
close stars, "Line up" corrects a wrong compass by hand, and messages turn red at night too.

## Tests

    node tests/sky.test.js                 # the maths, against NASA JPL's DE421 orbits
    NODE_PATH=<folder with jsdom and @napi-rs/canvas>/node_modules node tests/page.test.js

`tests/make-reference.py` made `tests/reference.json` with Skyfield. Neither test covers a real phone's sensors.

The star data license (BSD 3-Clause) has to stay readable in the app. It is under Settings, Credits.
