"""Draws every pixel picture on the site into public/px, small and flat, to be scaled up with image-rendering: pixelated.

Run from the repo root:  python scripts/pixel-art.py <path to the fox mask png>
The mask is the fox head from public/logo.svg, black with a white eye, on transparent.
"""
import sys
from PIL import Image, ImageDraw

PINK, PEACH, YELLOW, CREAM = (255, 29, 103), (255, 115, 92), (254, 187, 34), (255, 247, 232)
SAGE, DEEP, OLIVE, BEIGE, INK, WHITE = (205, 214, 196), (150, 168, 138), (84, 98, 72), (242, 233, 220), (0, 0, 0), (255, 255, 255)
BAYER = [[0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
         [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25], [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]]
SRC = Image.open(sys.argv[1]).convert("RGBA")
BOX = (0, 236, 1128, 1070)  # the head without the empty space around it


def fade(im, stops, x0=0, x1=None):
    """Fill with bands of flat colour that melt into each other through dithering. stops: [(0..1, colour), ...]"""
    px, (w, h) = im.load(), im.size
    for y in range(h):
        t = y / max(1, h - 1)
        k = next((i for i in range(len(stops) - 1) if t <= stops[i + 1][0]), len(stops) - 2)
        (a, ca), (b, cb) = stops[k], stops[k + 1]
        f = 0 if b == a else min(1, max(0, (t - a) / (b - a)))
        for x in range(x0, x1 or w):
            px[x, y] = cb if f * 64 > BAYER[y % 8][x % 8] + 0.5 else ca


def fox(im, x, y, w, body=INK, eye=PINK, flip=False, tail=True):
    """The mascot, w pixels wide, nose to the right (or left when flipped). tail runs the neck to the edge."""
    h = round(w * (BOX[3] - BOX[1]) / (BOX[2] - BOX[0]))
    m = SRC.crop(BOX).resize((w, h), Image.LANCZOS)
    if flip:
        m = m.transpose(Image.FLIP_LEFT_RIGHT)
    s, d = m.load(), im.load()
    for j in range(h):
        for i in range(w):
            r, g, b, a = s[i, j]
            if a > 127 and 0 <= x + i < im.width and 0 <= y + j < im.height:
                d[x + i, y + j] = eye if r > 127 else body
    if tail:
        top, bot = y + round(h * 0.425), y + round(h * 0.853)
        box = (x + w - 1, top, im.width, bot) if flip else (0, top, x, bot)
        if box[2] >= box[0]:
            ImageDraw.Draw(im).rectangle(box, fill=body)
    return h


def hill(im, base, amp, colour, seed):
    import math
    d = ImageDraw.Draw(im)
    for x in range(im.width):
        y = base - amp * (math.sin((x + seed) / 31) * .6 + math.sin((x + seed * 2) / 13) * .22 + math.sin((x + seed) / 67))
        d.line((x, round(y), x, im.height), fill=colour)


def save(im, name):
    im.convert("P", palette=Image.ADAPTIVE, colors=16).save(f"public/px/{name}.png", optimize=True)


# ---------- wide scenes ----------
def dusk(w, h, sky, fx, fy, fw, sun, name, ground=0.86, flip=False):
    im = Image.new("RGB", (w, h), PINK)
    fade(im, sky)
    d = ImageDraw.Draw(im)
    sx, sy, sr = sun
    d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill=CREAM)
    for k in range(4):  # the sun sinks through bars of sky
        yy = sy + round(sr * (0.12 + k * 0.24))
        d.rectangle((sx - sr, yy, sx + sr, yy + k // 2), fill=YELLOW)
    hill(im, round(h * .80), h * .035, SAGE, 11)
    hill(im, round(h * .86), h * .03, DEEP, 57)
    fox(im, fx, fy, fw, flip=flip)
    d.rectangle((0, round(h * ground), w, h), fill=INK)
    save(im, name)


dusk(288, 108, [(0, PINK), (.06, PINK), (.34, PEACH), (.68, YELLOW), (1, YELLOW)], 34, 14, 108, (214, 66, 28), "hero", .95)
dusk(108, 116, [(0, PINK), (.06, PINK), (.34, PEACH), (.66, YELLOW), (1, YELLOW)], 4, 42, 86, (84, 58, 17), "hero-m", .95)
dusk(288, 200, [(0, INK), (.14, PINK), (.45, PINK), (.66, PEACH), (.86, YELLOW), (1, YELLOW)], 202, 116, 96, (40, 146, 24), "contact", 1, True)

# ---------- cards: one idea each, 96 x 116 ----------
W, H = 96, 116


def card(top, bottom, mid=None):
    im = Image.new("RGB", (W, H), top)
    fade(im, [(0, top), (.25, top), (.62, mid or bottom), (1, bottom)] if mid else [(0, top), (.3, top), (.95, bottom), (1, bottom)])
    return im, ImageDraw.Draw(im)


def window(d, x, y, w, h, bar=INK, page=WHITE):
    d.rectangle((x + 2, y + 2, x + w + 2, y + h + 2), fill=INK)
    d.rectangle((x, y, x + w, y + h), fill=page, outline=INK)
    d.rectangle((x, y, x + w, y + 6), fill=bar, outline=INK)
    for i, c in enumerate((PINK, YELLOW, SAGE)):
        d.rectangle((x + 3 + i * 4, y + 2, x + 4 + i * 4, y + 3), fill=c if bar == INK else INK)


def lines(d, x, y, widths, colour=INK, gap=4, t=1):
    for i, w in enumerate(widths):
        d.rectangle((x, y + i * gap, x + w, y + i * gap + t - 1), fill=colour)


def tickmark(d, x, y, colour=INK, s=1):
    for i, j in ((0, 2), (1, 3), (2, 4), (3, 3), (4, 2), (5, 1), (6, 0)):
        d.rectangle((x + i * s, y + j * s, x + i * s + s, y + j * s + s - 1), fill=colour)


im, d = card(PINK, YELLOW, PEACH)  # website
window(d, 12, 22, 72, 74)
lines(d, 20, 36, (44, 34), t=3, gap=6)
lines(d, 20, 51, (38, 30))
d.rectangle((20, 62, 42, 70), fill=PINK, outline=INK)
d.rectangle((50, 60, 77, 88), fill=SAGE, outline=INK)
fox(im, 51, 66, 22, tail=False)
save(im, "website")

im, d = card(YELLOW, PINK)  # sprint
for i, (y, w) in enumerate(((44, 30), (52, 18), (60, 38), (68, 24), (76, 34))):
    d.rectangle((0, y, w, y + 2), fill=CREAM if i % 2 else INK)
fox(im, 34, 36, 58, tail=False)
save(im, "sprint")

im, d = card(SAGE, DEEP)  # sales page
d.rectangle((27, 8, 73, 116), fill=INK)
d.rectangle((24, 6, 70, 116), fill=WHITE, outline=INK)
lines(d, 30, 14, (32, 24), t=3, gap=5)
d.rectangle((30, 28, 64, 48), fill=YELLOW, outline=INK)
lines(d, 30, 54, (34, 30, 33), gap=4)
d.rectangle((30, 70, 64, 82), fill=PINK, outline=INK)
lines(d, 36, 75, (22,), t=3)
lines(d, 30, 90, (34, 28, 32, 20), gap=4)
save(im, "sales-page")

im, d = card(BEIGE, YELLOW)  # platforms
for x, y, c in ((12, 18, PINK), (58, 18, SAGE), (35, 72, YELLOW)):
    d.rectangle((x + 2, y + 2, x + 28, y + 28), fill=INK)
    d.rectangle((x, y, x + 26, y + 26), fill=c, outline=INK)
for pts in (((25, 46), (25, 58), (48, 58), (48, 70)), ((71, 46), (71, 58), (48, 58))):
    d.line(pts, fill=INK, width=2)
d.polygon(((22, 26), (22, 38), (32, 32)), fill=INK)
for i in range(3):
    d.ellipse((63 + i * 6, 28, 66 + i * 6, 31), fill=INK)
fox(im, 37, 78, 23, tail=False)
save(im, "platforms")

im, d = card(PINK, INK, PINK)  # migration
d.rectangle((8, 34, 36, 78), fill=CREAM, outline=INK)
for i in range(4):
    d.rectangle((13, 41 + i * 9, 31, 45 + i * 9), fill=INK)
window(d, 58, 28, 30, 54)
lines(d, 63, 40, (18, 12), t=2, gap=5)
d.rectangle((63, 54, 83, 74), fill=YELLOW, outline=INK)
for x, y in ((40, 52), (44, 58), (48, 50), (41, 64), (50, 60), (53, 55), (46, 45)):
    d.rectangle((x, y, x + 2, y + 2), fill=YELLOW)
save(im, "migration")

im, d = card(INK, OLIVE)  # code
window(d, 10, 24, 76, 68, bar=PINK, page=INK)
d.rectangle((10, 24, 86, 92), outline=CREAM)
for i, row in enumerate((((0, 10, PINK), (13, 18, CREAM)), ((6, 14, YELLOW), (23, 22, SAGE)), ((6, 26, CREAM),), ((12, 12, PINK), (27, 14, YELLOW)), ((12, 30, SAGE),), ((6, 8, CREAM),), ((0, 12, PINK),))):
    for x, w, c in row:
        d.rectangle((18 + x, 37 + i * 7, 18 + x + w, 39 + i * 7), fill=c)
save(im, "code")

im, d = card(YELLOW, PEACH)  # grow
for i, h in enumerate((18, 32, 48, 66)):
    x = 10 + i * 20
    d.rectangle((x + 2, 102 - h, x + 17, 116), fill=INK)
    d.rectangle((x, 100 - h, x + 15, 116), fill=(CREAM, SAGE, WHITE, PINK)[i], outline=INK)
fox(im, 52, 10, 34, tail=False)
save(im, "grow")

im, d = card(DEEP, SAGE)  # emails
for x, y, c in ((26, 22, YELLOW), (18, 44, WHITE), (10, 66, PINK)):
    d.rectangle((x + 2, y + 2, x + 58, y + 34), fill=INK)
    d.rectangle((x, y, x + 56, y + 32), fill=c, outline=INK)
    d.line((x, y, x + 28, y + 17, x + 56, y), fill=INK, width=2)
save(im, "emails")

im, d = card(CREAM, PINK)  # search
d.rectangle((10, 18, 86, 30), fill=WHITE, outline=INK)
lines(d, 16, 23, (40,), t=2)
for i in range(4):
    y = 38 + i * 18
    d.rectangle((10, y, 86, y + 13), fill=YELLOW if i == 0 else WHITE, outline=INK)
    lines(d, 15, y + 4, (34, 50), t=2, gap=5)
d.ellipse((50, 58, 80, 88), outline=INK, width=4, fill=SAGE)
d.line((76, 84, 90, 98), fill=INK, width=6)
fox(im, 55, 66, 20, tail=False)
save(im, "search")

im, d = card(BEIGE, SAGE)  # maintenance
d.rectangle((20, 26, 78, 88), fill=INK)
d.rectangle((18, 24, 76, 86), fill=WHITE, outline=INK)
d.rectangle((18, 24, 76, 34), fill=PINK, outline=INK)
for r in range(4):
    for c in range(5):
        x, y = 23 + c * 10, 40 + r * 11
        d.rectangle((x, y, x + 6, y + 6), fill=YELLOW if (r * 5 + c) % 4 == 0 else BEIGE, outline=INK)
save(im, "maintenance")

# ---------- industries: 160 x 100 ----------
W, H = 160, 100
im, d = card(YELLOW, PINK)  # coaches
for x, y, w, c, f in ((14, 16, 62, WHITE, 0), (82, 40, 64, SAGE, 1)):
    d.rectangle((x + 2, y + 2, x + w + 2, y + 30), fill=INK)
    d.rectangle((x, y, x + w, y + 28), fill=c, outline=INK)
    tx = x + (w - 14 if f else 8)
    d.polygon(((tx, y + 28), (tx + 8, y + 28), (tx + (8 if f else 0), y + 37)), fill=INK)
    lines(d, x + 8, y + 8, (w - 18, w - 30, w - 24), t=2, gap=6)
fox(im, 4, 62, 52)
save(im, "coaches")

im, d = card(SAGE, DEEP)  # course creators
window(d, 12, 12, 136, 100)
d.rectangle((20, 26, 92, 76), fill=PINK, outline=INK)
d.polygon(((48, 38), (48, 64), (70, 51)), fill=CREAM)
for i in range(6):
    y = 26 + i * 11
    d.rectangle((99, y, 141, y + 8), fill=YELLOW if i == 1 else BEIGE, outline=INK)
    lines(d, 109, y + 3, (26,), t=2)
    if i < 1:
        tickmark(d, 101, y + 2)
lines(d, 20, 82, (60, 44), t=2, gap=6)
save(im, "courses")

im, d = card(BEIGE, YELLOW)  # consultants
for i, (h, c) in enumerate(((22, SAGE), (34, WHITE), (28, SAGE), (50, PINK), (64, INK))):
    x = 16 + i * 27
    d.rectangle((x + 2, 90 - h, x + 21, 100), fill=INK)
    d.rectangle((x, 88 - h, x + 19, 100), fill=c, outline=INK)
d.line((20, 58, 52, 44, 80, 50, 106, 28, 134, 14), fill=INK, width=2)
for x, y in ((20, 58), (52, 44), (80, 50), (106, 28), (134, 14)):
    d.rectangle((x - 2, y - 2, x + 2, y + 2), fill=YELLOW, outline=INK)
save(im, "consultants")

im, d = card(DEEP, BEIGE)  # therapists
d.rectangle((0, 82, 160, 100), fill=OLIVE)
for x, c, f in ((26, PINK, 0), (92, YELLOW, 1)):
    d.rectangle((x, 56, x + 40, 76), fill=c, outline=INK)
    bx = x + 34 if f else x - 4
    d.rectangle((bx, 34, bx + 10, 78), fill=c, outline=INK)
    d.rectangle((x + 4, 77, x + 7, 86), fill=INK)
    d.rectangle((x + 33, 77, x + 36, 86), fill=INK)
d.rectangle((74, 62, 85, 84), fill=INK)
for a, b in ((79, 60), (73, 52), (85, 50), (79, 42), (72, 40), (86, 38)):
    d.ellipse((a - 5, b - 5, a + 5, b + 5), fill=OLIVE)
save(im, "therapists")

im, d = card(INK, PINK, PINK)  # speakers
for i in range(9):
    d.polygon(((80, 0), (i * 24 - 30, 100), (i * 24 - 18, 100)), fill=PEACH if i % 2 else YELLOW)
d.rectangle((0, 84, 160, 100), fill=INK)
d.rectangle((77, 52, 82, 86), fill=INK)
d.rectangle((66, 84, 94, 87), fill=INK)
d.rectangle((68, 20, 92, 54), fill=CREAM, outline=INK, width=2)
for y in range(25, 50, 5):
    d.line((71, y, 89, y), fill=INK)
save(im, "speakers")

# ---------- process: 160 x 120 ----------
W, H = 160, 120
im, d = card(PINK, YELLOW, PEACH)  # call
d.rectangle((42, 18, 122, 100), fill=INK)
d.rectangle((38, 14, 118, 96), fill=INK, outline=CREAM)
d.rectangle((42, 18, 114, 80), fill=SAGE)
fox(im, 42, 34, 62, tail=False)
d.rectangle((42, 81, 114, 92), fill=CREAM)
for i, c in enumerate((INK, INK, PINK)):
    d.rectangle((62 + i * 12, 84, 69 + i * 12, 89), fill=c)
save(im, "step-call")

im, d = card(BEIGE, SAGE)  # words
d.rectangle((36, 14, 124, 120), fill=INK)
d.rectangle((32, 10, 120, 120), fill=WHITE, outline=INK)
lines(d, 42, 22, (52, 38), t=4, gap=8)
lines(d, 42, 44, (66, 58, 62, 30), t=2, gap=7)
d.rectangle((42, 49, 84, 55), fill=YELLOW)
lines(d, 42, 51, (42,), t=2)
lines(d, 42, 78, (60, 66, 44), t=2, gap=7)
d.polygon(((104, 88), (134, 46), (142, 52), (112, 94), (102, 98)), fill=PINK, outline=INK)
save(im, "step-words")

im, d = card(YELLOW, PEACH)  # build
for r in range(5):
    for c in range(6):
        x, y = 14 + c * 24 - (12 if r % 2 else 0), 100 - r * 16
        if (r == 4 and c > 2) or (r == 3 and c > 4):
            continue
        d.rectangle((x, y, x + 22, y + 14), fill=(PINK, WHITE, SAGE, CREAM)[(r * 2 + c) % 4], outline=INK)
d.rectangle((104, 14, 126, 28), fill=PINK, outline=INK)
d.line((115, 0, 115, 14), fill=INK, width=2)
save(im, "step-build")

im, d = card(SAGE, DEEP)  # test
d.rectangle((58, 12, 106, 112), fill=INK)
d.rectangle((54, 8, 102, 108), fill=INK, outline=CREAM)
d.rectangle((58, 14, 98, 100), fill=WHITE)
lines(d, 63, 20, (26, 18), t=3, gap=6)
d.rectangle((63, 36, 93, 58), fill=YELLOW, outline=INK)
d.rectangle((63, 66, 93, 78), fill=PINK, outline=INK)
d.ellipse((90, 66, 126, 102), fill=CREAM, outline=INK, width=2)
tickmark(d, 98, 78, s=3)
save(im, "step-test")

im, d = card(INK, PINK)  # launch
for x, y in ((14, 16), (40, 30), (132, 20), (146, 52), (22, 62), (118, 40), (60, 12), (96, 22)):
    d.rectangle((x, y, x + 1, y + 1), fill=CREAM)
d.rectangle((34, 24, 37, 120), fill=CREAM)
for i in range(4):
    for j in range(7):
        d.rectangle((38 + j * 9, 26 + i * 9, 46 + j * 9, 34 + i * 9), fill=CREAM if (i + j) % 2 else PINK)
fox(im, 70, 76, 74, flip=True, body=CREAM, eye=INK)
save(im, "step-launch")

# ---------- the close-up beside the facts: 160 x 176 ----------
W, H = 160, 176
im, d = card(YELLOW, PINK, PEACH)
fox(im, -150, 6, 300, eye=YELLOW)
save(im, "eye")
print("done")
