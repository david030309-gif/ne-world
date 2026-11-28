"""Ne Globus avatar / app icon, fully vector.
White wireframe globe on black: meridians in the top half (exact orthographic ellipses), the equator is our
brand bar, and the channels' landmarks hang upside-down inside the bottom half:
Big Ben (UK), Brandenburg Gate (DE), Eiffel Tower (FR, centre, longest), Casino de Monte-Carlo (MC), Tower of David (IL).
The landmarks reuse the same generators as the channel logos, recoloured white on black.
Run: cd brand/src && python3 globus.py  ->  ../globus/ne-globus.svg (+ ne-globus-round.svg)"""
import math, os
import make
from make import rect, poly, gate, BLACK
import eiffel, monaco, israel

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'globus')
BG, FG = '#0a0a0b', '#ffffff'
W = '#fff'

# ---------- Big Ben (Elizabeth Tower), upright: ground y=0, up = negative ----------
def bigben():
    e = []
    # shaft with corner buttresses, gothic panelling and storey bands
    e.append(rect(-30, -290, 60, 290))
    for x in (-19, -9.5, 0, 9.5, 19): e.append(rect(x - .7, -280, 1.4, 270, W))      # vertical tracery
    for y in range(-40, -290, -36): e.append(rect(-30, y, 60, 2, W))                  # storey bands
    for y in range(-52, -280, -36):                                                   # paired lancet windows
        for x in (-14.5, 4.5):
            e.append(f'<path d="M{x},{y+20} V{y+6} A5,5 0 0 1 {x+10},{y+6} V{y+20}z" fill="{W}"/>')
            e.append(rect(x + 4.3, y + 2, 1.4, 18))
    for s in (-1, 1): e.append(rect(s * 33 - 3, -300, 6, 300))                        # corner buttresses
    # clock stage: projecting, with the dial, gables and pinnacles
    e.append(rect(-37, -372, 74, 76)); e.append(rect(-39, -300, 78, 4))
    e.append(f'<circle cx="0" cy="-334" r="29" fill="{W}"/>')
    e.append(f'<circle cx="0" cy="-334" r="26" fill="{BLACK}"/>')
    e.append(f'<circle cx="0" cy="-334" r="22" fill="{W}"/>')
    for k in range(12):
        a = math.radians(k * 30); c, s_ = math.cos(a), math.sin(a)
        e.append(f'<path d="M{17*c:.2f},{-334+17*s_:.2f} L{21*c:.2f},{-334+21*s_:.2f}" stroke="{BLACK}" stroke-width="{2.4 if k % 3 == 0 else 1.3}"/>')
    e.append(f'<circle cx="0" cy="-334" r="9" fill="none" stroke="{BLACK}" stroke-width="1"/>')
    e.append(f'<path d="M0,-334 L0,-350 M0,-334 L9,-329" stroke="{BLACK}" stroke-width="2" stroke-linecap="round"/>')
    e.append(f'<circle cx="0" cy="-334" r="2" fill="{BLACK}"/>')
    for x in (-33, 29): e.append(rect(x, -366, 4, 62, W))                             # dial frame shafts
    e.append(poly([(-37, -372), (37, -372), (0, -392)]))                              # gable over the dial
    e.append(poly([(-22, -374), (22, -374), (0, -386)], W)); e.append(f'<circle cx="0" cy="-379" r="2.4" fill="{BLACK}"/>')
    for x in (-37, 37):                                                               # corner pinnacles
        e.append(rect(x - 4, -386, 8, 16)); e.append(poly([(x - 4, -386), (x + 4, -386), (x, -404)]))
    # belfry with three tall openings
    e.append(rect(-31, -432, 62, 60)); e.append(rect(-34, -436, 68, 5))
    for x in (-25, -7, 11):
        e.append(f'<path d="M{x},-380 V{-418} A7,7 0 0 1 {x+14},{-418} V-380z" fill="{W}"/>')
        e.append(rect(x + 6.3, -420, 1.4, 40))
    e.append(rect(-31, -388, 62, 2, W))
    for x in (-34, 34): e.append(rect(x - 3, -446, 6, 20)); e.append(poly([(x - 3, -446), (x + 3, -446), (x, -462)]))
    # spire: steep cast-iron roof with dormers, lantern and finial
    e.append(poly([(-31, -436), (31, -436), (10, -520), (-10, -520)]))
    for y, hw in ((-452, 3.4), (-484, 2.6)):                                          # small dormer slits
        e.append(f'<path d="M{-hw},{y} V{y-10} L0,{y-10-hw} L{hw},{y-10} V{y}z" fill="{W}"/>')
    e.append(rect(-12, -524, 24, 4))
    e.append(rect(-8, -546, 16, 22))
    for x in (-5, 1.4): e.append(rect(x, -542, 3.6, 14, W))
    e.append(poly([(-9, -546), (9, -546), (0, -580)]))
    e.append(rect(-1.2, -604, 2.4, 26)); e.append(f'<circle cx="0" cy="-588" r="3" fill="{BLACK}"/>')
    e.append(rect(-5, -598, 10, 2))
    return e

def westminster(x0, x1, h=110):
    """Palace of Westminster wing: gothic bays between buttresses, pinnacles above the parapet, a slate roof."""
    e = [rect(x0, -h, x1 - x0, h)]
    bay = (x1 - x0) / round((x1 - x0) / 22)
    n = round((x1 - x0) / bay)
    for i in range(n):
        bx = x0 + i * bay
        for y0, y1 in ((-14, -44), (-58, -92)):                                       # two storeys of lancets
            e.append(f'<path d="M{bx+6:.1f},{y0} V{y1+5} A{bay/2-6:.2f},{bay/2-6:.2f} 0 0 1 {bx+bay-6:.1f},{y1+5} V{y0}z" fill="{W}"/>')
            e.append(rect(bx + bay / 2 - .7, y1 + 2, 1.4, y0 - y1 - 2))
    for y in (-50, -98): e.append(rect(x0, y, x1 - x0, 2, W))
    for i in range(n + 1):                                                            # buttresses + pinnacles
        bx = x0 + i * bay
        e.append(rect(bx - 2.5, -h - 8, 5, h + 8))
        e.append(poly([(bx - 2.5, -h - 8), (bx + 2.5, -h - 8), (bx, -h - 24)]))
    e.append(rect(x0, -h - 6, x1 - x0, 6))
    for x in range(int(x0) + 3, int(x1) - 3, 8): e.append(rect(x, -h - 3, 4, 2, W))  # parapet tracery
    e.append(poly([(x0 + 4, -h - 6), (x1 - 4, -h - 6), (x1 - 14, -h - 22), (x0 + 14, -h - 22)]))
    return e

def big_ben_and_palace(): return westminster(-206, -40) + bigben()

# ---------- pieces of the existing generators ----------
def eiffel_tower():
    """The tower only (eiffel_real also draws a Paris skyline around it)."""
    lines = eiffel.eiffel_real().split('\n')
    i = next(k for k, l in enumerate(lines) if l.startswith('<clipPath id="ef"'))
    return lines[i:]

def recolour(elements):
    """Logo art is black on white; the avatar is white on black."""
    s = '\n'.join(elements)
    s = s.replace('#ffffff', '\0BG').replace('#fff', '\0BG').replace(BLACK, '\0FG')
    return s.replace('\0BG', BG).replace('\0FG', FG)

# ---------- globe ----------
C, R = 500, 368          # centre and ring radius (centre of the stroke)
RING, GRID, BAR = 20, 12, 28
MERIDIANS = (12, 36)     # degrees east/west of the central meridian, evenly spaced 24 deg
PARALLELS = (25, 53)     # degrees north
BAR_TOP = C - 6          # equator bar: from just above the equator downwards

# landmark layout: (generator, centre x, scale)
LAYOUT = [
    (big_ben_and_palace, C - 272, 0.330),
    (lambda: gate().split('\n'), C - 160, 0.215),
    (eiffel_tower,  C,       0.440),
    (monaco.casino, C + 155, 0.450),
    (israel.tower_of_david, C + 284, 0.360),
]

def globe(round_bg=False):
    inner = R - RING / 2
    hang = BAR_TOP + BAR - 4
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">',
         '<defs>',
         f'<clipPath id="in"><circle cx="{C}" cy="{C}" r="{inner + 1}"/></clipPath>',
         f'<clipPath id="lo"><circle cx="{C}" cy="{C}" r="{inner - 1}"/></clipPath>',
         '</defs>']
    if round_bg: p.append(f'<circle cx="500" cy="500" r="500" fill="{BG}"/>')
    else: p.append(f'<rect width="1000" height="1000" fill="{BG}"/>')
    # top half grid, clipped to the inside of the ring
    g = []
    for lat in PARALLELS:
        y = C - R * math.sin(math.radians(lat))
        g.append(f'M{C-R-20},{y:.3f} H{C+R+20}')
    top = C - R
    for lon in MERIDIANS:
        rx = R * math.sin(math.radians(lon))
        for s in (-1, 1):
            g.append(f'M{C},{top} A{rx:.3f},{R} 0 0 {1 if s > 0 else 0} {C + s * rx:.3f},{C}')
    p.append(f'<g clip-path="url(#in)"><path d="{" ".join(g)}" fill="none" stroke="{FG}" stroke-width="{GRID}"/>')
    p.append(f'<rect x="{C-R-20}" y="{BAR_TOP}" width="{2*R+40}" height="{BAR}" fill="{FG}"/></g>')
    # landmarks hanging from the bar
    p.append('<g clip-path="url(#lo)">')
    for gen, x, k in LAYOUT:
        p.append(f'<g transform="translate({x},{hang}) scale({k},{-k})">{recolour(gen())}</g>')
    p.append('</g>')
    p.append(f'<circle cx="{C}" cy="{C}" r="{R}" fill="none" stroke="{FG}" stroke-width="{RING}"/>')
    p.append('</svg>')
    return '\n'.join(p)

if __name__ == '__main__':
    open(os.path.join(OUT, 'ne-globus.svg'), 'w').write(globe())
    open(os.path.join(OUT, 'ne-globus-round.svg'), 'w').write(globe(True))
    print('ok')
