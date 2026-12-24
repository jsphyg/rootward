// Star Map astronomy: where everything is in the sky for one place and one moment.
// No drawing in here, so it can be tested on its own with Node.
//
// Ported from Astronomy.kt and Catalog.kt in Joe's Android app (jsphyg/star-map).
// Three frames are used:
//   J2000 equatorial: the catalogue positions, as unit vectors.
//   Horizontal: x = east, y = north, z = up.
//   Camera: x = screen right, y = screen up, z = into the screen (made in app.js).
// Vectors are [x, y, z]. Matrices are nine numbers, row by row.
(function (root) {
  const { PI, sin, cos, tan, asin, acos, atan2, sqrt, abs, hypot, log10 } = Math;
  const DEG = PI / 180, J2000 = 2451545, DELTA_T = 69, OBLIQUITY = 23.4392911 * DEG;

  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const len = a => hypot(a[0], a[1], a[2]);
  const unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const wrap = d => ((d % 360) + 360) % 360;
  /** Unit vector from right ascension and declination (or longitude and latitude), in degrees. */
  const fromAngles = (lon, lat) => [cos(lat * DEG) * cos(lon * DEG), cos(lat * DEG) * sin(lon * DEG), sin(lat * DEG)];
  const mul = (a, b) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]); return r; };
  const turn = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
  const flip = m => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
  // These rotate the axes by +angle, as astronomy books do.
  const r1 = a => [1, 0, 0, 0, cos(a), sin(a), 0, -sin(a), cos(a)];
  const r2 = a => [cos(a), 0, -sin(a), 0, 1, 0, sin(a), 0, cos(a)];
  const r3 = a => [cos(a), sin(a), 0, -sin(a), cos(a), 0, 0, 0, 1];

  /** Altitude above the horizon and compass direction (north through east), in degrees. */
  const altAz = v => ({ alt: asin(clamp(v[2], -1, 1)) / DEG, az: wrap(atan2(v[0], v[1]) / DEG) });
  const fromAltAz = (alt, az) => [sin(az * DEG) * cos(alt * DEG), cos(az * DEG) * cos(alt * DEG), sin(alt * DEG)];

  const julianDay = ms => ms / 86400000 + 2440587.5;
  const centuries = jd => (jd + DELTA_T / 86400 - J2000) / 36525;
  /** Local mean sidereal time in degrees: which part of the sky is due south. */
  const sidereal = (jd, lon) => { const t = (jd - J2000) / 36525; return wrap(280.46061837 + 360.98564736629 * (jd - J2000) + 0.000387933 * t * t + lon); };
  /** The slow wobble of the Earth's axis since the year 2000 (IAU 1976 precession). */
  function precession(t) {
    const s = DEG / 3600;
    const zeta = (2306.2181 * t + 0.30188 * t * t) * s, z = (2306.2181 * t + 1.09468 * t * t) * s, theta = (2004.3109 * t - 0.42665 * t * t) * s;
    return mul(mul(r3(-z), r2(theta)), r3(-zeta));
  }
  /** Turns catalogue directions into directions over your own horizon. */
  function toHorizon(jd, lat, lon) {
    const a = lat * DEG;
    return mul(mul([0, 1, 0, -sin(a), 0, cos(a), cos(a), 0, sin(a)], r3(sidereal(jd, lon) * DEG)), precession(centuries(jd)));
  }

  // Orbits: JPL's "Keplerian Elements for Approximate Positions of the Major Planets"
  // (E. M. Standish), good for 1800 to 2050. Each pair is a value and its change per century:
  // a, e, i, L, longitude of perihelion, longitude of node.
  const ORBITS = {
    Earth: [1.00000261, 0.00000562, 0.01671123, -0.00004392, -0.00001531, -0.01294668, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0, 0],
    Mercury: [0.38709927, 0.00000037, 0.20563593, 0.00001906, 7.00497902, -0.00594749, 252.25032350, 149472.67411175, 77.45779628, 0.16047689, 48.33076593, -0.12534081],
    Venus: [0.72333566, 0.00000390, 0.00677672, -0.00004107, 3.39467605, -0.00078890, 181.97909950, 58517.81538729, 131.60246718, 0.00268329, 76.67984255, -0.27769418],
    Mars: [1.52371034, 0.00001847, 0.09339410, 0.00007882, 1.84969142, -0.00813131, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891, -0.29257343],
    Jupiter: [5.20288700, -0.00011607, 0.04838624, -0.00013253, 1.30439695, -0.00183714, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909, 0.20469106],
    Saturn: [9.53667594, -0.00125060, 0.05386179, -0.00050991, 2.48599187, 0.00193609, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448, -0.28867794],
    Uranus: [19.18916464, -0.00196176, 0.04725744, -0.00004397, 0.77263783, -0.00242939, 313.23810451, 428.48202785, 170.95427630, 0.40805281, 74.01692503, 0.04240589],
    Neptune: [30.06992276, 0.00026291, 0.00859048, 0.00005105, 1.77004347, 0.00035372, -55.12002969, 218.45945325, 44.96476227, -0.32241464, 131.78422574, -0.00508664],
  };
  const COLORS = { Sun: [255, 230, 128], Moon: [242, 240, 230], Mercury: [201, 191, 179], Venus: [255, 244, 214], Mars: [255, 138, 92], Jupiter: [255, 226, 184], Saturn: [242, 216, 150], Uranus: [181, 232, 240], Neptune: [143, 168, 255] };

  /** Position around the Sun, in astronomical units, on the J2000 ecliptic. */
  function heliocentric(o, t) {
    const a = o[0] + o[1] * t, e = o[2] + o[3] * t, i = (o[4] + o[5] * t) * DEG, peri = o[8] + o[9] * t, node = (o[10] + o[11] * t) * DEG;
    const w = peri * DEG - node, m = (wrap(o[6] + o[7] * t - peri + 180) - 180) * DEG;
    let E = m + e * sin(m);
    for (let k = 0; k < 10; k++) { const d = (E - e * sin(E) - m) / (1 - e * cos(E)); E -= d; if (abs(d) < 1e-12) break; }
    const x = a * (cos(E) - e), y = a * sqrt(1 - e * e) * sin(E);
    const cw = cos(w), sw = sin(w), cn = cos(node), sn = sin(node), ci = cos(i), si = sin(i);
    return [(cw * cn - sw * sn * ci) * x + (-sw * cn - cw * sn * ci) * y, (cw * sn + sw * cn * ci) * x + (-sw * sn + cw * cn * ci) * y, sw * si * x + cw * si * y];
  }

  // How bright each planet looks, from its distances and how much of its lit side faces us.
  // Formulas: Mallama and Hilton (2018), shortened. i is the Sun-planet-Earth angle in degrees.
  const SATURN_POLE = fromAngles(40.589, 83.537);
  const BRIGHTNESS = {
    Mercury: i => -0.613 + i * (6.3280e-2 + i * (-1.6336e-3 + i * (3.3644e-5 + i * (-3.4265e-7 + i * (1.6893e-9 - i * 3.0334e-12))))),
    Venus: i => i < 163.7 ? -4.384 + i * (-1.044e-3 + i * (3.687e-4 + i * (-2.814e-6 + i * 8.938e-9))) : 236.05828 + i * (-2.81914 + i * 8.39034e-3),
    Mars: i => i <= 50 ? -1.601 + i * (0.02267 - i * 0.0001302) : -0.367 + i * (-0.02573 + i * 0.0003445),
    Jupiter: i => -9.395 + i * (-3.7e-4 + i * 6.16e-4),
    Saturn: (i, dir) => { const tilt = abs(dot(dir, SATURN_POLE)); return -8.914 - 1.825 * tilt + 0.026 * i - 0.378 * tilt * Math.exp(-2.25 * i); },
    Uranus: () => -7.15,
    Neptune: () => -7.0,
  };

  /** The Sun, planets and Moon at one moment. dir is a J2000 unit vector. */
  function bodies(jd) {
    const t = centuries(jd), earth = heliocentric(ORBITS.Earth, t), toEq = r1(-OBLIQUITY);
    const sun = unit(turn(toEq, earth.map(v => -v)));
    const list = [{ name: "Sun", kind: "sun", dir: sun, mag: -26.7, color: COLORS.Sun }];
    for (const name in BRIGHTNESS) {
      const h = heliocentric(ORBITS[name], t), g = add(h, earth, -1), r = len(h), d = len(g), dir = unit(turn(toEq, g));
      const i = acos(clamp(dot(h, g) / (r * d), -1, 1)) / DEG;
      list.push({ name, kind: "planet", dir, mag: BRIGHTNESS[name](i, dir) + 5 * log10(r * d), color: COLORS[name] });
    }
    list.push(moon(t, sun));
    return list;
  }

  /** The Astronomical Almanac's short formula for the Moon: good to about a third of a degree. */
  function moon(t, sun) {
    const s = a => sin(a * DEG), c = a => cos(a * DEG);
    const lon = 218.32 + 481267.881 * t + 6.29 * s(135 + 477198.87 * t) - 1.27 * s(259.3 - 413335.36 * t) + 0.66 * s(235.7 + 890534.22 * t) + 0.21 * s(269.9 + 954397.74 * t) - 0.19 * s(357.5 + 35999.05 * t) - 0.11 * s(186.5 + 966404.03 * t);
    const lat = 5.13 * s(93.3 + 483202.02 * t) + 0.28 * s(228.2 + 960400.89 * t) - 0.28 * s(318.3 + 6003.15 * t) - 0.17 * s(217.6 - 407332.21 * t);
    const parallax = 0.9508 + 0.0518 * c(135 + 477198.87 * t) + 0.0095 * c(259.3 - 413335.38 * t) + 0.0078 * c(235.7 + 890534.22 * t) + 0.0028 * c(269.9 + 954397.7 * t);
    // The formula uses today's axis. Undo the wobble so the Moon shares the stars' frame.
    const dir = unit(turn(flip(precession(t)), turn(r1(-(23.439291 - 0.0130042 * t) * DEG), fromAngles(lon, lat))));
    return { name: "Moon", kind: "moon", dir, mag: -12, color: COLORS.Moon, earthRadii: 1 / sin(parallax * DEG), lit: (1 - dot(dir, sun)) / 2, waxing: dot(cross(sun, dir), [0, -sin(OBLIQUITY), cos(OBLIQUITY)]) > 0 };
  }
  /** A body over your horizon. The Moon is near enough that standing on the surface shifts it. */
  function place(body, H) { const h = turn(H, body.dir); return body.earthRadii ? unit(add([h[0] * body.earthRadii, h[1] * body.earthRadii, h[2] * body.earthRadii], [0, 0, 1], -1)) : h; }

  function moonName(m) {
    if (m.lit < 0.01) return "New moon"; if (m.lit > 0.99) return "Full moon";
    if (abs(m.lit - 0.5) < 0.06) return m.waxing ? "First quarter" : "Last quarter";
    return (m.waxing ? "Waxing " : "Waning ") + (m.lit < 0.5 ? "crescent" : "gibbous");
  }

  // Star colour from its B-V index (blue-white stars are hotter than orange ones).
  const BV = [[-0.4, 160, 185, 255], [0, 205, 218, 255], [0.4, 246, 246, 255], [0.8, 255, 240, 220], [1.2, 255, 215, 170], [1.6, 255, 190, 130], [2, 255, 165, 100]];
  function starColor(bv) {
    const x = clamp(bv, -0.4, 2); let k = 0; while (k < BV.length - 2 && x > BV[k + 1][0]) k++;
    const a = BV[k], b = BV[k + 1], t = (x - a[0]) / (b[0] - a[0]);
    return [1, 2, 3].map(c => Math.trunc(a[c] + (b[c] - a[c]) * t));
  }

  /** stars.csv, brightest first: right ascension, declination, magnitude, B-V, name, Bayer letter, constellation. */
  function readStars(text) {
    return text.trim().split(/\r?\n/).slice(1).map(row => {
      const f = row.split(","), code = f[5] ? f[5] + " " + f[6] : "";
      return { v: fromAngles(+f[0], +f[1]), mag: +f[2], color: starColor(+f[3]), name: f[4], code, con: f[6], label: f[4] || code };
    });
  }
  /** constellations.json: [short name, name, label position, lines as lists of points]. */
  const readConstellations = rows => rows.map(([abbr, name, ra, dec, lines]) => ({
    abbr, name, v: fromAngles(ra, dec),
    segments: lines.flatMap(l => { const p = []; for (let i = 0; i < l.length; i += 2) p.push(fromAngles(l[i], l[i + 1])); return p.slice(1).map((q, i) => [p[i], q]); }),
  }));

  const POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"], WORDS = ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];
  const compass = az => POINTS[Math.floor(wrap(az + 22.5) / 45)], compassWord = az => WORDS[Math.floor(wrap(az + 22.5) / 45)];

  /**
   * How far a compass needle points from true north at a place, in degrees (east is plus).
   * World Magnetic Model 2025 (NOAA NCEI and the British Geological Survey, public domain), at sea level.
   */
  function declination(lat, lon, ms, wmm) {
    const N = 12, phi = clamp(lat, -89.99, 89.99) * DEG, lam = lon * DEG, years = 1970 + ms / 31556952000 - wmm.epoch;
    // Height above the ellipsoid is zero. Go from map latitude to latitude measured from the Earth's centre.
    const A = 6378.137, e2 = 0.00669437999014, rc = A / sqrt(1 - e2 * sin(phi) ** 2), p = rc * cos(phi), z = rc * (1 - e2) * sin(phi), r = hypot(p, z);
    const s = z / r, c = p / r, P = [], dP = [], at = (n, m) => n * (n + 1) / 2 + m;
    // Schmidt semi-normalised Legendre functions of sin(latitude), and their slope by latitude.
    P[0] = 1; dP[0] = 0;
    for (let n = 1; n <= N; n++) for (let m = 0; m <= n; m++) {
      const k = at(n, m);
      if (n === m) { const f = m === 1 ? 1 : sqrt((2 * n - 1) / (2 * n)), q = at(n - 1, n - 1); P[k] = f * c * P[q]; dP[k] = f * (c * dP[q] - s * P[q]); }
      else {
        const q = at(n - 1, m), d = sqrt(n * n - m * m), g = n - 2 >= m ? sqrt((n - 1) ** 2 - m * m) : 0, q2 = g ? at(n - 2, m) : 0;
        P[k] = ((2 * n - 1) * s * P[q] - (g ? g * P[q2] : 0)) / d;
        dP[k] = ((2 * n - 1) * (s * dP[q] + c * P[q]) - (g ? g * dP[q2] : 0)) / d;
      }
    }
    let X = 0, Y = 0, Z = 0;
    for (let n = 1; n <= N; n++) {
      const f = (6371.2 / r) ** (n + 2);
      for (let m = 0; m <= n; m++) {
        const k = at(n, m), g = wmm.g[k] + wmm.dg[k] * years, h = wmm.h[k] + wmm.dh[k] * years, cm = cos(m * lam), sm = sin(m * lam);
        X -= f * (g * cm + h * sm) * dP[k];
        Y += f * m * (g * sm - h * cm) * P[k] / c;
        Z -= f * (n + 1) * (g * cm + h * sm) * P[k];
      }
    }
    const psi = asin(s) - phi;
    return atan2(Y, X * cos(psi) - Z * sin(psi)) / DEG;
  }

  root.Sky = { DEG, dot, cross, add, unit, clamp, wrap, fromAngles, mul, turn, altAz, fromAltAz, julianDay, centuries, sidereal, precession, toHorizon, bodies, place, moonName, starColor, readStars, readConstellations, compass, compassWord, declination };
})(typeof module !== "undefined" ? module.exports : window);
