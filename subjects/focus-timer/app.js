const byId = (id) => document.getElementById(id);
const clock = byId("clock");
const timer = byId("timer");
const prompt = byId("prompt");
const practice = byId("practice");
const duration = byId("duration");
const pace = byId("pace");
const motion = byId("motion");
const pause = byId("pause");
const phase = byId("phase");
const sphere = byId("sphere");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const localTime = new Intl.DateTimeFormat(undefined, {timeStyle: "short"});
const descriptions = {
  settle: "A little breathing, a body scan, and time to sit quietly.",
  breath: "Use the visual pace or follow your natural breathing.",
  scan: "Move your attention slowly from your feet to your face."
};
const bodyScan = [
  "Notice your feet and toes. Let them rest.",
  "Bring your attention to your calves, knees, and thighs.",
  "Feel the support beneath your hips. Let your belly soften.",
  "Notice your back and chest as you breathe.",
  "Let your hands rest. Notice your arms and shoulders.",
  "Soften around your jaw, eyes, and forehead."
];
const breathPrompts = [
  "Feel the chair or floor supporting you. Let your breathing settle.",
  "Notice one breath at a time. Keep it comfortable.",
  "If a thought catches your attention, come back to the next breath.",
  "Feel where the breath is easiest to notice.",
  "Let your next breath arrive on its own."
];

const sessions={
 sound:["Open Listening","Explore nearby sounds and the space between them.","Listen for the farthest sound you can hear.","Find a quieter sound somewhere nearby.","Notice where one sound fades away.","Let all the sounds in the room reach you at once.","When you start naming a sound, return to listening."],
 ground:["Grounding","Use sight, touch and sound to settle into the room.","Find three shades of one color around you.","Feel two places where your body meets a surface.","Listen for one steady sound.","Notice the temperature of the air on your skin.","Let your gaze widen to take in the whole room."],
 focus:["Single Point","Rest your eyes on the sphere and practice returning.","Choose a small glint of light on the sphere.","Keep your eyes soft. Blink whenever you like.","Notice when your attention moves away.","Gently find that same point of light again.","Keep the point in view as you notice your breath."],
 kindness:["Kindness","Offer a few quiet wishes to yourself and others.","Think of someone whose company feels easy.","Silently wish them a moment of peace.","Offer yourself the same wish. May I feel at ease.","Picture someone you often pass in your day.","Wish them well, then let the image fade."],
 thoughts:["Letting Go","Notice thoughts without following each one.","Wait for a thought to appear on its own.","Give it a simple name, like planning or remembering.","Feel your hands resting as the thought passes.","If the thought returns, name it gently again.","Let thoughts come and go as you sit."],
 sleep:["Wind Down","Ease out of the day with a gentle release of tension.","Let the surface beneath you carry your weight.","Leave a little space between your teeth.","Feel your shoulders grow heavy.","Uncurl your fingers and let your hands settle.","Let your eyelids soften. Leave the day here."]
};
for(const [key,[title,description]] of Object.entries(sessions)){
 practice.add(new Option(title,key));descriptions[key]=description
}
for(const minutes of [1,3,5,10,15,20]){
 duration.add(new Option(minutes,minutes,false,minutes===10))
 const b=document.createElement('button')
 b.textContent=minutes+' min'
 b.value=minutes
 b.onclick=()=>{duration.value=b.value;duration.dispatchEvent(new Event('change'))}
 byId('setup').append(b)
}
byId('options').onclick=()=>document.querySelector('dialog').showModal()

let state = "ready";
let total = 0;
let deadline = 0;
let remaining = 0;
let outcome = "";
let frame = 0;
let mode = practice.value;

// Choices and practice history stay on this device. Storage can be blocked, so every use is guarded.
const storeKey = "focus-timer";
const choices = {duration, practice, pace, motion};
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(storeKey));
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}
const saved = load();
for (const [key, select] of Object.entries(choices)) {
  const value = saved.choices && saved.choices[key];
  if ([...select.options].some((option) => option.value === value)) select.value = value;
}
mode = practice.value;
const days = {};
for (const [day, seconds] of Object.entries(saved.days || {})) {
  if (Number.isFinite(seconds) && seconds > 0) days[day] = seconds;
}

function save() {
  const values = {};
  for (const [key, select] of Object.entries(choices)) values[key] = select.value;
  try {
    // Keep days recorded by another open tab.
    for (const [day, seconds] of Object.entries(load().days || {})) {
      if (seconds > (days[day] || 0)) days[day] = seconds;
    }
    localStorage.setItem(storeKey, JSON.stringify({choices: values, days}));
  } catch {}
}

function dayKey(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
}

function record(ms, when) {
  const seconds = Math.round(ms / 1000);
  if (seconds < 60) return;
  const day = dayKey(new Date(when));
  save();
  days[day] = (days[day] || 0) + seconds;
  save();
}

function historyText() {
  const all = Object.values(days);
  if (!all.length) return "Your practice will show here after your first minute.";
  const minutes = (seconds) => Math.floor(seconds / 60) + " min";
  const total = all.reduce((sum, seconds) => sum + seconds, 0);
  return "Today " + minutes(days[dayKey(new Date())] || 0) + " · All time " + minutes(total) +
    " · " + all.length + (all.length === 1 ? " day" : " days");
}

// End bell. Phones only allow sound after a tap, so the audio is unlocked by Start and Resume.
let audio = null;
function unlockAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  try {
    if (!audio || audio.state === "closed") audio = new Context();
    if (audio.state !== "running") audio.resume().catch(() => {});
  } catch {}
}

function ring() {
  if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
  if (!audio) return;
  const strike = () => {
    for (const start of [0, 1.6]) {
      for (const [frequency, level] of [[528, .28], [1056, .09], [1426, .05]]) {
        const tone = audio.createOscillator();
        const gain = audio.createGain();
        const at = audio.currentTime + start;
        tone.frequency.value = frequency;
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.exponentialRampToValueAtTime(level, at + .02);
        gain.gain.exponentialRampToValueAtTime(.0001, at + 3);
        tone.connect(gain).connect(audio.destination);
        tone.start(at);
        tone.stop(at + 3.1);
      }
    }
  };
  if (audio.state === "running") strike();
  else audio.resume().then(strike).catch(() => {});
}

// Keep the screen on while a session is running.
let wakeLock = null;
let wakePending = false;
async function keepAwake() {
  if (wakeLock || wakePending || state !== "active" || document.hidden) return;
  if (!navigator.wakeLock) {
    byId("awake").hidden = false;
    return;
  }
  wakePending = true;
  try {
    const lock = await navigator.wakeLock.request("screen");
    if (state !== "active") {
      lock.release().catch(() => {});
    } else {
      wakeLock = lock;
      byId("awake").hidden = true;
      lock.addEventListener("release", () => {
        if (wakeLock === lock) wakeLock = null;
      });
    }
  } catch {
    byId("awake").hidden = state !== "active";
  }
  wakePending = false;
}

function letSleep() {
  byId("awake").hidden = true;
  if (!wakeLock) return;
  const lock = wakeLock;
  wakeLock = null;
  lock.release().catch(() => {});
}

// Animation frames stop on a hidden page, so a plain timeout also watches for the end.
let endTimer = 0;
function armEndTimer() {
  clearTimeout(endTimer);
  endTimer = setTimeout(tick, Math.max(0, deadline - Date.now()) + 50);
}

function complete() {
  const late = Date.now() - deadline;
  record(total, deadline);
  finish("Session complete.");
  // No bell for a session that ran out long ago while the phone was locked.
  if (late < 60000) ring();
}

function setText(element, value) {
  if (element.textContent !== value) element.textContent = value;
}

function formatDuration(ms) {
  const seconds = Math.ceil(ms / 1000);
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function sessionPrompt(progress) {
  if (progress >= .95) return "Notice the room again. Take your time before moving on.";
  if (sessions[mode]) return sessions[mode][2+Math.floor(progress*5/.95)];
  if (mode === "breath") return breathPrompts[Math.floor(progress * breathPrompts.length)];
  if (mode === "scan") return bodyScan[Math.floor(progress * bodyScan.length)];
  if (progress < .2) return breathPrompts[Math.floor(progress * 10)];
  if (progress < .7) return bodyScan[Math.floor((progress - .2) * 2 * bodyScan.length)];
  if (progress < .8) return "Sit quietly for a while. When your mind wanders, return to the next breath.";
  return "";
}

function sphereIsStill() {
  return motion.value === "still" || (motion.value === "auto" && reducedMotion.matches);
}

function renderCue(elapsed) {
  const visualPacing = pace.value !== "natural";
  if (!visualPacing) {
    sphere.style.setProperty("--scale", "1");
    setText(phase, state === "paused" ? "Paused" : "");
    return;
  }
  const cycle = pace.value === "rest" ? 10000 : 9000;
  const position = elapsed % cycle;
  const inhale = position < 4000;
  const exhale = position < 9000;
  setText(phase, state === "paused" ? "Paused" : inhale ? "Breathe in" : exhale ? "Breathe out" : "Rest");
  const fraction = inhale ? position / 4000 : Math.max(0, 1 - (position - 4000) / 5000);
  const eased = (1 - Math.cos(fraction * Math.PI)) / 2;
  const scale = sphereIsStill() ? 1 : .69 + eased * .49;
  sphere.style.setProperty("--scale", String(scale));
}

function render() {
  const active = state === "active" || state === "paused";
  if(practice.disabled!==active) practice.disabled=active;
  setText(byId("name"),practice.selectedOptions[0].text);
  if(!active) for(const b of byId("setup").querySelectorAll("button")) b.setAttribute("aria-pressed",b.value===duration.value);
  byId("setup").hidden = active;
  byId("ready").hidden = active;
  byId("running").hidden = !active;
  byId("history").hidden = active;
  setText(byId("history"), historyText());
  setText(pause, state === "paused" ? "Resume" : "Pause");
  setText(byId("start"), outcome ? "Start again" : "Start session");
  sphere.dataset.preview = !active && !outcome && pace.value !== "natural" && !sphereIsStill()
    ? pace.value
    : "";
  if (!active) {
    sphere.style.setProperty("--scale", "1");
    setText(phase, "");
    setText(timer, outcome === "Session complete." ? "0:00" : formatDuration(Number(duration.value) * 60000));
    setText(prompt, outcome || descriptions[practice.value]);
    return;
  }
  const elapsed = total - remaining;
  const progress = elapsed / total;
  setText(timer, formatDuration(remaining));
  setText(prompt, sessionPrompt(progress));
  renderCue(elapsed);
}

function finish(message) {
  cancelAnimationFrame(frame);
  clearTimeout(endTimer);
  letSleep();
  state = "ready";
  outcome = message;
  render();
  byId("start").focus({preventScroll: true});
}

function tick() {
  cancelAnimationFrame(frame);
  if (state !== "active") return;
  remaining = Math.max(0, Math.min(total, deadline - Date.now()));
  if (remaining === 0) {
    complete();
    return;
  }
  render();
  frame = requestAnimationFrame(tick);
}

byId("start").addEventListener("click", () => {
  mode = practice.value;
  total = Number(duration.value) * 60000;
  deadline = Date.now() + total;
  outcome = "";
  state = "active";
  unlockAudio();
  armEndTimer();
  keepAwake();
  tick();
  pause.focus({preventScroll: true});
});
pause.addEventListener("click", () => {
  if (state === "active") {
    remaining = Math.max(0, Math.min(total, deadline - Date.now()));
    if (remaining === 0) {
      complete();
      return;
    }
    cancelAnimationFrame(frame);
    clearTimeout(endTimer);
    letSleep();
    state = "paused";
    render();
    return;
  }
  deadline = Date.now() + remaining;
  state = "active";
  unlockAudio();
  armEndTimer();
  keepAwake();
  tick();
});
byId("end").addEventListener("click", () => {
  if (state === "active") remaining = Math.max(0, Math.min(total, deadline - Date.now()));
  if (remaining === 0) {
    complete();
    return;
  }
  record(total - remaining, Date.now());
  finish("Session ended.");
});
for (const select of [duration, practice]) {
  select.addEventListener("change", () => {
    outcome = "";
    save();
    render();
  });
}
for (const select of [pace, motion]) {
  select.addEventListener("change", () => {
    save();
    render();
  });
}
byId("testbell").addEventListener("click", () => {
  unlockAudio();
  ring();
});
const limits = [];
if (!navigator.vibrate) limits.push("vibrate");
if (!navigator.wakeLock) limits.push("keep the screen awake");
setText(byId("support"), (limits.length ? "This browser can't " + limits.join(" or ") + ". " : "") +
  "Turn your volume up to hear the bell. A locked phone or silent mode may stop it.");
reducedMotion.addEventListener("change", render);
function updateClock() {
  const now = new Date();
  setText(clock, localTime.format(now));
  clock.dateTime = now.toISOString();
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    updateClock();
    tick();
    keepAwake();
    if (state === "ready") render();
  }
});
updateClock();
setInterval(updateClock, 1000);
render();
