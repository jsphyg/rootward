// Interactive Three.js scene controller: scroll-choreographed exploded views,
// chapter-aware live physics (runaway weight, damped pendulum, deadbeat step-through,
// fast-forwarded going train & motion work, workbench X-ray), pointer orbit/zoom,
// raycasted part inspection, and projected 3D callout labels.

import * as THREE from './vendor/three.module.js';
import {
  CLOCK,
  L_NOMINAL,
  MAX_PENDULUM_AMP,
  PART_KEYS,
  computeTrainAngles,
  dailyDriftSeconds,
  evaluateEscapementBeat,
  evaluateScenePose,
  pendulumPeriod,
} from './physics.js';
import { buildClockScene, createStudioEnvironment } from './geometry.js';

const PART_INFO = {
  case: { name: 'Walnut Case & Bezel', note: 'Protects the movement from dust and drafts that disturb the pendulum.', chapter: 7 },
  pendulum: { name: 'Pendulum', note: 'Its length sets the exact tempo of every tick — about 99.4 cm for one second.', chapter: 3 },
  backPlate: { name: 'Movement Plates', note: 'Rigid brass frames that keep every gear shaft aligned within a fraction of a millimeter.', chapter: 7 },
  frontPlate: { name: 'Front Plate & Pillars', note: 'Locks the front pivot bushings in line with the back plate.', chapter: 7 },
  escapement: { name: 'Anchor Escapement', note: 'Catches one escape tooth per swing, releasing a tiny push to keep the pendulum going.', chapter: 4 },
  power: { name: 'Weight, Drum & Ratchet', note: 'Gravity turns the drum steadily while a one-way ratchet lets you wind it back up.', chapter: 2 },
  goingTrain: { name: 'Going Train', note: 'Counts fast ticks down into slow, steady turns: 60 escape turns per minute hand turn.', chapter: 5 },
  motionWork: { name: 'Motion Work (12:1)', note: 'Tucked behind the dial so the hour hand turns 12× slower around the very same post.', chapter: 6 },
  dial: { name: 'Enamel Dial', note: 'Shows hours, minutes, and a 12 o’clock sub-dial driven straight off the escape arbor.', chapter: 7 },
  hands: { name: 'Blued Steel Hands', note: 'Hour hand rides a hollow sleeve around the minute shaft for concentric time reading.', chapter: 6 },
};

// World-space anchor points for callout pins (offset along with their owning part).
const CALLOUT_DEFS = {
  exploded: [
    { id: 'power', label: '1 · Power', sub: 'Weight, drum & ratchet', part: 'power', pos: [-1.8, -4.6, -0.4] },
    { id: 'rhythm', label: '2 · Rhythm', sub: 'Pendulum & rod', part: 'pendulum', pos: [0.0, -5.6, -1.32] },
    { id: 'esc', label: '3 · Handshake', sub: 'Escape wheel & anchor', part: 'escapement', pos: [0.0, 2.95, -0.62] },
    { id: 'train', label: '4 · Counting', sub: 'Going train & motion work', part: 'goingTrain', pos: [0.0, -2.1, 0.36] },
    { id: 'face', label: 'Dial & hands', sub: 'Time display', part: 'dial', pos: [1.75, -2.55, 1.9] },
  ],
  escapement: [
    { id: 'anchor', label: 'Anchor', sub: 'Rocks with pendulum', part: 'escapement', pos: [0.0, 3.38, -0.58] },
    { id: 'leftP', label: 'Entry pallet', sub: 'Catches & nudges', part: 'escapement', pos: [-0.98, 2.38, -0.58] },
    { id: 'rightP', label: 'Exit pallet', sub: 'Alternates lock', part: 'escapement', pos: [0.98, 2.38, -0.58] },
    { id: 'ew', label: 'Escape wheel', sub: '30 raked teeth · 1 rev/min', part: 'escapement', pos: [0.0, 0.92, -0.58] },
  ],
  train: [
    { id: 'gw', label: 'Great (72t)', sub: '1 rev / 6 hr', part: 'power', pos: [-1.85, -1.9, 0.0] },
    { id: 'cw', label: 'Center (60t)', sub: '1 rev / hr · minute hand', part: 'goingTrain', pos: [0.4, -0.85, 0.36] },
    { id: 'tw', label: 'Third (64t)', sub: '7.5 rev / hr', part: 'goingTrain', pos: [1.85, 0.95, -0.32] },
    { id: 'ew2', label: 'Escape (30t)', sub: '1 rev / min · seconds hand', part: 'escapement', pos: [0.0, 2.3, -0.62] },
  ],
  motionWork: [
    { id: 'can', label: 'Cannon (10t)', sub: 'Carries minute hand', part: 'motionWork', pos: [0.35, -0.1, 1.05] },
    { id: 'mw', label: 'Minute wheel (30t)', sub: '3:1 step down', part: 'motionWork', pos: [-1.25, 0.9, 1.05] },
    { id: 'hw', label: 'Hour wheel (32t)', sub: '4:1 → 12:1 total', part: 'motionWork', pos: [0.68, 0.52, 1.35] },
  ],
};

const BASE_ANGLES = computeTrainAngles(0);
// Seconds since midnight on this device. The gear ratios are exact, so a beat
// phase of PI per second puts all three hands on this time.
function deviceSeconds() {
  const d = new Date();
  return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
}

export function createClockSceneController({ canvas, labelLayer, audio, onState, onSelectPart, onWebGLError }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    onWebGLError?.(err);
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor('#1b110b', 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#1b110b', 34, 68);
  scene.environment = createStudioEnvironment(renderer);

  // Subtle workshop lighting rig
  const hemi = new THREE.HemisphereLight('#ffe7c4', '#312116', 0.65);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight('#fff0d2', 2.1);
  keyLight.position.set(8, 12, 14);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 38;
  keyLight.shadow.camera.left = -9;
  keyLight.shadow.camera.right = 9;
  keyLight.shadow.camera.top = 9;
  keyLight.shadow.camera.bottom = -11;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#86c9bd', 0.75);
  rimLight.position.set(-10, 4, -8);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight('#e3b178', 0.65);
  fillLight.position.set(0, -6, 10);
  scene.add(fillLight);

  const { root: clockRoot, parts, refs } = buildClockScene();
  scene.add(clockRoot);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.2, 120);
  camera.position.set(6.4, -0.8, 26.8);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Core simulation & UI state
  const state = {
    targetProgress: 0,
    currentProgress: 0,
    activeChapter: 0,
    beatPhase: deviceSeconds() * Math.PI, // continuous regulated beat phase (PI per beat)
    lastBeatIndex: Math.floor(deviceSeconds()),
    live: true, // false once the reader changes the clock's speed, length or hands
    // Interactive parameters
    speed: 1,
    pendulumLength: L_NOMINAL,
    bobMass: 1.8,
    dialXray: null, // null uses chapter pose opacity (58% on Ch 7, 100% on Ch 8) until user adjusts
    forceExplode: false,
    showForceCues: true,
    // Chapter 2 (Power) runaway demo
    powerMode: 'running', // 'running' | 'winding' | 'bottom'
    weightNorm: 0.14, // 0 = top, 1 = bottom
    weightVel: 0,
    runawayAngle: 0,
    lastRatchetNotch: 0,
    // Chapter 3 (Pendulum) damped free swing
    freeTheta: MAX_PENDULUM_AMP * 1.15,
    freeOmega: 0,
    // Chapter 4 (Escapement) step-1-tick
    escPaused: false,
    escStepTargetPhase: null,
    escSpeed: 0.35,
    // Chapter 6 (Motion work) scrub hour override
    motionScrub: null,
    // Global workbench weight level (slowly drops over 6 hr or hoisted by user)
    workbenchWeight: 0.16,
    workbenchWinding: false,
    // Camera orbit overlay
    userYaw: 0,
    userPitch: 0,
    userZoom: 1,
    hoveredPart: null,
    selectedPart: null,
    // Last reported values
    escStage: 'lock',
    activePallet: 'left',
  };

  let lastFrameTime = performance.now();
  let lastEmit = 0;
  let rafId = 0;
  let isDisposed = false;
  let lastLabelKey = '';
  const labelEls = new Map();

  function setGroupOpacity(group, alpha) {
    const a = Math.max(0, Math.min(1, alpha));
    group.visible = a > 0.015;
    if (!group.visible) return;
    const mats = group.userData.materials || [];
    for (const m of mats) {
      const base = m.userData.baseOpacity ?? 1;
      const target = base * a;
      m.opacity = target;
      m.depthWrite = target >= 0.96 && base >= 0.96;
    }
  }

  function applyHighlight(hoveredId, selectedId) {
    for (const key of PART_KEYS) {
      const group = parts[key];
      const active = key === hoveredId || key === selectedId;
      const mats = group.userData.materials || [];
      for (const m of mats) {
        if (!('emissive' in m)) continue;
        if (active) {
          m.emissive.set('#86c9bd');
          m.emissiveIntensity = key === selectedId ? 0.28 : 0.14;
        } else {
          m.emissive.set('#000000');
          m.emissiveIntensity = 0;
        }
      }
    }
  }

  // Build projected HTML callout pins when active chapter changes.
  function syncLabelSet(key) {
    if (!labelLayer || key === lastLabelKey) return;
    lastLabelKey = key;
    labelLayer.innerHTML = '';
    labelEls.clear();
    const defs = CALLOUT_DEFS[key] || [];
    for (const d of defs) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'pin';
      el.innerHTML = `<b>${d.label}</b><span>${d.sub}</span>`;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectPart(d.part);
      });
      labelLayer.appendChild(el);
      labelEls.set(d.id, { el, def: d });
    }
  }

  const projVec = new THREE.Vector3();
  function updateCalloutPositions(pose) {
    if (!labelLayer) return;
    let activeKey = '';
    if (pose.i0 === 1 && pose.t < 0.45) activeKey = 'exploded';
    else if (pose.i1 === 1 && pose.t > 0.55) activeKey = 'exploded';
    else if (pose.chapterIndex === 4 && Math.abs(state.currentProgress - 4) < 0.35) activeKey = 'escapement';
    else if (pose.chapterIndex === 5 && Math.abs(state.currentProgress - 5) < 0.35) activeKey = 'train';
    else if (pose.chapterIndex === 6 && Math.abs(state.currentProgress - 6) < 0.35) activeKey = 'motionWork';

    if (state.forceExplode && state.activeChapter === 8) activeKey = 'exploded';
    syncLabelSet(activeKey);
    if (!activeKey) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    for (const { el, def } of labelEls.values()) {
      const off = parts[def.part].position;
      projVec.set(def.pos[0] + off.x, def.pos[1] + off.y, def.pos[2] + off.z);
      projVec.project(camera);
      const visible = projVec.z > -1 && projVec.z < 1 && Math.abs(projVec.x) < 1.05 && Math.abs(projVec.y) < 1.05;
      el.hidden = !visible;
      if (!visible) continue;
      const x = Math.max(66, Math.min(w - 66, (projVec.x * 0.5 + 0.5) * w));
      const y = Math.max(64, Math.min(h - 56, (-projVec.y * 0.5 + 0.5) * h));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    }
  }

  function applyTrainAnglesToMeshes(angles, weightNorm) {
    refs.escapeWheel.rotation.z = angles.escapeWheel;
    refs.escapePinion.rotation.z = angles.escapePinion;
    refs.thirdWheel.rotation.z = angles.thirdWheel;
    refs.thirdPinion.rotation.z = angles.thirdPinion;
    refs.centerWheel.rotation.z = angles.centerWheel;
    refs.centerPinion.rotation.z = angles.centerPinion;
    refs.cannonPinion.rotation.z = angles.cannonPinion;
    refs.minuteWheel.rotation.z = angles.minuteWheel;
    refs.minutePinion.rotation.z = angles.minutePinion;
    refs.hourWheel.rotation.z = angles.hourWheel;
    refs.greatWheel.rotation.z = angles.greatWheel;
    refs.drumMesh.rotation.z = angles.greatWheel;
    refs.ratchetMesh.rotation.z = angles.greatWheel;

    const dSec = angles.escapeWheel - BASE_ANGLES.escapeWheel;
    const dMin = angles.centerWheel - BASE_ANGLES.centerWheel;
    const dHour = angles.hourWheel - BASE_ANGLES.hourWheel;
    refs.secondsHand.rotation.z = dSec;
    refs.minuteHand.rotation.z = dMin;
    refs.hourHand.rotation.z = dHour;

    const wy = CLOCK.drum.topY + (CLOCK.drum.bottomY - CLOCK.drum.topY) * weightNorm;
    refs.setWeightY(wy);
  }

  function selectPart(partId) {
    state.selectedPart = partId;
    applyHighlight(state.hoveredPart, state.selectedPart);
    if (partId && PART_INFO[partId]) {
      onSelectPart?.({ id: partId, ...PART_INFO[partId] });
    } else {
      onSelectPart?.(null);
    }
  }

  function emitState(force = false) {
    const now = performance.now();
    if (!force && now - lastEmit < 100) return;
    lastEmit = now;

    const period = pendulumPeriod(state.pendulumLength);
    const drift = dailyDriftSeconds(state.pendulumLength);
    const totalSec = state.beatPhase / Math.PI;
    const hh = Math.floor((totalSec / 3600) % 12) || 12;
    const mm = Math.floor((totalSec / 60) % 60);
    const ss = Math.floor(totalSec % 60);
    const clockStr = `${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;

    onState?.({
      activeChapter: state.activeChapter,
      clockStr,
      period,
      drift,
      pendulumLength: state.pendulumLength,
      bobMass: state.bobMass,
      escStage: state.escStage,
      activePallet: state.activePallet,
      escPaused: state.escPaused,
      powerMode: state.powerMode,
      weightNorm: state.weightNorm,
      workbenchWeight: state.workbenchWeight,
      freeAmpDeg: Math.round((Math.abs(state.freeTheta) * 180) / Math.PI),
      speed: state.speed,
      userOrbited: Math.abs(state.userYaw) > 0.02 || Math.abs(state.userPitch) > 0.02 || Math.abs(state.userZoom - 1) > 0.03,
    });
  }

  // Smooth pointer orbit + click-to-inspect
  let drag = null;
  function onPointerDown(e) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    drag = {
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      x: e.clientX,
      y: e.clientY,
      moved: 0,
    };
    canvas.setPointerCapture?.(e.pointerId);
  }

  function hitTestPart(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const targets = [];
    for (const key of PART_KEYS) {
      if (parts[key].visible) targets.push(parts[key]);
    }
    const hits = raycaster.intersectObjects(targets, true);
    for (const h of hits) {
      if (h.object.userData.ignoreHighlight) continue;
      if (h.object.userData.partId) return h.object.userData.partId;
    }
    return null;
  }

  function onPointerMove(e) {
    if (drag && drag.id === e.pointerId) {
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.moved += Math.hypot(dx, dy);
      if (drag.moved > 4) {
        state.userYaw = Math.max(-1.32, Math.min(1.32, state.userYaw - dx * 0.0065));
        state.userPitch = Math.max(-0.78, Math.min(0.78, state.userPitch + dy * 0.0055));
        canvas.style.cursor = 'grabbing';
      }
      return;
    }
    if (e.pointerType === 'mouse') {
      const hit = hitTestPart(e.clientX, e.clientY);
      if (hit !== state.hoveredPart) {
        state.hoveredPart = hit;
        applyHighlight(state.hoveredPart, state.selectedPart);
      }
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    }
  }

  function onPointerUp(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const moved = drag.moved;
    drag = null;
    canvas.style.cursor = state.hoveredPart ? 'pointer' : 'grab';
    if (moved < 6) {
      const hit = hitTestPart(e.clientX, e.clientY);
      selectPart(hit === state.selectedPart ? null : hit);
    }
  }

  function onWheel(e) {
    // Allow normal page scroll unless user holds Ctrl/Meta or hovers in workbench
    if (!e.ctrlKey && !e.metaKey && state.activeChapter !== 8) return;
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.08 : 0.92;
    state.userZoom = Math.max(0.68, Math.min(1.65, state.userZoom * factor));
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });

  // Resize observer
  const ro = new ResizeObserver(() => {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  ro.observe(canvas);

  // Main render loop
  const orbitOffset = new THREE.Vector3();
  const baseTarget = new THREE.Vector3();
  const basePos = new THREE.Vector3();
  const spherical = new THREE.Spherical();

  function tick(now) {
    if (isDisposed) return;
    rafId = requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    // 1. Smoothly ease scroll progress
    const prevCh = Math.round(state.currentProgress);
    if (reducedMotion) {
      state.currentProgress = state.targetProgress;
    } else {
      state.currentProgress += (state.targetProgress - state.currentProgress) * (1 - Math.exp(-dt / 0.14));
    }
    const nextCh = Math.round(state.currentProgress);
    if (nextCh !== state.activeChapter) {
      state.activeChapter = nextCh;
      // Gently decay orbit angle when transitioning to a new chapter
      if (nextCh !== prevCh) {
        state.escStepTargetPhase = null;
        if (nextCh === 4) {
          state.escPaused = false;
        }
        if (nextCh !== 6) {
          state.motionScrub = null;
        }
      }
      emitState(true);
    }

    // Smoothly blend camera orbit reset on chapter switch when not dragging
    if (!drag && Math.abs(state.targetProgress - state.currentProgress) > 0.04) {
      const k = 1 - Math.exp(-dt / 0.25);
      state.userYaw *= 1 - k;
      state.userPitch *= 1 - k;
      state.userZoom += (1 - state.userZoom) * k;
    }

    // 2. Compute pose (allow workbench Explode toggle in Chapter 8)
    let poseProgress = state.currentProgress;
    let pose = evaluateScenePose(poseProgress);
    if (state.activeChapter === 8 && state.forceExplode) {
      const ex = evaluateScenePose(1);
      pose = {
        ...pose,
        offsets: ex.offsets,
        camPos: ex.camPos,
        camTarget: ex.camTarget,
        opacity: {
          ...ex.opacity,
          dial: state.dialXray ?? 1,
          case: 0.35,
          frontPlate: 0.45,
          backPlate: 0.85,
        },
      };
    }

    // Smoothly lerp part offsets & opacities (extra smooth for workbench explode toggle)
    const posK = reducedMotion ? 1 : 1 - Math.exp(-dt / 0.12);
    for (const key of PART_KEYS) {
      const off = pose.offsets[key];
      const g = parts[key];
      g.position.x += (off[0] - g.position.x) * posK;
      g.position.y += (off[1] - g.position.y) * posK;
      g.position.z += (off[2] - g.position.z) * posK;

      let alpha = pose.opacity[key];
      if (key === 'dial' && state.dialXray !== null && (state.activeChapter === 7 || state.activeChapter === 8)) {
        alpha = state.dialXray;
      }
      setGroupOpacity(g, alpha);
    }

    // 3. Apply camera base pose + user orbit overlay
    baseTarget.set(...pose.camTarget);
    basePos.set(...pose.camPos);
    orbitOffset.subVectors(basePos, baseTarget);
    spherical.setFromVector3(orbitOffset);
    spherical.theta += state.userYaw;
    spherical.phi = Math.max(0.22, Math.min(Math.PI - 0.22, spherical.phi - state.userPitch));
    spherical.radius *= state.userZoom;
    orbitOffset.setFromSpherical(spherical);
    camera.position.lerp(baseTarget.clone().add(orbitOffset), posK);
    camera.lookAt(baseTarget);

    // 4. Advance chapter-specific live physics
    const ch = state.activeChapter;
    const T_pend = pendulumPeriod(state.pendulumLength);
    const omegaBase = (2 * Math.PI) / T_pend; // rad/s of full swing (PI per beat)

    // Determine effective playback speed per chapter
    let effSpeed = state.speed;
    if (ch === 0 || ch === 1 || ch === 7) effSpeed = 1;
    if (ch === 4) effSpeed = state.escSpeed;

    // Advance regulated clock phase (Chapters 0, 1, 4, 5, 6, 7, 8)
    if (ch === 4 && state.escStepTargetPhase !== null) {
      const rem = state.escStepTargetPhase - state.beatPhase;
      const step = Math.min(rem, dt * omegaBase * 0.65);
      state.beatPhase += step;
      if (rem - step <= 0.0005) {
        state.beatPhase = state.escStepTargetPhase;
        state.escStepTargetPhase = null;
        state.escPaused = true;
      }
    } else if (ch === 4 && state.escPaused) {
      // Held still for inspection
    } else if (ch === 6 && state.motionScrub !== null) {
      // User scrubbed the 12-hour dial slider
      const targetPhase = state.motionScrub * 3600 * Math.PI;
      state.beatPhase += (targetPhase - state.beatPhase) * (1 - Math.exp(-dt / 0.1));
    } else {
      state.beatPhase += dt * omegaBase * effSpeed;
    }

    // Untouched clock: stay on the device's time (also after the tab was asleep).
    if (state.live && ch !== 4) state.beatPhase = deviceSeconds() * Math.PI;

    const smoothBlend = Math.max(0, Math.min(1, (effSpeed - 6) / 14));
    const escState = evaluateEscapementBeat(state.beatPhase, smoothBlend);
    state.escStage = escState.stage;
    state.activePallet = escState.activePallet;

    // Sound trigger: only when not fast-forwarding and on regulated chapters
    if (escState.beatIndex !== state.lastBeatIndex) {
      const advanced = escState.beatIndex > state.lastBeatIndex;
      state.lastBeatIndex = escState.beatIndex;
      if (advanced && effSpeed <= 8 && ch !== 2 && ch !== 3 && ch !== 6) {
        audio?.playTick(escState.beatIndex % 2 === 1, ch === 4 ? 0.95 : 0.6);
      }
    }

    // Winding animation in workbench
    if (state.workbenchWinding) {
      state.workbenchWeight = Math.max(0.08, state.workbenchWeight - dt * 0.72);
      const notch = Math.floor((1 - state.workbenchWeight) * 24);
      if (notch !== state.lastRatchetNotch) {
        state.lastRatchetNotch = notch;
        audio?.playRatchetClick();
        refs.clickPivot.rotation.z = -0.2;
      }
      if (state.workbenchWeight <= 0.082) {
        state.workbenchWinding = false;
      }
    } else if (ch === 8 || ch === 0) {
      // Very gentle real-world drop (visible when fast-forwarding!)
      state.workbenchWeight = Math.min(0.92, state.workbenchWeight + (dt * effSpeed) / 21600);
      if (state.workbenchWeight >= 0.92) state.workbenchWeight = 0.1;
    }

    // Smooth click pawl return
    refs.clickPivot.rotation.z += (0 - refs.clickPivot.rotation.z) * (1 - Math.exp(-dt / 0.06));

    // Apply per-chapter specialized demos
    if (ch === 2) {
      // Power chapter: runaway weight without an escapement!
      if (state.powerMode === 'running') {
        state.weightVel = Math.min(0.45, state.weightVel + dt * 0.15);
        state.weightNorm += state.weightVel * dt * 0.24;
        state.runawayAngle += state.weightVel * dt * 2.1; // CCW positive rotation.z
        if (state.weightNorm >= 1) {
          state.weightNorm = 1;
          state.weightVel = 0;
          state.powerMode = 'bottom';
        }
      } else if (state.powerMode === 'winding') {
        state.weightNorm = Math.max(0.08, state.weightNorm - dt * 0.65);
        state.runawayAngle -= dt * 3.8; // CW hoist
        const notch = Math.floor((1 - state.weightNorm) * 28);
        if (notch !== state.lastRatchetNotch) {
          state.lastRatchetNotch = notch;
          audio?.playRatchetClick();
          refs.clickPivot.rotation.z = -0.24;
        }
        if (state.weightNorm <= 0.085) {
          state.weightNorm = 0.08;
          state.powerMode = 'running';
          state.weightVel = 0.02;
        }
      }
      const drumDelta = state.runawayAngle;
      refs.greatWheel.rotation.z = drumDelta;
      refs.drumMesh.rotation.z = drumDelta;
      refs.ratchetMesh.rotation.z = drumDelta;
      refs.setWeightY(CLOCK.drum.topY + (CLOCK.drum.bottomY - CLOCK.drum.topY) * state.weightNorm);
      // Center pinion spins wildly opposite
      refs.centerPinion.rotation.z = -drumDelta * CLOCK.ratios.greatToCenter;
      refs.centerWheel.rotation.z = refs.centerPinion.rotation.z;
    } else if (ch === 3) {
      // Pendulum chapter: true damped harmonic motion (mass slightly reduces air damping, NEVER period!)
      const gOverL = 9.80665 / Math.max(0.25, state.pendulumLength);
      const damp = 0.095 / Math.pow(Math.max(0.5, state.bobMass) / 1.8, 0.55);
      const acc = -gOverL * Math.sin(state.freeTheta) - damp * state.freeOmega;
      state.freeOmega += acc * dt;
      state.freeTheta += state.freeOmega * dt;
      refs.pendulumPivot.rotation.z = state.freeTheta;
      refs.anchorGroup.rotation.z = state.freeTheta;
      refs.setPendulumVisual(state.pendulumLength, state.bobMass);
    } else {
      // Full synchronized clockwork
      const trainAngles = computeTrainAngles(escState.escapeAngle);
      applyTrainAnglesToMeshes(trainAngles, ch === 5 ? 0.25 : state.workbenchWeight);
      refs.pendulumPivot.rotation.z = escState.pendulumAngle;
      refs.anchorGroup.rotation.z = escState.pendulumAngle;
      refs.setPendulumVisual(state.pendulumLength, state.bobMass);
    }

    // Force cue halos in Chapter 4 (Escapement close-up)
    const showCues = ch === 4 && state.showForceCues;
    if (showCues) {
      const lActive = escState.activePallet === 'left';
      const rActive = escState.activePallet === 'right';
      const col = escState.stage === 'impulse' ? '#eda25e' : '#86c9bd';
      const strength = escState.stage === 'impulse' ? 0.55 + escState.impulseStrength * 0.4 : escState.stage === 'drop' ? 0.85 : 0.28;
      refs.leftCue.material.color.set(col);
      refs.rightCue.material.color.set(col);
      refs.leftCue.material.opacity = lActive ? strength : 0.08;
      refs.rightCue.material.opacity = rActive ? strength : 0.08;
      const pulse = 1 + (escState.stage === 'impulse' ? escState.impulseStrength * 0.35 : 0);
      refs.leftCue.scale.setScalar(lActive ? pulse : 0.9);
      refs.rightCue.scale.setScalar(rActive ? pulse : 0.9);
    } else {
      refs.leftCue.material.opacity = 0;
      refs.rightCue.material.opacity = 0;
    }

    renderer.render(scene, camera);
    updateCalloutPositions(pose);
    emitState(false);
  }

  rafId = requestAnimationFrame(tick);

  return {
    setProgress(p) {
      state.targetProgress = Math.max(0, Math.min(8, Number(p) || 0));
    },
    setSpeed(s) {
      state.speed = Number(s) || 1;
      if (state.speed !== 1) state.live = false;
      emitState(true);
    },
    setEscSpeed(s) {
      state.escSpeed = Number(s) || 0.35;
      state.escPaused = false;
      emitState(true);
    },
    stepOneTick() {
      // Advance cleanly to right after next pallet drop (u = 0.72)
      const currentBeat = Math.floor(state.beatPhase / Math.PI);
      const u = state.beatPhase / Math.PI - currentBeat;
      const nextBeat = u < 0.68 ? currentBeat : currentBeat + 1;
      state.escStepTargetPhase = (nextBeat + 0.72) * Math.PI;
      state.escPaused = false;
      emitState(true);
    },
    toggleEscPause() {
      state.escStepTargetPhase = null;
      state.escPaused = !state.escPaused;
      emitState(true);
    },
    setForceCues(on) {
      state.showForceCues = Boolean(on);
    },
    setPendulumLength(L) {
      state.pendulumLength = Math.max(0.25, Math.min(1.6, Number(L) || L_NOMINAL));
      state.live = false;
      refs.setPendulumVisual(state.pendulumLength, state.bobMass);
      emitState(true);
    },
    setBobMass(m) {
      state.bobMass = Math.max(0.5, Math.min(4.0, Number(m) || 1.8));
      refs.setPendulumVisual(state.pendulumLength, state.bobMass);
      emitState(true);
    },
    pushPendulum() {
      state.freeTheta = MAX_PENDULUM_AMP * 1.35;
      state.freeOmega = 0;
      emitState(true);
    },
    windPowerDemo() {
      state.powerMode = 'winding';
      state.weightVel = 0;
      emitState(true);
    },
    dropPowerDemo() {
      state.weightNorm = 0.08;
      state.weightVel = 0.08;
      state.runawayAngle = 0;
      state.powerMode = 'running';
      emitState(true);
    },
    setMotionScrub(hours) {
      state.motionScrub = hours === null ? null : Number(hours);
      // "Back to live" returns to the real time.
      state.live = hours === null && state.speed === 1 && Math.abs(state.pendulumLength - L_NOMINAL) < 0.0005;
      if (hours !== null) state.live = false;
    },
    setDialXray(opacity) {
      state.dialXray = Math.max(0, Math.min(1, Number(opacity)));
    },
    setForceExplode(on) {
      state.forceExplode = Boolean(on);
      emitState(true);
    },
    setToNow() {
      state.speed = 1;
      state.pendulumLength = L_NOMINAL;
      state.motionScrub = null;
      state.live = true;
      refs.setPendulumVisual(L_NOMINAL, state.bobMass);
      emitState(true);
    },
    windWorkbenchWeight() {
      state.workbenchWinding = true;
      emitState(true);
    },
    resetView() {
      state.userYaw = 0;
      state.userPitch = 0;
      state.userZoom = 1;
      emitState(true);
    },
    clearSelection() {
      selectPart(null);
    },
    dispose() {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      renderer.dispose();
    },
  };
}
