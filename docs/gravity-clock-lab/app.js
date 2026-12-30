(function () {
  const M = window.Model, $ = id => document.getElementById(id);
  const load = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch (e) { return f; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let d = { ...M.DEFAULTS, ...load('gcl-design', {}) };
  let notes = load('gcl-notes', []), won = load('gcl-won', {}), r;

  const span = days => {
    const h = days * 24;
    if (h < 1) return Math.round(h * 60) + ' min';
    if (h < 48) return h.toFixed(h < 10 ? 1 : 0) + ' hours';
    return days.toFixed(days < 10 ? 1 : 0) + ' days';
  };
  const off = s => s < 1 ? 'under 1 sec' : s < 90 ? Math.round(s) + ' sec' : s < 5400 ? Math.round(s / 60) + ' min' : (s / 3600).toFixed(1) + ' hours';
  const feet = m => { const i = Math.round(m * 39.37); return Math.floor(i / 12) + ' ft ' + (i % 12) + ' in'; };

  function chips(id, list, key) {
    const box = $(id); box.textContent = '';
    for (const [val, text] of list) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = text; b.setAttribute('aria-pressed', d[key] === val);
      b.onclick = () => {
        d[key] = val; update();
        [...box.children].forEach((c, i) => c.setAttribute('aria-pressed', list[i][0] === val));
        if (key === 'brake') extras();
      };
      box.appendChild(b);
    }
  }

  const EXTRAS = {
    pendulum: [['Pendulum rod', 'rod', [['steel', 'Steel'], ['wood', 'Wood'], ['carbon', 'Carbon fibre']]],
      ['Pendulum length', 'length', [[0.25, '25 cm (10 in)'], [0.6, '60 cm (2 ft)'], [1, '1 m (39 in)'], [1.5, '1.5 m (5 ft)']]]],
    torsion: [['Hanging wire', 'wire', [['bronze', 'Plain bronze'], ['alloy', 'Low-drift spring alloy']]]],
    eddy: [['Invention: heat fix', 'comp', [[false, 'No fix'], [true, 'Bending strip moves the magnets as it warms']]]],
    water: [['Hole', 'hole', [['tube', 'Thin tube'], ['sharp', 'Sharp hole in thin metal']]],
      ['Water level above the hole', 'level', [[false, 'Let it fall'], [true, 'Hold it steady (air-tube bottle)']]],
      ['Drip speed', 'flow', [['slow', 'Slow'], ['fast', 'Fast']]]],
    sand: [['Hole size', 'flow', [['slow', 'Small'], ['fast', 'Large']]]]
  };
  function extras() {
    const box = $('extras'); box.textContent = '';
    for (const [title, key, list] of EXTRAS[d.brake] || []) {
      const l = document.createElement('label'); l.className = 'f'; l.textContent = title;
      const c = document.createElement('div'); c.className = 'chips'; c.id = 'x-' + key;
      box.append(l, c); chips(c.id, list, key);
    }
  }

  const BUILD = {
    pendulum: ['Rod and a heavy bob, about 1 kg', 'Escape wheel and anchor', 'Two or three gears and a winding drum'],
    torsion: ['Heavy disc on a thin hanging wire', 'Escapement that reaches up to the wire', 'Gear train and a cover against drafts'],
    rolling: ['Tilting tray with a zigzag groove', 'Steel ball', 'Trip lever that lets the weight tip the tray back'],
    fan: ['Two or four light paddles', 'Gears to make the fan spin fast'],
    eddy: ['Copper or aluminium disc', 'Two strong magnets on an adjustable arm', 'Gears to make the disc spin fast'],
    water: ['Bottle, catch tube and a float', 'A drip hole you can clean'],
    sand: ['Smooth tube of dry, sieved sand', 'Disc and weight riding on the sand', 'Catch jar under the hole']
  };
  const SHOW = {
    marker: 'A pointer on the weight and a scale you mark by hand',
    hands: 'Dial, hands and a 12-to-1 gear pair',
    bell: 'Bell, 20 g hammer and a once-an-hour trip pin (it dings once, without counting the hour)',
    marble: 'Marble track and a release gate (24 marbles a day, reload daily)'
  };

  function advice() {
    if (!r.lasts) {
      const need = M.usesPower(d.brake) ? d.mass * d.wind / r.run : M.flowPerDay(d) * d.wind;
      return 'It stops after ' + span(r.run) + '. ' + (M.usesPower(d.brake)
        ? (need <= 8 ? 'Use about ' + (Math.ceil(need * 4) / 4) + ' kg at this height, or wind it more often.' : 'Even 8 kg at this height is not enough. Try a taller drop, a finer build, a thriftier brake or more frequent winding.')
        : (need <= 8 ? 'You need about ' + (Math.ceil(need * 4) / 4) + ' kg of ' + d.brake + '. Height does not help here.' : 'You would need ' + Math.round(need) + ' kg of ' + d.brake + ', so refill it more often.'));
    }
    const top = [...r.errors].sort((a, b) => b.s - a.s)[0];
    return 'It lasts long enough. The biggest error is "' + top.name.toLowerCase() + '" (about ' + off(top.s) + ' a day). Attack that one next.';
  }

  function update() {
    r = M.evaluate(d); store('gcl-design', d);
    const water = !M.usesPower(d.brake);
    $('s-run').querySelector('b').textContent = span(r.run);
    $('s-run').className = 'stat ' + (r.lasts ? 'good' : 'bad');
    $('s-err').querySelector('b').textContent = off(r.err);
    $('s-hard').querySelector('b').textContent = r.difficulty.label;
    $('advice').textContent = advice();
    $('blurb').textContent = M.BRAKES[d.brake].blurb;
    $('v-mass').textContent = d.mass + ' kg (' + (d.mass * 2.2046).toFixed(1) + ' lb)' + (water ? ' of ' + d.brake : '');
    $('v-drop').textContent = d.drop.toFixed(1) + ' m (' + feet(d.drop) + ')';
    $('read').textContent = d.display === 'marker'
      ? 'The pointer moves ' + (r.mmPerHour < 10 ? r.mmPerHour.toFixed(1) : Math.round(r.mmPerHour)) + ' mm an hour' + (r.mmPerHour < 8 ? ', so expect to read it only to the nearest half hour or worse.' : '.')
      : d.display === 'hands' ? 'Easy to read to the minute, but the extra gears use more of your push.'
      : 'Tells you the hour and nothing in between.';
    $('causes').innerHTML = '';
    const max = Math.max(...r.errors.map(e => e.s));
    for (const e of [...r.errors].sort((a, b) => b.s - a.s)) {
      const p = document.createElement('div'); p.textContent = e.name + ': ' + off(e.s);
      const bar = document.createElement('div'); bar.className = 'bar'; bar.style.width = Math.max(2, 100 * e.s / max) + '%';
      $('causes').append(p, bar);
    }
    const parts = [...BUILD[d.brake], SHOW[d.display],
      M.usesPower(d.brake) ? d.mass + ' kg weight, cord, and ' + feet(d.drop) + ' of clear drop' : d.mass + ' kg of ' + d.brake + ' (the drop height barely matters)',
      d.room === 'garage' ? 'Assumes swings of about ±10°C (±18°F)' : 'Assumes swings of about ±2°C (±4°F)'];
    $('parts').innerHTML = '';
    parts.forEach(t => { const li = document.createElement('li'); li.textContent = t; $('parts').appendChild(li); });
    for (const c of M.CHALLENGES) if (c.test(d, r)) won[c.id] = true;
    store('gcl-won', won);
    $('challenges').innerHTML = '';
    for (const c of M.CHALLENGES) {
      const now = c.test(d, r), div = document.createElement('div');
      div.className = 'card' + (won[c.id] ? ' done' : '');
      const b = document.createElement('b'); b.textContent = (won[c.id] ? '✓ ' : '') + c.name + (now ? ' (this design does it)' : '');
      const p = document.createElement('div'); p.className = 'muted'; p.textContent = c.goal;
      div.append(b, p); $('challenges').appendChild(div);
    }
    $('faces').hidden = true; $('runtext').textContent = ''; cancelAnimationFrame(runId);
  }

  // Week run: show the real time beside the clock's time
  function face(cv, secs) {
    const n = 260; cv.width = cv.height = n; const x = cv.getContext('2d'), c = n / 2;
    x.strokeStyle = '#dfb255'; x.lineWidth = 6; x.beginPath(); x.arc(c, c, c - 6, 0, 7); x.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.lineWidth = 3; x.beginPath(); x.moveTo(c + Math.sin(a) * 100, c - Math.cos(a) * 100); x.lineTo(c + Math.sin(a) * 114, c - Math.cos(a) * 114); x.stroke(); }
    const hand = (turns, len, w, col) => { const a = turns * Math.PI * 2; x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.sin(a) * len, c - Math.cos(a) * len); x.stroke(); };
    hand(secs / 43200, 62, 9, '#f4e7b8'); hand(secs / 3600, 100, 5, '#86c9bd');
  }
  let runId = 0;
  $('run').onclick = () => {
    cancelAnimationFrame(runId);
    const days = Math.min(7, r.run), sign = Math.random() < 0.5 ? -1 : 1, drift = sign * r.err * days * (0.6 + Math.random() * 0.8);
    const start = performance.now(), noon = 12 * 3600;
    $('faces').hidden = false;
    const step = t => {
      const k = Math.max(0, Math.min(1, (t - start) / 4000));
      face($('f-real'), noon + k * days * 86400); face($('f-yours'), noon + k * (days * 86400 + drift));
      $('runtext').textContent = 'Day ' + (k * days).toFixed(1) + ': ' + off(Math.abs(drift * k)) + (drift > 0 ? ' fast' : ' slow');
      if (k < 1) runId = requestAnimationFrame(step);
      else $('runtext').textContent = (r.run < 7 ? 'It stopped after ' + span(r.run) + ', ' : 'After a week it is ') + off(Math.abs(drift)) + (drift > 0 ? ' fast' : ' slow') + '. This is one possible run, so try it again.';
    };
    runId = requestAnimationFrame(step);
  };

  // Notebook
  function drawNotes() {
    const box = $('notebook'); box.textContent = '';
    notes.forEach((n, i) => {
      const x = M.evaluate(n.d), div = document.createElement('div'); div.className = 'card';
      const b = document.createElement('b'); b.textContent = n.name;
      const p = document.createElement('div'); p.className = 'muted';
      p.textContent = M.BRAKES[n.d.brake].name + ', ' + M.DISPLAYS[n.d.display].name.toLowerCase() + '. Runs ' + span(x.run) + ', off ' + off(x.err) + ' a day.';
      const open = document.createElement('button'); open.textContent = 'Open';
      open.onclick = () => { d = { ...M.DEFAULTS, ...n.d }; build(); scrollTo({ top: 0, behavior: 'smooth' }); };
      const del = document.createElement('button'); del.textContent = 'Remove';
      del.onclick = () => { notes.splice(i, 1); store('gcl-notes', notes); drawNotes(); };
      div.append(b, p, open, ' ', del); box.appendChild(div);
    });
  }
  $('save').onclick = () => {
    notes.unshift({ name: $('name').value.trim() || 'Invention ' + (notes.length + 1), d: { ...d } });
    notes = notes.slice(0, 20); $('name').value = ''; store('gcl-notes', notes); drawNotes();
  };

  // Animated drawing of the machine (motion is sped up or slowed so it can be seen)
  const cv = $('machine'), x = cv.getContext('2d');
  function draw(t) {
    const w = cv.clientWidth, h = cv.clientHeight, dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const z = h / 220, W = w / z;
    x.setTransform(dpr * z, 0, 0, dpr * z, 0, 0); x.clearRect(0, 0, W, 220);
    const s = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : t / 1000;
    const line = (a, b, c, e, col, lw) => { x.strokeStyle = col; x.lineWidth = lw || 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, b); x.lineTo(c, e); x.stroke(); };
    const dot = (a, b, rad, col, stroke) => { x.beginPath(); x.arc(a, b, rad, 0, 7); if (stroke) { x.strokeStyle = col; x.lineWidth = 3; x.stroke(); } else { x.fillStyle = col; x.fill(); } };
    const box = (a, b, c, e, col) => { x.fillStyle = col; x.fillRect(a, b, c, e); };
    const text = (str, a, b) => { x.fillStyle = '#c9b88f'; x.font = '12px system-ui'; x.textAlign = 'center'; x.fillText(str, a, b); };
    const fall = (s / 20) % 1, H = 40 + (d.drop - 0.3) / 2.2 * 100, size = 18 + Math.sqrt(d.mass) * 9;
    const lx = W * 0.17, bx = W * 0.5, dx = W * 0.83;
    if (d.brake === 'water' || d.brake === 'sand') {
      const col = d.brake === 'water' ? '#86c9bd' : '#dfb255', left = 1 - fall;
      x.strokeStyle = '#b2c3cc'; x.lineWidth = 2; x.strokeRect(bx - 30, 24, 60, 80); x.strokeRect(bx - 30, 130, 60, 76);
      box(bx - 29, 104 - 76 * left, 58, 76 * left, col);
      box(bx - 29, 205 - 70 * fall, 58, 70 * fall, col);
      if (d.brake === 'sand') box(bx - 28, 104 - 76 * left - 16, 56, 16, '#e17c47');
      else box(bx - 14, 205 - 70 * fall - 7, 28, 7, '#e17c47');
      for (let i = 0; i < 3; i++) dot(bx, 106 + ((s * (d.flow === 'fast' ? 50 : 22) + i * 8) % 24), d.brake === 'water' ? 3 : 1.8, col);
      text(d.brake === 'water' ? 'water and float' : 'weight on sand', lx + 10, 110);
      line(bx + 34, 205 - 70 * fall - 7, dx - 40, 110, '#8f7e5c', 1);
    } else {
      line(lx, 16, bx, 16, '#8f7e5c', 2); dot(bx, 16, 7, '#dfb255', true);
      const y = 30 + fall * H;
      line(lx, 16, lx, y, '#c9b88f', 2); box(lx - size / 2, y, size, size * 1.1, '#e17c47'); text(d.mass + ' kg', lx, Math.min(216, y + size * 1.1 + 13));
      if (d.brake === 'pendulum') {
        const len = 45 + d.length * 68, a = 0.25 * Math.sin(s * Math.PI / Math.sqrt(d.length));
        const ex = bx + Math.sin(a) * len, ey = 40 + Math.cos(a) * len;
        line(bx, 40, ex, ey, d.rod === 'steel' ? '#b2c3cc' : d.rod === 'wood' ? '#b98a55' : '#777', 4); dot(ex, ey, 14, '#dfb255');
        line(bx - 16, 52, bx, 36, '#86c9bd'); line(bx + 16, 52, bx, 36, '#86c9bd'); line(bx, 16, bx, 40, '#8f7e5c', 2);
      } else if (d.brake === 'torsion') {
        const k = Math.cos(s * 1.2);
        line(bx, 16, bx, 130, '#b2c3cc', 1.5);
        x.fillStyle = '#dfb255'; x.beginPath(); x.ellipse(bx, 140, 48, 12, 0, 0, 7); x.fill();
        for (let i = 0; i < 4; i++) dot(bx + Math.sin(k * 3 + i * Math.PI / 2) * 40, 140 + Math.cos(k * 3 + i * Math.PI / 2) * 9, 5, '#241811');
      } else if (d.brake === 'rolling') {
        const p = (s / 3) % 2, tilt = p < 1 ? 0.1 : -0.1, u = p < 1 ? p : 2 - p;
        x.save(); x.translate(bx, 120); x.rotate(tilt); box(-65, 0, 130, 8, '#dfb255');
        const zig = Math.abs((u * 4) % 2 - 1); dot(-55 + u * 110, -8 - zig * 5, 8, '#b2c3cc'); x.restore();
        line(bx, 128, bx, 160, '#8f7e5c', 6);
      } else {
        const a = s * (d.brake === 'fan' ? 9 : 6);
        line(bx, 16, bx, 105, '#8f7e5c', 2);
        if (d.brake === 'fan') for (let i = 0; i < 4; i++) { const b = a + i * Math.PI / 2; line(bx, 105, bx + Math.cos(b) * 40, 105 + Math.sin(b) * 40, '#86c9bd', 4); dot(bx + Math.cos(b) * 40, 105 + Math.sin(b) * 40, 9, '#86c9bd'); }
        else { dot(bx, 105, 42, '#e17c47'); dot(bx + Math.cos(a) * 24, 105 + Math.sin(a) * 24, 6, '#241811'); box(bx + 30, 76, 24, 18, '#b2c3cc'); box(bx + 30, 116, 24, 18, '#b2c3cc'); text(d.comp ? 'magnets on bending strip' : 'magnets', bx + 10, 170); }
      }
      if (d.brake !== 'pendulum' || d.display !== 'marker') line(bx, 16, dx - 30, d.display === 'marker' ? 16 : 90, '#8f7e5c', 1);
    }
    if (d.display === 'hands') { dot(dx, 100, 34, '#dfb255', true); line(dx, 100, dx + Math.sin(s / 2) * 26, 100 - Math.cos(s / 2) * 26, '#86c9bd'); line(dx, 100, dx + Math.sin(s / 24) * 17, 100 - Math.cos(s / 24) * 17, '#f4e7b8', 4); }
    else if (d.display === 'bell') { const k = (s % 4) < 0.6 ? Math.sin(s * 40) * 4 : 0; x.fillStyle = '#dfb255'; x.beginPath(); x.arc(dx + k, 105, 26, Math.PI, 0); x.fill(); box(dx - 30 + k, 105, 60, 6, '#dfb255'); dot(dx + k, 116, 5, '#f4e7b8'); }
    else if (d.display === 'marble') { line(dx - 25, 70, dx + 25, 95, '#8f7e5c'); line(dx + 25, 110, dx - 25, 135, '#8f7e5c'); const u = (s / 3) % 1; dot(u < 0.5 ? dx - 22 + u * 88 : dx + 22 - (u - 0.5) * 88, u < 0.5 ? 64 + u * 48 : 104 + (u - 0.5) * 50, 7, '#86c9bd'); }
    else { line(dx, 30, dx, 180, '#8f7e5c'); for (let i = 0; i <= 6; i++) line(dx - 7, 30 + i * 25, dx, 30 + i * 25, '#8f7e5c', 2); const y = 30 + fall * 150; line(dx + 4, y, dx + 20, y, '#86c9bd', 5); }
    text(M.BRAKES[d.brake].name, bx, 216); text(M.DISPLAYS[d.display].name, dx, 202);
    requestAnimationFrame(draw);
  }

  function build() {
    chips('c-brake', Object.entries(M.BRAKES).map(([k, v]) => [k, v.name]), 'brake');
    chips('c-display', Object.entries(M.DISPLAYS).map(([k, v]) => [k, v.name]), 'display');
    chips('c-wind', [[1, 'Daily'], [7, 'Weekly'], [30, 'Monthly']], 'wind');
    chips('c-quality', Object.entries(M.QUALITY).map(([k, v]) => [k, v.name]), 'quality');
    chips('c-room', Object.entries(M.ROOMS).map(([k, v]) => [k, v.name]), 'room');
    for (const k of ['mass', 'drop']) $(k).value = d[k];
    extras(); update();
  }
  for (const k of ['mass', 'drop']) $(k).oninput = e => { d[k] = Number(e.target.value); update(); };
  window.claude?.hot?.snapshot?.(() => ({ d, name: $('name').value }));
  const boot = saved => { if (saved?.d) d = { ...M.DEFAULTS, ...saved.d }; build(); if (saved?.name) $('name').value = saved.name; drawNotes(); requestAnimationFrame(draw); };
  window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
})();
