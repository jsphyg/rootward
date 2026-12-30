// Unit checks for pendulum clock physics, gear meshing, escapement timing, and scroll poses.
// Run: node subjects/pendulum-clock/tests/physics.test.js

const assert = require('assert');
const path = require('path');
const { pathToFileURL } = require('url');

async function main() {
  const mod = await import(pathToFileURL(path.join(__dirname, '..', 'site', 'physics.js')).href);
  const {
    CLOCK,
    CONTACT_ANGLES,
    L_NOMINAL,
    PART_KEYS,
    CHAPTERS,
    pendulumPeriod,
    dailyDriftSeconds,
    computeTrainAngles,
    evaluateEscapementBeat,
    evaluateScenePose,
  } = mod;

  let n = 0;
  const ok = (name, cond, detail = '') => {
    assert.ok(cond, `${name}${detail ? ' — ' + detail : ''}`);
    n++;
  };
  const near = (name, got, want, tol) => {
    ok(name, Math.abs(got - want) <= tol, `got ${got}, want ${want} ± ${tol}`);
  };
  const wrapPi = (a) => {
    let r = (a + Math.PI) % (2 * Math.PI);
    if (r < 0) r += 2 * Math.PI;
    return r - Math.PI;
  };
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  // 1. Pendulum period & daily drift
  near('nominal pendulum has 2.000 s period', pendulumPeriod(L_NOMINAL), 2.0, 1e-4);
  near('quarter length halves period to 1.000 s', pendulumPeriod(L_NOMINAL / 4), 1.0, 1e-4);
  near('4x length doubles period to 4.000 s', pendulumPeriod(L_NOMINAL * 4), 4.0, 1e-4);
  ok('pendulum period depends only on length (1 arg)', pendulumPeriod.length === 1);
  near('nominal daily drift is 0 s/day', dailyDriftSeconds(L_NOMINAL), 0, 1e-6);
  ok('shorter pendulum runs fast (+ s/day)', dailyDriftSeconds(L_NOMINAL * 0.99) > 0);
  ok('longer pendulum runs slow (- s/day)', dailyDriftSeconds(L_NOMINAL * 1.01) < 0);

  // 2. Exact gear ratios
  near('great -> center ratio = 6', CLOCK.ratios.greatToCenter, 6, 1e-12);
  near('center -> third ratio = 7.5', CLOCK.ratios.centerToThird, 7.5, 1e-12);
  near('third -> escape ratio = 8', CLOCK.ratios.thirdToEscape, 8, 1e-12);
  near('center -> escape ratio = 60', CLOCK.ratios.centerToEscape, 60, 1e-12);
  near('cannon -> hour motion work = 1/12', CLOCK.ratios.cannonToHour, 1 / 12, 1e-12);

  // 3. Exact center distances equal Rp1 + Rp2
  const { arbors, gears } = CLOCK;
  near(
    'great <-> center distance',
    dist(arbors.great, arbors.center),
    gears.greatWheel.rp + gears.centerPinion.rp,
    1e-4
  );
  near(
    'center <-> third distance',
    dist(arbors.center, arbors.third),
    gears.centerWheel.rp + gears.thirdPinion.rp,
    1e-4
  );
  near(
    'third <-> escape distance',
    dist(arbors.third, arbors.escape),
    gears.thirdWheel.rp + gears.escapePinion.rp,
    1e-4
  );
  near(
    'cannon <-> minute distance',
    dist(arbors.center, arbors.minute),
    gears.cannonPinion.rp + gears.minuteWheel.rp,
    1e-4
  );
  near(
    'minute pinion <-> hour wheel distance',
    dist(arbors.minute, arbors.center),
    gears.minutePinion.rp + gears.hourWheel.rp,
    1e-4
  );
  // Anchor pivot distance to escape center = rTip * sqrt(2)
  near('anchor pivot geometry', dist(arbors.anchor, arbors.escape), gears.escapeWheel.rTip * Math.SQRT2, 1e-4);

  // 4. Rotation signs & tooth-into-valley alignment across 100 angles
  const a0 = computeTrainAngles(0);
  const a1 = computeTrainAngles(-0.5); // advancing time (escape rotates CW = negative)
  ok('escape rotates CW (-)', a1.escapeWheel - a0.escapeWheel < 0);
  ok('seconds hand rotates CW (-)', a1.secondsHand - a0.secondsHand < 0);
  ok('third wheel rotates CCW (+)', a1.thirdWheel - a0.thirdWheel > 0);
  ok('center wheel rotates CW (-)', a1.centerWheel - a0.centerWheel < 0);
  ok('minute hand rotates CW (-)', a1.minuteHand - a0.minuteHand < 0);
  ok('great wheel rotates CCW (+)', a1.greatWheel - a0.greatWheel > 0);
  ok('minute wheel rotates CCW (+)', a1.minuteWheel - a0.minuteWheel > 0);
  ok('hour wheel rotates CW (-)', a1.hourHand - a0.hourHand < 0);

  // Ratio verification via delta angle
  near('delta escape / center = 60', (a1.escapeWheel - a0.escapeWheel) / (a1.centerWheel - a0.centerWheel), 60, 1e-9);
  near('delta center / great = -6', (a1.centerWheel - a0.centerWheel) / (a1.greatWheel - a0.greatWheel), -6, 1e-9);
  near('delta minute / hour = 12', (a1.minuteHand - a0.minuteHand) / (a1.hourHand - a0.hourHand), 12, 1e-9);

  // Tooth-into-valley check: whenever gear 1 places a tooth along contactAngle,
  // gear 2 must place a valley (odd multiple of PI/z2) at contactAngle + PI.
  const checkMesh = (name, theta1, z1, theta2, z2, cAng) => {
    const k = Math.round(((cAng - theta1) * z1) / (2 * Math.PI));
    const alignedTheta1 = cAng - (k * 2 * Math.PI) / z1;
    const d1 = alignedTheta1 - theta1;
    const alignedTheta2 = theta2 - (z1 / z2) * d1;
    const phaseAtContact = ((cAng + Math.PI - alignedTheta2) * z2) / Math.PI;
    const oddDist = Math.abs(wrapPi((phaseAtContact - 1) * Math.PI));
    ok(`${name} tooth-into-valley`, oddDist < 1e-8, `err=${oddDist}`);
  };
  for (let i = 0; i < 100; i++) {
    const escA = -i * 0.137;
    const t = computeTrainAngles(escA);
    checkMesh('escPin/thirdWheel', t.escapePinion, 8, t.thirdWheel, 64, CONTACT_ANGLES.escapeToThird);
    checkMesh('thirdPin/centerWheel', t.thirdPinion, 8, t.centerWheel, 60, CONTACT_ANGLES.thirdToCenter);
    checkMesh('centerPin/greatWheel', t.centerPinion, 12, t.greatWheel, 72, CONTACT_ANGLES.centerToGreat);
    checkMesh('cannonPin/minuteWheel', t.cannonPinion, 10, t.minuteWheel, 30, CONTACT_ANGLES.centerToMinute);
    checkMesh('minutePin/hourWheel', t.minutePinion, 8, t.hourWheel, 32, CONTACT_ANGLES.minuteToCenter);
  }

  // 5. Deadbeat escapement over 60 beats (1 full minute)
  let prevEscape = evaluateEscapementBeat(0).escapeAngle;
  let prevBeat = evaluateEscapementBeat(0).beatIndex;
  let lockSteps = 0;
  let sawDrop = false;
  for (let s = 1; s <= 6000; s++) {
    const phase = (s / 100) * Math.PI; // 60 beats total
    const st = evaluateEscapementBeat(phase, 0);
    ok('escape never recoils backward', st.escapeAngle <= prevEscape + 1e-12, `step ${s}: ${st.escapeAngle} > ${prevEscape}`);
    ok('beatIndex monotonic', st.beatIndex >= prevBeat && st.beatIndex <= prevBeat + 1);
    if (st.stage === 'lock' && Math.abs(st.escapeAngle - prevEscape) < 1e-12) lockSteps++;
    if (st.stage === 'drop') sawDrop = true;
    prevEscape = st.escapeAngle;
    prevBeat = st.beatIndex;
  }
  near('60 beats turn escape wheel exactly -2*PI', prevEscape, -2 * Math.PI, 1e-9);
  ok('deadbeat holds stationary during lock phase', lockSteps > 2000, `lockSteps=${lockSteps}`);
  ok('drop stage detected', sawDrop);
  near('beatIndex reached 60', prevBeat, 60, 0);

  // 6. Scroll choreography poses
  ok('9 chapters defined', CHAPTERS.length === 9);
  for (let step = 0; step <= 80; step++) {
    const p = step / 10;
    const pose = evaluateScenePose(p);
    ok(`pose(${p}) finite camPos`, pose.camPos.every(Number.isFinite));
    ok(`pose(${p}) finite camTarget`, pose.camTarget.every(Number.isFinite));
    for (const key of PART_KEYS) {
      ok(`pose(${p}).${key} finite offset`, pose.offsets[key].every(Number.isFinite));
      ok(`pose(${p}).${key} opacity in [0,1]`, pose.opacity[key] >= 0 && pose.opacity[key] <= 1);
    }
  }
  const p0 = evaluateScenePose(0);
  const p1 = evaluateScenePose(1);
  const p8 = evaluateScenePose(8);
  for (const key of PART_KEYS) {
    ok(`p=0 ${key} assembled`, p0.offsets[key].every((v) => v === 0) && p0.opacity[key] === 1);
    ok(`p=8 ${key} assembled`, p8.offsets[key].every((v) => v === 0) && p8.opacity[key] === 1);
  }
  const maxExplode = Math.max(...PART_KEYS.map((k) => Math.hypot(...p1.offsets[k])));
  ok('p=1 visibly explodes parts', maxExplode > 5, `maxExplode=${maxExplode.toFixed(2)}`);

  console.log(`${n} checks passed`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
