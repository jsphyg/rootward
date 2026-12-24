// Checks the sky maths. Run from subjects/star-map:  node tests/sky.test.js
// Part 1 repeats the Android app's own six tests. Part 2 compares with NASA JPL's DE421 orbits
// (see make-reference.py): 84 random moments from 2026 to 2035, seen from seven places.
const fs = require("fs"), path = require("path"), { Sky: S } = require("../site/sky.js");
const file = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const stars = S.readStars(file("site/stars.csv")), cons = S.readConstellations(JSON.parse(file("site/constellations.json"))), wmm = JSON.parse(file("site/magnet.json"));
let bad = 0, n = 0; const ok = (name, pass, got = "") => { n++; if (!pass) bad++; console.log((pass ? "ok   " : "FAIL ") + name + "  " + got); };
const angle = (a, b) => Math.atan2(Math.hypot(...S.cross(a, b)), S.dot(a, b)) / S.DEG;
const jd = iso => S.julianDay(Date.parse(iso)), body = (iso, name) => S.bodies(jd(iso)).find(b => b.name === name);
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, got.toFixed(3) + " want " + want + " within " + tol);

ok("5,044 stars, brightest first", stars.length === 5044 && stars.every((s, i) => !i || s.mag >= stars[i - 1].mag), stars[0].name);
ok("88 constellations", cons.length === 88 && cons.every(c => c.segments.length && c.segments.flat(2).every(Number.isFinite)));
ok("every star is usable", stars.every(s => s.v.every(Number.isFinite) && Number.isFinite(s.mag) && s.color.every(Number.isFinite)));

{ const p = S.altAz(S.turn(S.toHorizon(jd("2026-09-30T21:00:00Z"), 37, -122), S.fromAngles(37.95, 89.26))); near("Polaris is as high as your latitude", p.alt, 37, 1); ok("Polaris is due north", p.az < 1.5 || p.az > 358.5, p.az.toFixed(2)); }
near("Sun at the start of 2000", angle(body("2000-01-01T12:00:00Z", "Sun").dir, S.fromAngles(281.3, -23)), 0, 0.3);
ok("full moon, 25 Jan 2024", body("2024-01-25T17:54:00Z", "Moon").lit > 0.98); ok("new moon, 11 Jan 2024", body("2024-01-11T11:57:00Z", "Moon").lit < 0.02);
near("Venus farthest from the Sun, June 2023", angle(body("2023-06-04T12:00:00Z", "Venus").dir, body("2023-06-04T12:00:00Z", "Sun").dir), 45.4, 0.5);
{ const t = "2025-01-16T02:00:00Z"; near("Mars, JPL Horizons", angle(body(t, "Mars").dir, S.fromAngles(118.73190, 25.18061)), 0, 0.05); near("Venus, JPL Horizons", angle(body(t, "Venus").dir, S.fromAngles(344.25183, -6.79709)), 0, 0.05); near("Moon, JPL Horizons", angle(body(t, "Moon").dir, S.fromAngles(145.24624, 17.11868)), 0, 0.5); }
{ const j = jd("2026-01-01T00:00:00Z"), h = S.wrap(101.29 - S.sidereal(j, 0)) / 15.04107, p = S.altAz(S.turn(S.toHorizon(j + h / 24, 40, 0), S.fromAngles(101.29, -16.72))); near("Sirius due south", p.az, 180, 1); near("  at the right height", p.alt, 33.28, 1); }

const worst = {}, sum = {}, mag = {}; let count = {}, litWorst = 0;
for (const r of JSON.parse(file("tests/reference.json"))) {
  const j = S.julianDay(r.ms), H = S.toHorizon(j, r.lat, r.lon), list = S.bodies(j);
  const note = (k, d) => { worst[k] = Math.max(worst[k] || 0, d); sum[k] = (sum[k] || 0) + d; count[k] = (count[k] || 0) + 1; };
  for (const b of list) { const [alt, az, m] = r.bodies[b.name]; note(b.name, angle(S.place(b, H), S.fromAltAz(alt, az))); if (m !== null && !(b.name === "Venus" && b.mag > -3.5)) mag[b.name] = Math.max(mag[b.name] || 0, Math.abs(m - b.mag)); }
  litWorst = Math.max(litWorst, Math.abs(r.lit - list.find(b => b.kind === "moon").lit));
  for (const [i, alt, az] of r.stars) note("stars", angle(S.turn(H, stars[i].v), S.fromAltAz(alt, az)));
}
// JPL says its short orbit formula can be off by up to about 0.17 deg for Jupiter and Saturn.
const LIMIT = { Moon: 0.5, stars: 0.02, Jupiter: 0.17, Saturn: 0.17 };
for (const k in worst) ok(k + " against JPL DE421", worst[k] < (LIMIT[k] || 0.06), `average ${(sum[k] / count[k]).toFixed(3)} deg, worst ${worst[k].toFixed(3)} deg of ${count[k]}`);
for (const k in mag) ok(k + " brightness", mag[k] < (k === "Mercury" ? 0.25 : 0.2), "worst " + mag[k].toFixed(2) + " magnitudes");
ok("how much of the Moon is lit", litWorst < 0.02, litWorst.toFixed(4));

// Compass correction against the npm package geomagnetism (same NOAA model), when it is given on the command line.
if (process.argv[2]) {
  const geo = require(path.resolve(process.argv[2])); let w = 0;
  for (let lat = -80; lat <= 80; lat += 10) for (let lon = -180; lon < 180; lon += 15) for (const y of ["2025-07-01", "2026-12-24", "2029-06-01"]) {
    const d = new Date(y), a = geo.model(d).point([lat, lon]), b = S.declination(lat, lon, +d, wmm); if (a.h > 6000) w = Math.max(w, Math.abs(S.wrap(a.decl - b + 180) - 180));
  }
  ok("compass correction, 1,200 places and dates", w < 0.05, "worst " + w.toFixed(4) + " deg");
}
near("compass correction, Columbia SC, December 2026", S.declination(34, -81.03, Date.parse("2026-12-24"), wmm), -7.9, 0.6);
console.log(bad ? bad + " of " + n + " FAILED" : "all " + n + " passed"); process.exit(bad ? 1 : 0);
