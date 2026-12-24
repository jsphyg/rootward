// Ready-made sounds, and the twelve lessons.
const PLAIN = { shape: 'sine', thick: 0, bright: 1, edge: 0, kick: 0, attack: .08, decay: .4, sustain: 1, release: .2, target: 'pitch', rate: .75, depth: 0, gap: .35, repeats: .4, mix: 0 };
const sound = o => ({ ...PLAIN, ...o });
const SOUNDS = [
  ['Plain tone', 'one pure tone, nothing added', sound({})],
  ['Soft flute', 'gentle, with a slow shake', sound({ shape: 'triangle', bright: .5, attack: .3, release: .3, rate: .78, depth: .22, mix: .2 })],
  ['Fat bass', 'play it low', sound({ shape: 'sawtooth', thick: .35, bright: .16, edge: .3, kick: .5, attack: 0, decay: .38, sustain: .25, release: .18 })],
  ['Warm strings', 'hold a few keys', sound({ shape: 'sawtooth', thick: .6, bright: .55, attack: .58, sustain: .9, release: .5, mix: .25 })],
  ['Pluck', 'short and bouncy', sound({ shape: 'sawtooth', thick: .15, bright: .3, edge: .2, kick: .55, attack: 0, decay: .4, sustain: 0, release: .4, mix: .4, repeats: .5 })],
  ['Hollow pipe', 'like a clarinet', sound({ shape: 'square', bright: .47, attack: .22, sustain: .9, release: .2, rate: .77, depth: .15 })],
  ['Wobble bass', 'the filter opens and shuts', sound({ shape: 'sawtooth', thick: .4, bright: .32, edge: .45, attack: .05, target: 'bright', rate: .62, depth: .65 })],
  ['Space siren', 'let it ring', sound({ shape: 'triangle', bright: .7, attack: .35, release: .55, target: 'pitch', rate: .3, depth: .8, mix: .7, repeats: .75, gap: .5 })]
];

// L holds what has happened in this lesson: notes heard, shapes heard, how long a note was held, and so on. S is the knobs.
const LESSONS = [
  { t: 'A sound is a wiggle', tab: 0, set: {}, ask: 'Play any key.', ok: L => L.heard.size > 0, why: 'That curve is the air at your ear, pushed and pulled over and over. The screen shows 15 thousandths of a second.' },
  { t: 'Higher means faster', tab: 0, set: {}, ask: 'Play a C, then the next C above it.', ok: L => [...L.heard].some(n => n % 12 === 0 && L.heard.has(n + 12)), why: 'Count the hills. The higher C wiggles exactly twice as fast. That is what an octave is.' },
  { t: 'Shape is character', tab: 0, set: {}, ask: 'Play a note, change to Saw, then play it again.', ok: L => L.shapes.has('sine') && L.shapes.has('sawtooth'), why: 'Same note, same speed, different curve. The curve’s shape is what makes a buzz sound different from a whistle.', mini: 'oscillator waveform' },
  { t: 'Hidden pure tones', tab: 0, set: { shape: 'sawtooth' }, ask: 'Look at the bars under the wave. Play all three: Smooth, Saw and Square.', ok: L => ['sine', 'sawtooth', 'square'].every(s => L.shapes.has(s)), why: 'Any steady wave is a stack of pure tones. Smooth has one, Saw has them all, and Square skips every second one, so it sounds hollow.' },
  { t: 'Carve it with a filter', tab: 1, set: { shape: 'sawtooth' }, ask: 'Turn Brightness down until eight bars or fewer are left, and play.', ok: L => L.bars <= 8 && L.since > 0, why: 'The filter removes the high tones. The corners of the wave go round, and the sound goes dark, like a radio under a pillow.', mini: 'Cutoff Frequency' },
  { t: 'The wah', tab: 1, set: { shape: 'sawtooth', bright: .3 }, ask: 'Turn Edge past halfway, hold a note, and sweep Brightness up and down.', ok: L => L.S.edge > .5 && L.sweep > .4, why: 'Edge makes the filter ring right where it cuts. The hump lifts one tone at a time, like a mouth saying “wow”.', mini: 'Emphasis' },
  { t: 'Fade in like a violin', tab: 2, set: { shape: 'sawtooth', bright: .5, release: .4 }, ask: 'Turn Fade in past halfway, then hold a key for two seconds.', ok: L => L.S.attack > .5 && L.longest > 1.2, why: 'The tones never changed. How a note starts tells your ear what is making it, so a slow start sounds bowed.', mini: 'Attack Time' },
  { t: 'Turn it into a pluck', tab: 2, set: { shape: 'sawtooth', bright: .5, attack: .5, decay: .6 }, ask: 'Set Fade in to zero and Hold level to zero, then play.', ok: L => L.S.attack < .12 && L.S.sustain < .1 && L.played > 0, why: 'A note that starts at once and dies away sounds plucked. Settle sets how long it takes to die.', mini: 'Decay Time and Sustain Level' },
  { t: 'The famous bass', tab: 1, set: { shape: 'sawtooth', bright: .16, edge: .25, attack: 0, decay: .38, sustain: .2, release: .15 }, oct: -1, ask: 'Play a low note, turn Kick past halfway, and play again.', ok: L => L.S.kick > .5 && L.played > 0, why: 'Now each note throws the filter open, then it falls shut. That “bwow” is the classic synth bass.', mini: 'Amount of Contour' },
  { t: 'Two are fatter than one', tab: 0, set: { shape: 'sawtooth', bright: .6, release: .3 }, ask: 'Hold a key and turn Thickness up a little at a time.', ok: L => L.S.thick > .2 && L.longest > 1, why: 'A second copy plays slightly out of tune. The two drift in and out of step, and you hear that as a slow, wide shimmer.', mini: 'a second oscillator, tuned slightly off' },
  { t: 'Make it breathe', tab: 3, set: { shape: 'triangle', attack: .25, release: .3 }, ask: 'Turn Depth up a little, and try Pitch, Brightness and Volume while a note plays.', ok: L => L.S.depth > .1 && L.targets.size > 2 && L.since > 0, why: 'A slow wave you can’t hear is turning a knob for you. On pitch, it’s the shake a singer adds to a long note.', mini: 'the modulation wheel' },
  { t: 'Copy the mystery sound', tab: 1, set: {}, game: true, ask: 'Listen, then build the same sound. Use Wave, Filter and Volume.', ok: () => false, why: 'You matched it by ear. That is the real skill: hear a sound, and know which knob made it.' }
];
const MYSTERIES = [
  sound({ shape: 'square', bright: .4, attack: 0, decay: .4, sustain: 0, release: .3 }),
  sound({ shape: 'sawtooth', bright: .3, attack: .6, sustain: 1, release: .4 }),
  sound({ shape: 'sawtooth', bright: .15, kick: .6, attack: 0, decay: .4, sustain: .1, release: .2 }),
  sound({ shape: 'square', bright: .75, attack: .55, sustain: 1, release: .3 }),
  sound({ shape: 'sine', bright: 1, attack: 0, decay: .35, sustain: 0, release: .3 })
];
// Compares your sound with the mystery one and says what to change, plainest things first.
function compare(S, M) {
  const out = [];
  if (S.shape !== M.shape) out.push('the wave shape is different');
  const cut = P => (P.shape === 'sine' ? 0 : P.bright), kick = P => (P.shape === 'sine' ? 0 : P.kick), d = cut(S) - cut(M), k = kick(S) - kick(M);
  if (S.shape === M.shape && Math.abs(d) > .11) out.push(d > 0 ? 'yours is too bright' : 'yours is too dull');
  if (S.shape === M.shape && Math.abs(k) > .22) out.push(k > 0 ? 'your filter kicks too hard' : 'each note needs more Kick');
  const a = MAP.attack(S.attack) - MAP.attack(M.attack); if (Math.abs(a) > .06 + MAP.attack(M.attack) * .5) out.push(a > 0 ? 'yours fades in too slowly' : 'yours starts too suddenly');
  if (Math.abs(S.sustain - M.sustain) > .22) out.push(S.sustain > M.sustain ? 'yours holds on too loudly' : 'yours dies away and shouldn’t');
  else if (M.sustain < .5 && Math.abs(S.decay - M.decay) > .2) out.push(S.decay > M.decay ? 'yours takes too long to settle' : 'yours settles too fast');
  return out;
}
if (typeof module !== 'undefined') module.exports = { PLAIN, SOUNDS, LESSONS, MYSTERIES, compare };
