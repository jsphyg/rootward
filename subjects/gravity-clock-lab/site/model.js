// Gravity clock model. Plain physics where possible; everything marked EST is a rough estimate.
(function (root) {
  const g = 9.81, DAY = 86400;

  const BRAKES = {
    pendulum: { name: 'Pendulum', quiet: false, parts: 3, blurb: 'A swinging weight lets one gear tooth through per swing.' },
    torsion:  { name: 'Twisting disc', quiet: true, parts: 4, blurb: 'A disc hangs on a thin wire and slowly twists one way, then the other.' },
    rolling:  { name: 'Rolling ball', quiet: false, parts: 4, blurb: 'A ball zigzags down a tray, then trips the tray to tip back.' },
    fan:      { name: 'Spinning fan', quiet: true, parts: 2, blurb: 'Paddles push on the air. The faster they spin, the harder the air pushes back.' },
    eddy:     { name: 'Magnet brake', quiet: true, parts: 2, blurb: 'A copper disc spins past magnets and is slowed without touching them.' },
    water:    { name: 'Water drip', quiet: false, parts: 1, blurb: 'The water is the weight. It drips out and a float shows the time.' },
    sand:     { name: 'Sand drain', quiet: true, parts: 1, blurb: 'A weight rides on sand and sinks as the sand drains from a small hole.' }
  };
  const DISPLAYS = {
    marker: { name: 'Marker on the weight', parts: 0 },
    hands:  { name: 'Hands on a dial', parts: 2 },
    bell:   { name: 'Bell each hour', parts: 2 },
    marble: { name: 'A marble each hour', parts: 1 }
  };
  const QUALITY = {
    rough:    { name: 'First try (wood or 3D print)', var: 0.15, eff: 0.08, parts: 0 },
    careful:  { name: 'Careful build', var: 0.07, eff: 0.30, parts: 1 },
    bearings: { name: 'Ball bearings, finely made', var: 0.03, eff: 0.50, parts: 2 }
  };
  // Typical distance from the temperature you set it at, in °C (EST)
  const ROOMS = { steady: { name: 'Heated house', dT: 2 }, garage: { name: 'Garage or shed', dT: 10 } };

  const DEFAULTS = {
    brake: 'pendulum', display: 'hands', quality: 'careful', room: 'steady',
    mass: 2, drop: 1, wind: 7,
    length: 1, rod: 'wood', wire: 'bronze', comp: false, level: true, hole: 'sharp', flow: 'slow'
  };

  const usesPower = b => b !== 'water' && b !== 'sand';

  // Watts the weight must supply (EST apart from the pendulum's own swing energy)
  function power(d) {
    const q = QUALITY[d.quality];
    let p;
    if (d.brake === 'pendulum') {
      const bob = 1, amp = 3 * Math.PI / 180, L = d.length;
      const E = bob * g * L * (1 - Math.cos(amp));
      const Q = 5000 * Math.sqrt(L); // EST
      p = Math.sqrt(g / L) * E / Q / q.eff;
    } else {
      const base = { torsion: 2.5e-6, rolling: 120e-6, fan: 900e-6, eddy: 600e-6 }[d.brake];
      p = base / q.eff;
    }
    if (d.display === 'hands') p *= 1.25;
    if (d.display === 'bell') p += 24 * 0.02 * g * 0.03 / 0.5 / DAY;   // 20 g hammer lifted 3 cm
    if (d.display === 'marble') p += 24 * 0.002 / DAY;                  // tiny release catch
    return p;
  }

  // kg of water or sand that leaves per day (EST)
  function flowPerDay(d) {
    if (d.brake === 'water') return d.flow === 'slow' ? 1.1 : 4.3;
    return d.flow === 'slow' ? 4 : 22;
  }

  function runDays(d) {
    if (!usesPower(d.brake)) return d.mass / flowPerDay(d);
    return d.mass * g * d.drop / power(d) / DAY;
  }

  // Seconds per day, as separate causes
  function errors(d) {
    const q = QUALITY[d.quality], dT = ROOMS[d.room].dT, out = [];
    const add = (name, s) => out.push({ name, s });
    const bq = { rough: 0, careful: 1, bearings: 2 }[d.quality];
    if (d.brake === 'pendulum') {
      const a = { steel: 12e-6, wood: 5e-6, carbon: 0.8e-6 }[d.rod];
      add('Rod grows and shrinks with heat', a / 2 * dT * DAY);
      if (d.rod === 'wood') add('Wood swells with damp air', d.room === 'garage' ? 8 : 2);
      const short = Math.sqrt(1 / d.length);
      add('Uneven push changes the swing width', 4e-4 * q.var * DAY * short);
      add('Small knocks from the gear teeth', [60, 15, 5][bq] * short);
      const spare = runDays(d) / d.wind;
      if (spare > 3) add('Weight far too heavy, swing too wide', Math.min(40, (spare - 3) * 4));
    } else if (d.brake === 'torsion') {
      const k = d.wire === 'bronze' ? 2e-4 : 6e-6;
      add('Wire gets softer with heat', k * dT * DAY);
      add('Wire twist and air currents', [240, 90, 45][bq]);
    } else if (d.brake === 'rolling') {
      add('Dust, damp and a tray not quite level', [2700, 900, 600][bq]);
      add('Heat changes how the ball rolls', 30 * dT);
    } else if (d.brake === 'fan') {
      add('Friction changes the fan speed', 0.2 * q.var * DAY);
      add('Heat thins the air', 0.0017 * dT * DAY);
      add('Weather changes air pressure', 430);
    } else if (d.brake === 'eddy') {
      add('Heat weakens the magnetic drag', (d.comp ? 0.0012 : 0.0063) * dT * DAY);
      add('Friction changes the disc speed', 0.1 * q.var * DAY);
    } else if (d.brake === 'water') {
      add('Warm water flows faster', (d.hole === 'tube' ? 0.024 : 0.002) * dT * DAY);
      add('Specks and bubbles at the hole', [1800, 900, 450][bq] * (d.flow === 'slow' ? 1.5 : 1));
      if (!d.level) add('Water level falls, so the drip slows', 21600);
    } else {
      add('Damp and packing change the sand flow', [3600, 1700, 900][bq] * (d.flow === 'slow' ? 1.2 : 1));
    }
    return out;
  }

  const totalError = d => Math.sqrt(errors(d).reduce((t, e) => t + e.s * e.s, 0));

  function difficulty(d) {
    let n = BRAKES[d.brake].parts + DISPLAYS[d.display].parts + QUALITY[d.quality].parts;
    if (d.brake === 'eddy' && d.comp) n += 1;
    if (d.brake === 'torsion' && d.wire === 'alloy') n += 1;
    if (d.brake === 'pendulum' && d.rod === 'carbon') n += 1;
    const level = n <= 2 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : n <= 7 ? 4 : 5;
    return { level, label: ['', 'An afternoon', 'A weekend', 'A few weekends', 'A serious project', 'Expert work'][level] };
  }

  function evaluate(d) {
    const run = runDays(d), err = totalError(d);
    return {
      run, err, errors: errors(d), difficulty: difficulty(d), lasts: run >= d.wind * 0.999,
      power: usesPower(d.brake) ? power(d) : null,
      mmPerHour: d.drop * 1000 / (run * 24)
    };
  }

  const CHALLENGES = [
    { id: 'kitchen', name: 'First clock', goal: 'Lasts a day between windings, within 1 hour a day. As easy to build as you can: a weekend at most.',
      test: (d, r) => r.lasts && d.wind >= 1 && r.err <= 3600 && r.difficulty.level <= 2 },
    { id: 'silent', name: 'Silent bedroom', goal: 'No ticking or dripping, lasts a day, within 15 minutes a day.',
      test: (d, r) => BRAKES[d.brake].quiet && r.lasts && d.wind >= 1 && r.err <= 900 },
    { id: 'weekly', name: 'Wind on Sundays', goal: 'Lasts a week, within 1 minute a day.',
      test: (d, r) => r.lasts && d.wind >= 7 && r.err <= 60 },
    { id: 'garage', name: 'The shed clock', goal: 'In the garage, lasts a week, within 30 seconds a day.',
      test: (d, r) => d.room === 'garage' && r.lasts && d.wind >= 7 && r.err <= 30 },
    { id: 'month', name: 'Forget about it', goal: 'Lasts a month, within 5 minutes a day.',
      test: (d, r) => r.lasts && d.wind >= 30 && r.err <= 300 }
  ];

  const M = { BRAKES, DISPLAYS, QUALITY, ROOMS, DEFAULTS, CHALLENGES, evaluate, power, runDays, errors, totalError, difficulty, flowPerDay, usesPower };
  if (typeof module !== 'undefined') module.exports = M; else root.Model = M;
})(this);
