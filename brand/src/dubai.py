"""NeHabibi (Dubai, UAE) in the style of the NeMayfair logo: bold wordmark, «PART OF AMG GROUP» under it,
a dense black Dubai skyline hanging from the bar, and the Burj Khalifa in colour hanging longest in the
centre (like the gold Big Ben). A gold dallah (Arabic coffee pot) sits on the first i, the UAE flag flies
from the last i. All buildings are drawn here as simplified silhouettes."""
import math, os
from make import text_path, S, OUT

BLACK, W = '#0b0b0b', '#ffffff'
def R(x, y, w, h, f=BLACK, extra=''): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{f}"{extra}/>'
def P(pts, f=BLACK, extra=''): return '<polygon points="' + ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts) + f'" fill="{f}"{extra}/>'
def path(d, f=BLACK, extra=''): return f'<path d="{d}" fill="{f}"{extra}/>'

# ---------------- black skyline, drawn upright: ground y=0, up is negative, x around 0 ----------------
def tower(x, w, h, top='flat', win=False):
    e = []
    if top == 'flat': e.append(R(x, -h, w, h))
    elif top == 'step':
        e.append(R(x, -h, w, h)); e.append(R(x + w * .2, -h - 12, w * .6, 12)); e.append(R(x + w * .42, -h - 30, w * .16, 18))
    elif top == 'spire':
        e.append(R(x, -h, w, h)); e.append(P([(x + w * .15, -h), (x + w * .85, -h), (x + w * .5, -h - 34)])); e.append(R(x + w / 2 - 1, -h - 58, 2, 26))
    elif top == 'round':
        e.append(path(f'M{x},0 V{-h + w/2} A{w/2},{w/2} 0 0 1 {x+w},{-h + w/2} V0z'))
    elif top == 'slant':
        e.append(P([(x, 0), (x + w, 0), (x + w, -h), (x, -h + w * .9)]))
    elif top == 'crown':   # Princess-tower-like: dome and a long mast
        e.append(R(x, -h, w, h)); e.append(path(f'M{x+3},{-h} A{w/2-3},{w/2-3} 0 0 1 {x+w-3},{-h}z')); e.append(R(x + w / 2 - 1.5, -h - w / 2 - 40, 3, 40))
    if win:
        for y in range(-h + 10, -12, 9): e.append(R(x + 3, y, w - 6, 1.6, W))
    return e

def twisted(x, h):
    """Cayan-style twisted tower: every floor slab shifted a little, so the 90-degree turn reads."""
    e = []
    n = int(h / 7)
    for k in range(n):
        off = 6 * math.sin(k / n * math.pi * 1.0)
        e.append(R(x + off, -(k + 1) * 7, 30, 6))
    e.append(R(x + 14, -h - 18, 3, 18))
    return e

def burj_al_arab(x):
    """Sail on its island: curved spine, fabric with cross-bands, helipad disc, mast."""
    e = [P([(x - 40, 0), (x + 60, 0), (x + 54, -10), (x - 34, -10)])]
    e.append(path(f'M{x-30},-10 C{x-34},-86 {x-20},-150 {x+6},-186 L{x+16},-186 L{x+16},-10z'))
    e.append(path(f'M{x-20},-16 C{x-23},-84 {x-13},-138 {x+6},-168 L{x+6},-16z', W))
    for y in range(-34, -160, -18):
        span = (y + 10) / -176
        e.append(R(x - 24 + span * 10, y, 32 - span * 12, 1.8))
    e.append(R(x + 6, -186, 10, 186))
    e.append(R(x + 15, -212, 2, 26))
    return e

def museum_of_future(x):
    e = [path(f'M{x-52},0 Q{x},-30 {x+52},0z')]
    cx, cy, rx, ry = x, -78, 44, 62
    e.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{BLACK}"/>')
    vx, vy, vrx, vry = cx + 4, cy + 3, rx * .42, ry * .5
    e.append(f'<ellipse cx="{vx}" cy="{vy}" rx="{vrx:.1f}" ry="{vry:.1f}" fill="{W}"/>')
    for r in range(11):
        y = cy - ry + 9 + r * 11
        if abs(y - cy) > ry - 4: continue
        span = rx * math.sqrt(1 - ((y - cy) / ry) ** 2) - 4
        xx = cx - span
        k = 0
        while xx < cx + span - 4:
            inside = abs(y - vy) < vry and abs(xx - vx) < vrx * math.sqrt(max(0, 1 - ((y - vy) / vry) ** 2)) + 3
            ln = 4 + (k * 7 + r * 3) % 7
            if not inside: e.append(R(xx, y, ln, 1.6, W))
            xx += ln + 3; k += 1
    return e

def dubai_frame(x):
    e = [R(x, -150, 16, 150), R(x + 58, -150, 16, 150), R(x, -164, 74, 16)]
    for y in range(-142, -6, 9):
        e.append(R(x + 3, y, 10, 1.4, W)); e.append(R(x + 61, y, 10, 1.4, W))
    for xx in range(x + 4, x + 72, 7): e.append(R(xx, -161, 1.4, 10, W))
    return e

def emirates_towers(x):
    e = [P([(x, 0), (x + 34, 0), (x + 34, -176), (x, -150)]), P([(x + 40, 0), (x + 70, 0), (x + 70, -146), (x + 40, -126)])]
    for y in range(-140, -8, 8):
        e.append(R(x + 4, y, 26, 1.4, W)); e.append(R(x + 44, y + 16 if y + 16 < -8 else y, 22, 1.4, W))
    e.append(R(x + 33, -200, 2, 26))
    return e

def skyline():
    e = []
    # low back row so there are no white gaps right under the bar
    for i, x in enumerate(range(-402, 400, 18)):
        if -70 < x < 60: continue
        e.append(R(x, -(34 + (i * 37) % 30), min(19, 402 - x), 34 + (i * 37) % 30))
    # left: Marina towers, Burj Al Arab, Museum of the Future
    e += tower(-395, 22, 86, 'step'); e += tower(-372, 26, 128, 'step'); e += twisted(-344, 150)
    e += tower(-312, 20, 110, 'spire'); e += tower(-290, 18, 70)
    e += burj_al_arab(-250)
    e += tower(-196, 22, 92, 'slant'); e += tower(-172, 18, 120, 'spire')
    e += museum_of_future(-110)
    e += tower(-62, 20, 104, 'step')
    # right: Emirates Towers, Dubai Frame, JLT / Business Bay
    e += tower(42, 22, 104, 'slant')
    e += emirates_towers(66)
    e += tower(140, 18, 96)
    e += dubai_frame(162)
    e += tower(240, 22, 136, 'spire'); e += tower(264, 26, 104, 'slant'); e += twisted(292, 128)
    e += tower(328, 22, 150, 'step'); e += tower(352, 24, 98, 'step'); e += tower(378, 20, 76, 'flat')
    # a continuous podium band so the skyline hangs as one piece from the bar
    e.insert(0, R(-402, -14, 804, 14))
    return e

# ---------------- Burj Khalifa in colour (upright) ----------------
def burj_khalifa():
    """Burj Khalifa in the flat, detailed style of the gold Big Ben in the NeMayfair logo.
    Front view as in photos: a lit central wing facing us, a darker wing on each side; the wings end one
    after another in short slanted setbacks that spiral up (left and right at different heights); vertical
    steel fins and floor lines on the glass; above the last setback the slim core with long fins, then the
    lantern and the needle."""
    LINE, H = '#26323E', 380
    def side(steps, w0, sgn):
        """Outer edge of a side wing: vertical runs, then a slanted setback inwards."""
        pts, w, y = [(sgn * w0, 0)], w0, 0
        for ys, dw in steps:
            pts.append((sgn * w, -ys))
            w -= dw
            pts.append((sgn * w, -ys - dw * 1.6))
            y = ys + dw * 1.6
        return pts, w
    LS = [(26, 4), (62, 4), (98, 4), (134, 4), (170, 3.6), (204, 3.4), (236, 3.2), (266, 3), (294, 2.8), (320, 2.6), (344, 2.4)]
    RS = [(44, 4), (80, 4), (116, 4), (152, 4), (187, 3.6), (220, 3.4), (251, 3.2), (280, 3), (307, 2.8), (332, 2.6), (356, 2.4)]
    lp, lw = side(LS, 48, -1); rp, rw = side(RS, 48, 1)
    CS = [(80, 2.4), (150, 2.4), (215, 2.2), (275, 2), (330, 1.8)]
    cp, cw = side(CS, 20, -1); cq, _ = side(CS, 20, 1)
    top = H
    outline = lp + [(-lw, -top), (-9, -top)] + [(9, -top), (rw, -top)] + rp[::-1]
    center = cp + [(-cw, -top - 6), (cw, -top - 6)] + cq[::-1]
    e = ['<defs>'
         '<linearGradient id="bkC" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9DB3C7"/><stop offset=".7" stop-color="#D3DFEA"/><stop offset="1" stop-color="#F1F5F9"/></linearGradient>'
         '<linearGradient id="bkL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4A6178"/><stop offset="1" stop-color="#6A8399"/></linearGradient>'
         '<linearGradient id="bkR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8AA2B8"/><stop offset="1" stop-color="#6B849B"/></linearGradient>'
         '<linearGradient id="bkS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7E96AC"/><stop offset=".5" stop-color="#E8EEF4"/><stop offset="1" stop-color="#8DA3B7"/></linearGradient>'
         f'<clipPath id="bkO"><polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in outline)}"/></clipPath>'
         f'<clipPath id="bkCc"><polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in center)}"/></clipPath>'
         '</defs>']
    # side wings: left half darker, right half lighter
    e.append(P(lp + [(-lw, -top), (0, -top), (0, 0)], 'url(#bkL)'))
    e.append(P(rp + [(rw, -top), (0, -top), (0, 0)], 'url(#bkR)'))
    # fins and floors on the side wings
    g = ['<g clip-path="url(#bkO)">']
    for x in range(-48, 49, 4): g.append(R(x - .4, -top, .8, top, '#ffffff', ' opacity=".22"'))
    for y in range(6, top, 6): g.append(R(-48, -y, 96, .6, LINE, ' opacity=".18"'))
    g.append('</g>'); e += g
    # the lit central wing with its own setbacks
    e.append(P(center, 'url(#bkC)'))
    g = ['<g clip-path="url(#bkCc)">']
    for x in range(-19, 20, 3): g.append(R(x - .35, -top - 6, .7, top + 6, '#6E869C', ' opacity=".55"'))
    for y in range(6, top, 6): g.append(R(-20, -y, 40, .6, LINE, ' opacity=".14"'))
    g.append(R(-1.2, -top - 6, 2.4, top + 6, '#ffffff', ' opacity=".7"'))          # the sun on the central fin
    g.append('</g>'); e += g
    # mechanical floors: darker bands at the setback levels
    for y in (98, 187, 266, 332):
        e.append(f'<g clip-path="url(#bkO)">' + R(-48, -y - 2.5, 96, 2.5, LINE, ' opacity=".45"') + '</g>')
    # outlines
    e.append(P(outline, 'none', f' stroke="{LINE}" stroke-width="1.6" stroke-linejoin="round"'))
    e.append(P(center, 'none', f' stroke="{LINE}" stroke-width="1" stroke-linejoin="round" opacity=".7"'))
    # the core above the wings: tall slim shaft with long fins, rings, then the needle
    e.append(P([(-9, -top), (9, -top), (6.5, -440), (-6.5, -440)], 'url(#bkS)', f' stroke="{LINE}" stroke-width="1.3"'))
    for x in (-5, -2, 2, 5): e.append(R(x - .3, -438, .6, 56, LINE, ' opacity=".35"'))
    for y in (400, 420): e.append(R(-8, -y, 16, 1.6, LINE, ' opacity=".55"'))
    e.append(P([(-6.5, -440), (6.5, -440), (4, -478), (-4, -478)], 'url(#bkS)', f' stroke="{LINE}" stroke-width="1.1"'))
    for y in range(446, 476, 5): e.append(R(-5, -y, 10, .8, LINE, ' opacity=".5"'))
    e.append(P([(-4, -478), (4, -478), (1.2, -532), (-1.2, -532)], '#E3EAF1', f' stroke="{LINE}" stroke-width="1"'))
    e.append(R(-.5, -552, 1, 22, LINE))
    # entrance podium
    e.append(P([(-64, 0), (64, 0), (56, -9), (-56, -9)], '#3A4F63'))
    return e

# ---------------- extras on the wordmark ----------------
def dallah(cx, base, s=1.0):
    """Gold Arabic coffee pot sitting on the dot of an i."""
    G, D = '#D4A62A', '#9C7414'
    k = lambda x, y: (cx + x * s, base + y * s)
    body = f'M{k(-13,0)[0]},{k(-13,0)[1]} Q{k(-17,-14)[0]},{k(-17,-14)[1]} {k(-9,-22)[0]},{k(-9,-22)[1]} L{k(-6,-34)[0]},{k(-6,-34)[1]} L{k(6,-34)[0]},{k(6,-34)[1]} L{k(9,-22)[0]},{k(9,-22)[1]} Q{k(17,-14)[0]},{k(17,-14)[1]} {k(13,0)[0]},{k(13,0)[1]}z'
    spout = f'M{k(-10,-18)[0]},{k(-10,-18)[1]} Q{k(-24,-24)[0]},{k(-24,-24)[1]} {k(-30,-40)[0]},{k(-30,-40)[1]} L{k(-26,-41)[0]},{k(-26,-41)[1]} Q{k(-22,-30)[0]},{k(-22,-30)[1]} {k(-9,-24)[0]},{k(-9,-24)[1]}z'
    handle = f'M{k(9,-30)[0]},{k(9,-30)[1]} Q{k(24,-30)[0]},{k(24,-30)[1]} {k(14,-8)[0]},{k(14,-8)[1]}'
    lid = f'M{k(-8,-34)[0]},{k(-8,-34)[1]} Q{k(0,-48)[0]},{k(0,-48)[1]} {k(8,-34)[0]},{k(8,-34)[1]}z'
    return (path(spout, G) + path(body, G) + f'<path d="{handle}" stroke="{G}" stroke-width="{3.2*s}" fill="none" stroke-linecap="round"/>' + path(lid, G)
            + f'<circle cx="{k(0,-51)[0]}" cy="{k(0,-51)[1]}" r="{3.4*s}" fill="{G}"/>' + R(k(-12,-20)[0], k(-12,-20)[1], 24 * s, 2.2 * s, D) + R(k(-9,-31)[0], k(-9,-31)[1], 18 * s, 2 * s, D))

def uae_flag(x, y, w=74, h=50):
    top = y - 118; fx, fy = x + 1.6, top + 2; vb = w * .25
    p = [R(x - 1.6, top, 3.2, y - top), f'<circle cx="{x}" cy="{top-3}" r="4" fill="{BLACK}"/>',
         R(fx, fy, vb, h, '#EF3340')]
    for i, c in enumerate(['#009739', '#FFFFFF', '#000000']): p.append(R(fx + vb, fy + i * h / 3, w - vb, h / 3 + .4, c))
    p.append(f'<rect x="{fx}" y="{fy}" width="{w}" height="{h}" fill="none" stroke="#d4d4d4" stroke-width="1"/>')
    return '\n'.join(p)

def build():
    word = 'NeHabibi'
    d, w, _ = text_path(word, 150, 0, 0); k = 760 / w; x0 = (S - 760) / 2; base = 400
    d, w, boxes = text_path(word, 150 * k, x0, base)
    sd, sw, _ = text_path('PART OF AMG GROUP', 24, 0, 0, track=0.12)
    sd, sw, _ = text_path('PART OF AMG GROUP', 24, x0 + 4, base + 36, track=0.12)
    bar_y = base + 48
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" width="{S}" height="{S}">', f'<rect width="{S}" height="{S}" fill="#ffffff"/>',
             f'<path d="{d}" fill="{BLACK}"/>', f'<path d="{sd}" fill="{BLACK}"/>',
             R(x0 - 22, bar_y, 804, 24),
             f'<g transform="translate({S/2},{bar_y+23}) scale(1,-1)">' + '\n'.join(skyline()) + '</g>',
             f'<g transform="translate({S/2},{bar_y+23}) scale(1,-1)">' + '\n'.join(burj_khalifa()) + '</g>']
    ii = [b for b in boxes if b[0] == 'i']
    first, last = ii[0], ii[-1]
    # dallah stands on the first i's dot; the dot is the top part of the glyph box
    parts.append(uae_flag(last[3] - (last[3] - last[1]) * .2, last[2] + 4))
    parts.append('</svg>')
    svg = '\n'.join(parts)
    open(os.path.join(OUT, 'ne_habibi.svg'), 'w').write(svg)
    return svg

if __name__ == '__main__':
    build(); print('ok')
