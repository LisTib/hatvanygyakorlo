// A feladatgenerátor számértékes ellenőrzése: minden tételre, szintre és kitevőtípusra
// legenerál sok feladatot, és a=2, b=3 alappal kiszámolja, hogy a bal és jobb oldal egyenlő-e.
const fs = require('fs');
const html = fs.readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const eng = html.split('// ENGINE START')[1].split('// ENGINE END')[0];
const api = new Function(eng + '; return {TOPICS, makeQuestion, Q, qeq};')();
const v = e => e.n / e.d;
function collect(parts, out) {
  for (const p of parts) {
    if (typeof p === 'string') continue;
    if (p.frac) { collect(p.frac[0], out); collect(p.frac[1], out); }
    else if (p.root) { collect([p.root.idx], out); collect(p.root.rad, out); }
    else out.push(p.a);
  }
  return out;
}
const close = (x, y) => Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(y));
let bad = 0, count = 0, ratSeen = 0;
for (const R of [false, true]) for (const t of api.TOPICS) for (const L of [1, 2, 3]) for (let i = 0; i < 3000; i++) {
  const q = api.makeQuestion(t.id, L, '', R); count++;
  const m = q.meta, ans = collect(q.parts, []);
  let ok = true;
  if (m.kind === 'mul') ok = close(m.ex.reduce((p, e) => p * 2 ** v(e), 1), 2 ** v(ans[0]));
  else if (m.kind === 'div') {
    const [a, b, c] = m.ex.map(v);
    ok = close(c === undefined ? 2 ** a / 2 ** b : 2 ** a * 2 ** b / 2 ** c, 2 ** v(ans[0]));
  }
  else if (m.kind === 'prod') ok = close((2 ** v(m.p) * 3 ** v(m.q)) ** v(m.n), 2 ** v(ans[0]) * 3 ** v(ans[1]));
  else if (m.kind === 'quot') ok = close((2 ** v(m.p) / 3 ** v(m.q)) ** v(m.n), 2 ** v(ans[0]) / 3 ** v(ans[1]));
  else if (m.kind === 'pow') {
    let val = (2 ** v(m.m)) ** v(m.n);
    if (m.variant === 'nest') val = val ** v(m.k);
    if (m.variant === 'mix') val = val * 2 ** v(m.k);
    ok = close(val, 2 ** v(ans[0]));
  }
  else if (m.kind === 'prime') {
    // logaritmussal: Σ ±e·ln(alap) = Σ kitevő·ln(prím)
    const lhs = m.terms.reduce((s, t) => s + t.s * v(t.e) * Math.log(t.b), 0);
    const rhs = m.per.reduce((s, x, i) => s + v(ans[i]) * Math.log(x.p), 0);
    ok = close(lhs, rhs) && m.per.length <= 3 && m.zeros <= (L === 3 ? 1 : 0);
  }
  else if (m.kind === 'root') {
    if (m.type === 'toRoot') {
      ok = close((2 ** v(ans[1])) ** (1 / v(ans[0])), 2 ** v(m.e)) && q.check(ans).every(Boolean)
        // egyenértékű (bővített) alakot is elfogad, rosszat nem
        && q.check([api.Q(ans[0].n * 2), api.Q(ans[1].n * 2)]).every(Boolean)
        && !q.check([ans[0], api.Q(ans[1].n + 1)]).every(Boolean);
    } else ok = close(2 ** v(m.e), 2 ** v(ans[0]));
    if (!q.rat) ok = false;
  }
  if (!R && !q.rat && ans.some(x => x.d !== 1)) ok = false;   // egész módban nem lehet tört
  if (q.rat && ans.some(x => x.d !== 1)) ratSeen++;
  if (!ok || ans.some(x => !Number.isInteger(x.n) || !Number.isInteger(x.d))) { bad++; if (bad < 5) console.log('HIBA', t.id, L, R, q.key, ans, m); }
}
console.log('ellenőrzött feladat:', count, 'hibás:', bad, '| törtválaszos:', ratSeen);
process.exit(bad ? 1 : 0);
