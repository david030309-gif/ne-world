"""NE KAPUTT (Germany, renamed from NE ORDNUNG on 29.11.2026): same emblem and bar as NE ORDNUNG,
the word keeps ORDNUNG's letter height and sits centred over the bar (a shorter word would otherwise grow taller)."""
import os
from make import S, BLACK, OUT, text_path, flag
from ordnung2 import ordnung_full

def build_kaputt():
    size = 150; target = 760; baseline = 430
    _, w_old, _ = text_path('NE ORDNUNG', size, 0, 0)
    k = target / w_old                                   # ORDNUNG's scale = same letter height
    _, w, _ = text_path('NE KAPUTT', size * k, 0, 0)
    x0_bar = (S - target) / 2
    d, w, boxes = text_path('NE KAPUTT', size * k, (S - w) / 2, baseline)
    bar_y = baseline + 4; em_scale = target / 700 * 0.7
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" width="{S}" height="{S}">',
             f'<rect width="{S}" height="{S}" fill="#ffffff"/>',
             f'<path d="{d}" fill="{BLACK}"/>',
             f'<rect x="{x0_bar-22}" y="{bar_y}" width="{target+44}" height="26" fill="{BLACK}"/>',
             f'<g transform="translate({S/2},{bar_y+20}) scale({em_scale},{-em_scale})">{ordnung_full()}</g>']
    b = [bx for bx in boxes if bx[0] == 'K'][-1]
    parts.append(flag('de', b[3] - (b[3] - b[1]) * 0.18, b[2] + 6))
    parts.append('</svg>')
    open(os.path.join(OUT, 'kaputt.svg'), 'w').write('\n'.join(parts))

if __name__ == '__main__':
    build_kaputt(); print('ok')
