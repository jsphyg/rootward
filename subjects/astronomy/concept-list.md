# Astronomy: Concept List

Split from the Physics and Astronomy plan on 2026-12-22. Each concept lists its **direct** prerequisites only. No loops.

- `physics:<id>` means an existing page in the Physics subject. `calculus:<id>` means one in Calculus. They are reused, not rewritten.

**Status key:** ✅ written · ⬜ not started

## Astronomy

### Level 10: The sky and the solar system

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| angular-size | Angles in the sky (angular size) | calculus:trig-basics | ✅ |
| sky-motions | Day, year and the turning sky | angular-size | ✅ |
| seasons | The seasons | sky-motions | ✅ |
| moon-phases | Phases of the Moon | sky-motions | ✅ |
| eclipses | Eclipses | moon-phases | ✅ |
| tides | Tides | physics:gravitation, moon-phases | ✅ |
| planets | The planets and the solar system | physics:keplers-laws | ✅ |
| solar-system-formation | How the solar system formed | planets, physics:angular-momentum | ✅ |
| telescopes | Telescopes | physics:lenses, physics:em-spectrum | ✅ |
| astronomical-distances | Distances in space (AU, light-year, parsec) | physics:unit-conversion, physics:velocity | ✅ |
| parallax | Measuring distance by parallax | angular-size, astronomical-distances | ✅ |

### Level 11: Stars

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| brightness-distance | Brightness and the inverse-square law | physics:proportional-reasoning, astronomical-distances | ✅ |
| magnitudes | The magnitude scale | brightness-distance, calculus:logarithms | ✅ |
| stellar-spectra | What starlight tells us (temperature and makeup) | physics:spectra, physics:blackbody-radiation | ✅ |
| redshift | Redshift and blueshift | physics:doppler-effect, physics:spectra | ✅ |
| binary-stars | Weighing stars with binary orbits | physics:keplers-laws, redshift | ✅ |
| hr-diagram | The Hertzsprung–Russell diagram | magnitudes, stellar-spectra | ✅ |
| the-sun | The Sun: how a star shines | physics:fusion-fission, physics:blackbody-radiation | ✅ |
| star-formation | How stars form | hr-diagram, the-sun | ✅ |
| stellar-evolution | The life of a star | star-formation | ✅ |
| stellar-remnants | White dwarfs, neutron stars and supernovae | stellar-evolution, physics:escape-velocity | ✅ |
| black-holes | Black holes | stellar-remnants, physics:general-relativity | ✅ |
| exoplanets | Planets around other stars | redshift, planets | ✅ |

### Level 12: Galaxies and the universe

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| milky-way | The Milky Way | stellar-evolution, physics:orbits | ✅ |
| dark-matter | Dark matter | milky-way | ✅ |
| galaxies | Other galaxies | milky-way | ✅ |
| hubble-law | The expanding universe (Hubble's law) | galaxies, redshift | ✅ |
| big-bang | The Big Bang | hubble-law | ✅ |
| cmb | The cosmic microwave background | big-bang | ✅ |
| dark-energy | Dark energy | big-bang | ✅ |
