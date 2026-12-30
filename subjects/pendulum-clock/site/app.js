// Page coordinator: connects native scroll progress, chapter rail, interactive controls,
// Web Audio tick-tock toggle (off by default), and the Three.js scene controller.

import { CHAPTERS } from './physics.js';
import { createClockAudio } from './audio.js';
import { createClockSceneController } from './scene.js';

const canvas = document.getElementById('clock-canvas');
const labelLayer = document.getElementById('label-layer');
const fallback = document.getElementById('webgl-fallback');
const steps = Array.from(document.querySelectorAll('.step'));
const rail = document.getElementById('chapter-rail');

const btnSound = document.getElementById('btn-sound');
const btnResetView = document.getElementById('btn-reset-view');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const mobileStepLabel = document.getElementById('mobile-step-label');

const toast = document.getElementById('part-toast');
const partName = document.getElementById('part-name');
const partNote = document.getElementById('part-note');
const partJump = document.getElementById('part-jump');
const partClose = document.getElementById('part-close');

const roTime = document.getElementById('ro-time');
const roWbTime = document.getElementById('ro-wb-time');
const roWbWeight = document.getElementById('ro-wb-weight');
const roPowerStatus = document.getElementById('ro-power-status');
const roPowerPct = document.getElementById('ro-power-pct');
const roLen = document.getElementById('ro-len');
const roMass = document.getElementById('ro-mass');
const roPeriod = document.getElementById('ro-period');
const roBeat = document.getElementById('ro-beat');
const roAmp = document.getElementById('ro-amp');
const roEscStage = document.getElementById('ro-esc-stage');
const roEscPallet = document.getElementById('ro-esc-pallet');
const roScrub = document.getElementById('ro-scrub');
const roDrift = document.getElementById('ro-drift');
const roXray7 = document.getElementById('ro-xray-7');
const roXray8 = document.getElementById('ro-xray-8');
const stageHint = document.getElementById('stage-hint');

const slLen = document.getElementById('sl-len');
const slMass = document.getElementById('sl-mass');
const slScrub = document.getElementById('sl-scrub');
const slRegulate = document.getElementById('sl-regulate');
const xraySliders = Array.from(document.querySelectorAll('.xray-sync'));
const phaseItems = Array.from(document.querySelectorAll('.phase-list li'));

const btnEscPause = document.getElementById('btn-esc-pause');
const btnCues = document.getElementById('btn-cues');
const btnWbExplode = document.getElementById('btn-wb-explode');

const audio = createClockAudio();
let currentStepIdx = 0;
let selectedChapterJump = 0;

// Build chapter rail buttons
const railDots = CHAPTERS.map((ch, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'rail-dot';
  b.title = `${i + 1}. ${ch.label}`;
  b.setAttribute('aria-label', `Jump to step ${i + 1}: ${ch.label}`);
  if (i === 0) b.setAttribute('aria-current', 'step');
  b.addEventListener('click', () => scrollToStep(i));
  rail.appendChild(b);
  return b;
});

function scrollToStep(idx) {
  const clamped = Math.max(0, Math.min(steps.length - 1, idx));
  steps[clamped].scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function setActiveStepUI(idx) {
  currentStepIdx = idx;
  steps.forEach((el, i) => el.classList.toggle('is-active', i === idx));
  railDots.forEach((d, i) => {
    if (i === idx) d.setAttribute('aria-current', 'step');
    else d.removeAttribute('aria-current');
  });
  mobileStepLabel.textContent = `${idx + 1} / ${steps.length}`;
  btnPrev.disabled = idx === 0;
  btnNext.disabled = idx === steps.length - 1;
  if (stageHint) {
    stageHint.textContent =
      idx === 8
        ? 'Workbench · Drag to turn · Scroll/pinch (Ctrl+wheel) to zoom'
        : 'Drag to turn · Tap any part';
  }
}

const controller = createClockSceneController({
  canvas,
  labelLayer,
  audio,
  onWebGLError() {
    fallback.hidden = false;
  },
  onSelectPart(info) {
    if (!info) {
      toast.hidden = true;
      return;
    }
    partName.textContent = info.name;
    partNote.textContent = info.note;
    selectedChapterJump = info.chapter;
    toast.hidden = false;
  },
  onState(st) {
    roTime.textContent = st.clockStr;
    roWbTime.textContent = st.clockStr;
    roWbWeight.textContent = `${Math.round((1 - st.workbenchWeight) * 100)}%`;
    btnResetView.hidden = !st.userOrbited;

    // Power demo readouts
    const pText =
      st.powerMode === 'winding'
        ? 'Winding (ratchet clicking)'
        : st.powerMode === 'bottom'
          ? 'Hit the bottom — out of power!'
          : 'Dropping freely (no brake!)';
    roPowerStatus.textContent = pText;
    roPowerPct.textContent = `${Math.round(st.weightNorm * 100)}%`;

    // Pendulum readouts
    roPeriod.textContent = `${st.period.toFixed(3)} s`;
    roBeat.textContent = `${(st.period / 2).toFixed(3)} s`;
    roAmp.textContent = `${st.freeAmpDeg}°`;

    // Regulation drift readout
    const d = st.drift;
    if (Math.abs(d) < 0.5) roDrift.textContent = '0.0 s/day (on time)';
    else roDrift.textContent = `${d > 0 ? '+' : ''}${Math.round(d)} s/day (${d > 0 ? 'fast' : 'slow'})`;

    // Escapement stage readout
    const stageLabels = { lock: 'Locked (waiting)', impulse: 'Pushing pendulum', drop: 'Drop! (tick/tock)' };
    roEscStage.textContent = stageLabels[st.escStage] || 'Locked';
    roEscPallet.textContent = st.activePallet === 'left' ? 'Entry (left)' : 'Exit (right)';
    btnEscPause.setAttribute('aria-pressed', String(st.escPaused));
    btnEscPause.textContent = st.escPaused ? 'Resume' : 'Pause';
    phaseItems.forEach((li) => li.classList.toggle('is-now', li.dataset.phase === st.escStage));
  },
});

// Compute continuous scroll progress [0, 8] from step centers vs viewport anchor line
function updateScrollProgress() {
  const isMobile = window.innerWidth < 900;
  const anchorY = window.innerHeight * (isMobile ? 0.68 : 0.48);
  const centers = steps.map((el) => {
    const r = el.getBoundingClientRect();
    return r.top + r.height * 0.5;
  });

  let progress = 0;
  if (anchorY <= centers[0]) {
    progress = 0;
  } else if (anchorY >= centers[centers.length - 1]) {
    progress = centers.length - 1;
  } else {
    for (let i = 0; i < centers.length - 1; i++) {
      if (anchorY >= centers[i] && anchorY <= centers[i + 1]) {
        const span = Math.max(1, centers[i + 1] - centers[i]);
        progress = i + (anchorY - centers[i]) / span;
        break;
      }
    }
  }

  const activeIdx = Math.round(progress);
  if (activeIdx !== currentStepIdx) setActiveStepUI(activeIdx);
  controller?.setProgress(progress);
}

let scrollRaf = 0;
function scheduleScrollUpdate() {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    updateScrollProgress();
  });
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', scheduleScrollUpdate, { passive: true });

// Top utility bar
btnSound.addEventListener('click', () => {
  const next = !audio.isEnabled();
  audio.setEnabled(next);
  btnSound.setAttribute('aria-pressed', String(next));
  btnSound.textContent = next ? 'Tick-tock: On' : 'Tick-tock: Off';
});

btnResetView.addEventListener('click', () => controller?.resetView());
partJump.addEventListener('click', () => {
  toast.hidden = true;
  controller?.clearSelection();
  scrollToStep(selectedChapterJump);
});
partClose.addEventListener('click', () => {
  toast.hidden = true;
  controller?.clearSelection();
});

// Mobile prev/next
btnPrev.addEventListener('click', () => scrollToStep(currentStepIdx - 1));
btnNext.addEventListener('click', () => scrollToStep(currentStepIdx + 1));

// Chapter 2: Power controls
document.getElementById('btn-power-wind').addEventListener('click', () => controller?.windPowerDemo());
document.getElementById('btn-power-drop').addEventListener('click', () => controller?.dropPowerDemo());

// Chapter 3: Pendulum controls
slLen.addEventListener('input', () => {
  const L = Number(slLen.value);
  roLen.textContent = `${(L * 100).toFixed(1)} cm`;
  controller?.setPendulumLength(L);
  slRegulate.value = String(Math.max(0.97, Math.min(1.018, L)));
});
slMass.addEventListener('input', () => {
  const m = Number(slMass.value);
  roMass.textContent = `${m.toFixed(1)} kg`;
  controller?.setBobMass(m);
});
document.getElementById('btn-push-pend').addEventListener('click', () => controller?.pushPendulum());

// Chapter 4: Escapement controls
const escButtons = Array.from(document.querySelectorAll('.seg-esc'));
escButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const s = Number(btn.dataset.esc);
    escButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    controller?.setEscSpeed(s);
  });
});
document.getElementById('btn-step-tick').addEventListener('click', () => controller?.stepOneTick());
btnEscPause.addEventListener('click', () => controller?.toggleEscPause());
btnCues.addEventListener('click', () => {
  const next = btnCues.getAttribute('aria-pressed') !== 'true';
  btnCues.setAttribute('aria-pressed', String(next));
  btnCues.textContent = next ? 'Force cues: On' : 'Force cues: Off';
  controller?.setForceCues(next);
});

// Shared speed preset buttons across Going Train, Motion Work, Workbench
const speedButtons = Array.from(document.querySelectorAll('.seg-speed'));
function syncSpeedButtons(speed) {
  speedButtons.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === speed)));
}
speedButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const s = Number(btn.dataset.speed);
    syncSpeedButtons(s);
    controller?.setMotionScrub(null);
    roScrub.textContent = 'Live';
    controller?.setSpeed(s);
  });
});

// Chapter 6: Motion work manual scrub
slScrub.addEventListener('input', () => {
  const h = Number(slScrub.value);
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  roScrub.textContent = `+${hh}h ${String(mm).padStart(2, '0')}m`;
  controller?.setMotionScrub(h);
});
document.getElementById('btn-scrub-live').addEventListener('click', () => {
  roScrub.textContent = 'Live';
  controller?.setMotionScrub(null);
});

// Chapter 7 & 8: X-ray dial sync
function applyXray(v) {
  const pct = `${Math.round(v * 100)}%`;
  roXray7.textContent = pct;
  roXray8.textContent = pct;
  xraySliders.forEach((s) => (s.value = String(v)));
  controller?.setDialXray(v);
}
xraySliders.forEach((s) => s.addEventListener('input', () => applyXray(Number(s.value))));

// Chapter 8: Workbench controls
slRegulate.addEventListener('input', () => {
  const L = Number(slRegulate.value);
  roLen.textContent = `${(L * 100).toFixed(1)} cm`;
  slLen.value = String(L);
  controller?.setPendulumLength(L);
});
document.getElementById('btn-wb-now').addEventListener('click', () => {
  syncSpeedButtons(1);
  roScrub.textContent = 'Live';
  slRegulate.value = slLen.value = '0.9936';
  roLen.textContent = '99.4 cm';
  controller?.setToNow();
});
document.getElementById('btn-wb-wind').addEventListener('click', () => controller?.windWorkbenchWeight());
btnWbExplode.addEventListener('click', () => {
  const next = btnWbExplode.getAttribute('aria-pressed') !== 'true';
  btnWbExplode.setAttribute('aria-pressed', String(next));
  btnWbExplode.textContent = next ? 'Assemble clock' : 'Explode view';
  controller?.setForceExplode(next);
});
document.getElementById('btn-wb-top').addEventListener('click', () => {
  controller?.setForceExplode(false);
  btnWbExplode.setAttribute('aria-pressed', 'false');
  btnWbExplode.textContent = 'Explode view';
  scrollToStep(0);
});

// Initialize scroll position
setActiveStepUI(0);
updateScrollProgress();
