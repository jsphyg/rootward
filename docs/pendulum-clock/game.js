// Build-it-yourself game: start with a falling weight, add one part at a time.
import * as THREE from './vendor/three.module.js';
import { CLOCK, L_NOMINAL, PART_KEYS, computeTrainAngles, dailyDriftSeconds, evaluateEscapementBeat, pendulumPeriod } from './physics.js';
import { buildClockScene, createStudioEnvironment } from './geometry.js';
import { createClockAudio } from './audio.js';

const $ = (id) => document.getElementById(id);
const audio = createClockAudio();
const STEP = Math.PI / CLOCK.gears.escapeWheel.teeth; // escape wheel turn per tick
const TOP = CLOCK.drum.topY, BOTTOM = CLOCK.drum.bottomY;
const START_LEN = 0.70;
const BASE = computeTrainAngles(0);

const sim = {
  mode: 'held',   // what the clockwork is doing right now
  t: 0,           // seconds spent in this mode
  esc: 0,         // escape wheel angle (negative = running)
  vel: 0,         // escape wheel speed, rad/s
  fall: 0,        // weight: 0 top, 1 bottom
  fallVel: 0,
  phase: 0,       // pendulum phase, PI per tick
  length: START_LEN,
  taps: 0, tapAt: 0, gaps: [], rock: -1, rockNow: -0.14,
  lastBeat: 0,
};
const PLAIN = { anchor: false, fan: false, hands: null, xray: false };
let view = { ...PLAIN, parts: [] };
let stepIdx = 0;

function setMode(mode) {
  sim.mode = mode; sim.t = 0; sim.vel = 0;
  if (['drop', 'heavy', 'train', 'fan'].includes(mode)) { sim.fall = 0; sim.fallVel = 0; }
}

function deviceSeconds() {
  const d = new Date();
  return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
}

/* ---------- UI ---------- */
function feedback(text, good) {
  const f = $('g-feedback');
  f.hidden = false; f.className = 'g-feedback' + (good ? ' good' : ''); f.innerHTML = text;
  reveal(f);
}
// On a phone the answer can land below the screen, under the picture.
function reveal(el) { requestAnimationFrame(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })); }
function showNext(label) { const n = $('g-next'); n.hidden = false; n.textContent = label; if (stepIdx < 7) reveal(n); }
function meter(text) { const m = $('g-meter'); m.hidden = !text; if (m.innerHTML !== text) m.innerHTML = text; }

function choices(list) {
  const box = $('g-choices');
  list.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'g-choice'; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<b>${c.name}</b><span>${c.sub}</span>`;
    b.addEventListener('click', () => {
      box.querySelectorAll('.g-choice').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $('g-next').hidden = true;
      view = { ...PLAIN, ...STEPS[stepIdx].view, ...c.view };
      setMode(c.mode);
      feedback(c.say, c.right);
      if (c.right) { b.classList.add('right'); showNext(c.next); }
    });
    box.appendChild(b);
  });
}

function bigButton(label, fn) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'g-big'; b.textContent = label;
  b.addEventListener('click', () => fn(b));
  $('g-controls').appendChild(b);
  return b;
}

/* ---------- The eight stages ---------- */
const CAM = {
  power: { pos: [2.4, -2.6, 17], at: [-1.3, -3.2, 0] },
  train: { pos: [3.2, -0.6, 18.5], at: [-0.7, -1.6, 0] },
  catch: { pos: [0.85, 2.6, 7.6], at: [0, 2.2, -0.62] },
  swing: { pos: [10.5, -1.2, 22], at: [0, -2.3, -0.6] },
  face: { pos: [2.2, 0.2, 17], at: [0, 0, 1.4] },
  whole: { pos: [6.4, -0.8, 29], at: [0, -1.6, -0.2] },
};

const STEPS = [
  {
    title: 'A weight on a rope',
    text: '<p>This is all you have: a heavy brass weight, its rope wound round a drum, and one big wheel.</p><p>Let go and watch.</p>',
    view: { parts: ['power'], cam: CAM.power },
    setup() {
      setMode('held');
      bigButton('Let go', (b) => { setMode('drop'); b.textContent = 'Drop it again'; $('g-feedback').hidden = true; });
    },
    onBottom() {
      feedback('<b>Crash.</b> The weight can turn a wheel, but it spends everything in a few seconds. A clock has to make that push last.', true);
      showNext('Add a part');
    },
  },
  {
    title: 'Make it last',
    text: '<p>Which part would make one drop last much longer?</p>',
    view: { parts: ['power'], cam: CAM.power },
    setup() {
      setMode('held');
      choices([
        { name: 'A heavier weight', sub: 'More pull on the rope', mode: 'heavy', say: 'Faster! More weight is more push, so it crashes sooner.' },
        { name: 'A clock face', sub: 'Numbers to point at', mode: 'drop', view: { parts: ['power', 'dial'], cam: CAM.train }, say: 'It looks like a clock now, but nothing changed about the fall.' },
        { name: 'A train of gears', sub: 'Big wheels driving little ones', mode: 'train', view: { parts: ['power', 'goingTrain', 'escapement'], cam: CAM.train }, right: true, next: 'Keep the gears', say: 'Much slower. The big wheel now barely creeps while the last little wheel whirls. But watch that wheel: it keeps <b>speeding up</b>. Gears stretch out the push. They don\'t control it.' },
      ]);
    },
  },
  {
    title: 'Stop it running away',
    text: '<p>The last wheel (copper) is racing. What would you put next to it?</p>',
    view: { parts: ['power', 'goingTrain', 'escapement'], cam: CAM.train },
    setup() {
      setMode('train');
      choices([
        { name: 'A spinning fan', sub: 'Paddles that push against air', mode: 'fan', view: { parts: ['power', 'goingTrain', 'escapement'], cam: CAM.train, fan: true }, say: 'Better: the air holds it to a steadier speed. But that speed depends on the weight, the dust and the air itself. Steady-ish is not the same as on time.' },
        { name: 'A rocking catch', sub: 'Two hooks over the toothed wheel', mode: 'caught', view: { parts: ['power', 'goingTrain', 'escapement'], cam: CAM.catch, anchor: true }, right: true, next: 'Try the catch', say: 'Stopped dead. One hook sits against one tooth, and the whole weight waits behind it. This catch is called the <b>anchor</b>.' },
        { name: 'A second weight', sub: 'Pulling the other way', mode: 'held', say: 'Two equal pulls cancel, and nothing moves at all. You need it to move, just a little at a time.' },
      ]);
    },
  },
  {
    title: 'You be the timekeeper',
    text: '<p>Rock the catch yourself. Tap the button at a steady pace and watch the toothed wheel.</p>',
    view: { parts: ['power', 'goingTrain', 'escapement'], cam: CAM.catch, anchor: true },
    setup() {
      setMode('hand'); sim.taps = 0; sim.gaps = []; sim.rock = -1;
      bigButton('Rock the catch', () => {
        const now = performance.now();
        if (sim.taps) sim.gaps.push((now - sim.tapAt) / 1000);
        sim.tapAt = now; sim.taps++; sim.rock *= -1;
        sim.esc -= STEP; // one rock, one small step
        audio.playTick(sim.taps % 2 === 0, 0.9);
        if (sim.taps === 8) {
          const g = sim.gaps.slice(-7);
          feedback(`Each rock let the wheel move <b>one small step</b>, no matter how hard the weight pulls. But your gaps ran from ${Math.min(...g).toFixed(2)} to ${Math.max(...g).toFixed(2)} seconds. A clock needs something that rocks more evenly than a thumb.`, true);
          showNext('Find something steadier');
        }
      });
    },
  },
  {
    title: 'What rocks evenly on its own?',
    text: '<p>Pick the part that will rock the catch for you.</p>',
    view: { parts: ['power', 'goingTrain', 'escapement'], cam: CAM.catch, anchor: true },
    setup() {
      setMode('caught');
      choices([
        { name: 'A stiff spring', sub: 'Holds the catch in place', mode: 'caught', say: 'The spring holds the catch still, so nothing ever gets through.' },
        { name: 'A pendulum', sub: 'A weight on a long rod', mode: 'run', view: { parts: ['power', 'goingTrain', 'escapement', 'pendulum'], cam: CAM.swing, anchor: true }, right: true, next: 'Make it keep time', say: '<b>Tick, tock.</b> The pendulum rocks the catch, and each swing lets one tooth through. In return, the wheel gives the pendulum a tiny push so it doesn\'t die out. A pendulum takes <i>almost</i> the same time for a big swing as a small one, so the catch keeps its swing small and even.' },
        { name: 'A loose flap', sub: 'Knocked about by the wheel', mode: 'flap', say: 'The wheel bats it out of the way and races through. The flap has no rhythm of its own.' },
      ]);
    },
  },
  {
    title: 'Keep good time',
    text: '<p>The new hand should go round once in <b>exactly 60 seconds</b>. Yours doesn\'t. Change the length of the pendulum until it gains or loses less than a minute a day.</p>',
    view: { parts: ['power', 'goingTrain', 'escapement', 'pendulum', 'hands'], cam: CAM.swing, anchor: true, hands: 'sec' },
    setup() {
      sim.length = START_LEN; setMode('run');
      const c = $('g-controls');
      c.innerHTML = '<label class="slider-row"><span>Rod length <b id="g-len"></b></span><input id="g-sl" type="range" min="50" max="150" step="0.5"></label><div class="g-nudges"></div>';
      let moves = 0;
      const apply = (cm) => {
        sim.length = Math.max(0.5, Math.min(1.5, Math.round(cm * 10) / 1000));
        $('g-len').textContent = `${(sim.length * 100).toFixed(1)} cm`;
        $('g-sl').value = sim.length * 100;
        const d = dailyDriftSeconds(sim.length);
        if (Math.abs(d) <= 60) { feedback('<b>On time.</b> About one metre of rod gives one tick a second. Longer swings slower, shorter swings faster, and that is how real clocks are adjusted.', true); showNext('Add hands'); }
        else {
          $('g-next').hidden = true;
          if (moves > 3) feedback(d > 0 ? 'It runs <b>fast</b>. Try a longer rod.' : 'It runs <b>slow</b>. Try a shorter rod.');
        }
      };
      $('g-sl').addEventListener('input', (e) => { moves++; apply(Number(e.target.value)); });
      [['−1 cm', -1], ['−1 mm', -0.1], ['+1 mm', 0.1], ['+1 cm', 1]].forEach(([l, v]) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'pill'; b.textContent = l;
        b.addEventListener('click', () => { moves++; apply(sim.length * 100 + v); });
        c.querySelector('.g-nudges').appendChild(b);
      });
      $('g-len').textContent = `${(sim.length * 100).toFixed(1)} cm`;
      $('g-sl').value = sim.length * 100;
    },
  },
  {
    title: 'Count the minutes and hours',
    text: '<p>Time now runs 600 times faster so you can see the gears turn. A big hand on the middle shaft goes round once an hour: that\'s your minute hand.</p><p>How will you drive an <b>hour</b> hand?</p>',
    view: { parts: ['escapement', 'goingTrain', 'hands'], cam: CAM.face, anchor: true, hands: 'min' },
    setup() {
      sim.length = L_NOMINAL; setMode('fast');
      const base = { parts: ['escapement', 'goingTrain', 'hands'], cam: CAM.face };
      choices([
        { name: 'Fix it to the same shaft', sub: 'Both hands on one rod', mode: 'fast', view: { ...base, hands: 'same' }, say: 'Both hands go round together, once an hour. An hour hand has to be 12 times slower.' },
        { name: 'Gear it down 12 to 1', sub: 'Two more pairs of little gears', mode: 'fast', view: { ...base, parts: ['escapement', 'goingTrain', 'hands', 'motionWork'], hands: 'all' }, right: true, next: 'Close up the clock', say: 'One pair slows it 3 times, the next 4 times: 3 × 4 = <b>12</b>. The hour hand rides on a hollow tube round the minute shaft.' },
        { name: 'Put it on the first big wheel', sub: 'The one with the rope', mode: 'fast', view: { ...base, parts: ['escapement', 'goingTrain', 'hands', 'power'], hands: 'great' }, say: 'That wheel turns once every 6 hours, and backwards. An hour hand needs once every 12.' },
      ]);
    },
  },
  {
    title: 'Your clock',
    text: '<p>You built it, and it\'s set to your phone\'s time.</p><p><b>The whole idea in one line:</b> the weight turns the gears, and the pendulum only lets them move one small step at a time.</p>',
    view: { parts: PART_KEYS, cam: CAM.whole, anchor: true, hands: 'all' },
    setup() {
      sim.length = L_NOMINAL; setMode('live');
      bigButton('See inside', (b) => {
        view.xray = !view.xray;
        b.textContent = view.xray ? 'Close the case' : 'See inside';
      });
      showNext('Build it again');
    },
  },
];

function go(i) {
  stepIdx = i;
  const s = STEPS[i];
  view = { ...PLAIN, ...s.view };
  $('g-eyebrow').textContent = i === 7 ? 'Finished' : `Part ${i + 1} of 7`;
  $('g-title').textContent = s.title;
  $('g-text').innerHTML = s.text;
  $('g-controls').innerHTML = '';
  $('g-choices').innerHTML = '';
  $('g-feedback').hidden = true;
  $('g-next').hidden = true;
  $('g-back').style.visibility = i ? 'visible' : 'hidden';
  [...$('g-dots').children].forEach((d, k) => d.classList.toggle('done', k <= i));
  meter('');
  s.setup();
  window.scrollTo({ top: 0 });
}
$('g-dots').innerHTML = STEPS.slice(0, 7).map(() => '<i></i>').join('');
$('g-next').addEventListener('click', () => go((stepIdx + 1) % STEPS.length));
$('g-back').addEventListener('click', () => go(Math.max(0, stepIdx - 1)));
$('g-sound').addEventListener('click', () => {
  const on = !audio.isEnabled();
  audio.setEnabled(on);
  $('g-sound').setAttribute('aria-pressed', String(on));
  $('g-sound').textContent = on ? 'Sound: On' : 'Sound: Off';
});

/* ---------- 3D ---------- */
const canvas = $('g-canvas');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); }
catch (e) { $('g-fallback').hidden = false; }

if (renderer) start();

function start() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor('#1b110b', 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  const scene = new THREE.Scene();
  scene.environment = createStudioEnvironment(renderer);
  scene.add(new THREE.HemisphereLight('#ffe7c4', '#312116', 0.65));
  const key = new THREE.DirectionalLight('#fff0d2', 2.1); key.position.set(8, 12, 14); scene.add(key);
  const rim = new THREE.DirectionalLight('#86c9bd', 0.75); rim.position.set(-10, 4, -8); scene.add(rim);
  const { root, parts, refs } = buildClockScene();
  scene.add(root);

  // Fan (air brake) that is not part of the finished clock.
  const fan = new THREE.Group();
  const fanMat = new THREE.MeshStandardMaterial({ color: '#86c9bd', metalness: 0.5, roughness: 0.4 });
  for (let k = 0; k < 4; k++) {
    const arm = new THREE.Group();
    const vane = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.06), fanMat);
    vane.position.x = 1.25; arm.add(vane);
    const rod = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.07, 0.05), fanMat);
    rod.position.x = 0.5; arm.add(rod);
    arm.rotation.z = (k * Math.PI) / 2; fan.add(arm);
  }
  fan.position.set(CLOCK.arbors.escape.x, CLOCK.arbors.escape.y, 0.9);
  scene.add(fan);

  // A plain ring of marks so the seconds hand can be read before there is a dial.
  const ring = new THREE.Group();
  const ringMat = new THREE.MeshBasicMaterial({ color: '#f4e7b8' });
  ring.add(new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.025, 8, 64), ringMat));
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6, mark = new THREE.Mesh(new THREE.BoxGeometry(0.05, k ? 0.2 : 0.4, 0.04), ringMat);
    mark.position.set(Math.sin(a) * 1.38, Math.cos(a) * 1.38, 0); mark.rotation.z = -a; ring.add(mark);
  }
  ring.position.set(CLOCK.arbors.escape.x, CLOCK.arbors.escape.y, CLOCK.z.secondsHand - 0.08);
  scene.add(ring);
  const secMat = refs.secondsHand.material;
  const bigMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const camera = new THREE.PerspectiveCamera(36, 1, 0.2, 120);
  const camPos = new THREE.Vector3(...CAM.power.pos), camAt = new THREE.Vector3(...CAM.power.at);
  const want = new THREE.Vector3(), wantAt = new THREE.Vector3();
  let yaw = 0, drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (drag === null) return;
    yaw = Math.max(-1.2, Math.min(1.2, yaw - (e.clientX - drag) * 0.007)); drag = e.clientX;
  });
  ['pointerup', 'pointercancel'].forEach((n) => canvas.addEventListener(n, () => { drag = null; }));
  new ResizeObserver(() => {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }).observe(canvas);

  let last = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    sim.t += dt;
    let swing = 0, secs = null;

    // What the works are doing.
    const falling = ['drop', 'heavy', 'train', 'fan'].includes(sim.mode);
    if (falling && sim.fall < 1) {
      const [acc, max] = { drop: [0.05, 0.14], heavy: [0.12, 0.3], train: [0.006, 0.07], fan: [0.03, 0.035] }[sim.mode];
      sim.fallVel = Math.min(max, sim.fallVel + acc * dt);
      sim.fall = Math.min(1, sim.fall + sim.fallVel * dt);
      if (sim.mode === 'train') sim.vel = Math.min(14, 1 + sim.t * 1.2);
      if (sim.mode === 'fan') sim.vel = Math.min(2.4, sim.t * 3) * (1 + 0.12 * Math.sin(sim.t * 1.3));
      sim.esc -= sim.vel * dt;
      if (sim.fall >= 1) { sim.vel = 0; STEPS[stepIdx].onBottom?.(); }
      const secsFallen = `${sim.t.toFixed(1)} s`;
      if (sim.fall < 1) meter(`Falling for ${secsFallen}`);
      else meter(`Hit the bottom after ${secsFallen}`);
    } else if (sim.mode === 'flap') {
      sim.esc -= 9 * dt; meter('Racing');
    } else if (sim.mode === 'caught') {
      meter('Held by the catch');
    } else if (sim.mode === 'hand') {
      meter(sim.gaps.length ? `Ticks: ${sim.taps} · last gap ${sim.gaps.at(-1).toFixed(2)} s` : `Ticks: ${sim.taps}`);
    } else if (sim.mode === 'run' || sim.mode === 'live') {
      if (sim.mode === 'live') sim.phase = deviceSeconds() * Math.PI;
      else sim.phase += dt * (2 * Math.PI) / pendulumPeriod(sim.length);
      const e = evaluateEscapementBeat(sim.phase);
      sim.esc = e.escapeAngle; swing = e.pendulumAngle;
      if (e.beatIndex !== sim.lastBeat) { if (e.beatIndex === sim.lastBeat + 1) audio.playTick(e.beatIndex % 2 === 1, 0.7); sim.lastBeat = e.beatIndex; }
      if (sim.mode === 'live') {
        meter(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' }));
      } else if (stepIdx === 5) {
        const d = dailyDriftSeconds(sim.length);
        const off = Math.abs(d) >= 120 ? `${Math.round(Math.abs(d) / 60)} minutes` : `${Math.round(Math.abs(d))} seconds`;
        meter(`One turn of the hand: <b>${(30 * pendulumPeriod(sim.length)).toFixed(1)} s</b><br>${Math.abs(d) < 1 ? 'Right on time' : `${d > 0 ? 'Gains' : 'Loses'} ${off} a day`}`);
      } else meter('');
    } else if (sim.mode === 'fast') {
      secs = 36600 + sim.t * 600; sim.esc = -secs * STEP;
      const h = Math.floor(secs / 3600) % 12 || 12;
      meter(`Speeded up · ${h}:${String(Math.floor(secs / 60) % 60).padStart(2, '0')}`);
    } else meter('');

    // Draw it.
    const a = computeTrainAngles(sim.esc);
    for (const k of ['escapeWheel', 'escapePinion', 'thirdWheel', 'thirdPinion', 'centerWheel', 'centerPinion', 'cannonPinion', 'minuteWheel', 'minutePinion', 'hourWheel', 'greatWheel']) refs[k].rotation.z = a[k];
    let drum = a.greatWheel, fall = 0.14;
    if (falling || sim.mode === 'held') {
      // Time is squeezed: the whole drop takes one turn of the drum.
      fall = falling ? sim.fall : 0;
      drum = a.greatWheel + fall * ((TOP - BOTTOM) / CLOCK.drum.radius);
      refs.greatWheel.rotation.z = drum;
    }
    refs.drumMesh.rotation.z = refs.ratchetMesh.rotation.z = drum;
    refs.setWeightY(TOP + (BOTTOM - TOP) * fall);

    const dSec = a.escapeWheel - BASE.escapeWheel, dMin = a.centerWheel - BASE.centerWheel, dHour = a.hourWheel - BASE.hourWheel;
    refs.secondsHand.rotation.z = dSec;
    const lone = view.hands === 'sec';
    ring.visible = lone;
    refs.secondsHand.scale.setScalar(lone ? 2 : 1);
    refs.secondsHand.material = lone ? bigMat : secMat;
    refs.minuteHand.rotation.z = dMin;
    refs.hourHand.rotation.z = view.hands === 'same' ? dMin : view.hands === 'great' ? a.greatWheel - BASE.greatWheel : dHour;
    refs.minuteHand.visible = view.hands !== 'sec';
    refs.hourHand.visible = ['all', 'same', 'great'].includes(view.hands);
    refs.hourSleeve.visible = view.hands === 'all';

    refs.pendulumPivot.rotation.z = swing;
    let rock = swing;
    if (sim.mode === 'hand') { sim.rockNow += (sim.rock * 0.14 - sim.rockNow) * Math.min(1, dt * 18); rock = sim.rockNow; }
    else if (sim.mode === 'caught') rock = -0.14;
    else if (sim.mode === 'flap') rock = 0.14 * Math.sin(sim.t * 31);
    refs.anchorGroup.rotation.z = rock;
    refs.anchorGroup.visible = view.anchor;
    refs.setPendulumVisual(sim.length === START_LEN || stepIdx === 5 ? sim.length : L_NOMINAL, 1.8);
    refs.leftCue.visible = refs.rightCue.visible = false;
    fan.visible = view.fan;
    fan.rotation.z = sim.esc * 1.0;

    for (const k of PART_KEYS) {
      const g = parts[k];
      let alpha = view.parts.includes(k) ? 1 : 0;
      if (view.xray) alpha *= ({ dial: 0, case: 0.12, frontPlate: 0.3 }[k] ?? 1);
      g.visible = alpha > 0;
      for (const m of g.userData.materials) {
        m.opacity = (m.userData.baseOpacity ?? 1) * alpha;
        m.depthWrite = m.opacity >= 0.96;
      }
    }

    want.set(...view.cam.pos); wantAt.set(...view.cam.at);
    const k = 1 - Math.exp(-dt / 0.25);
    camPos.lerp(want, k); camAt.lerp(wantAt, k);
    const off = camPos.clone().sub(camAt).applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw);
    camera.position.copy(camAt).add(off);
    camera.lookAt(camAt);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
  go(0);
}
