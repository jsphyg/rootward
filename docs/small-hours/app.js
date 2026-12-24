// The house around the nine places: the opening picture, moving in and out, touch, keys, sound switch, staying awake.
const App = { size: [1, 1], css: [1, 1], dpr: 1, still: false, pace: 1 };
{
  const $ = i => document.getElementById(i), cv = $('cv'), body = document.body, say = $('say'), order = ['tide', 'river', 'snow', 'train', 'sand', 'line', 'stack', 'pond', 'bowl'];
  const links = Object.fromEntries([...document.querySelectorAll('[data-p]')].map(a => [a.dataset.p, a])), hashOf = p => links[p].getAttribute('href').slice(1), fromHash = () => order.find(p => '#' + hashOf(p) === location.hash);
  const rm = matchMedia('(prefers-reduced-motion: reduce)'); const setStill = () => { App.still = rm.matches; App.pace = rm.matches ? .8 : 1; }; setStill(); rm.addEventListener?.('change', setStill);
  const gl = GLH.init(cv); if (!gl) { $('sorry').hidden = false; body.classList.add('plain'); }
  let progs = {}, at = null, who = null, z = 0, T = 0, lastT = 0, cap = 1.6, slowN = 0, frames = 0, spent = 0, sayT = 0, said = '', since = 0, lock = null, dimTold = false, awake = false, resize = false;
  const START = .16, shown = {}, mine = Object.fromEntries(order.map(p => [p, START]));
  const ready = p => progs[p] || (progs[p] = GLH.prog(Places[p].frag)); // each picture is prepared when it's first needed, or in a quiet moment
  let quietT = 0, scrolled = -9999; const hs = $('home'); hs.addEventListener('scroll', () => { scrolled = performance.now(); }, { passive: true });
  const size = () => { const w = innerWidth, h = innerHeight; App.css = [w, h]; App.dpr = Math.min(devicePixelRatio || 1, cap); const W = Math.max(1, Math.round(w * App.dpr)), H = Math.max(1, Math.round(h * App.dpr)); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } App.size = [W, H]; };

  const home0 = document.documentElement.dataset.home; if (home0) { $('atlas').href = home0; $('atlas').hidden = false; body.classList.add('has-atlas'); } // only the copy on Atlas has this link

  // ---- words at the top
  const tell = (t, secs) => { said = t; say.textContent = t; say.classList.add('on'); sayT = secs; };
  const hush = () => { say.classList.remove('on'); sayT = 0; };

  // ---- keep the screen on, where the browser allows it
  let asking = false; const stayAwake = async () => { if (asking || awake) return; asking = true; try { if (!navigator.wakeLock || document.hidden) return; lock = await navigator.wakeLock.request('screen'); awake = true; lock.addEventListener('release', () => { awake = false; }); if (!at) lock.release(); } catch (e) { awake = false; } finally { asking = false; } };
  const letSleep = () => { try { lock?.release(); } catch (e) { } lock = null; };

  // ---- moving between places
  const go = (p, quick) => {
    if (p === at) return; if (at) { mine[at] = Places[at].K; Places[at].keyed = false; Places[at].up?.(); Places[at].leave?.(); Places[at].K = Places[at].poster; }
    at = p; since = 0; hush(); $('wave').classList.remove('on'); body.classList.remove('quiet');
    if (p) { if (who && who !== p) z = 0; who = p; const P = Places[p]; P.K = mine[p]; P.enter(); body.classList.remove('at-home'); body.classList.toggle('pale-place', !!P.light); cv.setAttribute('aria-label', P.title + '. ' + P.how); $('home').inert = true; stayAwake(); if (quick) z = 1; cv.focus({ preventScroll: true }); }
    else { body.classList.add('at-home'); body.classList.remove('pale-place'); $('home').inert = false; letSleep(); if (who) links[who].focus({ preventScroll: true }); }
    Sound.room(p);
  };
  const open = p => { Sound.start(); go(p); try { if (location.hash !== '#' + hashOf(p)) location.hash = hashOf(p); } catch (e) { } };
  const home = () => { go(null); try { history.replaceState(null, '', '#places'); } catch (e) { } };
  for (const p of order) links[p].addEventListener('click', e => { e.preventDefault(); open(p); });
  addEventListener('hashchange', () => { const p = fromHash() || null; if (p !== at) go(p); });
  $('back').onclick = home; $('how').onclick = () => say.classList.contains('on') ? hush() : tell(Places[at].how, 12);
  const saveSound = () => { try { localStorage.setItem('small-hours-sound', Sound.on ? '1' : '0'); } catch (e) { } };
  const showSound = () => $('sound').setAttribute('aria-pressed', Sound.on); $('sound').onclick = () => { Sound.start(); Sound.on = !Sound.on; showSound(); saveSound(); };
  try { if (localStorage.getItem('small-hours-sound') === '0') Sound.on = false; } catch (e) { } showSound();
  $('wave').onclick = () => { Places.sand.wave(); $('wave').classList.remove('on'); cv.focus({ preventScroll: true }); };

  // ---- touch: the page never scrolls, selects, zooms or opens the phone's own menu
  for (const t of ['contextmenu', 'selectstart', 'dragstart']) document.addEventListener(t, e => e.preventDefault());
  cv.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  document.addEventListener('touchmove', e => { if (at || !hs.contains(e.target)) e.preventDefault(); }, { passive: false }); document.addEventListener('gesturestart', e => e.preventDefault());
  let finger = null; const pos = e => [e.clientX * App.dpr, App.size[1] - e.clientY * App.dpr];
  cv.addEventListener('pointerdown', e => { if (!at || z < .6 || e.button > 0) return; Sound.start(); if (!awake) stayAwake(); if (finger !== null && at !== 'pond') return; finger = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (x) { } Places[at].down(...pos(e)); });
  cv.addEventListener('pointermove', e => { if (!at || e.pointerId !== finger) return; for (const c of (e.getCoalescedEvents?.() || []).concat(e).slice(-12)) Places[at].move(...pos(c)); });
  const lift = e => { if (e && e.pointerId !== finger) return; finger = null; if (at) Places[at].up(); };
  cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift); addEventListener('blur', () => letGo());

  // ---- keys
  let keyed = false; const letGo = () => { lift(); if (keyed) { keyed = false; if (at) { Places[at].keyed = false; Places[at].up(); } } }; // looking away counts as letting go
  addEventListener('keydown', e => { if (!at) return; if (e.key === 'Escape') { home(); return; } if (document.activeElement && document.activeElement !== cv && document.activeElement !== body) return;
    const [W, H] = App.size; if (e.key === ' ') { e.preventDefault(); if (e.repeat || keyed) return; Sound.start(); const hk = Places[at].holdKey; if (hk) { keyed = true; if (Array.isArray(hk)) Places[at].down(W * hk[0], H * hk[1]); else Places[at].keyed = true; } else if (at === 'pond') { const n = T * .21; Places.pond.down(W * (.5 + .3 * Math.sin(n * 2.3)), H * (.5 + .3 * Math.cos(n * 1.7))); } else Places[at].key(' '); }
    else if (at === 'sand' && e.key.startsWith('Arrow')) { e.preventDefault(); Sound.start(); Places.sand.key(e.key); } });
  addEventListener('keyup', e => { if (e.key === ' ') letGo(); });

  document.addEventListener('visibilitychange', () => { Sound.hide(document.hidden); if (document.hidden) { letGo(); } else { lastT = 0; if (at) stayAwake(); } });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); progs = {}; }); cv.addEventListener('webglcontextrestored', () => { GLH.init(cv); for (const p of order) Places[p].lost?.(); });

  // ---- one frame
  const rects = () => { const H = App.css[1], r = {}; for (const p of order) { const b = links[p].getBoundingClientRect(); r[p] = [H - b.bottom, H - b.top]; } r.tide[1] = Math.max(r.tide[1], H * .02); r.bowl[0] = Math.min(r.bowl[0], 0); return r; };
  const paint = (p, r, e) => {
    const [W, H] = App.size, d = App.dpr, first = p === 'tide', amp = first ? 0 : 9 * d * (1 - e), a = mix(r[0] * d, 0, e), b = mix(r[1] * d, H, e), P = Places[p], pr = ready(p);
    const y0 = Math.max(0, Math.floor(a - 9 * d)), y1 = Math.min(H, Math.ceil(b + amp)); gl.scissor(0, y0, W, y1 - y0);
    pr.use(); pr.set('R', W, H); pr.set('D', d); pr.set('T', T % 3000); pr.set('K', shown[p]); const O = Math.round(mix(P.focus * H - (r[0] + r[1]) / 2 * d, 0, e)), B = [b, Math.max(amp, .0), order.indexOf(p) * 2.1 + 1, 1]; pr.set('O', O); pr.set('B', ...B); P.draw(pr); pr.draw(); P.over?.({ R: [W, H], O, T: T % 3000, B, K: shown[p] });
  };
  const frame = t => {
    requestAnimationFrame(frame); if (document.hidden || gl.isContextLost()) return; if (lastT && t - lastT < (at || t - scrolled < 400 ? 13 : 28)) return; // calm needs no more than 60 pictures a second, and saves the battery
    const real = lastT ? (t - lastT) / 1000 : .016, dt = Math.min(real, .1); lastT = t; T += dt * (App.still ? .35 : 1); since += dt;
    if (resize || App.css[0] !== innerWidth || App.css[1] !== innerHeight) { resize = false; size(); } // only here, just before painting, so a new size never shows an empty picture
    z = clamp(z + (at ? 1 : -1) * dt / (App.still ? .01 : 1.9)); const e = z * z * z * (z * (z * 6 - 15) + 10);
    const r = at && z >= 1 ? null : rects(), H = App.css[1], some = r ? order.filter(p => p === who && z > 0 || r[p][1] > -12 && r[p][0] < H + 12) : [at];
    for (const p of some) { const P = Places[p]; P.step(dt, p === at); shown[p] = shown[p] === undefined ? P.K : ease(shown[p], P.K, dt, p === at ? (since < 6 ? 2.6 : 1.1) : 1.2); }
    gl.viewport(0, 0, ...App.size); gl.enable(gl.SCISSOR_TEST);
    if (!r) paint(at, [0, H], 1); else { for (const p of some) if (p !== who || z === 0) paint(p, r[p], 0); if (who && z > 0) paint(who, r[who], e); }
    if (at) {
      if (z >= 1 && said !== Places[at].how + at) { if (since > 2.2) { tell(Places[at].how, at === 'tide' ? 30 : 13); said = Places[at].how + at; } }
      if (sayT > 0) { sayT -= dt; if (at === 'tide' && Places.tide.breaths >= 2 && since > 12) sayT = 0; if (sayT <= 0) { hush(); if (at === 'river' && !awake && !dimTold) { dimTold = true; setTimeout(() => at === 'river' && !awake && tell('Your phone may dim the screen here. Touching the water keeps it awake.', 8), 2500); } } }
      if (since > 8) body.classList.add('quiet');
      if (at === 'sand') $('wave').classList.toggle('on', Places.sand.marks > 260 && !Places.sand.waving && sayT <= 0);
    }
    if (!at && t - scrolled > 700 && (quietT += dt) > .5) { quietT = 0; const p = order.find(p => !progs[p]); if (p) ready(p); }
    // if this phone finds the picture heavy, paint it a little softer rather than let it stutter
    frames++; spent += real; if (frames >= 45) { const avg = spent / frames; frames = spent = 0; if (at && avg > .024 && cap > .75) { cap = Math.max(.75, Math.min(cap, devicePixelRatio || 1) * .84); resize = true; } }
  };
  const boot = d => {
    if (!gl) return; size(); try { ready('tide'); for (const p of order) Places[p].K = Places[p].poster; for (const p of order) Places[p].settle?.(); for (let i = 0; i < 24; i++) for (const p of order) Places[p].step(.05, false); } catch (e) { $('sorry').hidden = false; throw e; }
    if (d?.mine) Object.assign(mine, d.mine); if (d?.at) go(d.at, true); else if (fromHash()) go(fromHash(), true);
    body.classList.add('ready'); requestAnimationFrame(frame);
  };
  App.go = go; App.state = () => ({ at, z, T, awake, cap, shown: { ...shown } });
  const hot = window.claude?.hot; hot?.snapshot?.(() => ({ at, mine: { ...mine, ...(at ? { [at]: Places[at].K } : {}) } }));
  if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
