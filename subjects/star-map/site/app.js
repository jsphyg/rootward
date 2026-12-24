// Star Map: drawing, touch, phone sensors, search and settings.
// The sky maths is in sky.js. The drawing follows SkyView.kt in the Android app (jsphyg/star-map).
{
const S = window.Sky, { DEG, clamp, wrap, dot, turn } = S;
const $ = id => document.getElementById(id), cv = $("sky"), ctx = cv.getContext("2d"), root = document.documentElement;
const { PI, abs, min, max, hypot, atan2, tan, sin, cos } = Math;

/* ---------- what is remembered in this browser ---------- */
const KEY = "atlas-star-map", saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const set = { red: false, lines: true, names: true, ground: true, lens: false, place: null, ...saved };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(set)); } catch { /* private window: settings last until it closes */ } };

/* ---------- state ---------- */
let stars = [], cons = [], towns = [], wmm = null, conName = {};
let W = 0, H = 0, dpr = 1, fov = 70, az = 180, alt = 30;             // the view when you look around by hand
let right = [1, 0, 0], up = [0, 0, 1], ahead = [0, 1, 0];            // which way the screen faces, over the horizon
let place = { lat: 40, lon: 0, name: "", guess: true }, decl = 0;
let bodies = [], bodiesAt = 0, over = null, chosen = null;           // chosen: {type: "star" | "body" | "con", i or name}
let seenStars = [], seenBodies = {}, seenCons = [], reserved = [];
const maxFov = () => set.lens ? 100 : 160;

/* ---------- colours ---------- */
// Night vision turns every colour into red of the same brightness, a little stronger so faint lines still show.
const ink = (r, g, b, a = 1) => set.red ? `rgba(${min(255, (0.299 * r + 0.587 * g + 0.114 * b) * 1.25) | 0},0,0,${a})` : `rgba(${r},${g},${b},${a})`;
const FONT = 'Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';

function skyColor(sunAlt) {
  const night = [3, 5, 12], dusk = [28, 40, 74], day = [48, 92, 150];
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * clamp(t, 0, 1)));
  const c = sunAlt < -4 ? mix(night, dusk, (sunAlt + 18) / 14) : mix(dusk, day, (sunAlt + 4) / 10);
  return set.red ? `rgb(${(0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) * 0.5 | 0},0,0)` : `rgb(${c})`;
}

/* ---------- flattening the sky onto the screen ---------- */
let focal = 1, cx = 0, cy = 0;
const setFocal = () => { cx = W / 2; cy = H / 2; focal = set.lens ? W / 2 / tan(fov * DEG / 2) : W / 2 / (2 * tan(fov * DEG / 4)); };
/** Camera direction to screen point, or null when it is behind you. */
function project(v) {
  if (v[2] < (set.lens ? 0.05 : -0.6)) return null;
  const k = set.lens ? 1 / v[2] : 2 / (1 + v[2]);
  return [cx + focal * v[0] * k, cy - focal * v[1] * k];
}
const onScreen = (p, m = 0) => p && p[0] > -m && p[0] < W + m && p[1] > -m && p[1] < H + m;
const faintest = () => min(5 + (90 - fov) / 60, 6.5), faintestLabel = () => 1.5 + (90 - fov) / 30;
const starSize = mag => max(0.7, (0.5 + 0.55 * (faintest() - mag)) * clamp((60 / fov) ** 0.3, 0.8, 2));

function handCamera() {
  const a = az * DEG;
  ahead = S.fromAltAz(alt, az); right = [cos(a), -sin(a), 0]; up = S.cross(right, ahead);
}
const camera = () => [...right, ...up, ...ahead];
const nowHorizon = () => S.toHorizon(S.julianDay(Date.now()), place.lat, place.lon);
const findBody = name => bodies.find(b => b.name === name);
/** Direction of anything you can choose, over the horizon. */
function where(c, O = over) {
  if (c.type === "star") return turn(O, stars[c.i].v);
  if (c.type === "con") return turn(O, cons[c.i].v);
  const b = findBody(c.name); return b && S.place(b, O);
}
const nameOf = c => c.type === "star" ? stars[c.i].label || "Unnamed star" : c.type === "con" ? cons[c.i].name : c.name;

/* ---------- drawing ---------- */
let queued = false;
const redraw = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
const circle = (x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); };
let labels = [];

function draw() {
  if (!W || !stars.length) return;
  const now = Date.now(), jd = S.julianDay(now);
  if (abs(now - bodiesAt) > 1000) { bodies = S.bodies(jd); bodiesAt = now; }
  over = S.toHorizon(jd, place.lat, place.lon);
  if (!pointing) handCamera();
  setFocal(); labels = [];
  const cam = camera(), full = S.mul(cam, over);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = 1;
  ctx.fillStyle = skyColor(S.altAz(turn(over, findBody("Sun").dir)).alt); ctx.fillRect(0, 0, W, H);
  drawConstellations(full); drawStars(full); drawBodies(cam); drawGround(); drawCompass(cam); drawLabels(); drawChosen(cam);
}

function drawConstellations(full) {
  const picked = chosen?.type === "con" ? chosen.i : -1; seenCons = [];
  if (set.lines || picked >= 0) for (const strong of [false, true]) {
    ctx.beginPath();
    cons.forEach((c, i) => {
      if (strong ? i !== picked : !set.lines || i === picked) return;
      for (const [a, b] of c.segments) { const p = project(turn(full, a)), q = p && project(turn(full, b)); if (q) { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } }
    });
    ctx.strokeStyle = strong ? ink(150, 185, 255, 0.9) : ink(79, 127, 217, 0.5); ctx.lineWidth = strong ? 2 : 1.2; ctx.stroke();
  }
  if (!set.lines && !set.names) return;
  cons.forEach((c, i) => {
    const p = project(turn(full, c.v)); if (!onScreen(p)) return;
    if (set.names && (!set.ground || turn(over, c.v)[2] > 0)) labels.push({ text: c.name, x: p[0], y: p[1], font: "13px " + FONT, color: ink(125, 155, 215, 0.85), center: true, rank: 5 });
    seenCons.push([i, p[0], p[1]]);
  });
}

function drawStars(full) {
  const limit = faintest(), named = faintestLabel(); seenStars = [];
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i]; if (s.mag > limit) break;                    // brightest first, so the rest are fainter still
    const p = project(turn(full, s.v)); if (!onScreen(p, 10)) continue;
    const r = starSize(s.mag);
    ctx.fillStyle = ink(...s.color);
    if (s.mag < 1) { ctx.globalAlpha = 0.18; circle(p[0], p[1], r * 2.6); ctx.fill(); }
    ctx.globalAlpha = clamp((limit - s.mag + 0.3) / 1.3, 0.35, 1); circle(p[0], p[1], r); ctx.fill();
    if (s.mag < named && s.name && (!set.ground || dot([over[6], over[7], over[8]], s.v) > 0)) labels.push({ text: s.name, x: p[0] + r + 4, y: p[1] + 4, font: "13px " + FONT, color: ink(184, 196, 217), rank: s.mag });
    seenStars.push([i, p[0], p[1]]);
  }
  ctx.globalAlpha = 1;
}

function drawBodies(cam) {
  seenBodies = {}; const sun = S.place(findBody("Sun"), over);
  for (const b of bodies) {
    if (b.kind === "planet" && b.mag > max(6.5, faintest())) if (fov > 25 && !(chosen?.name === b.name)) continue; // Neptune, unless you look closely
    const h = S.place(b, over), v = turn(cam, h), p = project(v); if (!onScreen(p, 60)) continue;
    let r;
    if (b.kind === "sun") {
      r = max(focal * 0.267 * DEG, 10); ctx.fillStyle = ink(...b.color, 0.2); circle(p[0], p[1], r * 3); ctx.fill();
      ctx.fillStyle = ink(...b.color); circle(p[0], p[1], r); ctx.fill();
    } else if (b.kind === "moon") { r = max(focal * 0.259 * DEG, 9); drawMoon(b, v, turn(cam, sun), p, r); }
    else { r = max(starSize(b.mag), 2.5); ctx.fillStyle = ink(...b.color); circle(p[0], p[1], r); ctx.fill(); }
    if (!set.ground || h[2] > 0) labels.push({ text: b.name, x: p[0] + r + 5, y: p[1] - r - 2, font: "600 14px " + FONT, color: ink(255, 217, 138), rank: b.mag - 100 });
    seenBodies[b.name] = [p[0], p[1], r];
  }
}

function drawMoon(moon, v, sun, p, r) {
  // Turn the lit edge toward the Sun as it appears on the screen.
  const q = project(S.unit(S.add(v, S.add(sun, v, -1), 0.02))), angle = q ? atan2(q[1] - p[1], q[0] - p[0]) : 0;
  ctx.fillStyle = ink(43, 43, 51); circle(p[0], p[1], r); ctx.fill();
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(angle); ctx.beginPath(); ctx.arc(0, 0, r, -PI / 2, PI / 2);
  for (let k = 0; k <= 24; k++) { const t = PI / 2 - PI * k / 24; ctx.lineTo((1 - 2 * moon.lit) * r * cos(t), r * sin(t)); }
  ctx.closePath(); ctx.fillStyle = ink(...moon.color); ctx.fill(); ctx.restore();
}

function drawGround() {
  // n is straight up, as the camera sees it. In the lens view the horizon is a straight line. In the
  // true-shapes view it is a circle: the ground is outside it when you look up, inside when you look down.
  const nx = right[2], ny = up[2], nz = ahead[2], fill = ink(16, 26, 16, set.red ? 0.96 : 0.91), edge = ink(63, 122, 74);
  ctx.lineWidth = 1.5; ctx.strokeStyle = edge; ctx.fillStyle = fill;
  const ux = x => (x - cx) / focal, uy = y => (cy - y) / focal;
  if (set.lens) return halfGround((x, y) => nx * ux(x) + ny * uy(y) + nz);
  if (abs(nz) < 1e-6) return halfGround((x, y) => nx * ux(x) + ny * uy(y));
  const a = 2 * nx / nz, b = 2 * ny / nz, R = 2 / abs(nz);
  if (R * focal < 20 * hypot(W, H)) {
    const x = cx + focal * a, y = cy - focal * b;
    if (set.ground) { ctx.beginPath(); if (nz > 0) ctx.rect(0, 0, W, H); ctx.moveTo(x + R * focal, y); ctx.arc(x, y, R * focal, 0, 2 * PI); ctx.fill(nz > 0 ? "evenodd" : "nonzero"); }
    circle(x, y, R * focal); ctx.stroke(); return;
  }
  // The circle is far bigger than the screen here, so its edge is as good as straight.
  const d = hypot(a, b), i = a / d, j = b / d, sign = nz > 0 ? 1 : -1;
  halfGround((x, y) => sign * ((ux(x) - a + i * R) * i + (uy(y) - b + j * R) * j));
}
/** Fills the part of the screen where g is below zero, and draws the edge. */
function halfGround(g) {
  const c = [[0, 0], [W, 0], [W, H], [0, H]], poly = [], cut = [];
  for (let k = 0; k < 4; k++) {
    const a = c[k], b = c[(k + 1) % 4], ga = g(...a), gb = g(...b);
    if (ga < 0) poly.push(a);
    if ((ga < 0) !== (gb < 0)) { const t = ga / (ga - gb), p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; poly.push(p); cut.push(p); }
  }
  const trace = l => { ctx.beginPath(); l.forEach((p, k) => k ? ctx.lineTo(...p) : ctx.moveTo(...p)); };
  if (set.ground && poly.length) { trace(poly); ctx.closePath(); ctx.fill(); }
  if (cut.length === 2) { trace(cut); ctx.stroke(); }
}

function drawCompass(cam) {
  ["N", "NE", "E", "SE", "S", "SW", "W", "NW"].forEach((t, i) => {
    const p = project(turn(cam, S.fromAltAz(0, i * 45))); if (!onScreen(p, 20)) return;
    labels.push({ text: t, x: p[0], y: p[1] - 6, font: (i % 2 ? "600 13px " : "700 17px ") + FONT, color: i ? ink(143, 209, 158) : ink(255, 123, 107), center: true, rank: -200 });
  });
}

/** Labels go down in order of importance, and any that would overlap an earlier one is left out. */
function drawLabels() {
  const taken = [...reserved]; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
  for (const l of labels.sort((a, b) => a.rank - b.rank)) {
    ctx.font = l.font; const w = ctx.measureText(l.text).width, x = l.center ? l.x - w / 2 : l.x, box = [x - 3, l.y - (l.rank === -200 ? 15 : 12), x + w + 3, l.y + 4];
    if (taken.some(t => t[0] < box[2] && box[0] < t[2] && t[1] < box[3] && box[1] < t[3])) continue;
    taken.push(box); ctx.fillStyle = l.color; ctx.fillText(l.text, x, l.y);
  }
}

function drawChosen(cam) {
  if (!chosen) return; const h = where(chosen); if (!h) return;
  const v = turn(cam, h), p = project(v), red = ink(255, 107, 90);
  if (pointing) { ctx.strokeStyle = ink(244, 231, 184, 0.75); ctx.lineWidth = 1.5; ctx.beginPath(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.moveTo(cx + a * 6, cy + b * 6); ctx.lineTo(cx + a * 16, cy + b * 16); } ctx.stroke(); }
  ctx.lineWidth = 2; ctx.strokeStyle = ctx.fillStyle = red;
  if (onScreen(p)) { if (chosen.type !== "con") { circle(p[0], p[1], max(14, (seenBodies[chosen.name]?.[2] || 0) + 8)); ctx.stroke(); } return; }
  // Off the screen: an arrow at the edge shows the shortest way there.
  let dx = v[0], dy = -v[1]; if (hypot(dx, dy) < 1e-6) { dx = 0; dy = 1; }
  const a = atan2(dy, dx), lo = edges.top + 30, hi = H - edges.foot - 30, mid = (lo + hi) / 2;
  const t = min((W / 2 - 34) / max(abs(cos(a)), 1e-6), max(40, (hi - lo) / 2) / max(abs(sin(a)), 1e-6)), x = cx + cos(a) * t, y = mid + sin(a) * t;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-10, 10); ctx.lineTo(-10, -10); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.font = "600 14px " + FONT; const text = nameOf(chosen), w = ctx.measureText(text).width;
  ctx.fillText(text, clamp(x - cos(a) * (24 + w / 2) - w / 2, 8, max(8, W - w - 8)), y - sin(a) * 32 + 5);
}

/* ---------- the card about whatever you chose ---------- */
const seeing = mag => mag < 2 ? "Easy to see" : mag < 3.5 ? "Dim from a city" : mag < 6.1 ? "Needs a dark sky" : "Needs binoculars";
function describe(c) {
  const p = S.altAz(where(c, nowHorizon())), fine = [], degrees = Math.round(abs(p.alt));
  let what;
  if (c.type === "star") { const s = stars[c.i], home = conName[s.con]; what = `Star${home ? " in " + home : ""}. ${seeing(s.mag)}.`; if (s.code && s.name) fine.push(s.code); fine.push("Magnitude " + s.mag.toFixed(2)); }
  else if (c.type === "con") what = "Constellation";
  else { const b = findBody(c.name); what = b.kind === "sun" ? "Our own star." : b.kind === "moon" ? `${S.moonName(b)}, ${Math.round(b.lit * 100)}% lit.` : `Planet. ${seeing(b.mag)}.`; if (b.kind === "planet") fine.push("Magnitude " + b.mag.toFixed(1)); }
  fine.push(`Altitude ${p.alt.toFixed(1)}°`, `Azimuth ${p.az.toFixed(1)}°`);
  const look = p.alt < 0 ? "Below the horizon right now." : p.alt > 80 ? "Look almost straight up." : `Look ${S.compassWord(p.az)}, ${degrees}° up.`;
  return { what, look, fine: fine.join(" · "), up: p.alt >= 0 };
}
function choose(c) { chosen = c; if (c) { hush(); $("live").textContent = nameOf(c); } showCard(); layout(); redraw(); }
function showCard() {
  $("card").hidden = !chosen; if (!chosen) return;
  const d = describe(chosen), put = (id, t) => { const e = typeof id === "string" ? $(id) : id; if (e.textContent !== t) e.textContent = t; };
  put($("card").querySelector("h2"), nameOf(chosen)); put("what", d.what); put("look", pointing ? d.look + (d.up ? " Follow the arrow." : "") : d.look); put("fine", d.fine);
  $("sun").hidden = chosen.name !== "Sun"; $("centre").hidden = !!pointing; $("lineup").hidden = !pointing || chosen.name === "Sun" || !d.up;
}
$("card").querySelector(".ic").onclick = () => choose(null);
$("centre").onclick = () => goTo(chosen);

const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches; let glide = 0;
/** Turns the view to face something. */
function goTo(c) {
  const to = S.altAz(where(c, nowHorizon())), from = { az, alt }, step = wrap(to.az - az + 180) - 180, id = ++glide, t0 = performance.now(); to.alt = clamp(to.alt, -89.9, 89.9);
  const run = t => { if (id !== glide) return; const k = calm ? 1 : clamp((t - t0) / 450, 0, 1), e = k * k * (3 - 2 * k); az = wrap(from.az + step * e); alt = from.alt + (to.alt - from.alt) * e; redraw(); if (k < 1) requestAnimationFrame(run); };
  run(calm ? t0 : performance.now());
}

/* ---------- messages: part of the page, so they turn red at night too ---------- */
let hushTimer;
function say(text, action, act) {
  const m = $("msg"), b = m.querySelector("button"); m.querySelector("span").textContent = text; b.hidden = !action; b.textContent = action || ""; b.onclick = () => { hush(); act?.(); };
  m.hidden = false; layout(); clearTimeout(hushTimer); hushTimer = setTimeout(hush, 9000);
}
function hush() { clearTimeout(hushTimer); if (!$("msg").hidden) { $("msg").hidden = true; layout(); redraw(); } }

/* ---------- touch, mouse and keys ---------- */
const fingers = new Map(); let moved = 0, multi = false, pinch = 0;
const zoomBy = k => { fov = clamp(fov / k, 2, maxFov()); redraw(); };
const spread = () => { const [a, b] = [...fingers.values()]; return hypot(a.x - b.x, a.y - b.y); };
function pan(dx, dy) { const d = 1 / (focal * DEG); glide++; az = wrap(az - dx * d / max(cos(alt * DEG), 0.2)); alt = clamp(alt + dy * d, -89.9, 89.9); redraw(); }
cv.addEventListener("pointerdown", e => { if (e.button) return; cv.setPointerCapture?.(e.pointerId); if (!fingers.size) { moved = 0; multi = false; } fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (fingers.size === 2) { multi = true; pinch = spread(); } });
cv.addEventListener("pointermove", e => {
  const f = fingers.get(e.pointerId); if (!f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y;
  if (fingers.size === 2) { f.x = e.clientX; f.y = e.clientY; const now = spread(); if (pinch > 0 && now > 0) zoomBy(now / pinch); pinch = now; return; }
  if (fingers.size > 2 || multi) return;                             // wait until every finger has lifted
  if (!moved && hypot(dx, dy) < 8) return;                           // still a tap
  moved = 1; f.x = e.clientX; f.y = e.clientY;
  if (pointing) stopPointing("You're looking around by hand now.");
  pan(dx, dy);
});
const lift = e => {
  if (!fingers.delete(e.pointerId)) return;
  if (e.type === "pointerup" && !fingers.size && !moved && !multi) { const r = cv.getBoundingClientRect(); choose(hit(e.clientX - r.left, e.clientY - r.top)); }
  if (fingers.size === 2) pinch = spread();
};
cv.addEventListener("pointerup", lift); cv.addEventListener("pointercancel", lift);
cv.addEventListener("wheel", e => { e.preventDefault(); zoomBy(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016))); }, { passive: false });
cv.addEventListener("keydown", e => {
  const d = 60, go = { ArrowLeft: [d, 0], ArrowRight: [-d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }[e.key];
  if (go) { if (pointing) stopPointing(); pan(...go); } else if (e.key === "+" || e.key === "=") zoomBy(1.3); else if (e.key === "-") zoomBy(1 / 1.3); else if (e.key === "Escape") choose(null); else return;
  e.preventDefault();
});
$("in").onclick = () => zoomBy(1.5); $("out").onclick = () => zoomBy(1 / 1.5);

function hit(x, y) {
  let best = null, near = 28;
  for (const n in seenBodies) { const [a, b, r] = seenBodies[n], d = hypot(x - a, y - b) - r; if (d < near) { near = d; best = { type: "body", name: n }; } }
  // A tap near a bright star means that star, even when a faint one is slightly closer.
  let score = near + 3; for (const [i, a, b] of seenStars) { const d = hypot(x - a, y - b), k = d + 3 * max(0, stars[i].mag); if (d < 28 && k < score) { score = k; best = { type: "star", i }; } }
  if (!best) { near = 48; for (const [i, a, b] of seenCons) { const d = hypot(x - a, y - b); if (d < near) { near = d; best = { type: "con", i }; } } }
  return best;
}

/* ---------- pointing the phone at the sky ---------- */
// The browser gives three angles. Together they say how the phone is turned, compared with the ground and
// (when it shares the compass) magnetic north. "shift" is added to every compass direction: it corrects
// magnetic north to true north, plus any lining up by hand.
let pointing = null, wake = null;
const canPoint = () => "DeviceOrientationEvent" in window && (navigator.maxTouchPoints > 0 || window.matchMedia?.("(any-pointer: coarse)").matches);
function attitude(e) {                                               // the W3C's matrix: phone directions to east, north, up
  const a = e.alpha * DEG, b = e.beta * DEG, g = e.gamma * DEG, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cg = cos(g), sg = sin(g);
  return [ca * cg - sa * sb * sg, -cb * sa, cg * sa * sb + ca * sg, cg * sa + ca * sb * sg, ca * cb, sa * sg - ca * cg * sb, -cb * sg, sb, cb * cg];
}
/** Phone matrix to screen axes. The camera looks out of the back of the phone, however the screen is rotated. */
function axes(m, shift, screenAngle) {
  const t = screenAngle * DEG, c = cos(shift * DEG), s = sin(shift * DEG), north = v => [c * v[0] + s * v[1], -s * v[0] + c * v[1], v[2]];
  const f = S.unit([-m[2], -m[5], -m[8]]), u = [0, 3, 6].map(k => sin(t) * m[k] + cos(t) * m[k + 1]), r = S.unit(S.cross(f, u));
  return { ahead: north(f), right: north(r), up: north(S.cross(r, f)) };
}
const screenAngle = () => window.screen?.orientation?.angle ?? window.orientation ?? 0;

async function startPointing() {
  const p = { m: null, kind: null, shift: 0, nudge: 0, spare: null, t0: Date.now() };
  try {
    if (window.askMotion) await window.askMotion();                  // only in the private preview
    if (window.DeviceOrientationEvent.requestPermission && await window.DeviceOrientationEvent.requestPermission(true) !== "granted") throw 0; // iPhone
  } catch { say("Your browser didn't allow the motion sensors. You can still drag to look around."); return; }
  pointing = p; $("point").textContent = "Stop pointing"; $("point").classList.remove("main"); glide++;
  handCamera();
  addEventListener("deviceorientationabsolute", onTurn); addEventListener("deviceorientation", onTurn);
  setTimeout(() => {
    if (pointing !== p || p.kind) return;
    if (!p.spare) return stopPointing("This browser isn't sharing the phone's sensors. Drag to look around instead.");
    p.kind = "loose"; p.shift = az - S.altAz(axes(p.spare, 0, screenAngle()).ahead).az;    // no compass: start from the way you were looking
    say("No compass here, so the sky may be turned. Tap something you recognize, aim at the real one, then tap Line up."); showCard();
  }, 1800);
  stayAwake(); showCard(); layout(); redraw();
  if (place.guess) say("For the best match, set your place first.", "Set place", openPlace); else say("Hold your phone up to the sky. If it looks turned, move the phone in a figure 8.");
}
function stopPointing(text) {
  removeEventListener("deviceorientationabsolute", onTurn); removeEventListener("deviceorientation", onTurn);
  if (pointing) { const v = S.altAz(ahead); az = v.az; alt = clamp(v.alt, -89.9, 89.9); }
  pointing = null; $("point").textContent = "Point at the sky"; $("point").classList.add("main"); wake?.release?.().catch(() => {}); wake = null;
  if (text) say(text); showCard(); layout(); redraw();
}
function onTurn(e) {
  const p = pointing; if (!p || e.alpha == null || e.beta == null || e.gamma == null) return;
  const m = attitude(e), iphone = Number.isFinite(e.webkitCompassHeading) && e.webkitCompassHeading >= 0, compass = e.type === "deviceorientationabsolute" || e.absolute === true || iphone;
  if (!compass) { p.spare = m; if (p.kind !== "loose") return; }
  else if (p.kind !== "compass") { p.kind = "compass"; p.m = null; p.nudge = 0; p.off = undefined; }
  // Smooth out the jitter by moving a fifth of the way each time, as the Android app does.
  p.m = p.m ? p.m.map((v, i) => v + 0.2 * (m[i] - v)) : m;
  if (compass) {
    if (iphone && (p.off === undefined || abs(e.beta) < 65)) {       // iPhones give the heading of the phone's top edge separately
      const top = S.altAz(S.unit([m[1], m[4], 0])).az, d = wrap(e.webkitCompassHeading - top + 180) - 180; p.off = p.off === undefined ? d : p.off + 0.1 * (wrap(d - p.off + 180) - 180);
    }
    p.shift = decl + (p.off || 0) + p.nudge;
  }
  ({ ahead, right, up } = axes(p.m, p.shift, screenAngle())); redraw();
}
$("point").onclick = () => pointing ? stopPointing() : startPointing();
$("lineup").onclick = () => {
  const p = pointing; if (!p || !chosen || !p.kind) return;
  const target = S.altAz(where(chosen, nowHorizon())), aim = S.altAz(ahead), d = wrap(target.az - aim.az + 180) - 180;
  if (target.alt > 75 || abs(aim.alt) > 75) return say("That's too near straight up to line up with. Pick something lower.");
  const move = k => { if (p.kind === "loose") p.shift += k; else p.nudge += k; ({ ahead, right, up } = axes(p.m, p.shift + (p.kind === "loose" ? 0 : k), screenAngle())); redraw(); };
  move(d); say(`Lined up with ${nameOf(chosen)}. The sky turned ${Math.round(abs(d))}°.`, "Undo", () => { if (pointing === p) move(-d); });
};
async function stayAwake() { try { const w = await navigator.wakeLock?.request("screen"); if (pointing) wake = w; else w?.release(); } catch { /* the screen may dim, nothing else changes */ } }
document.addEventListener("visibilitychange", () => { if (!document.hidden) { if (pointing) stayAwake(); redraw(); } });

/* ---------- where you are ---------- */
// Browsers still use a few old names for time zones.
const OLD = { "Asia/Calcutta": "Asia/Kolkata", "Asia/Saigon": "Asia/Ho_Chi_Minh", "Asia/Katmandu": "Asia/Kathmandu", "Asia/Rangoon": "Asia/Yangon", "America/Buenos_Aires": "America/Argentina/Buenos_Aires", "America/Indianapolis": "America/Indiana/Indianapolis", "America/Louisville": "America/Kentucky/Louisville", "Europe/Kiev": "Europe/Kyiv", "Atlantic/Faeroe": "Atlantic/Faroe", "America/Godthab": "America/Nuuk", "Pacific/Truk": "Pacific/Chuuk", "Pacific/Ponape": "Pacific/Pohnpei" };
function guessPlace() {
  let z = ""; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* very old browser */ }
  const t = towns.find(t => t.zone && (t.zone === z || t.zone === OLD[z] || OLD[t.zone] === z));
  return t ? { lat: t.lat, lon: t.lon, name: t.town, guess: true } : { lat: 40, lon: -new Date().getTimezoneOffset() / 4, name: "your time zone", guess: true };
}
const degrees = p => `${abs(p.lat).toFixed(2)}° ${p.lat < 0 ? "S" : "N"}, ${abs(p.lon).toFixed(2)}° ${p.lon < 0 ? "W" : "E"}`;
const cleanPlace = p => p && Number.isFinite(p.lat) && Number.isFinite(p.lon) && abs(p.lat) <= 90 && abs(p.lon) <= 180 ? { lat: p.lat, lon: p.lon, name: String(p.name || degrees(p)), guess: false } : null;
function usePlace(p, keep) {
  place = p; decl = S.declination(p.lat, p.lon, Date.now(), wmm);
  if (keep) { set.place = { lat: p.lat, lon: p.lon, name: p.name }; save(); }
  const w = $("where"), u = document.createElement("u"); u.textContent = p.guess ? "Set your place" : "Change";
  w.replaceChildren(p.guess ? `Sky over ${p.name}, a guess from your clock. ` : `Sky over ${p.name}. `, u); showCard(); layout(); redraw();
}
function nearestTown(lat, lon) {
  let best = null, d0 = 1; const v = S.fromAngles(lon, lat);
  for (const t of towns) { const d = Math.acos(clamp(dot(v, S.fromAngles(t.lon, t.lat)), -1, 1)) / DEG; if (d < d0) { d0 = d; best = t; } }
  return best;                                                       // null when nothing is within about 70 miles
}
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const rank = (key, q) => key.startsWith(q) ? 0 : key.includes(" " + q) || key.includes("(" + q) ? 1 : 2;
function rows(list, items, none) {
  list.replaceChildren(...(items.length ? items.map(([text, small, act]) => {
    const li = document.createElement("li"), b = document.createElement("button"); b.append(text); if (small) { const s = document.createElement("small"); s.textContent = small; b.append(s); } b.onclick = act; li.append(b); return li;
  }) : [Object.assign(document.createElement("li"), { innerHTML: "<p></p>" })])); if (!items.length) list.querySelector("p").textContent = none; list.scrollTop = 0;
}
function listTowns() {
  const raw = $("tq").value.trim(), q = plain(raw), pick = p => () => { usePlace({ ...p, guess: false }, true); $("dplace").close(); };
  const c = raw.match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);
  if (c) { const p = cleanPlace({ lat: +c[1], lon: +c[2] }); return rows($("towns"), p ? [[p.name, "Use this", pick(p)]] : [], "Latitude goes from -90 to 90 and longitude from -180 to 180."); }
  const found = q ? towns.filter(t => t.key.includes(q)).map(t => [rank(t.key, q), t]).sort((a, b) => a[0] - b[0]).map(x => x[1]) : towns.filter(t => abs(wrap(t.lon - place.lon + 180) - 180) < 15 && abs(t.lat - place.lat) < 25);
  rows($("towns"), found.slice(0, 40).map(t => [t.town, t.area, pick({ lat: t.lat, lon: t.lon, name: t.town })]), "No town by that name here. Try a bigger one nearby, or type latitude and longitude, like 34.0, -81.0.");
}
const NOTE = $("pnote").textContent;
function openPlace() { $("tq").value = ""; $("pnote").textContent = NOTE; listTowns(); $("dplace").showModal(); }
$("where").onclick = openPlace; $("tq").oninput = listTowns;
$("gps").onclick = () => {
  const note = t => { $("pnote").textContent = t; }, no = () => note("Your browser didn't share your location. Type a nearby town instead, it works just as well.");
  if (!navigator.geolocation) return no(); note("Finding you…");
  navigator.geolocation.getCurrentPosition(r => {
    if (!$("dplace").hasAttribute("open")) return;                   // they picked a town while the browser was still asking
    const lat = +r.coords.latitude.toFixed(2), lon = +r.coords.longitude.toFixed(2), t = nearestTown(lat, lon);
    usePlace({ lat, lon, name: t ? t.town : degrees({ lat, lon }), guess: false }, true); $("dplace").close();
  }, no, { timeout: 12000, maximumAge: 600000 });
};

/* ---------- search ---------- */
const GREEK = { α: "alpha", β: "beta", γ: "gamma", δ: "delta", ε: "epsilon", ζ: "zeta", η: "eta", θ: "theta", ι: "iota", κ: "kappa", λ: "lambda", μ: "mu", ν: "nu", ξ: "xi", ο: "omicron", π: "pi", ρ: "rho", σ: "sigma", τ: "tau", υ: "upsilon", φ: "phi", χ: "chi", ψ: "psi", ω: "omega" };
let index = [];
function makeIndex() {
  const add = (text, small, c, extra = "") => index.push({ text, small, c, key: plain(text + " " + extra).replace(/ +/g, " ").trim() });
  for (const n of ["Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"]) add(n, n === "Moon" || n === "Sun" ? "" : "Planet", { type: "body", name: n });
  cons.forEach((c, i) => add(c.name, "Constellation", { type: "con", i }));
  const words = s => s.code ? s.code.replace(/^[α-ω]/, m => GREEK[m] + " ") + " " + (conName[s.con] || "") : "";
  stars.forEach((s, i) => { if (s.name) add(s.name, "Star", { type: "star", i }, s.code + " " + words(s)); });
  stars.forEach((s, i) => { if (!s.name && s.code) add(s.code, "Star", { type: "star", i }, words(s)); });
}
function listHits() {
  const q = plain($("q").value.trim()), found = q ? index.filter(x => x.key.includes(q)).map(x => [rank(x.key, q), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]) : index;
  rows($("hits"), found.slice(0, 80).map(x => [x.text, x.small, () => { $("dsearch").close(); choose(x.c); if (!pointing) goTo(x.c); }]), "Nothing by that name. This map has about 5,000 stars, 88 constellations and the planets.");
}
$("search").onclick = () => { $("q").value = ""; listHits(); $("dsearch").showModal(); $("q").focus(); }; $("q").oninput = listHits;
for (const [box, list] of [["q", "hits"], ["tq", "towns"]]) $(box).addEventListener("keydown", e => { if (e.key !== "Enter" || e.isComposing) return; e.preventDefault(); if ($(box).value.trim()) $(list).querySelector("button")?.click(); }); // without preventDefault, the same Enter presses the button that gets focus back, and the list opens again

/* ---------- settings ---------- */
function apply() {
  root.classList.toggle("red", set.red); $("night").setAttribute("aria-pressed", set.red); fov = min(fov, maxFov());
  for (const k of ["red", "lines", "names", "ground"]) $("s-" + k).checked = set[k]; $("s-stereo").checked = !set.lens; $("s-lens").checked = set.lens; redraw();
}
const change = (k, v) => { set[k] = v; save(); apply(); };
for (const k of ["red", "lines", "names", "ground"]) $("s-" + k).onchange = e => change(k, e.target.checked);
$("s-stereo").onchange = $("s-lens").onchange = () => change("lens", $("s-lens").checked);
$("night").onclick = () => change("red", !set.red); $("gear").onclick = () => $("dset").showModal();
document.querySelectorAll("dialog").forEach(d => { d.querySelector("[data-close]").onclick = () => d.close(); d.addEventListener("click", e => { if (e.target === d) d.close(); }); });

/* ---------- size and start ---------- */
const edges = { top: 90, foot: 80 };
function layout() {
  const a = cv.getBoundingClientRect(); reserved = [];
  for (const e of [...$("bar").children, $("where"), $("in"), $("out"), $("card"), $("msg"), $("point")]) { if (e.hidden) continue; const r = e.getBoundingClientRect(); if (r.width) reserved.push([r.left - a.left, r.top - a.top, r.right - a.left, r.bottom - a.top]); }
  edges.top = $("top").offsetHeight || 90; edges.foot = ($("foot").offsetHeight || 0) + 6;
}
function resize() { W = cv.clientWidth; H = cv.clientHeight; dpr = min(window.devicePixelRatio || 1, 3); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); layout(); draw(); }

async function start() {
  apply();
  const get = async f => { const r = await fetch(f); if (!r.ok) throw Error(f + " " + r.status); return r; };
  try {
    const [a, b, c, d] = await Promise.all([get("stars.csv").then(r => r.text()), get("constellations.json").then(r => r.json()), get("towns.csv").then(r => r.text()), get("magnet.json").then(r => r.json())]);
    cons = S.readConstellations(b); wmm = d; conName = Object.fromEntries(cons.map(c => [c.abbr, c.name])); stars = S.readStars(a);
    towns = c.trim().split("\n").slice(1).map(l => { const [town, area, lat, lon, zone] = l.split("|"); return { town, area, lat: +lat, lon: +lon, zone, key: plain(town + ", " + area) }; });
  } catch { say("The star data didn't load. Check your connection.", "Try again", () => location.reload()); return; }
  makeIndex(); $("point").hidden = !canPoint(); usePlace(cleanPlace(set.place) || guessPlace());
  if (window.ResizeObserver) new ResizeObserver(resize).observe(cv); else addEventListener("resize", resize); resize();
  document.fonts?.ready.then(() => { layout(); redraw(); });
  setInterval(() => { if (!document.hidden) { showCard(); redraw(); } }, 1000);
  const sun = S.altAz(turn(over, findBody("Sun").dir)).alt;
  say(sun > -6 ? "The Sun is too bright to see stars right now. This is what is up there behind the daylight. Drag to look around." : "Drag to look around. Tap anything to see what it is.");
}
window.StarMap = { view: () => ({ az, alt, fov, ahead, right, up, place, decl, chosen, pointing, bodies, seenBodies, seenStars, W, H, focal }), look: (a, b, f) => { az = a; alt = b; if (f) fov = f; redraw(); }, attitude, axes, hit };
start();
}
