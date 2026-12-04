/* ===== Design model: turns the form state into every number the page shows ===== */
const BANDS = [
  { id: '160', f: 1830 }, { id: '80', f: 3550 }, { id: '60', f: 5360 }, { id: '40', f: 7050 }, { id: '30', f: 10120 },
  { id: '20', f: 14100 }, { id: '17', f: 18100 }, { id: '15', f: 21150 }, { id: '12', f: 24930 }, { id: '10', f: 28300 }
];
/* name, Z0, VF, approx. matched power rating in kW at 30 MHz */
const COAX = [
  { id: 'rg213', name: 'RG-213 / RG-8', z0: 50, vf: 0.66, p30: 1.8 },
  { id: 'rg8x', name: 'RG-8X', z0: 50, vf: 0.80, p30: 0.6 },
  { id: 'rg58', name: 'RG-58', z0: 50, vf: 0.66, p30: 0.35 },
  { id: 'lmr400', name: 'LMR-400', z0: 50, vf: 0.85, p30: 2.4 },
  { id: 'lmr240', name: 'LMR-240', z0: 50, vf: 0.84, p30: 0.9 },
  { id: 'rg11', name: 'RG-11 (PE)', z0: 75, vf: 0.66, p30: 1.6 },
  { id: 'rg11f', name: 'RG-11 foam', z0: 75, vf: 0.82, p30: 1.4 },
  { id: 'rg6', name: 'RG-6 foam (CATV)', z0: 75, vf: 0.83, p30: 0.7 },
  { id: 'rg59', name: 'RG-59 (PE)', z0: 75, vf: 0.66, p30: 0.45 },
  { id: 'custom', name: 'custom', z0: 50, vf: 0.66, p30: 1 }
];
const LOSS_GROUND = [[4, 18], [8, 11], [16, 6.5], [32, 3.5], [60, 2], [120, 1]];
const LOSS_ELEV = [[2, 8], [4, 4], [8, 2.5], [16, 2]];
function interpLog(tab, n) {
  if (n <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (n <= tab[i][0]) {
    const t = Math.log(n / tab[i - 1][0]) / Math.log(tab[i][0] / tab[i - 1][0]);
    return tab[i - 1][1] + t * (tab[i][1] - tab[i - 1][1]);
  }
  return tab[tab.length - 1][1];
}
const uvec = az => [Math.sin(az * Math.PI / 180), Math.cos(az * Math.PI / 180)];
const norm360 = a => ((a % 360) + 360) % 360;
const stdVolt = v => [250, 500, 1000, 2000, 3000, 5000, 7500, 10000, 15000, 20000].find(x => x >= v) || Math.ceil(v / 5000) * 5000;

const iMax0 = els => Math.max(...els.map(e => e.iMag));
/* Iron-powder cores for the hybrid: mix 2 (red) up to ~8 MHz, mix 6 (yellow) above. AL in nH/turn². pmax = watts into one hybrid. */
function coreTable(f) {
  return f <= 8 ? [
    { pmax: 500, name: 'T157-2', al: 14, wire: 'AWG 16 PTFE' }, { pmax: 1500, name: 'T200-2 / T225-2', al: 12, wire: 'AWG 14 PTFE' },
    { pmax: 3000, name: 'T300-2', al: 11.4, wire: 'AWG 12 PTFE', alt: '2 × T200-2' }, { pmax: 1e9, name: 'T400-2', al: 18, wire: 'AWG 10–12 PTFE', alt: '3 × T200-2' }
  ] : [
    { pmax: 500, name: 'T157-6', al: 11.5, wire: 'AWG 16 PTFE' }, { pmax: 1500, name: 'T200-6', al: 10.4, wire: 'AWG 14 PTFE' },
    { pmax: 3000, name: '2 × T200-6', al: 20.8, wire: 'AWG 12 PTFE' }, { pmax: 1e9, name: '3 × T200-6', al: 31.2, wire: 'AWG 10–12 PTFE' }
  ];
}
const RELAYS = [
  { pmax: 800, cls: 'pcb16', ex: 'Omron G2R-1-E, TE/Schrack RT314' },
  { pmax: 2000, cls: 'pwr30', ex: 'TE/P&B T92 (DPDT 30 A), Omron G8P' },
  { pmax: 1e9, cls: 'vac', ex: 'Jennings RJ1A, Kilovac HC-1, Gigavac G2' }
];
function relayPick(P, iMax, z0) { const r = RELAYS.find(x => P <= x.pmax); return { ...r, i: iMax, v: iMax * z0, tiers: RELAYS }; }
function coaxOf(id, custom) {
  const c = COAX.find(x => x.id === id) || COAX[0];
  return id === 'custom' ? { ...c, z0: custom.z0, vf: custom.vf } : c;
}

function squarePositions(center, r, az1) {
  return [0, 1, 2, 3].map(k => { const u = uvec(az1 + 90 * k); return [center[0] + r * u[0], center[1] + r * u[1]]; });
}

function computeDesign(s) {
  const f = s.fkHz / 1000, lam = C0 / f, zsys = 50;
  const side = s.sideFrac * lam, r = side / Math.SQRT2, diag = side * Math.SQRT2;
  const hEl = 0.25 * lam * s.kEl;
  const elevated = s.radType === 'elevated';
  const radRec = elevated
    ? { count: 8, min: 4, hRec: Math.max(3, 0.05 * lam), hMin: Math.max(2.5, 0.02 * lam) }
    : { count: 32, min: 16 };
  const radH = elevated ? s.radHeight : 0;
  const radLen = elevated ? hEl * (s.radRatio || 1.05) : s.radLenFrac * lam;
  /* sloping elevated radials: feed-point height (radH) and tip height (radTip); radProj is the horizontal reach */
  const radTip = elevated ? (s.radTip > 0 ? s.radTip : radH) : 0, radDz = radH - radTip;
  const radProj = elevated ? Math.sqrt(Math.max(radLen * radLen - radDz * radDz, 0.04 * radLen * radLen)) : radLen;
  const radSlope = elevated ? Math.asin(Math.max(-0.98, Math.min(0.98, radDz / radLen))) * 180 / Math.PI : 0;
  const rlossEst = interpLog(elevated ? LOSS_ELEV : LOSS_GROUND, s.radCount);
  /* a measured base resistance of one element alone, at resonance, overrides the loss estimate */
  const measured = s.rMeas > 0;
  const rself = measured ? s.rMeas : 36 + (s.rlossAuto ? rlossEst : s.rloss), rloss = Math.max(0, rself - 36), zself = cx(rself, 0);
  const dual = s.mode === 'dual';
  const az1 = norm360(dual ? s.baseAz + s.rot : s.az1);
  const D = s.dualD * lam;
  const ub = uvec(s.baseAz);
  const centers = dual ? [[-ub[0] * D / 2, -ub[1] * D / 2], [ub[0] * D / 2, ub[1] * D / 2]] : [[0, 0]];
  const arrays = centers.map(c => squarePositions(c, r, az1));
  /* directions count in 45° steps: even = through a corner (classic), odd = through a side (K3LC) */
  const dirList = s.dirs8 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6];
  const dir = s.dirs8 ? s.dir : s.dir - (s.dir % 2), beamAz = norm360(az1 + 45 * dir), corner = dir % 2 === 0;
  const roleFor = (d, k) => {
    if (d % 2 === 0) { const x = (k - d / 2 + 4) % 4; return x === 0 ? 'front' : x === 2 ? 'rear' : 'side'; }
    const a = ((d - 1) / 2) % 4; return (k === a || k === (a + 1) % 4) ? 'front' : 'rear';
  };
  const phaseFor = (d, k) => { const r = roleFor(d, k); return r === 'rear' ? 0 : r === 'side' ? -90 : (d % 2 === 0 ? -180 : -90); };
  const role = k => roleFor(dir, k), idealPh = k => phaseFor(dir, k);
  const ks = [0, 1, 2, 3], rears = ks.filter(k => role(k) === 'rear'), fronts = ks.filter(k => role(k) === 'front'), sides = ks.filter(k => role(k) === 'side');
  /* group A hangs from the leading (0°) terminal, group B from the lagging (-90°) one */
  const grpA = corner ? [rears[0], fronts[0]] : rears, grpB = corner ? sides : fronts;
  const order = grpA.concat(grpB);

  const posL = arrays[0].map(p => [(p[0] - centers[0][0]) / lam, (p[1] - centers[0][1]) / lam]);
  const Z4 = s.zOverride || zMatrix(posL, zself);
  const solo = dual ? (s.solo || 'both') : 'both';
  const Parr = dual && solo === 'both' ? s.power / 2 : s.power;
  /* in a dual system either array must take full power alone: ratings are scaled to that case */
  const Prate = s.power, kV = Math.sqrt(Prate / Parr);
  const idealUnit = [0, 1, 2, 3].map(k => cpol(1, idealPh(k)));
  const dIdeal = drive(Z4, idealUnit);
  const iMag = Math.sqrt(Parr / dIdeal.P);
  const Iideal = idealUnit.map(i => cscale(i, iMag));

  /* ---- lines ---- */
  const cA = coaxOf(s.coaxA, s.customA), cB = coaxOf(s.coaxB, s.customB);
  const qPhys = 0.25 * lam * cA.vf, reach = r + radH;
  const nQ = qPhys >= reach * 1.03 ? 1 : 3;
  const lineLen = nQ * qPhys, halfLen = 0.5 * lam * cB.vf;

  /* ---- classic hybrid ---- */
  const hyb = { L: zsys / (2 * Math.PI * f), C: 1e6 / (2 * Math.PI * f * 2 * zsys) };
  const Zord = order.map(a => order.map(b => Z4[a][b]));
  const q = lineABCD(cA.z0, 90 * nQ), inv = lineABCD(cB.z0, 180);
  const hybElems = [{ node: 2, abcd: q }, { node: 2, abcd: corner ? cascade(inv, q) : q }, { node: 1, abcd: q }, { node: 1, abcd: q }];
  const hs = solveHybrid({
    fMHz: f, L_uH: hyb.L, C_pF: hyb.C, k: s.hybK, zsys, Z: Zord, P: Parr,
    elems: [{ node: 2, abcd: q }, { node: 2, abcd: corner ? cascade(inv, q) : q }, { node: 1, abcd: q }, { node: 1, abcd: q }]
  });
  const Ihyb = new Array(4);
  order.forEach((k, n) => { Ihyb[k] = hs.Ie[n]; });
  hyb.sol = hs;
  hyb.vin = Math.sqrt(Parr * zsys);
  hyb.capV = Math.max(...hs.Vcap, hyb.vin * Math.SQRT1_2); // never below the matched-hybrid value, so the rating does not change with direction
  hyb.capRating = stdVolt(hyb.capV * kV * Math.SQRT2 * 3);
  hyb.capI = hyb.capV * 2 * Math.PI * f * hyb.C * 1e-6;
  hyb.dumpRating = Math.max(hs.Pdump * 2, Parr * 0.1) * kV * kV;
  { const g = Math.sqrt(Math.min(0.98, Math.max(0, hs.dumpFrac))); hyb.swrEq = (1 + g) / (1 - g); }
  { // dump-power detector at the phasing box: resistive divider + diode, about 6 V DC at full scale
    const pfs = Math.ceil(hyb.dumpRating / 50) * 50, vpk = Math.sqrt(100 * pfs), e12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
    const want = 10 * (vpk / 6 - 1), dec = Math.pow(10, Math.floor(Math.log10(Math.max(want, 1)))), r1 = e12.reduce((b, x) => Math.abs(x * dec - want) < Math.abs(b - want) ? x * dec : b, dec);
    hyb.det = { pfs, r1, r2: 10, vdc: vpk * 10 / (r1 + 10), pr1: Math.pow(vpk / Math.SQRT2 * r1 / (r1 + 10), 2) / (r1 * 1000) }; }
  hyb.cores = coreTable(f); hyb.core = hyb.cores.find(c => Prate <= c.pmax) || hyb.cores[hyb.cores.length - 1];
  hyb.turns = Math.sqrt(hyb.L * 1000 / hyb.core.al);

  /* ---- optimised L-network (current forcing, exact at design frequency) ---- */
  const z02 = cA.z0 * cA.z0;
  const yA = cscale(cadd(dIdeal.Zd[grpA[0]], dIdeal.Zd[grpA[1]]), 1 / z02), yB = cscale(cadd(dIdeal.Zd[grpB[0]], dIdeal.Zd[grpB[1]]), 1 / z02);
  const lnet = { ok: yB.re > 0 };
  if (lnet.ok) {
    lnet.xSer = 1 / yB.re; lnet.bSh = yB.re - yB.im;
    lnet.ser = xToLC(lnet.xSer, f);
    lnet.sh = xToLC(-1 / lnet.bSh, f);
    const yin = cadd(yA, cx(yB.re, -yB.re));
    lnet.zin = cinv(yin);
    lnet.vJ = iMag * cA.z0;                       // rms volts at both junctions
    lnet.iSer = lnet.vJ * Math.SQRT2 / lnet.xSer; // rms amps in the series arm
    lnet.capRating = stdVolt(lnet.vJ * kV * Math.SQRT2 * 3);
    const rho = cabs(cdiv(csub(lnet.zin, cx(zsys)), cadd(lnet.zin, cx(zsys))));
    lnet.swr = (1 + rho) / (1 - rho);
    const m = lMatch(lnet.zin, zsys);
    if (m && m.topo !== 'none') {
      lnet.match = { topo: m.topo, ser: xToLC(m.xSeries, f), sh: xToLC(m.topo === 'shuntLoad' ? -1 / m.bShunt : m.xShunt, f) };
    }
  }
  const useHyb = s.feed === 'hybrid' || !lnet.ok;
  const I = useHyb ? Ihyb : Iideal;
  const dAct = drive(Z4, I);

  /* ---- element table ---- */
  const elements = [0, 1, 2, 3].map(k => {
    const zd = dAct.Zd[k], i = I[k];
    const rho = cabs(cdiv(csub(zd, cx(cA.z0)), cadd(zd, cx(cA.z0))));
    return {
      k, role: role(k), idealPh: idealPh(k), iMag: cabs(i), iPh: cargd(i), zd,
      p: cmul(dAct.V[k], cconj(i)).re, vFeed: cabs(dAct.V[k]), swrLine: rho >= 1 ? Infinity : (1 + rho) / (1 - rho)
    };
  });
  const ref = elements.find(e => e.role === 'rear');
  const relay = relayPick(Prate, iMax0(elements) * kV, cA.z0);
  elements.forEach(e => { e.relPh = ((e.iPh - ref.iPh + 540) % 360) - 180; if (e.relPh > 90) e.relPh -= 360; e.relMag = e.iMag / ref.iMag; });
  const iMax = Math.max(...elements.map(e => e.iMag));
  const vLineMax = Math.max(...elements.map(e => Math.max(e.vFeed, e.iMag * cA.z0)));
  const coaxPowerOK = c => c.p30 * 1000 * Math.sqrt(30 / f);
  const lineCheck = {
    ratingA: coaxPowerOK(cA), ratingB: coaxPowerOK(cB),
    worst: Math.max(...elements.map(e => Math.abs(e.p) * Math.min(e.swrLine, 20))) * kV * kV
  };

  /* ---- patterns ---- */
  const el = s.elev;
  const patSingle = pattern(posL, I, dAct.P, rself, el);
  const patIdeal = pattern(posL, Iideal, Parr, rself, el);
  const stSingle = patternStats(patSingle, beamAz), stIdeal = patternStats(patIdeal, beamAz);
  /* capacitor banks: n in parallel per C, sized so that the bank still carries full power with `f` of them open */
  const nC = Math.max(1, Math.round(s.capN || 3)), sC = Math.max(1, Math.round(s.capS || 2)), fC = Math.min(nC - 1, Math.max(0, Math.round(s.capF === undefined ? 1 : s.capF)));
  hyb.bank = { n: nC, s: sC, f: fC, each: hyb.C * sC / nC, iEach: hyb.capI / nC, iDesign: 2 * hyb.capI * kV / (nC - fC),
    vRec: stdVolt(hyb.capV * kV * Math.SQRT2 * 3 / sC), vMin: stdVolt(hyb.capV * kV * Math.SQRT2 * 1.5 / sC) };
  if (fC > 0) {
    const hd = solveHybrid({ fMHz: f, L_uH: hyb.L, C_pF: hyb.C * (nC - fC) / nC, C2_pF: hyb.C, k: s.hybK, zsys, Z: Zord, P: Parr, elems: hybElems });
    const Id = new Array(4); order.forEach((k, n) => { Id[k] = hd.Ie[n]; });
    hyb.bank.deg = { C: hyb.C * (nC - fC) / nC, dump: hd.dumpFrac, swr: hd.swr, fb: patternStats(pattern(posL, Id, drive(Z4, Id).P, rself, el), beamAz).fb };
  }
  let dualOut = null;
  if (dual) {
    const dirs = dirList.map(d => {
      const a = norm360(az1 + 45 * d);
      let proj = s.dualD * Math.cos((a - s.baseAz) * Math.PI / 180);
      if (Math.abs(proj) < 1e-6) proj = 0;
      const phi = 360 * proj;
      let e = Math.abs(phi) % 360; if (e < 0.5 || e > 359.5) e = 0;
      return { d, az: a, phi, lag: proj > 0 ? 'B' : proj < 0 ? 'A' : '-', elec: e, len: e / 360 * lam * cB.vf, kind: Math.abs(proj) < 1e-6 ? 'broadside' : Math.abs(Math.abs(proj) - s.dualD) < 1e-6 ? 'endfire' : 'oblique' };
    });
    /* element currents for every direction with the chosen phasing system (they do not depend on the spacing) */
    const Idir = {}; Idir[dir] = I;
    if (!s.noScan) dirList.forEach(dd => { if (dd !== dir) Idir[dd] = computeDesign({ ...s, mode: 'single', dir: dd, noScan: true }).I; });
    const geo = Dl => {
      const cs = [[-ub[0] * Dl / 2, -ub[1] * Dl / 2], [ub[0] * Dl / 2, ub[1] * Dl / 2]], pos8 = [];
      cs.forEach(c => squarePositions(c, r / lam, az1).forEach(p => pos8.push(p)));
      return { pos8, Z8: zMatrix(pos8, zself) };
    };
    const evalDual = (Dl, d, wantPat, gg) => {
      const { pos8, Z8 } = gg || geo(Dl);
      const a = norm360(az1 + 45 * d), phi = 360 * Dl * Math.cos((a - s.baseAz) * Math.PI / 180);
      // current sets for direction d (ideal phasing inside each array, except the active one)
      const base = Idir[d] || [0, 1, 2, 3].map(k => cpol(1, phaseFor(d, k)));
      const I8 = base.concat(base.map(i => cmul(i, cpol(1, -phi))));
      const dr = drive(Z8, I8);
      const pat = pattern(pos8, I8, dr.P, rself, el, wantPat ? 1 : 2);
      return { pat, st: patternStats(pat, a), dr };
    };
    const cur = evalDual(s.dualD, dir, true);
    const scan = [];
    for (let Dl = 0.3; Dl <= 2.0001 && !s.noScan; Dl += 0.05) {
      const gg = geo(Dl), all = dirList.map(d => ({ d, st: evalDual(Dl, d, false, gg).st }));
      scan.push({ D: Math.round(Dl * 100) / 100, gain: Math.min(...all.map(x => x.st.fwd)), gmax: Math.max(...all.map(x => x.st.fwd)), sel: all.find(x => x.d === dir).st.fwd,
        side: Math.max(...all.map(x => x.st.side)), fb: Math.min(...all.map(x => x.st.fb)) });
    }
    const touch = 2 * (r + radProj) / lam;
    const okScan = scan.filter(x => x.side <= -10);
    const best = scan.length ? (okScan.length ? okScan : scan).reduce((m, x) => x.gain > m.gain ? x : m) : { D: s.dualD, gain: 0, gmax: 0, side: 0, fb: 0 };
    dualOut = { dirs, pat: cur.pat, st: cur.st, scan, best, touch, D, active: dirs.find(x => x.d === dir) };
  }

  return {
    s, f, lam, side, r, diag, hEl, elevated, radRec, radH, radLen, radTip, radProj, radSlope, radDz, rlossEst, rloss, rself, dual, az1, beamAz, dir, centers, arrays,
    role, idealPh, cA, cB, qPhys, nQ, lineLen, halfLen, reach, hyb, lnet, useHyb, I, Iideal, elements, iMax, vLineMax, lineCheck,
    patSingle, patIdeal, stSingle, stIdeal, dualOut, Parr, corner, dirList, relay, grpA, grpB, solo, Prate, kV, measured, phaseFor, z0opt: Math.sqrt(100 * rself), iRadial: iMax / s.radCount
  };
}
if (typeof module !== 'undefined') module.exports = { BANDS, COAX, computeDesign };
