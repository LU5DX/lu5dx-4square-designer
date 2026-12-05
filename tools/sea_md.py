#!/usr/bin/env python3
"""Genera las tablas por banda (pestanas) del capitulo 'El mar y el terreno'.
   Generates the per-band tables (tabs) for the 'sea and terrain' chapter.  Uso: python3 sea_md.py es|en"""
import math, sys
from sea_tables import field, rv, db
BANDS = [('160 m', 1.83), ('80 m', 3.55), ('40 m', 7.05), ('20 m', 14.1), ('15 m', 21.2), ('10 m', 28.4)]
ANG = (5, 10, 15, 20, 30); DIST = (0, 50, 100, 200, 500, 1000); LAND = (13, 0.005)
T = {'es': dict(ang='Ángulo', shore='En la orilla', at='A {}', zero='≈ 0', true='Ángulo real', slope='Pendiente de {}°', h='Altura sobre el mar', null='Primer nulo', none='sin nulo', reach='Reflejo a {}°',
               sl='Pendiente: dB ganados y largo de ladera necesario', ht='Altura: primer nulo y alcance del reflejo en el mar', wl='λ = {} m', dec=','),
     'en': dict(ang='Angle', shore='At the shore', at='At {}', zero='≈ 0', true='True angle', slope='{}° slope', h='Height above the sea', null='First null', none='no null', reach='Reflection at {}°',
               sl='Slope: dB gained and length of hillside needed', ht='Height: first null and reach of the sea reflection', wl='λ = {} m', dec='.')}
def num(x, lang, d=1): return f'{x:.{d}f}'.replace('.', T[lang]['dec'])
def dist(m, lang): return (f'{m // 1000} km' if m % 1000 == 0 else num(m / 1000, lang) + ' km') if m >= 1000 else f'{round(m / 5) * 5 if m >= 20 else round(m)} m'
def dhalf(lam, psi): return lam / (8 * (1 - math.cos(math.radians(psi))))
def tabs(blocks): return '\n'.join(f'=== "{name}"\n\n' + '\n'.join('    ' + l if l else '' for l in body.split('\n')) + '\n' for name, body in blocks)
def zone(lang):
    t = T[lang]; head = f"| {t['ang']} | λ | " + ' | '.join(b for b, _ in BANDS) + ' |\n|' + '---|' * (2 + len(BANDS)) + '\n'
    return head + '\n'.join(f"| {p}° | {num(dhalf(1, p), lang, 1 if dhalf(1, p) < 10 else 0)} λ | " + ' | '.join(dist(dhalf(299.792458 / f, p), lang) for _, f in BANDS) + ' |' for p in reversed(ANG)) + '\n'
def shore(lang):
    t = T[lang]; out = []
    for name, f in BANDS:
        body = f"| {t['ang']} | {t['shore']} | " + ' | '.join(t['at'].format(dist(D, lang)) for D in DIST[1:]) + ' |\n|' + '---|' * (1 + len(DIST)) + '\n'
        for p in ANG:
            land = field(1e9, p, f); gone = False; cells = []
            for D in DIST:
                g = db(field(D, p, f) / land)
                if g < 0.5: gone = True
                cells.append(t['zero'] if gone else num(g, lang) + ' dB')
            body += f'| {p}° | ' + ' | '.join(cells) + ' |\n'
        out.append((name, body))
    return tabs(out)
def bluff(lang):
    t = T[lang]; out = []
    for name, f in BANDS:
        lam = 299.792458 / f; R = lambda p: abs(1 + rv(math.radians(p), *LAND, f))
        body = f"**{t['sl']}** ({t['wl'].format(num(lam, lang))})\n\n| {t['true']} | " + ' | '.join(t['slope'].format(a) for a in (3, 5, 10)) + ' |\n|---|---|---|---|\n'
        for p in (5, 10, 15):
            body += f'| {p}° | ' + ' | '.join(f"+{num(db(R(p + a) / R(p)), lang)} dB · {dist(dhalf(lam, p + a), lang)}" for a in (3, 5, 10)) + ' |\n'
        body += f"\n**{t['ht']}**\n\n| {t['h']} | {t['null']} | " + ' | '.join(t['reach'].format(p) for p in (5, 10, 15)) + ' |\n|---|---|---|---|---|\n'
        for H in (10, 30, 60, 100):
            s = lam / (4 * H); nul = t['none'] if s >= 1 else f'{math.degrees(math.asin(s)):.0f}°'
            body += f'| {H} m | {nul} | ' + ' | '.join(dist(H / math.tan(math.radians(p)), lang) for p in (5, 10, 15)) + ' |\n'
        out.append((name, body))
    return tabs(out)
if __name__ == '__main__':
    lang = sys.argv[1] if len(sys.argv) > 1 else 'es'
    print('<!-- zona -->\n' + zone(lang) + '\n<!-- orilla -->\n' + shore(lang) + '\n<!-- barranca -->\n' + bluff(lang))
