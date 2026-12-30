// Pure horological constants, exact gear-meshing kinematics, pendulum physics,
// and scroll-choreographed 3D poses. Zero Three.js dependency so Node tests import directly.

export const GRAVITY = 9.80665;
export const L_NOMINAL = GRAVITY / (Math.PI * Math.PI); // 0.9936214 m -> exact 2.000 s full period (1.000 s beat)
export const MAX_PENDULUM_AMP = 0.145; // ~8.3 deg authentic regulator swing
export const DIAL_RADIUS = 3.2;

// Exact pendulum full period (left -> right -> left) in seconds.
export function pendulumPeriod(lengthM) {
  const L = Math.max(0.05, Number(lengthM));
  return 2 * Math.PI * Math.sqrt(L / GRAVITY);
}

// Daily clock drift in seconds/day relative to an ideal 2.000 s pendulum.
// Positive means the clock runs fast; negative means slow.
export function dailyDriftSeconds(lengthM) {
  const T = pendulumPeriod(lengthM);
  return 86400 * (2 / T - 1);
}

// Shaft positions computed from exact pitch-radius circle intersections so
// center distances equal Rp1 + Rp2 to machine precision.
const M_GREAT_CENTER = 0.048;
const M_CENTER_THIRD = 0.044;
const M_THIRD_ESCAPE = 0.036;
const M_MOTION = 0.048;

const GREAT_Z = 72;
const CENTER_PINION_Z = 12;
const CENTER_WHEEL_Z = 60;
const THIRD_PINION_Z = 8;
const THIRD_WHEEL_Z = 64;
const ESCAPE_PINION_Z = 8;
const ESCAPE_WHEEL_Z = 30;
const CANNON_PINION_Z = 10;
const MINUTE_WHEEL_Z = 30;
const MINUTE_PINION_Z = 8;
const HOUR_WHEEL_Z = 32;

const DIST_GREAT_CENTER = (M_GREAT_CENTER * (GREAT_Z + CENTER_PINION_Z)) / 2; // 2.016
const GREAT_ANGLE = Math.atan2(-1.6514, -1.1563); // lower-left placement

const ESCAPE_Y = 1.72;
const DIST_CENTER_THIRD = (M_CENTER_THIRD * (CENTER_WHEEL_Z + THIRD_PINION_Z)) / 2; // 1.496
const DIST_THIRD_ESCAPE = (M_THIRD_ESCAPE * (THIRD_WHEEL_Z + ESCAPE_PINION_Z)) / 2; // 1.296
const THIRD_Y =
  (DIST_CENTER_THIRD * DIST_CENTER_THIRD - DIST_THIRD_ESCAPE * DIST_THIRD_ESCAPE + ESCAPE_Y * ESCAPE_Y) /
  (2 * ESCAPE_Y);
const THIRD_X = Math.sqrt(DIST_CENTER_THIRD * DIST_CENTER_THIRD - THIRD_Y * THIRD_Y);

const DIST_MOTION = (M_MOTION * (CANNON_PINION_Z + MINUTE_WHEEL_Z)) / 2; // 0.960
const MOTION_ANGLE = (5 * Math.PI) / 6; // 150 deg (upper-left behind dial)

const ESCAPE_R_TIP = 0.92;
const ESCAPE_R_ROOT = 0.72;
const ANCHOR_HALF_SPAN = Math.PI / 4; // 45 deg -> 90 deg total span = 7.5 teeth of a 30-tooth wheel
const ANCHOR_PIVOT_Y = ESCAPE_Y + ESCAPE_R_TIP / Math.cos(ANCHOR_HALF_SPAN);

export const CLOCK = {
  dialRadius: DIAL_RADIUS,
  z: {
    pendulum: -1.32,
    backPlate: -0.96,
    escapeWheel: -0.62,
    anchor: -0.62,
    drum: -0.48,
    thirdWheel: -0.32,
    escapePinion: -0.32,
    greatWheel: 0.0,
    centerPinion: 0.0,
    centerWheel: 0.36,
    thirdPinion: 0.36,
    frontPlate: 0.72,
    cannonPinion: 1.05,
    minuteWheel: 1.05,
    minutePinion: 1.35,
    hourWheel: 1.35,
    dial: 1.85,
    hourHand: 2.0,
    secondsHand: 2.06,
    minuteHand: 2.15,
    bezel: 2.35,
  },
  arbors: {
    center: { x: 0, y: 0 },
    great: {
      x: DIST_GREAT_CENTER * Math.cos(GREAT_ANGLE),
      y: DIST_GREAT_CENTER * Math.sin(GREAT_ANGLE),
    },
    third: { x: THIRD_X, y: THIRD_Y },
    escape: { x: 0, y: ESCAPE_Y },
    anchor: { x: 0, y: ANCHOR_PIVOT_Y },
    minute: {
      x: DIST_MOTION * Math.cos(MOTION_ANGLE),
      y: DIST_MOTION * Math.sin(MOTION_ANGLE),
    },
  },
  drum: {
    radius: 0.68,
    ratchetTeeth: 24,
    ratchetRadius: 0.54,
    weightRadius: 0.44,
    weightHeight: 1.9,
    topY: -2.95,
    bottomY: -7.1,
  },
  gears: {
    greatWheel: { teeth: GREAT_Z, module: M_GREAT_CENTER, rp: (M_GREAT_CENTER * GREAT_Z) / 2, thickness: 0.14 },
    centerPinion: { teeth: CENTER_PINION_Z, module: M_GREAT_CENTER, rp: (M_GREAT_CENTER * CENTER_PINION_Z) / 2, thickness: 0.24 },
    centerWheel: { teeth: CENTER_WHEEL_Z, module: M_CENTER_THIRD, rp: (M_CENTER_THIRD * CENTER_WHEEL_Z) / 2, thickness: 0.12 },
    thirdPinion: { teeth: THIRD_PINION_Z, module: M_CENTER_THIRD, rp: (M_CENTER_THIRD * THIRD_PINION_Z) / 2, thickness: 0.22 },
    thirdWheel: { teeth: THIRD_WHEEL_Z, module: M_THIRD_ESCAPE, rp: (M_THIRD_ESCAPE * THIRD_WHEEL_Z) / 2, thickness: 0.12 },
    escapePinion: { teeth: ESCAPE_PINION_Z, module: M_THIRD_ESCAPE, rp: (M_THIRD_ESCAPE * ESCAPE_PINION_Z) / 2, thickness: 0.22 },
    escapeWheel: { teeth: ESCAPE_WHEEL_Z, rTip: ESCAPE_R_TIP, rRoot: ESCAPE_R_ROOT, thickness: 0.12 },
    cannonPinion: { teeth: CANNON_PINION_Z, module: M_MOTION, rp: (M_MOTION * CANNON_PINION_Z) / 2, thickness: 0.22 },
    minuteWheel: { teeth: MINUTE_WHEEL_Z, module: M_MOTION, rp: (M_MOTION * MINUTE_WHEEL_Z) / 2, thickness: 0.12 },
    minutePinion: { teeth: MINUTE_PINION_Z, module: M_MOTION, rp: (M_MOTION * MINUTE_PINION_Z) / 2, thickness: 0.22 },
    hourWheel: { teeth: HOUR_WHEEL_Z, module: M_MOTION, rp: (M_MOTION * HOUR_WHEEL_Z) / 2, thickness: 0.12 },
  },
  anchor: {
    halfSpan: ANCHOR_HALF_SPAN,
    lockRadius: ESCAPE_R_TIP,
    pivotY: ANCHOR_PIVOT_Y,
  },
  ratios: {
    greatToCenter: GREAT_Z / CENTER_PINION_Z, // 6
    centerToThird: CENTER_WHEEL_Z / THIRD_PINION_Z, // 7.5
    thirdToEscape: THIRD_WHEEL_Z / ESCAPE_PINION_Z, // 8
    centerToEscape: (CENTER_WHEEL_Z / THIRD_PINION_Z) * (THIRD_WHEEL_Z / ESCAPE_PINION_Z), // 60
    cannonToMinute: CANNON_PINION_Z / MINUTE_WHEEL_Z, // 1/3
    minuteToHour: MINUTE_PINION_Z / HOUR_WHEEL_Z, // 1/4
    cannonToHour: (CANNON_PINION_Z / MINUTE_WHEEL_Z) * (MINUTE_PINION_Z / HOUR_WHEEL_Z), // 1/12
  },
};

// Contact vector angle from shaft a to shaft b.
export function contactAngleBetween(a, b) {
  return Math.atan2(b.y - a.y, b.x - a.x);
}

export const CONTACT_ANGLES = {
  escapeToThird: contactAngleBetween(CLOCK.arbors.escape, CLOCK.arbors.third),
  thirdToCenter: contactAngleBetween(CLOCK.arbors.third, CLOCK.arbors.center),
  centerToGreat: contactAngleBetween(CLOCK.arbors.center, CLOCK.arbors.great),
  centerToMinute: contactAngleBetween(CLOCK.arbors.center, CLOCK.arbors.minute),
  minuteToCenter: contactAngleBetween(CLOCK.arbors.minute, CLOCK.arbors.center),
};

// Exact meshing angle of driven gear 2 given driver gear 1 angle (tooth 0 at local angle 0).
export function computeMeshedAngle(theta1, z1, z2, contactAngle) {
  return contactAngle + Math.PI + Math.PI / z2 - (z1 / z2) * (theta1 - contactAngle);
}

// Compute every gear & hand angle from the escape wheel angle so every mesh stays exact.
export function computeTrainAngles(escapeAngle) {
  const { gears } = CLOCK;
  const thirdWheel = computeMeshedAngle(
    escapeAngle,
    gears.escapePinion.teeth,
    gears.thirdWheel.teeth,
    CONTACT_ANGLES.escapeToThird
  );
  const centerWheel = computeMeshedAngle(
    thirdWheel,
    gears.thirdPinion.teeth,
    gears.centerWheel.teeth,
    CONTACT_ANGLES.thirdToCenter
  );
  const greatWheel = computeMeshedAngle(
    centerWheel,
    gears.centerPinion.teeth,
    gears.greatWheel.teeth,
    CONTACT_ANGLES.centerToGreat
  );
  const minuteWheel = computeMeshedAngle(
    centerWheel,
    gears.cannonPinion.teeth,
    gears.minuteWheel.teeth,
    CONTACT_ANGLES.centerToMinute
  );
  const hourWheel = computeMeshedAngle(
    minuteWheel,
    gears.minutePinion.teeth,
    gears.hourWheel.teeth,
    CONTACT_ANGLES.minuteToCenter
  );
  return {
    escapeWheel: escapeAngle,
    escapePinion: escapeAngle,
    thirdWheel,
    thirdPinion: thirdWheel,
    centerWheel,
    centerPinion: centerWheel,
    cannonPinion: centerWheel,
    greatWheel,
    minuteWheel,
    minutePinion: minuteWheel,
    hourWheel,
    // Hand angles (CW = negative rotation.z). Offset independently by caller to set display time.
    secondsHand: escapeAngle,
    minuteHand: centerWheel,
    hourHand: hourWheel,
  };
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpVec3(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

// Evaluate deadbeat Graham escapement motion for continuous beat phase.
// Each PI radians of phase is one half-swing (1 beat = 1 s at nominal pendulum length).
export function evaluateEscapementBeat(phase, smoothBlend = 0) {
  const stepAngle = Math.PI / CLOCK.gears.escapeWheel.teeth; // 6 deg per beat (30 teeth -> 60 beats/rev)
  const rawBeats = phase / Math.PI;
  const halfIndex = Math.floor(rawBeats);
  const u = rawBeats - halfIndex; // [0, 1) within this half-swing

  // Half-swing pendulum angle crosses 0 at u = 0 and u = 1? Use -cos(phase) or sin(phase)?
  // With sin(phase): extremes at u = 0.5! Let's shift by PI/2 so extreme is at u = 0 and zero crossing at u = 0.5!
  // Then impulse window [0.36, 0.64] sits cleanly right around zero crossing (bottom dead center)!
  const pendulumAngle = -MAX_PENDULUM_AMP * Math.cos(phase);

  // Deadbeat profile: locked while swinging toward bottom (0..0.36), smooth impulse push
  // across center (0.36..0.64), then locked on opposite pallet during supplementary arc (0.64..1.0).
  const impStart = 0.36;
  const impEnd = 0.64;
  const stepProgress = smoothstep(impStart, impEnd, u);
  const steppedBeats = halfIndex + stepProgress;
  const deadbeatEscapeAngle = -steppedBeats * stepAngle;
  const smoothEscapeAngle = -rawBeats * stepAngle;
  const escapeAngle = lerp(deadbeatEscapeAngle, smoothEscapeAngle, clamp01(smoothBlend));

  // Discrete beat fires right at drop (u = 0.64) when the tooth hits the opposite pallet face.
  const beatIndex = halfIndex + (u >= impEnd ? 1 : 0);
  const activePallet = halfIndex % 2 === 0 ? 'left' : 'right';

  let stage = 'lock';
  let impulseStrength = 0;
  if (u >= impStart && u < impEnd) {
    stage = 'impulse';
    impulseStrength = Math.sin(((u - impStart) / (impEnd - impStart)) * Math.PI);
  } else if (u >= impEnd && u < impEnd + 0.14) {
    stage = 'drop';
    impulseStrength = 1 - (u - impEnd) / 0.14;
  }

  return {
    pendulumAngle,
    escapeAngle,
    stage,
    activePallet,
    impulseStrength,
    beatIndex,
    u,
  };
}

// 9 scrollytelling chapters. Part keys match scene assemblies in geometry.js / scene.js.
export const PART_KEYS = [
  'case',
  'pendulum',
  'backPlate',
  'escapement',
  'power',
  'goingTrain',
  'frontPlate',
  'motionWork',
  'dial',
  'hands',
];

export const CHAPTERS = [
  {
    id: 'working',
    label: 'Working clock',
    title: 'A Working Pendulum Clock',
    camPos: [6.4, -0.8, 26.8],
    camTarget: [0, -1.6, -0.2],
    offsets: {
      case: [0, 0, 0],
      pendulum: [0, 0, 0],
      backPlate: [0, 0, 0],
      escapement: [0, 0, 0],
      power: [0, 0, 0],
      goingTrain: [0, 0, 0],
      frontPlate: [0, 0, 0],
      motionWork: [0, 0, 0],
      dial: [0, 0, 0],
      hands: [0, 0, 0],
    },
    opacity: {
      case: 1,
      pendulum: 1,
      backPlate: 1,
      escapement: 1,
      power: 1,
      goingTrain: 1,
      frontPlate: 1,
      motionWork: 1,
      dial: 1,
      hands: 1,
    },
  },
  {
    id: 'exploded',
    label: 'Pulled apart',
    title: 'Four Jobs, One Clock',
    camPos: [9.5, 2.2, 31.0],
    camTarget: [0.6, -1.0, 0.4],
    offsets: {
      case: [-5.6, 0.0, -5.2],
      pendulum: [-2.2, -1.4, -3.4],
      backPlate: [-1.4, 0.0, -2.0],
      escapement: [-0.2, 2.6, -0.5],
      power: [-3.8, -0.8, 0.2],
      goingTrain: [0.0, 0.0, 0.8],
      frontPlate: [2.2, 0.0, 2.2],
      motionWork: [3.9, 0.3, 3.6],
      dial: [6.4, 0.0, 4.9],
      hands: [6.4, 0.0, 6.4],
    },
    opacity: {
      case: 0.45,
      pendulum: 1,
      backPlate: 0.8,
      escapement: 1,
      power: 1,
      goingTrain: 1,
      frontPlate: 0.52,
      motionWork: 1,
      dial: 0.72,
      hands: 1,
    },
  },
  {
    id: 'power',
    label: 'Power',
    title: 'Power: Gravity & the Weight',
    camPos: [2.6, -2.6, 13.8],
    camTarget: [-1.45, -3.55, -0.25],
    offsets: {
      case: [0, 0, -4.0],
      pendulum: [0, 0, -3.2],
      backPlate: [0, 0, -1.2],
      escapement: [0, 1.8, -1.0],
      power: [0, 0, 0],
      goingTrain: [0.9, 0.3, 1.2],
      frontPlate: [0, 0, 2.0],
      motionWork: [0, 0, 3.0],
      dial: [0, 0, 4.2],
      hands: [0, 0, 4.8],
    },
    opacity: {
      case: 0.0,
      pendulum: 0.0,
      backPlate: 0.28,
      escapement: 0.0,
      power: 1,
      goingTrain: 0.16,
      frontPlate: 0.0,
      motionWork: 0.0,
      dial: 0.0,
      hands: 0.0,
    },
  },
  {
    id: 'pendulum',
    label: 'Rhythm',
    title: 'Rhythm: The Pendulum',
    camPos: [3.4, -1.8, 16.5],
    camTarget: [0.0, -2.7, -1.2],
    offsets: {
      case: [0, 0, -3.6],
      pendulum: [0, 0, 0],
      backPlate: [0, 0, -0.2],
      escapement: [0, 0, 0],
      power: [-2.0, -0.8, 0.4],
      goingTrain: [1.5, 0, 1.0],
      frontPlate: [0, 0, 2.0],
      motionWork: [0, 0, 3.0],
      dial: [0, 0, 4.4],
      hands: [0, 0, 5.0],
    },
    opacity: {
      case: 0.0,
      pendulum: 1,
      backPlate: 0.24,
      escapement: 0.25,
      power: 0.0,
      goingTrain: 0.0,
      frontPlate: 0.0,
      motionWork: 0.0,
      dial: 0.0,
      hands: 0.0,
    },
  },
  {
    id: 'escapement',
    label: 'Escapement',
    title: 'The Handshake: Escape Wheel & Anchor',
    camPos: [0.85, 2.55, 4.2],
    camTarget: [0.0, 2.25, -0.62],
    offsets: {
      case: [0, 0, -3.0],
      pendulum: [0, 0, 0],
      backPlate: [0, 0, 0],
      escapement: [0, 0, 0],
      power: [0, 0, 0],
      goingTrain: [0, 0, 0.5],
      frontPlate: [0, 0, 2.0],
      motionWork: [0, 0, 3.2],
      dial: [0, 0, 4.6],
      hands: [0, 0, 5.2],
    },
    opacity: {
      case: 0.0,
      pendulum: 0.72,
      backPlate: 0.2,
      escapement: 1,
      power: 0.0,
      goingTrain: 0.14,
      frontPlate: 0.0,
      motionWork: 0.0,
      dial: 0.0,
      hands: 0.0,
    },
  },
  {
    id: 'train',
    label: 'Going train',
    title: 'Counting: The Going Train',
    camPos: [2.8, 0.55, 11.4],
    camTarget: [-0.25, -0.05, 0.0],
    offsets: {
      case: [0, 0, -4.0],
      pendulum: [0, 0, -0.6],
      backPlate: [0, 0, 0],
      escapement: [0, 0, 0],
      power: [0, 0, 0],
      goingTrain: [0, 0, 0],
      frontPlate: [0, 0, 2.2],
      motionWork: [0, 0, 3.6],
      dial: [0, 0, 5.0],
      hands: [0, 0, 5.6],
    },
    opacity: {
      case: 0.0,
      pendulum: 0.35,
      backPlate: 0.38,
      escapement: 1,
      power: 1,
      goingTrain: 1,
      frontPlate: 0.0,
      motionWork: 0.0,
      dial: 0.0,
      hands: 0.0,
    },
  },
  {
    id: 'motionWork',
    label: 'Motion work',
    title: 'Two Hands, One Post',
    camPos: [2.0, 0.55, 6.8],
    camTarget: [-0.28, 0.22, 1.35],
    offsets: {
      case: [0, 0, -3.5],
      pendulum: [0, 0, 0],
      backPlate: [0, 0, 0],
      escapement: [0, 0, 0],
      power: [0, 0, 0],
      goingTrain: [0, 0, 0],
      frontPlate: [0, 0, 0],
      motionWork: [0, 0, 0],
      dial: [0, 0, 3.0],
      hands: [0, 0, 0],
    },
    opacity: {
      case: 0.0,
      pendulum: 0.0,
      backPlate: 0.25,
      escapement: 0.25,
      power: 0.15,
      goingTrain: 0.35,
      frontPlate: 0.58,
      motionWork: 1,
      dial: 0.0,
      hands: 0.88,
    },
  },
  {
    id: 'frame',
    label: 'Frame & face',
    title: 'Frame, Dial & Case',
    camPos: [8.2, 0.2, 23.0],
    camTarget: [0.0, -1.2, 0.4],
    offsets: {
      case: [0, 0, 0],
      pendulum: [0, 0, 0],
      backPlate: [0, 0, 0],
      escapement: [0, 0, 0],
      power: [0, 0, 0],
      goingTrain: [0, 0, 0],
      frontPlate: [0, 0, 0],
      motionWork: [0, 0, 0],
      dial: [0, 0, 0],
      hands: [0, 0, 0],
    },
    opacity: {
      case: 0.9,
      pendulum: 1,
      backPlate: 1,
      escapement: 1,
      power: 1,
      goingTrain: 1,
      frontPlate: 1,
      motionWork: 1,
      dial: 0.58,
      hands: 1,
    },
  },
  {
    id: 'workbench',
    label: 'Workbench',
    title: 'The Complete Clock',
    camPos: [6.4, -0.8, 26.8],
    camTarget: [0, -1.6, -0.2],
    offsets: {
      case: [0, 0, 0],
      pendulum: [0, 0, 0],
      backPlate: [0, 0, 0],
      escapement: [0, 0, 0],
      power: [0, 0, 0],
      goingTrain: [0, 0, 0],
      frontPlate: [0, 0, 0],
      motionWork: [0, 0, 0],
      dial: [0, 0, 0],
      hands: [0, 0, 0],
    },
    opacity: {
      case: 1,
      pendulum: 1,
      backPlate: 1,
      escapement: 1,
      power: 1,
      goingTrain: 1,
      frontPlate: 1,
      motionWork: 1,
      dial: 1,
      hands: 1,
    },
  },
];

// Interpolate camera, per-part offsets, and opacities for continuous scroll progress [0, 8].
export function evaluateScenePose(progress) {
  const maxIdx = CHAPTERS.length - 1;
  const p = Math.max(0, Math.min(maxIdx, Number(progress) || 0));
  const i0 = Math.floor(p);
  const i1 = Math.min(maxIdx, i0 + 1);
  const t = smoothstep(0, 1, p - i0);
  const a = CHAPTERS[i0];
  const b = CHAPTERS[i1];

  const offsets = {};
  const opacity = {};
  for (const key of PART_KEYS) {
    offsets[key] = lerpVec3(a.offsets[key], b.offsets[key], t);
    opacity[key] = lerp(a.opacity[key], b.opacity[key], t);
  }

  return {
    chapterIndex: Math.round(p),
    i0,
    i1,
    t,
    camPos: lerpVec3(a.camPos, b.camPos, t),
    camTarget: lerpVec3(a.camTarget, b.camTarget, t),
    offsets,
    opacity,
  };
}
