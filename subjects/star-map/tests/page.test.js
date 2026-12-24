// Drives the whole page without a browser: jsdom for the page, @napi-rs/canvas for real drawing.
//   npm install jsdom @napi-rs/canvas     (in any folder)
//   NODE_PATH=<that folder>/node_modules node tests/page.test.js [folder for pictures]
// It cannot check the CSS layout, a real phone's sensors, or a real browser.
const fs = require("fs"), path = require("path"), { JSDOM } = require("jsdom"), { createCanvas, GlobalFonts } = require("@napi-rs/canvas"), { Sky: S } = require("../site/sky.js");
const site = path.join(__dirname, "../site"), shots = process.argv[2]; if (fs.existsSync("/usr/share/fonts/opentype/inter")) GlobalFonts.loadFontsFromDir("/usr/share/fonts/opentype/inter");
let bad = 0, n = 0; const ok = (name, pass, got = "") => { n++; if (!pass) bad++; console.log((pass ? "ok   " : "FAIL ") + name + "  " + got); };
const angle = (a, b) => Math.atan2(Math.hypot(...S.cross(a, b)), S.dot(a, b)) / S.DEG, sleep = ms => new Promise(r => setTimeout(r, ms));

async function open({ w = 390, h = 780, now = "2026-12-25T01:30:00Z", store = null, zone = "America/New_York", phone = true, geo = null, failData = false } = {}) {
  const errors = [], html = fs.readFileSync(site + "/index.html", "utf8").replace(/<script src=.*<\/script>/g, "").replace(/<link .*>/g, "");
  const dom = new JSDOM(html, { url: "https://example.test/star-map/", runScripts: "outside-only", pretendToBeVisual: true }), win = dom.window, doc = win.document, real = Date.now(), t0 = Date.parse(now);
  win.addEventListener("error", e => errors.push(e.error || e.message));
  const RD = win.Date; win.Date.now = () => t0 + (Date.now() - real);
  let canvas = createCanvas(w, h); const cv = doc.getElementById("sky");
  for (const [k, get, put] of [["width", () => canvas.width, v => { canvas.width = v; }], ["height", () => canvas.height, v => { canvas.height = v; }]]) Object.defineProperty(cv, k, { get, set: put });
  Object.defineProperty(cv, "clientWidth", { get: () => w }); Object.defineProperty(cv, "clientHeight", { get: () => h }); cv.getContext = () => canvas.getContext("2d"); cv.setPointerCapture = () => {};
  cv.getBoundingClientRect = () => ({ left: 0, top: 0, right: w, bottom: h, width: w, height: h });
  win.devicePixelRatio = 2; win.matchMedia = q => ({ matches: /coarse/.test(q) ? phone : false }); if (phone) win.DeviceOrientationEvent = function () {};
  Object.defineProperty(win.navigator, "maxTouchPoints", { get: () => phone ? 5 : 0 });
  if (geo) Object.defineProperty(win.navigator, "geolocation", { value: { getCurrentPosition: (yes, no) => geo === "no" ? no({}) : yes({ coords: { latitude: geo[0], longitude: geo[1] } }) } });
  win.HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); }; win.HTMLDialogElement.prototype.close = function () { this.removeAttribute("open"); };
  win.fetch = async f => { if (failData) return { ok: false, status: 404 }; const t = fs.readFileSync(path.join(site, f), "utf8"); return { ok: true, text: async () => t, json: async () => JSON.parse(t) }; };
  win.Intl.DateTimeFormat = function () { return { resolvedOptions: () => ({ timeZone: zone }) }; };
  if (store) win.localStorage.setItem("atlas-star-map", JSON.stringify(store));
  win.eval(fs.readFileSync(site + "/sky.js", "utf8").replace('typeof module !== "undefined" ? module.exports : window', "window")); win.eval(fs.readFileSync(site + "/app.js", "utf8")); await sleep(250);
  const $ = id => doc.getElementById(id), frame = () => sleep(60);
  const ptr = (type, x, y, id = 1) => { const e = new win.Event(type, { bubbles: true, cancelable: true }); Object.assign(e, { clientX: x, clientY: y, pointerId: id, button: 0 }); cv.dispatchEvent(e); };
  return { win, doc, $, errors, frame, ptr, map: win.StarMap, canvas: () => canvas,
    tap: async (x, y) => { ptr("pointerdown", x, y); ptr("pointerup", x, y); await frame(); },
    drag: async (x, y, a, b) => { ptr("pointerdown", x, y); for (let k = 1; k <= 8; k++) ptr("pointermove", x + (a - x) * k / 8, y + (b - y) * k / 8); ptr("pointerup", a, b); await frame(); },
    type: async (id, t) => { $(id).value = t; $(id).dispatchEvent(new win.Event("input")); await frame(); },
    shot: name => { if (shots) fs.writeFileSync(path.join(shots, name + ".png"), canvas.toBuffer("image/png")); },
    turn: (type, a, b, g, more) => { const e = new win.Event(type); Object.assign(e, { alpha: a, beta: b, gamma: g }, more); win.dispatchEvent(e); },
    close: () => win.close() };
}
const COLUMBIA = { lat: 34, lon: -81.03, name: "Columbia" };
/** Angles a phone would report when its back faces this way (compass direction, height) and it is rolled by roll. */
function phoneAngles(az, alt, roll = 0) {
  const f = S.fromAltAz(alt, az), r0 = [Math.cos(az * S.DEG), -Math.sin(az * S.DEG), 0], u0 = S.cross(r0, f), c = Math.cos(roll * S.DEG), s = Math.sin(roll * S.DEG);
  const X = r0.map((v, i) => c * v + s * u0[i]), Y = u0.map((v, i) => c * v - s * r0[i]), Z = f.map(v => -v), D = S.DEG;
  let beta = Math.asin(Math.max(-1, Math.min(1, Y[2]))) / D, alpha = Math.atan2(-Y[0], Y[1]) / D, gamma = Math.atan2(-X[2], Z[2]) / D;
  if (Math.abs(Y[2]) > 0.9999999) return [S.wrap(Math.atan2(X[1], X[0]) / D), beta, 0];                          // upright: turning and rolling are the same thing
  if (Z[2] < 0) { beta = (beta >= 0 ? 180 : -180) - beta; alpha += 180; gamma = Math.atan2(X[2], -Z[2]) / D; }     // the browser keeps gamma between -90 and 90
  return [S.wrap(alpha), beta, gamma];
}

(async () => {
  // Opening it for the first time
  let p = await open(); ok("opens with no errors", !p.errors.length, p.errors.join()); ok("guesses New York from the clock and says so", /New York City, a guess/.test(p.$("where").textContent), p.$("where").textContent);
  ok("draws stars", p.map.view().seenStars.length > 300, p.map.view().seenStars.length + " on screen"); ok("no permission is asked for by itself", !p.map.view().pointing); p.shot("1-first"); p.close();
  p = await open({ zone: "Asia/Calcutta" }); ok("old time zone names work", /Kolkata|Mumbai|Delhi|Bengaluru/.test(p.$("where").textContent), p.$("where").textContent); p.close();
  p = await open({ zone: "Nowhere/Odd" }); ok("unknown time zone still opens", p.map.view().seenStars.length > 100, p.$("where").textContent); p.close();
  p = await open({ store: { place: { lat: "x" }, red: true } }); ok("damaged saved place is ignored, other settings kept", /guess/.test(p.$("where").textContent) && p.doc.documentElement.classList.contains("red")); p.close();
  p = await open({ failData: true }); ok("missing data gives a plain message", /didn't load/.test(p.$("msg").textContent)); p.close();

  // Everything lands where the sky maths says it should
  p = await open({ store: { place: COLUMBIA } }); const v0 = p.map.view();
  for (const [name, lens] of [["true shapes", false], ["camera lens", true]]) {
    if (lens) { p.$("s-lens").checked = true; p.$("s-lens").onchange(); }
    const b = p.map.view().bodies.find(b => b.name === "Saturn"), t = S.altAz(S.place(b, S.toHorizon(S.julianDay(p.win.Date.now()), 34, -81.03)));
    p.map.look(t.az, t.alt, 40); await p.frame(); const s = p.map.view().seenBodies.Saturn; ok(name + ": looking at Saturn puts it in the middle", s && Math.hypot(s[0] - 195, s[1] - 390) < 0.5, s && s.slice(0, 2).map(x => x.toFixed(1)).join());
    p.map.look(t.az - 10, t.alt, 40); await p.frame(); ok(name + ": look left and it moves right", p.map.view().seenBodies.Saturn[0] > 250); p.shot(lens ? "3-lens" : "2-saturn");
  }
  p.$("s-stereo").checked = true; p.$("s-stereo").onchange();

  // Touch
  p.map.look(180, 40, 70); await p.frame(); let a = p.map.view(); await p.drag(200, 400, 100, 400); let b = p.map.view(); ok("drag left turns the view west", S.wrap(b.az - a.az) > 5 && S.wrap(b.az - a.az) < 60, (b.az - a.az).toFixed(1) + " deg"); ok("dragging does not select", !b.chosen);
  await p.drag(200, 300, 200, 400); ok("drag down looks higher", p.map.view().alt > b.alt + 5);
  a = p.map.view(); p.ptr("pointerdown", 150, 400, 1); p.ptr("pointerdown", 250, 400, 2); p.ptr("pointermove", 100, 400, 1); p.ptr("pointermove", 300, 400, 2); p.ptr("pointerup", 100, 400, 1); p.ptr("pointermove", 320, 420, 2); p.ptr("pointerup", 320, 420, 2); await p.frame(); b = p.map.view();
  ok("pinch out by two halves the view", Math.abs(b.fov - a.fov / 2) < 0.5, a.fov.toFixed(1) + " to " + b.fov.toFixed(1)); ok("lifting a finger does not jump", Math.abs(b.az - a.az) < 0.01 && !b.chosen);
  for (let i = 0; i < 40; i++) p.$("in").click(); await p.frame(); ok("zoom in stops at 2 degrees", p.map.view().fov === 2); for (let i = 0; i < 40; i++) p.$("out").click(); await p.frame(); ok("zoom out stops at 160 degrees", p.map.view().fov === 160); p.shot("4-wide");

  // Tap, search and the card
  p.map.look(110, 35, 60); await p.frame(); const byName = (m, n) => { const s = m.seenStars.find(([i]) => p.map.view() && stars[i].name === n); return s; }, stars = S.readStars(fs.readFileSync(site + "/stars.csv", "utf8"));
  const bet = byName(p.map.view(), "Betelgeuse"); ok("Betelgeuse is up in the east on Christmas Eve", !!bet); await p.tap(bet[1] + 6, bet[2] - 5); ok("tapping near it names it", p.$("card").querySelector("h2").textContent === "Betelgeuse", p.$("what").textContent + " " + p.$("look").textContent + " " + p.$("fine").textContent); p.shot("5-tap");
  p.$("search").click(); await p.type("q", "moon"); ok("search: moon", p.$("hits").querySelector("button").textContent.startsWith("Moon")); p.$("hits").querySelector("button").click(); await sleep(600);
  ok("search turns the view to the Moon and closes", !p.$("dsearch").hasAttribute("open") && Math.hypot(p.map.view().seenBodies.Moon[0] - 195, p.map.view().seenBodies.Moon[1] - 390) < 1.5, p.$("what").textContent + " " + p.$("look").textContent); p.shot("6-moon");
  for (const [q, want] of [["orion", "Orion"], ["alpha ori", "Betelgeuse"], ["α ori", "Betelgeuse"], ["sirius", "Sirius"], ["POLARIS", "Polaris"], ["ursa maj", "Ursa Major"]]) { await p.type("q", q); ok("search: " + q, p.$("hits").querySelector("button")?.textContent.startsWith(want), p.$("hits").querySelector("button")?.textContent); }
  await p.type("q", "<b>zzz"); ok("search with no match explains", /Nothing by that name/.test(p.$("hits").textContent) && !p.$("hits").querySelector("b"));
  p.map.look(180, 40, 60); await p.type("q", "orion"); p.$("hits").querySelector("button").click(); await sleep(600); p.shot("7-orion");
  await p.type("q", "southern cross"); await p.type("q", "crux"); p.$("hits").querySelector("button").click(); await sleep(600); ok("something below the horizon says so", /Below the horizon/.test(p.$("look").textContent)); p.shot("8-down");
  p.map.look(0, 45, 60); await p.frame(); p.shot("9-arrow"); p.$("card").querySelector(".ic").click(); ok("card closes", p.$("card").hidden);

  // Settings are kept
  p.$("night").click(); await p.frame(); p.map.look(110, 35, 70); await p.frame(); p.shot("10-red"); { const d = p.canvas().getContext("2d").getImageData(0, 0, 780, 1560).data; let other = 0; for (let i = 0; i < d.length; i += 4) other += d[i + 1] > 3 || d[i + 2] > 3 ? 1 : 0; ok("night vision leaves no green or blue at all", other === 0, other + " pixels"); }
  const kept = JSON.parse(p.win.localStorage.getItem("atlas-star-map")); ok("settings are saved", kept.red === true && kept.place.name === "Columbia"); p.close();

  // Place
  p = await open({ geo: [34.0007, -81.0348] }); p.$("where").click(); p.$("gps").click(); ok("my location: rounded, named, saved", /over Columbia/.test(p.$("where").textContent) && p.map.view().place.lat === 34 && !p.$("dplace").hasAttribute("open"), p.$("where").textContent);
  { p.$("where").click(); await p.type("tq", ""); ok("towns nearby are listed first", /Atlanta|Charlotte/.test(p.$("towns").textContent), p.$("towns").textContent.slice(0, 40)); await p.type("tq", "denver"); const e = new p.win.Event("keydown", { bubbles: true, cancelable: true }); e.key = "Enter"; p.$("tq").dispatchEvent(e); ok("Enter picks the first town, and doesn't press anything else", e.defaultPrevented && /Denver/.test(p.$("where").textContent)); }
  p.$("where").click(); await p.type("tq", "columbia"); ok("towns: Columbia SC comes first", /SC/.test(p.$("towns").querySelector("button").textContent), p.$("towns").textContent.slice(0, 60)); await p.type("tq", "34.0, -81.03"); p.$("towns").querySelector("button").click(); ok("typed latitude and longitude", /34.00° N, 81.03° W/.test(p.$("where").textContent), p.$("where").textContent);
  p.$("where").click(); await p.type("tq", "95, 0"); ok("impossible latitude is refused", !p.$("towns").querySelector("button")); await p.type("tq", "sao paulo"); ok("accents are not needed", /Paulo/.test(p.$("towns").textContent)); p.close();
  p = await open({ geo: "no" }); p.$("where").click(); p.$("gps").click(); ok("location refused: says to type a town", /didn't share/.test(p.$("pnote").textContent) && p.$("dplace").hasAttribute("open")); p.close();

  { let answer; p = await open({ store: { place: COLUMBIA } }); Object.defineProperty(p.win.navigator, "geolocation", { value: { getCurrentPosition: yes => { answer = yes; } } }); p.$("where").click(); p.$("gps").click(); await p.type("tq", "denver"); p.$("towns").querySelector("button").click(); answer({ coords: { latitude: 0, longitude: 0 } }); ok("a late location answer doesn't replace the town you picked", /Denver/.test(p.$("where").textContent)); p.close(); }

  // Pointing: feed in the angles a phone would report, and check the map faces the same way
  p = await open({ store: { place: COLUMBIA } }); const decl = p.map.view().decl; let worst = 0;
  for (const [A, B, R] of [[0, 0, 0], [90, 0, 0], [180, 30, 0], [270, 60, 0], [45, 85, 0], [200, -40, 0], [123, 33, 20], [300, 10, -35], [10, 45, 75], [77, 1, 90]]) { const g = p.map.axes(p.map.attitude(Object.fromEntries(["alpha", "beta", "gamma"].map((k, i) => [k, phoneAngles(A, B, R)[i]]))), 0, 0); worst = Math.max(worst, angle(g.ahead, S.fromAltAz(B, A)), Math.abs(S.dot(g.up, g.ahead)), angle(S.cross(g.right, g.ahead), g.up)); }
  ok("phone angles become the right direction, ten poses", worst < 1e-5, worst.toExponential(1));
  { const up = (roll, screen) => p.map.axes(p.map.attitude(Object.fromEntries(["alpha", "beta", "gamma"].map((k, i) => [k, phoneAngles(180, 5, roll)[i]]))), 0, screen).up[2]; ok("sideways phone keeps the sky upright, both ways", up(90, 90) > 0.99 && up(-90, 270) > 0.99); }
  p.$("point").click(); await p.frame(); ok("point button turns on", !!p.map.view().pointing && p.$("point").textContent === "Stop pointing");
  for (let i = 0; i < 60; i++) p.turn("deviceorientationabsolute", ...phoneAngles(140, 35), { absolute: true }); await p.frame(); let f = S.altAz(p.map.view().ahead); ok("compass north is corrected to true north", Math.abs(f.az - (140 + decl)) < 0.01 && Math.abs(f.alt - 35) < 0.01, `phone 140, sky ${f.az.toFixed(2)}, correction ${decl.toFixed(2)}`); p.shot("11-point");
  for (let i = 0; i < 60; i++) p.turn("deviceorientation", 10, 10, 10, { absolute: false }); await p.frame(); ok("the weaker sensor is ignored once the compass works", Math.abs(S.altAz(p.map.view().ahead).az - f.az) < 0.01);
  // The compass is 25 degrees wrong: choose the Moon, aim at the real one, line up
  p.$("search").click(); await p.type("q", "moon"); p.$("hits").querySelector("button").click(); const moon = S.altAz(S.place(p.map.view().bodies.find(b => b.name === "Moon"), S.toHorizon(S.julianDay(p.win.Date.now()), 34, -81.03)));
  const wrong = () => { for (let i = 0; i < 60; i++) p.turn("deviceorientationabsolute", ...phoneAngles(moon.az - decl + 25, moon.alt), { absolute: true }); }; wrong(); await p.frame(); ok("off by 25 before lining up", Math.abs(S.wrap(S.altAz(p.map.view().ahead).az - moon.az) - 25) < 0.1); p.shot("12-off");
  p.$("lineup").click(); wrong(); await p.frame(); ok("lined up on the Moon", Math.abs(S.wrap(S.altAz(p.map.view().ahead).az - moon.az + 180) - 180) < 0.1, p.$("msg").textContent); p.shot("13-lined-up");
  p.$("msg").querySelector("button").click(); wrong(); await p.frame(); ok("undo puts it back", Math.abs(S.wrap(S.altAz(p.map.view().ahead).az - moon.az) - 25) < 0.1);
  a = S.altAz(p.map.view().ahead); await p.drag(200, 400, 210, 400); ok("dragging stops pointing and carries on from there", !p.map.view().pointing && Math.abs(p.map.view().az - a.az) < 5, p.$("msg").textContent); p.close();
  // No sensors at all, then tilt but no compass
  p = await open({ store: { place: COLUMBIA } }); p.$("point").click(); await sleep(2000); ok("no sensors: says so and lets you drag", !p.map.view().pointing && /isn't sharing/.test(p.$("msg").textContent), p.$("msg").textContent); p.close();
  p = await open({ store: { place: COLUMBIA } }); p.map.look(200, 30, 70); await p.frame(); p.$("point").click(); for (let i = 0; i < 20; i++) { p.turn("deviceorientation", ...phoneAngles(77, 20), { absolute: false }); await sleep(100); } p.turn("deviceorientation", ...phoneAngles(77, 20), { absolute: false }); await p.frame(); f = S.altAz(p.map.view().ahead); ok("no compass: keeps your direction, follows the tilt, explains", Math.abs(f.az - 200) < 0.5 && Math.abs(f.alt - 20) < 0.5 && /No compass/.test(p.$("msg").textContent), f.az.toFixed(1) + ", " + f.alt.toFixed(1)); p.close();
  // iPhone style: loose alpha plus a separate compass heading for the top edge
  p = await open({ store: { place: COLUMBIA } }); p.win.DeviceOrientationEvent.requestPermission = async () => "granted"; p.$("point").click(); await p.frame(); { const q = phoneAngles(50, -30); for (let i = 0; i < 80; i++) p.turn("deviceorientation", ...q, { absolute: false, webkitCompassHeading: 120 }); await p.frame(); f = S.altAz(p.map.view().ahead); ok("iPhone heading is used", Math.abs(f.az - (120 + decl)) < 0.2 && Math.abs(f.alt + 30) < 0.1, f.az.toFixed(1)); } p.close();
  p = await open({ store: { place: COLUMBIA } }); p.win.DeviceOrientationEvent.requestPermission = async () => "denied"; p.$("point").click(); await p.frame(); ok("iPhone permission refused: says so", !p.map.view().pointing && /didn't allow/.test(p.$("msg").textContent)); p.close();
  // Computer and daytime
  p = await open({ w: 1280, h: 720, phone: false, now: "2026-12-24T17:00:00Z", store: { place: COLUMBIA } }); ok("no pointing button on a computer", p.$("point").hidden); ok("daytime is explained", /daylight/.test(p.$("msg").textContent)); p.shot("14-computer-noon"); p.close();
  // Never breaks, whichever way you look
  p = await open({ store: { place: { lat: -54.8, lon: -68.3, name: "Ushuaia" } } }); for (const lens of [false, true]) { p.$(lens ? "s-lens" : "s-stereo").checked = true; p.$("s-lens").onchange(); for (const alt of [-89.9, -45, -0.001, 0, 0.001, 45, 89.9]) for (const fov of [2, 30, 100, 160]) { p.map.look(37, alt, Math.min(fov, lens ? 100 : 160)); await sleep(20); } } ok("56 views at every tilt and zoom, no errors", !p.errors.length, p.errors.join()); p.close();
  console.log(bad ? bad + " of " + n + " FAILED" : "all " + n + " passed"); process.exit(bad ? 1 : 0);
})();
