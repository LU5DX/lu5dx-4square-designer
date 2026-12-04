/* ===== NEC-2 bridge: deck generator and output parser ===== */
const NEC_GROUNDS = [
  { id: 'perfect', eps: 0, sig: 0 }, { id: 'salt', eps: 81, sig: 5 }, { id: 'vgood', eps: 20, sig: 0.03 }, { id: 'good', eps: 13, sig: 0.005 },
  { id: 'avg', eps: 13, sig: 0.003 }, { id: 'poor', eps: 5, sig: 0.001 }, { id: 'custom', eps: 13, sig: 0.005 }
];
const necNum = x => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(5);
/* Wire model of the current design. Each element is driven through an ideal current-forcing two-port (NT card)
   from a tiny remote source wire, so one run gives the open-circuit impedance matrix and the field of each element alone. */
function necBuild(d, o) {
  const L = ['CM LU5DX Four Square Array Designer - NEC-2 model', `CM ${d.dual ? 'dual' : 'single'} array, ${(d.f).toFixed(3)} MHz, ${d.elevated ? 'elevated' : 'ground'} radials`, 'CE'];
  const all = d.arrays.flat(), ports = [], nRad = Math.min(d.s.radCount, o.maxRad || 24), overlap = d.dual && d.s.dualD < d.dualOut.touch;
  let tag = 0, segs = 0;
  d.arrays.forEach((arr, ai) => arr.forEach((p, k) => {
    const c = d.centers[ai], z0 = d.elevated ? d.radH + (o.stag === undefined ? 0.6 : o.stag) * (k + (overlap ? 4 * ai : 0)) : 0.05;
    tag++; ports.push({ tag, seg: 1, arr: ai, k });
    L.push(`GW ${tag} ${o.segV} ${necNum(p[0])} ${necNum(p[1])} ${necNum(z0)} ${necNum(p[0])} ${necNum(p[1])} ${necNum(z0 + d.hEl)} ${o.wireR}`); segs += o.segV;
    const outAz = Math.atan2(p[0] - c[0], p[1] - c[1]) * 180 / Math.PI;
    for (let i = 0; i < nRad; i++) {
      const u = uvec(outAz + 90 / nRad + i * 360 / nRad);
      let len = d.radProj;
      if (!d.elevated) all.forEach(q => { if (q === p) return; const nx = q[0] - p[0], ny = q[1] - p[1], un = u[0] * nx + u[1] * ny; if (un > 1e-9) len = Math.min(len, (nx * nx + ny * ny) / 2 / un); });
      const n = Math.max(2, Math.round(o.segR * len / d.radProj)), zt = z0 - (d.elevated ? d.radDz : 0) * len / d.radProj;
      tag++; L.push(`GW ${tag} ${n} ${necNum(p[0])} ${necNum(p[1])} ${necNum(z0)} ${necNum(p[0] + u[0] * len)} ${necNum(p[1] + u[1] * len)} ${necNum(Math.max(zt, 0.05))} ${o.wireR}`); segs += n;
    }
  }));
  const dl = 0.002 * d.lam, zs = 20 * d.lam;
  ports.forEach((p, i) => { p.src = 900 + i; L.push(`GW ${p.src} 1 ${necNum(i * d.lam)} 0 ${necNum(zs)} ${necNum(i * d.lam)} 0 ${necNum(zs + dl)} ${necNum(dl / 60)}`); segs++; });
  L.push('GE -1');
  const g = o.ground;
  if (g.id === 'perfect') L.push('GN 1'); else L.push(`GN ${o.fast ? 0 : 2} 0 0 0 ${g.eps} ${g.sig}`);
  L.push(`FR 0 1 0 0 ${d.f.toFixed(4)} 0`);
  ports.forEach(p => L.push(`NT ${p.src} 1 ${p.tag} 1 0 0 0 1 0 0`));
  const th = 90 - d.s.elev;
  ports.forEach((p, k) => {
    ports.forEach((q, j) => L.push(`EX 0 ${q.src} 1 0 0 ${j === k ? 1 : 1e-12}`));
    L.push(`RP 0 1 180 1000 ${th} 0 0 2`);
    L.push('RP 0 31 72 1000 0 0 3 5');
  });
  L.push('EN');
  return { deck: L.join('\n') + '\n', ports, segs, nRad, th, stag: o.stag === undefined ? 0.6 : o.stag };
}
/* Parse nec2c output: network port data and radiation patterns, one block per excitation. */
function necParse(out) {
  const lines = out.split('\n'), runs = [], errors = [];
  let cur = null, i = 0;
  const nums = s => s.trim().split(/\s+/).map(Number);
  while (i < lines.length) {
    const l = lines[i];
    if (/ERROR|SEGMENT.*LIES IN GROUND|EXCEED/i.test(l) && !/AVERAGE/.test(l)) errors.push(l.trim());
    if (l.includes('NETWORK CONNECTION POINTS')) {
      cur = { ports: [], pats: [] }; runs.push(cur); i += 3;
      while (i < lines.length && lines[i].trim()) { const v = nums(lines[i]); if (v.length >= 6 && !v.some(isNaN)) cur.ports.push({ tag: v[0], seg: v[1], V: cx(v[2], v[3]), I: cx(v[4], v[5]) }); i++; }
      continue;
    }
    if (l.includes('RADIATION PATTERNS') && cur) {
      const pat = []; i++;
      while (i < lines.length && !/^\s*-?\d+\.\d+\s+-?\d+\.\d+/.test(lines[i])) i++;
      while (i < lines.length && /^\s*-?\d+\.\d+\s+-?\d+\.\d+/.test(lines[i])) {
        const p = lines[i].trim().split(/\s+/), n = p.length; // last four: |Eth| phase |Eph| phase
        pat.push({ th: +p[0], ph: +p[1], g: +p[4], et: cpol(+p[n - 4], +p[n - 3]), ep: cpol(+p[n - 2], +p[n - 1]) }); i++;
      }
      cur.pats.push(pat); continue;
    }
    i++;
  }
  return { runs, errors };
}
/* Impedance matrix from the per-element runs. */
function necZ(parsed, N) {
  const Z = Array.from({ length: N }, () => new Array(N));
  for (let k = 0; k < N; k++) { const pr = parsed.runs[k].ports, ik = pr[k].I; for (let n = 0; n < N; n++) Z[n][k] = cdiv(pr[n].V, ik); }
  return Z;
}
/* Superpose the single-element fields for a current set. Returns azimuth cut (dBi, index = azimuth/2) and a lookup for the 3D grid. */
function necCombine(parsed, Z, I, beamAz) {
  const N = I.length, r0 = parsed.runs[0], i0 = r0.ports[0].I;
  // calibrate NEC's field-to-gain constant on run 0 (its own printed gain at the strongest point)
  let best = r0.pats[1][0]; r0.pats[1].forEach(p => { if (p.g > best.g) best = p; });
  const p0 = 0.5 * cmul(r0.ports[0].V, cconj(i0)).re, e0 = Math.pow(cabs(best.et), 2) + Math.pow(cabs(best.ep), 2);
  const C = Math.pow(10, best.g / 10) * p0 / e0;
  let P = 0;
  for (let n = 0; n < N; n++) { let v = cx(0); for (let k = 0; k < N; k++) v = cadd(v, cmul(Z[n][k], I[k])); P += 0.5 * cmul(v, cconj(I[n])).re; }
  const w = I.map((x, k) => cdiv(x, parsed.runs[k].ports[k].I));
  const gainAt = (which, idx) => {
    let et = cx(0), ep = cx(0);
    for (let k = 0; k < N; k++) { const p = parsed.runs[k].pats[which][idx]; et = cadd(et, cmul(w[k], p.et)); ep = cadd(ep, cmul(w[k], p.ep)); }
    return 10 * Math.log10(Math.max(C * (cabs(et) ** 2 + cabs(ep) ** 2) / P, 1e-9));
  };
  const azc = r0.pats[0], az = new Array(180);
  azc.forEach((p, i) => { az[Math.round(norm360(90 - p.ph) / 2) % 180] = gainAt(0, i); });
  const grid = r0.pats[1], key = (th, ph) => Math.round(th) + '_' + Math.round(norm360(ph)), map = {};
  grid.forEach((p, i) => { map[key(p.th, p.ph)] = i; });
  const phF = Math.round(norm360(90 - beamAz) / 5) * 5, el = [];
  for (let e = 0; e <= 90; e += 3) { const a = map[key(90 - e, phF)], b = map[key(90 - e, phF + 180)]; el.push({ e, front: a === undefined ? -99 : gainAt(1, a), back: b === undefined ? -99 : gainAt(1, b) }); }
  let peak = el[0]; el.forEach(x => { if (x.front > peak.front) peak = x; });
  return { az, el, toa: peak.e, peak: peak.front, P };
}
if (typeof module !== 'undefined') module.exports = { necBuild, necParse };
