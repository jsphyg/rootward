// A drawn path: points [across 0 to 1, up -1 to 1, bend of the line that follows] turned into the 1,025 numbers the sound code reads.
const bendLine = (t, c) => { const k = 1 + Math.abs(c) * 6; return c >= 0 ? Math.pow(t, k) : 1 - Math.pow(1 - t, k); };
function line(p, n = 1025) { const o = new Float32Array(n); let j = 0; for (let i = 0; i < n; i++) { const x = i / (n - 1); while (j < p.length - 2 && x >= p[j + 1][0]) j++; const a = p[j], b = p[j + 1], w = b[0] - a[0]; o[i] = w < 1e-6 ? b[1] : a[1] + (b[1] - a[1]) * bendLine(Math.min(1, Math.max(0, (x - a[0]) / w)), a[2]); } return o; }
if (typeof module !== 'undefined') module.exports = {line, bendLine};
