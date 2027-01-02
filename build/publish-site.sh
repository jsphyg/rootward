#!/bin/sh
# Rebuild every subject and copy the pages into docs/, which GitHub Pages serves.
# Run from the repository root:  sh build/publish-site.sh
set -e
python3 build/build.py --subject .
python3 build/build.py --subject subjects/algebra
mkdir -p docs/algebra
cp subjects/algebra/dist/algebra.html docs/algebra/index.html
python3 build/build.py --subject subjects/geometry
mkdir -p docs/geometry
cp subjects/geometry/dist/geometry.html docs/geometry/index.html
python3 build/build.py --subject subjects/precalculus
mkdir -p docs/precalculus
cp subjects/precalculus/dist/precalculus-and-trigonometry.html docs/precalculus/index.html
python3 build/build.py --subject subjects/statistics
mkdir -p docs/statistics
cp subjects/statistics/dist/statistics-and-probability.html docs/statistics/index.html
python3 build/build.py --subject subjects/greek-mythology
mkdir -p docs/greek-mythology
cp subjects/greek-mythology/dist/greek-mythology.html docs/greek-mythology/index.html
python3 build/build.py --subject subjects/norse-mythology
mkdir -p docs/norse-mythology
cp subjects/norse-mythology/dist/norse-mythology.html docs/norse-mythology/index.html
python3 build/build.py --subject subjects/world-history
python3 build/build.py --subject subjects/physics-astronomy
python3 build/build.py --subject subjects/memorization
mkdir -p docs/memorization
cp subjects/memorization/dist/memorization.html docs/memorization/index.html
mkdir -p docs/calculus docs/world-history docs/physics-astronomy
cp dist/calculus.html docs/calculus/index.html
cp subjects/world-history/dist/world-history.html docs/world-history/index.html
cp subjects/physics-astronomy/dist/physics.html docs/physics-astronomy/index.html
python3 build/build.py --subject subjects/astronomy
mkdir -p docs/astronomy
cp subjects/astronomy/dist/astronomy.html docs/astronomy/index.html
python3 build/build_book.py --book subjects/weather-book --out docs/weather-book
mkdir -p docs/banjo
cp -R subjects/banjo/. docs/banjo/
mkdir -p docs/fiddle
cp -R subjects/fiddle/site/. docs/fiddle/
mkdir -p docs/roam
cp -R subjects/roam/. docs/roam/
mkdir -p docs/focus-timer
cp -R subjects/focus-timer/. docs/focus-timer/
mkdir -p docs/motion-chimes
cp -R subjects/motion-chimes/. docs/motion-chimes/
mkdir -p docs/theremin
cp -R subjects/theremin/. docs/theremin/
mkdir -p docs/loopboard
cp -R subjects/loopboard/site/. docs/loopboard/
mkdir -p docs/see-through-synth
cp -R subjects/see-through-synth/site/. docs/see-through-synth/
mkdir -p docs/allsorts
cp -R subjects/allsorts/site/. docs/allsorts/
mkdir -p docs/pendulum-clock
cp -R subjects/pendulum-clock/site/. docs/pendulum-clock/
mkdir -p docs/gravity-clock-lab
cp -R subjects/gravity-clock-lab/site/. docs/gravity-clock-lab/
mkdir -p docs/car-engine
cp -R subjects/car-engine/site/. docs/car-engine/
mkdir -p docs/small-hours
cp -R subjects/small-hours/site/. docs/small-hours/
mkdir -p docs/by-ear
cp -R subjects/by-ear/site/. docs/by-ear/
mkdir -p docs/marble-run
cp -R subjects/marble-run/site/. docs/marble-run/
mkdir -p docs/pencil-steps
cp -R subjects/pencil-steps/site/. docs/pencil-steps/
mkdir -p docs/star-map
cp -R subjects/star-map/site/. docs/star-map/
mkdir -p docs/orbit
# Built from jsphyg/orbit-calculator with "python3 pack.py"; copy assets/ here to update.
cp -R subjects/orbit/. docs/orbit/
python3 subjects/macbeth/source/build.py
mkdir -p docs/macbeth
cp -R subjects/macbeth/dist/. docs/macbeth/
python3 subjects/shakespeare/publish.py docs/shakespeare
mkdir -p docs/vocabulary-myths
# Built with "sh subjects/vocabulary-myths/source/build.sh" (needs Node).
cp -R subjects/vocabulary-myths/site/. docs/vocabulary-myths/
cp build/site-index.html docs/index.html
touch docs/.nojekyll
echo "docs/ updated. Commit and push to publish."
