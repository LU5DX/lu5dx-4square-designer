#!/usr/bin/env python3
"""Genera las figuras SVG de la guia (espanol e ingles) en docs/assets/.
   Generates the guide's SVG figures (Spanish and English) into docs/assets/.
   Los datos calculados salen de patterns.json y elevation.json (modelo del Designer y NEC-2)."""
import json, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'docs', 'assets')
# paleta clara del Designer; el sitio la invierte por CSS en modo oscuro
BG, EDGE, INK, MUT, BLUE, ORG, GRN = '#fbfcfd', '#c5d0d9', '#13212c', '#566877', '#0a6a94', '#cf4a12', '#2c7a4b'
FONT = 'font-family="IBM Plex Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"'


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w*2}" height="{h*2}" role="img" aria-label="{title}" {FONT}>'
            f'<rect x="1" y="1" width="{w-2}" height="{h-2}" rx="10" fill="none" stroke="none"/>{body}</svg>')


def T(x, y, s, size=13, fill=INK, anchor='start', weight='400'):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" font-weight="{weight}">{s}</text>'


def L(x1, y1, x2, y2, c=INK, w=1.5, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"{d} stroke-linecap="round"/>'


def save(name, lang, content):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, f'{name}_{lang}.svg'), 'w', encoding='utf-8') as f:
        f.write(content)


# ---------------------------------------------------------------- 1. vertical + image
def fig_vertical(lang):
    tr = {'es': dict(t='Una vertical de λ/4 y su imagen', cur='corriente: máxima en la base', volt='tensión: máxima en la punta', gnd='suelo y radiales',
                     img='imagen: la «otra mitad» que aporta el suelo', feed='alimentación', q='λ/4'),
          'en': dict(t='A λ/4 vertical and its image', cur='current: highest at the base', volt='voltage: highest at the tip', gnd='ground and radials',
                     img='image: the "other half" supplied by the ground', feed='feed point', q='λ/4')}[lang]
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    gy, x = 190, 250
    b += L(60, gy, 600, gy, MUT, 2) + ''.join(L(70 + i * 22, gy, 60 + i * 22, gy + 9, MUT, 1) for i in range(25))
    b += L(x, gy, x, 60, INK, 4) + L(x, gy, x, 320, MUT, 2, '5 5')
    # current distribution (cosine) and voltage (sine)
    pts = ' '.join(f'{x + 70 * math.cos(math.pi / 2 * i / 30):.1f},{gy - 130 * i / 30:.1f}' for i in range(31))
    b += f'<polyline points="{x},{gy} {pts} {x},{60}" fill="{BLUE}" fill-opacity="0.15" stroke="{BLUE}" stroke-width="2"/>'
    pts = ' '.join(f'{x - 60 * math.sin(math.pi / 2 * i / 30):.1f},{gy - 130 * i / 30:.1f}' for i in range(31))
    b += f'<polyline points="{pts}" fill="none" stroke="{ORG}" stroke-width="2" stroke-dasharray="6 4"/>'
    pts = ' '.join(f'{x + 70 * math.cos(math.pi / 2 * i / 30):.1f},{gy + 130 * i / 30:.1f}' for i in range(31))
    b += f'<polyline points="{pts}" fill="none" stroke="{BLUE}" stroke-width="1.3" stroke-dasharray="3 4" opacity="0.7"/>'
    b += f'<circle cx="{x}" cy="{gy}" r="6" fill="{ORG}"/>'
    b += T(335, 150, tr['cur'], 13, BLUE) + T(24, 70, tr['volt'], 13, ORG) + T(268, gy + 24, tr['feed'], 12, ORG)
    b += T(600, gy - 8, tr['gnd'], 12, MUT, 'end') + T(335, 290, tr['img'], 13, MUT)
    b += L(x - 86, 60, x - 86, gy, MUT, 1) + L(x - 92, 60, x - 80, 60, MUT, 1) + L(x - 92, gy, x - 80, gy, MUT, 1) + T(x - 94, 150, tr['q'], 13, MUT, 'end')
    save('vertical-imagen', lang, svg(660, 340, b, tr['t']))


# ---------------------------------------------------------------- 2. resistance split / efficiency
def fig_efficiency(lang):
    tr = {'es': dict(t='La resistencia que mide el analizador tiene dos partes', rad='radiación', loss='pérdida', eff='eficiencia', db='dB', cases=['pérdida baja', 'pérdida media', 'pérdida alta'],
                     note='La parte azul sale al aire. La naranja calienta el suelo.'),
          'en': dict(t='The resistance your analyzer reads has two parts', rad='radiation', loss='loss', eff='efficiency', db='dB', cases=['low loss', 'medium loss', 'high loss'],
                     note='The blue part leaves as signal. The orange part heats the ground.')}[lang]
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    sc = 6.0
    for i, (rr, rl) in enumerate([(36, 4), (36, 14), (36, 36)]):
        y = 66 + i * 62
        eff = rr / (rr + rl)
        b += T(24, y + 22, tr['cases'][i], 13, MUT)
        b += f'<rect x="150" y="{y}" width="{rr * sc}" height="34" fill="{BLUE}"/><rect x="{150 + rr * sc}" y="{y}" width="{rl * sc}" height="34" fill="{ORG}"/>'
        b += T(150 + rr * sc / 2, y + 22, f'{rr} Ω', 13, '#fff', 'middle', '600') + (T(150 + rr * sc + rl * sc / 2, y + 22, f'{rl} Ω', 13, '#fff', 'middle', '600') if rl >= 4 else '')
        b += T(150 + (rr + rl) * sc + 12, y + 15, f'= {rr + rl} Ω', 13, INK, weight='600')
        b += T(150 + (rr + rl) * sc + 12, y + 32, f'{tr["eff"]} {eff * 100:.0f} % · {10 * math.log10(eff):.1f} {tr["db"]}', 12, MUT)
    b += f'<rect x="150" y="262" width="14" height="14" fill="{BLUE}"/>' + T(170, 274, tr['rad'], 12, MUT) + f'<rect x="270" y="262" width="14" height="14" fill="{ORG}"/>' + T(290, 274, tr['loss'], 12, MUT)
    b += T(370, 274, tr['note'], 12, MUT)
    save('resistencia-eficiencia', lang, svg(760, 296, b, tr['t']))


# ---------------------------------------------------------------- 3. elevation patterns (NEC-2)
def fig_elevation(lang):
    data = json.load(open(os.path.join(HERE, 'elevation.json')))
    tr = {'es': dict(t='Una misma vertical sobre distintos suelos (NEC-2, 40 m)', perfect='suelo perfecto', salt='agua salada', vgood='suelo muy bueno', good='suelo promedio', poor='suelo muy pobre', hor='horizonte', up='arriba'),
          'en': dict(t='The same vertical over different grounds (NEC-2, 40 m)', perfect='perfect ground', salt='salt water', vgood='very good ground', good='average ground', poor='very poor ground', hor='horizon', up='straight up')}[lang]
    cx, cy, R, top, span = 330, 330, 260, 6, 24
    rad = lambda g: R * max(0, (g - (top - span)) / span)
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    for g in (6, 0, -6, -12):
        r = rad(g)
        b += f'<path d="M{cx - r},{cy} A{r},{r} 0 0 1 {cx + r},{cy}" fill="none" stroke="{EDGE}"/>' + T(cx + 4, cy - r + 14, f'{g} dBi', 11, MUT)
    for a in (15, 30, 45, 60, 75, 105, 120, 135, 150, 165):
        b += L(cx, cy, cx + R * math.cos(math.radians(a)), cy - R * math.sin(math.radians(a)), EDGE, 1)
    for a in (15, 30, 60):
        b += T(cx + (R + 14) * math.cos(math.radians(a)), cy - (R + 14) * math.sin(math.radians(a)) + 4, f'{a}°', 11, MUT, 'middle')
    b += L(cx - R, cy, cx + R, cy, INK, 1.5) + T(cx + R, cy + 18, tr['hor'], 11, MUT, 'end') + T(cx, cy - R - 8, tr['up'], 11, MUT, 'middle')
    cols = {'perfect': MUT, 'salt': GRN, 'vgood': '#7a4bb0', 'good': BLUE, 'poor': ORG}
    for i, k in enumerate(['perfect', 'salt', 'vgood', 'good', 'poor']):
        v = sorted(data[k])
        right = [(cx + rad(g) * math.cos(math.radians(e)), cy - rad(g) * math.sin(math.radians(e))) for e, g in v]
        left = [(2 * cx - x, y) for x, y in reversed(right)]
        pts = ' '.join(f'{x:.1f},{y:.1f}' for x, y in right + left)
        b += f'<polyline points="{pts}" fill="none" stroke="{cols[k]}" stroke-width="2.2"' + (' stroke-dasharray="6 4"' if k == 'perfect' else '') + '/>'
        pk = max(v, key=lambda p: p[1])
        b += f'<rect x="640" y="{96 + i * 30}" width="22" height="4" fill="{cols[k]}"/>' + T(670, 102 + i * 30, f'{tr[k]}: {pk[1]:.1f} dBi · {pk[0]:.0f}°', 12, INK)
    save('elevacion-suelos', lang, svg(900, 370, b, tr['t']))


# ---------------------------------------------------------------- 4. radial types
def fig_radials(lang):
    tr = {'es': dict(t='Tres formas de poner los radiales', a='En el suelo', b='Elevados horizontales', c='Elevados con pendiente',
                     a1='muchos y sin medida crítica', a2='16 mínimo · 30 a 60 bien', b1='pocos, resonantes (λ/4)', b2='R baja: unos 22 a 34 Ω', c1='suben la R de radiación', c2='unos 5 Ω por cada 5°'),
          'en': dict(t='Three ways to lay radials', a='On the ground', b='Elevated, level', c='Elevated, sloping',
                     a1='many, length not critical', a2='16 minimum · 30 to 60 good', b1='few, resonant (λ/4)', b2='low R: about 22 to 34 Ω', c1='they raise radiation R', c2='about 5 Ω per 5°')}[lang]
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    for i, key in enumerate('abc'):
        x0 = 30 + i * 250
        cx, gy = x0 + 110, 200
        b += T(cx, 62, tr[key], 14, INK, 'middle', '600')
        b += L(x0, gy, x0 + 220, gy, MUT, 2) + ''.join(L(x0 + 8 + j * 20, gy, x0 + j * 20, gy + 8, MUT, 1) for j in range(11))
        if key == 'a':
            b += L(cx, gy, cx, 84, INK, 4) + ''.join(L(cx, gy, cx + dx, gy - 1, BLUE, 2) for dx in (-100, -70, -40, 40, 70, 100)) + L(cx - 100, gy - 1, cx + 100, gy - 1, BLUE, 2.5)
        elif key == 'b':
            fy = gy - 46
            b += L(cx, fy, cx, 84, INK, 4) + L(cx - 100, fy, cx + 100, fy, BLUE, 2.5) + L(cx, gy, cx, fy, MUT, 1.2, '3 3')
        else:
            fy = gy - 70
            b += L(cx, fy, cx, 84, INK, 4) + L(cx, fy, cx - 95, gy - 24, BLUE, 2.5) + L(cx, fy, cx + 95, gy - 24, BLUE, 2.5) + L(cx, gy, cx, fy, MUT, 1.2, '3 3')
        fy = {'a': gy, 'b': gy - 46, 'c': gy - 70}[key]
        b += f'<circle cx="{cx}" cy="{fy}" r="5" fill="{ORG}"/>'
        b += T(cx, 236, tr[key + '1'], 12, MUT, 'middle') + T(cx, 254, tr[key + '2'], 12, BLUE, 'middle', '600')
    save('tipos-de-radiales', lang, svg(790, 274, b, tr['t']))


# ---------------------------------------------------------------- 5. four-square plan with phases
def fig_foursquare(lang):
    tr = {'es': dict(t='Las fases que forman el haz', a='Por la diagonal (clásico)', b='Por un lado (K3LC)', rear='trasero', front='frontal', side='lateral', beam='haz', q='λ/4'),
          'en': dict(t='The phases that form the beam', a='Through a corner (classic)', b='Through a side (K3LC)', rear='rear', front='front', side='side', beam='beam', q='λ/4')}[lang]
    b = T(24, 30, tr['t'], 16, INK, weight='600')

    def square(cx, cy, title, phases, beam_deg):
        s = 70
        pts = [(cx + s, cy - s), (cx + s, cy + s), (cx - s, cy + s), (cx - s, cy - s)]  # NE, SE, SW, NW
        out = T(cx, 64, title, 14, INK, 'middle', '600') + f'<polygon points="{" ".join(f"{x},{y}" for x, y in pts)}" fill="none" stroke="{MUT}" stroke-width="1.5"/>'
        a = math.radians(beam_deg)
        ex, ey = cx + 118 * math.sin(a), cy - 118 * math.cos(a)
        out += L(cx, cy, ex, ey, ORG, 4) + f'<polygon points="{ex + 14 * math.sin(a):.1f},{ey - 14 * math.cos(a):.1f} {ex + 8 * math.cos(a):.1f},{ey + 8 * math.sin(a):.1f} {ex - 8 * math.cos(a):.1f},{ey - 8 * math.sin(a):.1f}" fill="{ORG}"/>'
        out += T(ex + 22 * math.sin(a), ey - 22 * math.cos(a) + 4, tr['beam'], 12, ORG, 'middle', '600')
        for (x, y), (ph, role) in zip(pts, phases):
            col = ORG if role == 'front' else BLUE
            out += f'<circle cx="{x}" cy="{y}" r="9" fill="{col}"/>'
            ox = 1 if x > cx else -1
            out += T(x + ox * 16, y - 2, ph, 14, INK, 'start' if ox > 0 else 'end', '600') + T(x + ox * 16, y + 14, tr[role], 11, MUT, 'start' if ox > 0 else 'end')
        out += L(cx - s, cy + s + 22, cx + s, cy + s + 22, MUT, 1) + T(cx, cy + s + 38, tr['q'], 12, MUT, 'middle')
        return out
    b += square(200, 200, tr['a'], [('−180°', 'front'), ('−90°', 'side'), ('0°', 'rear'), ('−90°', 'side')], 45)
    b += square(560, 200, tr['b'], [('−90°', 'front'), ('−90°', 'front'), ('0°', 'rear'), ('0°', 'rear')], 90)
    save('fases-4-square', lang, svg(760, 330, b, tr['t']))


# ---------------------------------------------------------------- 6. azimuth patterns (model)
def fig_patterns(lang):
    d = json.load(open(os.path.join(HERE, 'patterns.json')))
    tr = {'es': dict(t='Diagramas calculados: dB sobre una vertical sola', one='una vertical: 0 dB en todas direcciones', corner='4 Square por la diagonal', side='4 Square por un lado', dual='dos 4 Square enfasados',
                     fb='frente/espalda', bw='ancho'),
          'en': dict(t='Calculated patterns: dB over a single vertical', one='one vertical: 0 dB in every direction', corner='4 Square through a corner', side='4 Square through a side', dual='two phased 4 Squares',
                     fb='front/back', bw='width')}[lang]
    cx, cy, R, top, span = 250, 290, 210, 9, 30
    rad = lambda g: R * max(0, (g - (top - span)) / span)
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    for g in (9, 0, -10):
        b += f'<circle cx="{cx}" cy="{cy}" r="{rad(g):.1f}" fill="none" stroke="{EDGE}"/>' + T(cx + 4, cy - rad(g) + 13, f'{g} dB', 11, MUT)
    for a in range(0, 360, 30):
        b += L(cx, cy, cx + R * math.sin(math.radians(a)), cy - R * math.cos(math.radians(a)), EDGE, 1)
    for a, lab in ((0, 'N'), (90, 'E'), (180, 'S'), (270, 'W')):
        b += T(cx + (R + 14) * math.sin(math.radians(a)), cy - (R + 14) * math.cos(math.radians(a)) + 4, lab, 12, MUT, 'middle')
    b += f'<circle cx="{cx}" cy="{cy}" r="{rad(0):.1f}" fill="none" stroke="{MUT}" stroke-width="2" stroke-dasharray="5 4"/>'

    def curve(p, col, rot=0, fill=False):
        n = len(p)
        pts = ' '.join(f'{cx + rad(v) * math.sin(math.radians(i * 360 / n + rot)):.1f},{cy - rad(v) * math.cos(math.radians(i * 360 / n + rot)):.1f}' for i, v in enumerate(p))
        return f'<polygon points="{pts}" fill="{col}" fill-opacity="{0.12 if fill else 0}" stroke="{col}" stroke-width="2.4" stroke-linejoin="round"/>'
    # rotate everything so each beam points north for an easy comparison
    b += curve(d['side'], GRN, -d['az']['side']) + curve(d['corner'], BLUE, -d['az']['corner'], True) + curve(d['dual'], ORG, -d['az']['dual'])
    rows = [(MUT, tr['one'], None), (BLUE, tr['corner'], d['st']['corner']), (GRN, tr['side'], d['st']['side']), (ORG, tr['dual'], d['st']['dual'])]
    for i, (c, name, st) in enumerate(rows):
        y = 110 + i * 62
        b += f'<rect x="520" y="{y - 10}" width="24" height="5" fill="{c}"/>' + T(552, y - 3, name, 13, INK, weight='600')
        if st:
            b += T(552, y + 15, f'{st["fwd"]:.1f} dB · {tr["fb"]} {st["fb"]:.0f} dB · {tr["bw"]} {st["bw"]:.0f}°', 12, MUT)
    save('diagramas-calculados', lang, svg(880, 540, b, tr['t']))


# ---------------------------------------------------------------- 7. two verticals (array factor)
def fig_two(lang):
    tr = {'es': dict(t='Dos verticales: tres formas de combinarlas', a='λ/2 · en fase', b='λ/2 · 180°', c='λ/4 · 90°', a2='dos lóbulos de costado', b2='dos lóbulos en línea', c2='un lóbulo: cardioide', n='forma del diagrama, vista desde arriba'),
          'en': dict(t='Two verticals: three ways to combine them', a='λ/2 · in phase', b='λ/2 · 180°', c='λ/4 · 90°', a2='two lobes broadside', b2='two lobes in line', c2='one lobe: cardioid', n='pattern shape, seen from above')}[lang]
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    for i, (d, ph, k) in enumerate([(0.5, 0, 'a'), (0.5, 180, 'b'), (0.25, 90, 'c')]):
        cx, cy, R = 140 + i * 250, 190, 95
        b += T(cx, 62, tr[k], 14, INK, 'middle', '600')
        for g in (1, 0.5):
            b += f'<circle cx="{cx}" cy="{cy}" r="{R * g}" fill="none" stroke="{EDGE}"/>'
        b += L(cx - R, cy, cx + R, cy, EDGE, 1) + L(cx, cy - R, cx, cy + R, EDGE, 1)
        pts = []
        for a in range(0, 361, 2):
            # elements on the vertical axis of the drawing, second one fed with lag ph, placed "up"
            psi = 2 * math.pi * d * math.cos(math.radians(a)) - math.radians(ph)
            m = abs(math.cos(psi / 2))
            pts.append(f'{cx + R * m * math.sin(math.radians(a)):.1f},{cy - R * m * math.cos(math.radians(a)):.1f}')
        b += f'<polygon points="{" ".join(pts)}" fill="{BLUE}" fill-opacity="0.14" stroke="{BLUE}" stroke-width="2.4"/>'
        sep = 60 * d / 0.5
        b += f'<circle cx="{cx}" cy="{cy - sep / 2}" r="5" fill="{ORG}"/><circle cx="{cx}" cy="{cy + sep / 2}" r="5" fill="{INK}"/>'
        b += T(cx, 312, tr[k + '2'], 12, MUT, 'middle')
    b += T(24, 340, tr['n'], 11, MUT)
    save('dos-verticales', lang, svg(780, 356, b, tr['t']))


# ---------------------------------------------------------------- 8. system block diagram
def fig_system(lang):
    tr = {'es': dict(t='Qué va en el shack y qué va en el campo', shack='SHACK', field='CAMPO', radio='Equipo y amplificador', ctl='Controlador', ctl2='perilla y luces', box='Caja enfasadora', box2='híbrido y relés', dump='Carga 50 Ω', coax='coaxial 50 Ω', utp='cable de 8 hilos', lines='4 líneas iguales de 75 Ω', v='vertical'),
          'en': dict(t='What lives in the shack and what lives in the field', shack='SHACK', field='FIELD', radio='Radio and amplifier', ctl='Controller', ctl2='knob and lights', box='Phasing box', box2='hybrid and relays', dump='50 Ω load', coax='50 Ω coax', utp='8-wire cable', lines='4 equal 75 Ω lines', v='vertical')}[lang]
    def box(x, y, w, h, a, c=INK, sub=''):
        return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="none" stroke="{c}" stroke-width="1.8"/>' + T(x + w / 2, y + (h / 2 + (-2 if sub else 5)), a, 13, INK, 'middle', '600')
                + (T(x + w / 2, y + h / 2 + 15, sub, 11, MUT, 'middle') if sub else ''))
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    b += f'<rect x="20" y="50" width="250" height="250" rx="10" fill="none" stroke="{EDGE}" stroke-dasharray="6 5"/>' + T(34, 70, tr['shack'], 11, MUT, weight='600')
    b += f'<rect x="330" y="50" width="510" height="250" rx="10" fill="none" stroke="{EDGE}" stroke-dasharray="6 5"/>' + T(344, 70, tr['field'], 11, MUT, weight='600')
    b += box(45, 95, 200, 56, tr['radio']) + box(45, 205, 200, 56, tr['ctl'], BLUE, tr['ctl2'])
    b += box(400, 140, 170, 76, tr['box'], ORG, tr['box2']) + box(410, 248, 150, 38, tr['dump'], MUT)
    b += L(245, 123, 400, 160, INK, 2.5) + T(322, 128, tr['coax'], 11, MUT, 'middle')
    b += L(245, 233, 400, 196, BLUE, 2, '7 4') + T(322, 250, tr['utp'], 11, BLUE, 'middle')
    b += L(485, 216, 485, 248, MUT, 2)
    for i, y in enumerate((95, 150, 205, 260)):
        b += L(570, 178, 730, y, INK, 1.8) + L(760, y + 14, 760, y - 26, INK, 3.5) + f'<circle cx="{760}" cy="{y + 14}" r="4" fill="{ORG}"/>' + L(730, y, 756, y + 14, INK, 1.8)
        b += T(775, y, f'{tr["v"]} {i + 1}', 12, MUT)
    b += T(600, 84, tr['lines'], 11, MUT, 'middle')
    save('sistema-bloques', lang, svg(860, 320, b, tr['t']))


# ---------------------------------------------------------------- 9. power per element
def fig_power(lang):
    tr = {'es': dict(t='Corrientes parecidas, potencias distintas (1500 W, por la diagonal)', rear='trasera', side='lateral', front='frontal', z='impedancia vista', n='Modelo del Designer: híbrido, líneas de 75 Ω, elementos de 50 Ω, 7,05 MHz.'),
          'en': dict(t='Similar currents, unequal powers (1500 W, corner mode)', rear='rear', side='side', front='front', z='impedance seen', n='Designer model: hybrid, 75 Ω lines, 50 Ω elements, 7.05 MHz.')}[lang]
    rows = [('rear', 270, '31 − j23 Ω'), ('side', 383, '58 − j19 Ω'), ('side', 383, '58 − j19 Ω'), ('front', 462, '53 + j60 Ω')]
    b = T(24, 30, tr['t'], 16, INK, weight='600') + T(600, 58, tr['z'], 11, MUT)
    for i, (k, p, z) in enumerate(rows):
        y = 70 + i * 44
        col = ORG if k == 'front' else BLUE
        b += T(24, y + 20, tr[k], 13, MUT) + f'<rect x="110" y="{y}" width="{p * 0.9:.0f}" height="30" fill="{col}"/>' + T(110 + p * 0.9 + 10, y + 20, f'{p} W', 13, INK, weight='600') + T(600, y + 20, z, 13, INK)
    b += T(24, 262, tr['n'], 11, MUT)
    save('potencia-por-elemento', lang, svg(760, 280, b, tr['t']))


# ---------------------------------------------------------------- 10. sea geometry
def fig_sea(lang):
    tr = {'es': dict(t='El mar a distancia: terreno plano y barranca', a='Terreno plano', b='Barranca hacia el mar', land='tierra', sea='mar', d='D: distancia a la orilla', z='zona donde se arma el reflejo',
                     ray='hacia el horizonte, ángulo ψ', h='H', al='pendiente α', p='el reflejo en el mar cae a H / tan ψ'),
          'en': dict(t='The sea at a distance: flat ground and bluff', a='Flat ground', b='Bluff down to the sea', land='land', sea='sea', d='D: distance to the shore', z='zone where the reflection forms',
                     ray='toward the horizon, angle ψ', h='H', al='slope α', p='the sea reflection lands at H / tan ψ')}[lang]
    SEA = '#1f7fb8'
    b = T(24, 30, tr['t'], 16, INK, weight='600')
    # panel A
    b += T(24, 62, tr['a'], 14, INK, weight='600')
    gy, x0 = 170, 60
    b += L(x0 - 20, gy, 300, gy, INK, 3) + L(300, gy, 820, gy, SEA, 3) + ''.join(f'<path d="M{310 + i * 34},{gy + 9} q8,-6 16,0 t16,0" fill="none" stroke="{SEA}" stroke-width="1.2"/>' for i in range(15))
    b += L(x0, gy, x0, gy - 70, INK, 4) + f'<circle cx="{x0}" cy="{gy}" r="5" fill="{ORG}"/>'
    b += T(150, gy + 24, tr['land'], 12, MUT, 'middle') + T(560, gy + 30, tr['sea'], 12, SEA, 'middle')
    b += L(x0, gy + 44, 300, gy + 44, MUT, 1) + L(x0, gy + 38, x0, gy + 50, MUT, 1) + L(300, gy + 38, 300, gy + 50, MUT, 1) + T(180, gy + 62, tr['d'], 12, MUT, 'middle')
    for xr in (140, 330, 520, 700):
        b += L(x0, gy - 40, xr, gy, ORG, 1, '4 4') + L(xr, gy, xr + 110, gy - 110 * 0.21, ORG, 1.4)
    b += T(830, gy - 34, tr['ray'], 11, ORG, 'end')
    b += f'<rect x="{x0}" y="{gy - 6}" width="700" height="12" fill="{ORG}" fill-opacity="0.18"/>' + T(430, gy - 62, tr['z'], 12, ORG, 'middle') + L(430, gy - 56, 430, gy - 10, ORG, 1)
    # panel B
    y2 = 270
    b += T(24, y2, tr['b'], 14, INK, weight='600')
    top, sea_y, xa = y2 + 75, y2 + 160, 90
    b += L(40, top, 200, top, INK, 3) + L(200, top, 420, sea_y, INK, 3) + L(420, sea_y, 820, sea_y, SEA, 3) + ''.join(f'<path d="M{430 + i * 34},{sea_y + 9} q8,-6 16,0 t16,0" fill="none" stroke="{SEA}" stroke-width="1.2"/>' for i in range(11))
    b += L(xa, top, xa, top - 50, INK, 4) + f'<circle cx="{xa}" cy="{top}" r="5" fill="{ORG}"/>'
    b += L(xa, top - 30, 610, sea_y, ORG, 1, '4 4') + L(610, sea_y, 800, sea_y - 190 * (sea_y - top + 30) / (610 - xa), ORG, 1.6) + f'<circle cx="610" cy="{sea_y}" r="4" fill="{ORG}"/>'
    b += L(30, top, 30, sea_y, MUT, 1) + L(24, top, 36, top, MUT, 1) + L(24, sea_y, 36, sea_y, MUT, 1) + T(18, (top + sea_y) / 2 + 4, tr['h'], 12, MUT, 'middle')
    b += T(330, top + 40, tr['al'], 12, MUT) + T(610, sea_y + 34, tr['p'], 12, ORG, 'middle')
    save('mar-geometria', lang, svg(860, 490, b, tr['t']))


for lg in ('es', 'en'):
    fig_vertical(lg); fig_efficiency(lg); fig_elevation(lg); fig_radials(lg); fig_foursquare(lg); fig_patterns(lg); fig_two(lg); fig_system(lg); fig_power(lg); fig_sea(lg)
print('ok', sorted(os.listdir(OUT)))
