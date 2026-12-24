#!/usr/bin/env python3
"""Makes the Star Map's data files. You only need this to change the data.

  python3 tools/build-data.py <star-map checkout> <wmm-2025.json from npm geomagnetism>

Stars and constellations come from the Android app's own asset files, so both versions show the
same sky. Towns come from GeoNames through the Python package geonamescache.
"""
import csv, json, os, sys
import geonamescache

app, wmm = sys.argv[1:3]
site = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
rows = lambda name: [l.rstrip("\n").split("\t") for l in open(os.path.join(app, "app/src/main/assets", name), encoding="utf-8") if l.strip()]

stars = rows("stars.tsv")
assert not any("," in f or '"' in f for r in stars for f in r)
with open(f"{site}/stars.csv", "w", encoding="utf-8") as f:
    f.write("ra,dec,mag,bv,name,bayer,con\n" + "\n".join(",".join(r) for r in stars) + "\n")

cons = [[a, n, float(ra), float(dec), [[float(x) for x in p.split(",")] for p in lines.split(";")]] for a, n, ra, dec, lines in rows("constellations.tsv")]
with open(f"{site}/constellations.json", "w", encoding="utf-8") as f:
    f.write("[\n" + ",\n".join(json.dumps(c, ensure_ascii=False, separators=(",", ":")) for c in cons) + "\n]\n")

g = geonamescache.GeonamesCache(min_city_population=15000)
countries, cities, zones = g.get_countries(), list(g.get_cities().values()), {}
for c in cities:
    if c["timezone"] not in zones or c["population"] > zones[c["timezone"]]["population"]: zones[c["timezone"]] = c
keep = {c["geonameid"]: c for c in cities if c["population"] >= (40000 if c["countrycode"] == "US" else 500000)}
keep.update({c["geonameid"]: c for c in zones.values()})
with open(f"{site}/towns.csv", "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter="|", quoting=csv.QUOTE_NONE, escapechar="\\", lineterminator="\n")
    w.writerow(["town", "area", "lat", "lon", "zone"])  # zone: this is the biggest town in that time zone
    for c in sorted(keep.values(), key=lambda c: -c["population"]):
        area = c["admin1code"] if c["countrycode"] == "US" else countries[c["countrycode"]]["name"]
        w.writerow([c["name"], area, f'{c["latitude"]:.2f}', f'{c["longitude"]:.2f}', c["timezone"] if zones[c["timezone"]] is c else ""])

m = json.load(open(wmm))
with open(f"{site}/magnet.json", "w") as f:
    json.dump({"epoch": 2025.0, "g": m["main_field_coeff_g"], "h": m["main_field_coeff_h"], "dg": m["secular_var_coeff_g"], "dh": m["secular_var_coeff_h"]}, f, separators=(",", ":"))
print(len(stars), "stars,", len(cons), "constellations,", len(keep), "towns")
