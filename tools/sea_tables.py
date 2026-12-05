#!/usr/bin/env python3
"""Estimacion por optica fisica del efecto del mar a distancia D de una vertical a nivel del suelo.
   Physical-optics estimate of the effect of the sea at distance D from a ground-level vertical.
   R_eff = R_tierra*w + R_mar*(1-w),  w = (C(u) - jS(u)) / (0.5 - 0.5j),  u = sqrt(2 a D / pi),  a = k (1 - cos psi)
   Es una aproximacion (solo onda espacial, sin difraccion, terreno plano)."""
import math, cmath, json
try:
    from scipy.special import fresnel
    def CS(u): s, c = fresnel(u); return c, s
except Exception:
    def CS(u, n=20000):
        c = s = 0.0; h = u / n
        for i in range(n):
            t = (i + 0.5) * h; c += math.cos(math.pi * t * t / 2) * h; s += math.sin(math.pi * t * t / 2) * h
        return c, s
BANDS = {'160': 1.83, '80': 3.55, '40': 7.05}
def rv(psi, eps, sig, f):
    lam = 299.792458 / f; n2 = complex(eps, -60 * lam * sig); sp = math.sin(psi); q = cmath.sqrt(n2 - math.cos(psi) ** 2)
    return (n2 * sp - q) / (n2 * sp + q)
def weight(D, psi, f):
    lam = 299.792458 / f; a = 2 * math.pi / lam * (1 - math.cos(psi)); u = math.sqrt(2 * a * D / math.pi); c, s = CS(u)
    return complex(c, -s) / complex(0.5, -0.5)
def field(D, psi_deg, f, land=(13, 0.005), sea=(81, 5.0)):
    psi = math.radians(psi_deg); rl, rs = rv(psi, *land, f), rv(psi, *sea, f)
    w = weight(D, psi, f) if D > 0 else 0
    return abs(1 + rl * w + rs * (1 - w)) * math.cos(psi)
def db(x): return 20 * math.log10(x)
if __name__ == '__main__':
    out = {}
    for b, f in BANDS.items():
        lam = 299.792458 / f
        print(f'\n{b} m  lambda={lam:.1f} m   (dB sobre tierra adentro / dB bajo la orilla)')
        for psi in (5, 10, 15, 20):
            land = field(1e9, psi, f); sea = field(0, psi, f); row = []
            for D in (0, 50, 100, 200, 500, 1000, 2000):
                g = field(D, psi, f); row.append((D, round(db(g / land), 1), round(db(g / sea), 1)))
            out[f'{b}_{psi}'] = row
            print(f' {psi:2d} deg  mar-tierra {db(sea/land):4.1f} dB | ' + '  '.join(f'{D}m:{a:+.1f}' for D, a, _ in row))
        print(' zona principal 0.14*lam/(1-cos):', {p: round(0.14 * lam / (1 - math.cos(math.radians(p)))) for p in (5, 10, 15, 20, 30)})
        print(' borde 1ra zona  lam/(2(1-cos)):', {p: round(lam / (2 * (1 - math.cos(math.radians(p))))) for p in (5, 10, 15, 20, 30)})
    json.dump(out, open('sea_tables.json', 'w'))
