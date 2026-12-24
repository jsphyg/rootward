#!/usr/bin/env python3
"""Works out true positions with Skyfield and NASA JPL's DE421 orbit file, for sky.test.js to compare with.

  python3 tests/make-reference.py > tests/reference.json      (needs skyfield and skyfield-data)
"""
import csv, json, os, random, warnings
warnings.filterwarnings("ignore")
from skyfield.api import Loader, Star, wgs84
from skyfield.magnitudelib import planetary_magnitude
from skyfield_data import get_skyfield_data_path

load = Loader(get_skyfield_data_path(), expire=False)
eph, ts = load("de421.bsp"), load.timescale(builtin=True)
here = os.path.dirname(os.path.abspath(__file__))
stars = list(csv.DictReader(open(os.path.join(here, "../site/stars.csv"), encoding="utf-8")))
bodies = {"Sun": "sun", "Moon": "moon", "Mercury": "mercury", "Venus": "venus", "Mars": "mars", "Jupiter": "jupiter barycenter",
          "Saturn": "saturn barycenter", "Uranus": "uranus barycenter", "Neptune": "neptune barycenter"}
places = [(34.0, -81.03), (40.71, -74.01), (51.51, -0.13), (-33.87, 151.21), (1.35, 103.82), (69.65, 18.96), (-54.8, -68.3)]
random.seed(4); out = []
for k in range(84):
    lat, lon = places[k % len(places)]
    ms = 1767225600000 + int(random.random() * 10 * 365.25 * 86400000)  # any moment from 2026 to 2035
    t = ts.from_datetime(__import__("datetime").datetime.fromtimestamp(ms / 1000, __import__("datetime").timezone.utc))
    me = eph["earth"] + wgs84.latlon(lat, lon)
    row = {"ms": ms, "lat": lat, "lon": lon, "bodies": {}, "stars": []}
    for name, key in bodies.items():
        a = me.at(t).observe(eph[key]).apparent(); alt, az, _ = a.altaz()
        mag = None
        if name not in ("Sun", "Moon"): mag = round(float(planetary_magnitude(eph["earth"].at(t).observe(eph[key]))), 3)
        row["bodies"][name] = [round(alt.degrees, 5), round(az.degrees, 5), mag]
        if name == "Moon": row["lit"] = round(float(a.fraction_illuminated(eph["sun"])), 4)
    for i in random.sample(range(len(stars)), 12) + [0, 2]:
        s = stars[i]
        alt, az, _ = me.at(t).observe(Star(ra_hours=float(s["ra"]) / 15, dec_degrees=float(s["dec"]))).apparent().altaz()
        row["stars"].append([i, round(alt.degrees, 5), round(az.degrees, 5)])
    out.append(row)
print(json.dumps(out, separators=(",", ":")).replace('},{"ms"', '},\n{"ms"'))
