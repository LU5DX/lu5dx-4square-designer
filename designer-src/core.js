/* ===== Four Square engine: complex math, mutual impedance, feed networks ===== */
const cx = (re, im = 0) => ({ re, im });
const cadd = (a, b) => cx(a.re + b.re, a.im + b.im);
const csub = (a, b) => cx(a.re - b.re, a.im - b.im);
const cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const cabs = a => Math.hypot(a.re, a.im);
const cargd = a => Math.atan2(a.im, a.re) * 180 / Math.PI;
const cpol = (m, deg) => cx(m * Math.cos(deg * Math.PI / 180), m * Math.sin(deg * Math.PI / 180));
const cconj = a => cx(a.re, -a.im);
const cinv = a => cdiv(cx(1), a);
const cscale = (a, k) => cx(a.re * k, a.im * k);
const C0 = 299.792458; // m * MHz

function sici(x) {
  if (x > 25) {
    const x2 = x * x, f = (1 - 2 / x2 + 24 / (x2 * x2)) / x, g = (1 - 6 / x2 + 120 / (x2 * x2)) / x2;
    return { si: Math.PI / 2 - f * Math.cos(x) - g * Math.sin(x), ci: f * Math.sin(x) - g * Math.cos(x) };
  }
  let si = 0, ci = 0.5772156649015329 + Math.log(x), term = x; // term = x^k/k!
  si = x;
  for (let k = 2; k < 140; k++) {
    term *= x / k;
    const sgn = (Math.floor(k / 2) % 2) ? -1 : 1;
    if (k % 2) si += sgn * term / k; else ci += sgn * term / k;
    if (Math.abs(term) < 1e-17 && k > x) break;
  }
  return { si, ci };
}

/* Mutual impedance between two resonant quarter-wave monopoles, d in wavelengths
   (induced-EMF method for thin half-wave dipoles, halved for monopoles). */
function zMutual(d) {
  const k = 2 * Math.PI, h = Math.sqrt(d * d + 0.25);
  const a = sici(k * d), b = sici(k * (h + 0.5)), c = sici(k * (h - 0.5));
  return cx(15 * (2 * a.ci - b.ci - c.ci), -15 * (2 * a.si - b.si - c.si));
}

function zMatrix(pos, zself) {
  const n = pos.length, Z = [];
  for (let i = 0; i < n; i++) {
    Z.push([]);
    for (let j = 0; j < n; j++)
      Z[i].push(i === j ? zself : zMutual(Math.hypot(pos[i][0] - pos[j][0], pos[i][1] - pos[j][1])));
  }
  return Z;
}

/* Driving-point impedances and total power for a given current set. */
function drive(Z, I) {
  const n = I.length, V = [], Zd = [];
  let P = 0;
  for (let i = 0; i < n; i++) {
    let v = cx(0);
    for (let j = 0; j < n; j++) v = cadd(v, cmul(Z[i][j], I[j]));
    V.push(v);
    Zd.push(cabs(I[i]) > 1e-9 ? cdiv(v, I[i]) : cx(NaN, NaN));
    P += cmul(v, cconj(I[i])).re;
  }
  return { V, Zd, P };
}

/* Relative field toward azimuth az (deg, clockwise from north) at elevation el. pos in wavelengths, x east, y north. */
function fieldAt(pos, I, az, el) {
  const a = az * Math.PI / 180, ce = Math.cos(el * Math.PI / 180), ux = Math.sin(a), uy = Math.cos(a);
  let f = cx(0);
  for (let i = 0; i < pos.length; i++) {
    const ph = 2 * Math.PI * (pos[i][0] * ux + pos[i][1] * uy) * ce;
    f = cadd(f, cmul(I[i], cx(Math.cos(ph), Math.sin(ph))));
  }
  return f;
}

/* Azimuth pattern in dB relative to ONE vertical with the same ground system and the same total power. */
function pattern(pos, I, P, rself, el, step = 1) {
  const g = [];
  for (let az = 0; az < 360; az += step) {
    const f = cabs(fieldAt(pos, I, az, el));
    g.push(10 * Math.log10(Math.max(f * f * rself / P, 1e-9)));
  }
  return g;
}

function patternStats(g, azBeam) {
  const n = g.length, step = 360 / n, at = a => g[((Math.round(a / step) % n) + n) % n];
  let peak = -99, peakAz = 0;
  g.forEach((v, i) => { if (v > peak) { peak = v; peakAz = i * step; } });
  const fwd = at(azBeam);
  let lo = 0, hi = 0;
  while (lo < 180 && at(azBeam - lo) > fwd - 3) lo += step;
  while (hi < 180 && at(azBeam + hi) > fwd - 3) hi += step;
  // main lobe: climb to the local peak nearest the aim, then walk to the first minimum each side
  let pk = azBeam, guard = 0;
  while (at(pk + step) > at(pk) && guard++ < 60) pk += step;
  while (at(pk - step) > at(pk) && guard++ < 120) pk -= step;
  let l = 0, r = 0;
  while (l < 180 && at(pk - l - step) < at(pk - l)) l += step;
  while (r < 180 && at(pk + r + step) < at(pk + r)) r += step;
  let side = -99;
  for (let a = r; a <= 360 - l; a += step) side = Math.max(side, at(pk + a));
  return { fwd, peak, peakAz, fb: fwd - at(azBeam + 180), bw: lo + hi, side: side - fwd };
}

/* Complex Gaussian elimination. */
function csolve(A, b) {
  const n = b.length; A = A.map(r => r.slice()); b = b.slice();
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (cabs(A[r][c]) > cabs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
    for (let r = c + 1; r < n; r++) {
      const m = cdiv(A[r][c], A[c][c]);
      if (cabs(m) === 0) continue;
      for (let k = c; k < n; k++) A[r][k] = csub(A[r][k], cmul(m, A[c][k]));
      b[r] = csub(b[r], cmul(m, b[c]));
    }
  }
  const x = new Array(n);
  for (let r = n - 1; r >= 0; r--) {
    let s = b[r];
    for (let k = r + 1; k < n; k++) s = csub(s, cmul(A[r][k], x[k]));
    x[r] = cdiv(s, A[r][r]);
  }
  return x;
}

/* Y matrix of the lumped quadrature hybrid.
   Nodes: 0 = IN, 1 = far end of winding A (-90° out), 2 = near end of winding B (0° out... see ports), 3 = far end of B.
   Winding A: node0-node1, winding B: node2-node3, coupling k. Capacitors C between node0-node2 and node1-node3. */
function hybridY(fMHz, L_uH, C_pF, k, C2_pF) {
  const w = 2 * Math.PI * fMHz * 1e6, L = L_uH * 1e-6, M = k * L, Cc = C_pF * 1e-12;
  const Y = [0, 1, 2, 3].map(() => [0, 1, 2, 3].map(() => cx(0)));
  const den = cx(0, w * (L * L - M * M));
  const yL = cdiv(cx(L), den), yM = cdiv(cx(-M), den); // branch admittance matrix [[yL,yM],[yM,yL]]
  const stamp = (a, b, c, d, y) => { // current in branch a->b caused by voltage across c->d
    Y[a][c] = cadd(Y[a][c], y); Y[a][d] = csub(Y[a][d], y);
    Y[b][c] = csub(Y[b][c], y); Y[b][d] = cadd(Y[b][d], y);
  };
  stamp(0, 1, 0, 1, yL); stamp(2, 3, 2, 3, yL); stamp(0, 1, 2, 3, yM); stamp(2, 3, 0, 1, yM);
  const yc = cx(0, w * Cc), yc2 = cx(0, w * (C2_pF === undefined ? C_pF : C2_pF) * 1e-12);
  stamp(0, 2, 0, 2, yc); stamp(1, 3, 1, 3, yc2);
  return Y;
}

/* Lossless line ABCD (theta in degrees). */
function lineABCD(z0, thDeg) {
  const t = thDeg * Math.PI / 180;
  return { A: cx(Math.cos(t)), B: cx(0, z0 * Math.sin(t)), C: cx(0, Math.sin(t) / z0), D: cx(Math.cos(t)) };
}
function cascade(m, n) {
  return {
    A: cadd(cmul(m.A, n.A), cmul(m.B, n.C)), B: cadd(cmul(m.A, n.B), cmul(m.B, n.D)),
    C: cadd(cmul(m.C, n.A), cmul(m.D, n.C)), D: cadd(cmul(m.C, n.B), cmul(m.D, n.D))
  };
}

/* Full solve of hybrid + feed lines + coupled elements.
   elems: [{node, abcd}] for elements in order [rear, sideA, sideB, front]; Z: 4x4 mutual matrix.
   Returns element currents normalised to P watts into the hybrid input. */
function solveHybrid({ fMHz, L_uH, C_pF, C2_pF, k, zsys, Z, elems, P }) {
  const Yh = hybridY(fMHz, L_uH, C_pF, k, C2_pF), N = 8;
  const A = Array.from({ length: N }, () => Array.from({ length: N }, () => cx(0))), b = Array.from({ length: N }, () => cx(0));
  // unknowns: Vh[0..3], Ie[0..3]
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) A[i][j] = Yh[i][j];
  const g = cx(1 / zsys);
  A[0][0] = cadd(A[0][0], g); b[0] = cx(1 / zsys); // 1 V source behind zsys
  A[3][3] = cadd(A[3][3], g);                      // dump load
  elems.forEach((e, n) => {
    for (let m = 0; m < 4; m++) {
      const d = n === m ? 1 : 0;
      // current drawn from hybrid node: Ih = C*Ve + D*Ie = sum_m (C*Znm + D*d) Im
      A[e.node][4 + m] = cadd(A[e.node][4 + m], cadd(cmul(e.abcd.C, Z[n][m]), cscale(e.abcd.D, d)));
      // Vh[node] - sum_m (A*Znm + B*d) Im = 0
      A[4 + n][4 + m] = csub(A[4 + n][4 + m], cadd(cmul(e.abcd.A, Z[n][m]), cscale(e.abcd.B, d)));
    }
    A[4 + n][e.node] = cadd(A[4 + n][e.node], cx(1));
  });
  const x = csolve(A, b), Vh = x.slice(0, 4), Ie = x.slice(4);
  const Iin = cscale(csub(cx(1), Vh[0]), 1 / zsys);
  const Pin = cmul(Vh[0], cconj(Iin)).re, Zin = cdiv(Vh[0], Iin);
  const s = Math.sqrt(P / Pin);
  const gam = cdiv(csub(Zin, cx(zsys)), cadd(Zin, cx(zsys))), rho = cabs(gam);
  const Pdump = Math.pow(cabs(Vh[3]) * s, 2) / zsys;
  return {
    Vh: Vh.map(v => cscale(v, s)), Ie: Ie.map(v => cscale(v, s)), Zin, swr: (1 + rho) / (1 - rho),
    Pdump, dumpFrac: Pdump / P,
    Vcap: [cabs(csub(Vh[0], Vh[2])) * s, cabs(csub(Vh[1], Vh[3])) * s]
  };
}

/* L-network that matches a load Z to r0 (returns series/shunt reactances; shunt on the higher-R side). */
function lMatch(Z, r0) {
  const R = Z.re, X = Z.im;
  if (R <= 0) return null;
  if (R < r0) { // shunt at source side, series next to load (low-pass: series L, shunt C)
    const Q = Math.sqrt(r0 / R - 1);
    return { topo: 'shuntSource', xSeries: Q * R - X, xShunt: -r0 / Q };
  }
  const G = R / (R * R + X * X), B = -X / (R * R + X * X); // shunt at load side
  if (G >= 1 / r0) return { topo: 'none', xSeries: 0, xShunt: 0 };
  const Q = Math.sqrt(1 / (r0 * G) - 1);
  return { topo: 'shuntLoad', xSeries: Q * r0, bShunt: Q * G - B };
}

const xToLC = (x, fMHz) => x >= 0
  ? { kind: 'L', val: x / (2 * Math.PI * fMHz) }               // µH
  : { kind: 'C', val: 1e6 / (2 * Math.PI * fMHz * -x) };        // pF

if (typeof module !== 'undefined') module.exports = { cx, cadd, csub, cmul, cdiv, cabs, cargd, cpol, cconj, cinv, cscale, C0, sici, zMutual, zMatrix, drive, fieldAt, pattern, patternStats, csolve, hybridY, lineABCD, cascade, solveHybrid, lMatch, xToLC };
