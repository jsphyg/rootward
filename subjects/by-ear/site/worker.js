/* Does the heavy listening away from the page, so the page stays smooth. */
importScripts('vendor/tf-core.min.js', 'vendor/tf-converter.min.js', 'vendor/tf-backend-cpu.min.js', 'vendor/tf-backend-wasm.min.js', 'engine.js');
let ready = null, job = 0;
const say = (type, more) => postMessage({ type, ...more });
async function get(url, on) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status);
  if (!r.body) { const b = await r.arrayBuffer(); on(b.byteLength); return b; }
  const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; on(value.length); }
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out.buffer;
}
const text = b => new TextDecoder().decode(b);
function load() {
  return ready || (ready = (async () => {
    let got = 0; const on = n => { got += n; say('loading', { p: Math.min(1, got / 5850000) }); };
    tf.wasm.setWasmPaths(new URL('vendor/', self.location.href).href); tf.env().set('WASM_HAS_MULTITHREAD_SUPPORT', false);
    const [a, b, c, d] = await Promise.all(['model/beats-key-chords.json', 'model/beats-key-chords.bin', 'model/notes.json', 'model/notes.bin'].map(u => get(u, on)));
    let ok = false; const use = async b => { try { return await tf.setBackend(b); } catch (e) { return false; } };
    if (!/no-wasm/.test(self.location.search)) ok = await use('wasm');
    if (!ok) { try { importScripts('vendor/tf-backend-webgl.min.js'); ok = await use('webgl'); } catch (e) {} } /* some pages refuse wasm: the graphics chip can do it too */
    if (!ok) await tf.setBackend('cpu'); await tf.ready();
    const mj = JSON.parse(text(c)), pitch = await tf.loadGraphModel(tf.io.fromMemory({ modelTopology: mj.modelTopology, weightSpecs: mj.weightsManifest[0].weights, weightData: d }));
    const E = new Listen.Engine(tf); E.load(JSON.parse(text(a)), b, pitch); say('ready', { backend: tf.getBackend() }); return E;
  })().catch(e => { ready = null; throw e; }));
}
const pause = () => new Promise(r => setTimeout(r));
/* share of the whole wait that each part takes, measured on a one-minute song */
const PART = { beats: [0, .3], key: [.3, .36], chords: [.36, .46], notes: [.46, 1] };
let line = Promise.resolve();
onmessage = ({ data: m }) => {
  if (m.type === 'stop') { job = m.id; return; }
  if (m.type === 'load') { load().catch(e => say('error', { error: String(e.message || e) })); return; }
  job = m.id;
  line = line.then(async () => {
    try {
      const E = await load(); if (job !== m.id) return;
      const step = async (k, p) => { if (!m.quick) say('progress', { id: m.id, part: k, p: PART[k][0] + p * (PART[k][1] - PART[k][0]) }); await pause(); if (job !== m.id) throw 'stopped'; };
      const r = await Listen.analyse(E, m.audio, step, m.quick ? { chords: false, notes: false } : {}); if (job === m.id) say('result', { id: m.id, quick: !!m.quick, r });
    } catch (e) { if (e !== 'stopped') say('error', { id: m.id, quick: !!m.quick, error: String(e.message || e) }); }
  });
};
