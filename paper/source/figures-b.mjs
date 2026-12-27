// Figures for Parts III and IV. Curves are calculated, not sketched.
import { Fig, INK, BLUE, RED, GREY, HAIR, BLUET, REDT, GREYT } from './draw.mjs'
export const figs = {}
const range = (a, z, m) => [...Array(m + 1)].map((_, i) => a + (z - a) * i / m)
const box = (f, x, y, w, h, arr, o = {}) => { f.rect(x, y, w, h, { r: 5, fill: o.fill ?? '#fff', c: o.c ?? INK }); return f.lines(x + w / 2, y + h / 2 + 4.5 - (arr.length - 1) * 8, arr, { z: o.z ?? 12.5, b: o.b }) }

figs.drop = () => {
  const f = new Fig(640, 290), d = 8534, T = .78, vp = 2 * d / T / 1000, a = 4 * d / T ** 2
  f.panel(8, 16, 'a', 'The reported drop, if it was real motion')
  const [X, Y] = f.axes(50, 62, 230, 170, { xr: [0, .85], yr: [0, 25], xt: [[0, '0'], [.2, '0.2'], [.4, '0.4'], [.6, '0.6'], [.78, '0.78']], yt: [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20'], [25, '25']], xl: 'time, in seconds', yl: 'speed, in km/s' })
  f.poly([[X(0), Y(0)], [X(T / 2), Y(vp)], [X(T), Y(0)]], { fill: BLUET, c: BLUE, w: 2, close: true }); f.dot(X(T / 2), Y(vp), BLUE, 5)
  f.text(X(T / 2), Y(vp) - 9, '22 km/s', { z: 12.5 }); f.lines(X(T / 2), Y(7), ['area = distance', '8.5 km'], { z: 12 })
  f.panel(340, 16, 'b', 'Power needed at top speed')
  const m = v => v * a * vp * 1000 / 1e9
  const [U, W] = f.axes(400, 62, 220, 170, { xr: [1, 1e5], yr: [1, 1e5], xlog: true, ylog: true, xt: [[1, '1'], [10, '10'], [100, '100'], [1000, '10^{3}'], [1e4, '10^{4}'], [1e5, '10^{5}']], yt: [[1, '1'], [10, '10'], [100, '100'], [1000, '10^{3}'], [1e4, '10^{4}'], [1e5, '10^{5}']], xl: 'mass of the craft, in kg', yl: 'power, in GW' })
  f.curve(U, W, m, 1, 8e4, { c: BLUE, log: true }); f.line(U(1), W(9000), U(1e5), W(9000), { c: RED, w: 2 })
  f.text(U(1.6), W(9000) - 8, 'pushing the air aside', { a: 'start', z: 12.5, halo: true }); f.text(U(500), W(25), 'speeding up', { a: 'start', z: 12.5, halo: true })
  return f
}

figs.phase = () => {
  const f = new Fig(640, 280)
  f.panel(8, 16, 'a', 'Dropping beside our space')
  f.arrow(60, 236, 60, 44); f.arrow(60, 236, 288, 236); f.text(24, 36, 'height', { a: 'start' }); f.text(284, 254, '*w*, out of our space', { a: 'end' })
  f.rect(60, 60, 26, 176, { fill: BLUET, c: 'none' }); f.line(73, 60, 73, 236, { c: BLUE, w: 1.6 }); f.text(94, 152, 'our space', { a: 'start', z: 12, c: GREY })
  f.path('M73 78 C 150 78 196 92 196 120 L 196 176 C 196 204 150 216 84 216', { c: RED, w: 2, dash: '6 4' }); f.arrow(196, 140, 196, 164, { c: RED, w: 2 }); f.arrow(96, 216, 80, 216, { c: RED, w: 2 })
  for (const y of [78, 216]) f.rect(63, y - 5, 20, 10, { r: 5, fill: '#fff' })
  f.lines(208, 144, ['no air here,', 'so no drag'], { a: 'start', z: 12 }); f.text(108, 74, '28,000 ft', { a: 'start', z: 12 })
  f.panel(340, 16, 'b', 'What a radar should record')
  const [X, Y] = f.axes(400, 62, 220, 160, { xr: [-1, 2], yr: [0, 32], xt: [[-1, '−1'], [0, '0'], [1, '1'], [2, '2']], yt: [[0, '0'], [10, '10'], [20, '20'], [28, '28']], xl: 'time, in seconds', yl: 'height, in thousands of feet' })
  const T = .78, h = t => 28 - 28 * (t < T / 2 ? 2 * (t / T) ** 2 : 1 - 2 * (1 - t / T) ** 2)
  f.line(X(-1), Y(28), X(0), Y(28), { c: RED, w: 2.6 }); f.line(X(T), Y(.25), X(2), Y(.25), { c: RED, w: 2.6 }); f.dot(X(0), Y(28), RED, 4.5); f.dot(X(T), Y(.25), RED, 4.5)
  f.curve(X, Y, h, 0, T, { c: BLUE, w: 1.8, d: '2 4' })
  f.lead(X(.39), Y(14), X(.85), Y(19), 'real fall:', { a: 'start', z: 12 }); f.lines(X(.85) + 4, Y(19) + 19, ['points on', 'the way down'], { a: 'start', z: 12, lh: 15 })
  f.text(X(-.95), Y(9), 'phasing:', { a: 'start', z: 12 }); f.text(X(-.95), Y(9) + 15, 'a gap', { a: 'start', z: 12 })
  return f
}

figs.craft = () => {
  const f = new Fig(640, 330), x0 = 80, x1 = 560, yc = 160, R = 60
  const cap = (e, o) => f.path(`M${x0 + R} ${yc - R + e} L${x1 - R} ${yc - R + e} A${R - e} ${R - e} 0 0 1 ${x1 - R} ${yc + R - e} L${x0 + R} ${yc + R - e} A${R - e} ${R - e} 0 0 1 ${x0 + R} ${yc - R + e} Z`, o)
  cap(0, { fill: '#fff', w: 1.6 }); cap(0, { fill: f.hatch(GREY, 4, 45, .9), w: 1.6 }); cap(5.5, { fill: '#fff', w: 1.1 })
  f.rect(118, yc - 26, 44, 52, { r: 4, fill: REDT, c: RED }); f.rect(166, yc - 40, 16, 80, { fill: f.hatch(INK, 4, -45, .8) })
  f.rect(190, yc - 28, 36, 56, { r: 3, fill: GREYT })
  f.line(238, yc - 54, 238, yc + 54); f.line(420, yc - 54, 420, yc + 54); f.line(240, yc + 36, 418, yc + 36, { w: 1 })
  for (const x of [292, 352]) { f.circle(x, yc - 8, 6.5); f.line(x, yc - 1, x, yc + 18); f.line(x, yc + 18, x + 14, yc + 18); f.line(x + 14, yc + 18, x + 14, yc + 36); f.line(x, yc + 5, x + 13, yc + 7); f.line(x - 6, yc + 2, x - 6, yc + 22); f.line(x - 6, yc + 22, x + 8, yc + 22); f.line(x, yc + 22, x, yc + 36) }
  for (const x of [262, 292, 322, 352, 382]) for (const [s, y] of [[1, yc - 47], [-1, yc + 47]]) { f.circle(x, y, 5, { c: BLUE, fill: BLUET }); if (s > 0) f.raw(`<circle cx="${x}" cy="${y}" r="1.5" fill="${BLUE}"/>`); else { f.line(x - 3, y - 3, x + 3, y + 3, { c: BLUE, w: 1 }); f.line(x - 3, y + 3, x + 3, y - 3, { c: BLUE, w: 1 }) } }
  f.ellipse(462, yc, 13, 40, { c: BLUE, w: 5 }); f.arrow(462 + 22, yc + 16, 462 + 22, yc - 16, { c: BLUE, w: 1.2, h: 6 })
  f.rect(508, yc - 14, 22, 28, { r: 3, fill: GREYT })
  f.line(322, yc - 60, 322, yc - 54, { c: '#fff', w: 1 })
  const up = 58, dn = 262
  f.lead(140, yc - 14, 104, up, 'reactor', { dy: -5 }); f.lead(174, yc - 34, 190, up, 'shield', { dy: -5 }); f.lead(292, yc - 47, 300, up, 'superconducting coil', { dy: -5 }); f.lead(462, yc - 40, 440, up, 'liquid metal ring', { dy: -5 }); f.lead(519, yc - 8, 560, up, 'cameras, radar', { dy: -5 })
  f.lead(208, yc + 20, 168, dn, 'heat store', { dy: 14 }); f.lead(332, yc + 34, 310, dn, 'cabin', { dy: 14 }); f.lead(400, yc + 57, 430, dn, 'layered wall, 12 cm', { dy: 14 })
  f.arrow(x0, 304, x1, 304, { both: true, w: 1, h: 7 }); f.text((x0 + x1) / 2, 300, '12 m', { halo: true })
  f.arrow(48, yc - R, 48, yc + R, { both: true, w: 1, h: 7 }); f.text(42, yc + 4, '3 m', { a: 'end' })
  f.line(x0, 232, x0, 310, { c: GREY, w: .8 }); f.line(x1, 232, x1, 310, { c: GREY, w: .8 }); for (const y of [yc - R, yc + R]) f.line(42, y, x0 + R, y, { c: HAIR, w: .8 })
  return f
}

figs.wall = () => {
  const f = new Fig(640, 270), y = 40, h = 130, L = [[60, 40, 'skin', '3 mm'], [100, 90, 'heat pipes', '1–2 cm'], [190, 260, 'insulation, with the air pumped out', '10 cm'], [450, 40, 'shell', '5 mm']]
  f.rect(L[0][0], y, L[0][1], h, { fill: '#fff' }); f.rect(100, y, 90, h, { fill: GREYT }); f.rect(190, y, 260, h, { fill: f.hatch(HAIR, 8, 45, 1) }); f.rect(450, y, 40, h, { fill: '#c9ccd1' })
  for (const yy of [62, 100, 138]) { f.rect(108, yy - 9, 74, 18, { r: 9, fill: '#fff', c: RED }); f.arrow(176, yy, 116, yy, { c: RED, w: 1.3, h: 6 }) }
  f.line(67, y, 67, y + h, { c: BLUE, w: 2, d: '3 4' })
  for (const [x, w, s, t] of L) { f.text(x + w / 2, 188, s, { z: 12.5 }); f.text(x + w / 2, 204, t, { z: 12, c: GREY }) }
  for (const yy of [70, 105, 140]) f.arrow(52, yy, 14, yy, { c: RED, w: 1.6 })
  f.text(30, 30, 'heat out', { z: 12.5 }); f.text(560, 108, 'cool cabin', {}); f.text(560, 126, '20 °C', { c: GREY, z: 12.5 }); f.text(33, 164, '160 °C', { c: GREY, z: 12.5 })
  f.lead(67, y + 7, 112, 22, 'field emitter, under white ceramic', { a: 'start', z: 12.5 })
  f.text(632, 262, 'Thicknesses are not to scale.', { a: 'end', z: 12, c: GREY })
  return f
}

figs.heat = () => {
  const f = new Fig(640, 290), S = .9 * 5.670374e-8 * Math.PI * 36, P = t => S * (t + 273) ** 4 / 1000, Tc = 1073
  const el = t => { const q = .5 * (1 - (t + 273) / Tc); return q / (1 - q) * P(t) }
  f.panel(8, 16, 'a', 'Heat the skin can radiate in space')
  const [X, Y] = f.axes(66, 62, 218, 170, { xr: [0, 700], yr: [10, 1e4], ylog: true, xt: [[0, '0'], [200, '200'], [400, '400'], [600, '600']], yt: [[10, '10'], [100, '100'], [1000, '1,000'], [1e4, '10,000']], xl: 'skin temperature, in °C', yl: 'heat, in kW' })
  f.curve(X, Y, P, 0, 700, { c: BLUE })
  for (const [t, s, dx, dy] of [[27, '27 °C: 47 kW', 10, 12], [160, '160 °C: 200 kW', 10, 12], [565, '565 °C: 2,800 kW', -8, -7]]) { f.dot(X(t), Y(P(t)), BLUE, 5); f.text(X(t) + dx, Y(P(t)) + dy, s, { a: dx > 0 ? 'start' : 'end', z: 12, halo: true }) }
  f.panel(340, 16, 'b', 'Electricity a reactor could then make')
  const [U, W] = f.axes(400, 62, 220, 170, { xr: [0, 800], yr: [0, 400], xt: [[0, '0'], [200, '200'], [400, '400'], [600, '600'], [800, '800']], yt: [[0, '0'], [100, '100'], [200, '200'], [300, '300'], [400, '400']], xl: 'skin temperature, in °C', yl: 'electric power, in kW' })
  f.curve(U, W, el, 0, 800, { c: RED }); f.dot(U(565), W(el(565)), RED, 5); f.text(U(565), W(el(565)) - 10, '565 °C: 350 kW', { z: 12, halo: true }); f.lines(U(560), W(95), ['none at 800 °C, as', 'hot as the core'], { z: 12, lh: 15, halo: true })
  return f
}

figs.power = () => {
  const f = new Fig(640, 230)
  box(f, 14, 56, 112, 54, ['small reactor', '40 kW of heat'], { fill: REDT, c: RED }); box(f, 184, 56, 112, 54, ['generator', '10 kW electric']); box(f, 354, 56, 118, 54, ['coil', '40 million J'], { fill: BLUET, c: BLUE }); box(f, 530, 56, 96, 54, ['magnetic', 'door'], { fill: BLUET, c: BLUE })
  f.arrow(126, 83, 182, 83); f.arrow(296, 83, 352, 83); f.text(324, 74, '67 min', { z: 12 }); f.arrow(472, 76, 528, 76); f.arrow(528, 92, 472, 92, { d: '4 3' }); f.text(500, 68, 'jump', { z: 12 }); f.text(500, 127, 'most comes back', { z: 12, c: GREY })
  box(f, 184, 160, 112, 46, ['cabin, sensors,', 'steering ring']); f.arrow(240, 110, 240, 158)
  box(f, 14, 160, 112, 46, ['heat pipes', 'and hot skin'], { fill: REDT, c: RED }); f.arrow(70, 110, 70, 158, { c: RED }); f.text(78, 138, '30 kW wasted', { a: 'start', z: 12 }); f.arrow(184, 183, 128, 183, { c: RED }); f.text(156, 175, 'heat', { z: 12 })
  f.text(70, 34, 'marathon runner', { c: GREY, z: 12.5 }); f.text(413, 34, 'sprinter', { c: GREY, z: 12.5 })
  return f
}

figs.ladder = () => {
  const rows = [['Smallest energy that allows any change', 2e-34, '2 × 10^{−34}'], ['Recording a destination, 80 bits', 2.3e-19, '2 × 10^{−19}'], ['Climbing one metre', 4.9e4, '49,000'], ['Pushing the air aside', 7.9e6, '8 million'], ['Magnetic door', 4e7, '40 million', 1], ['The 0.78 s dash, done as real motion', 1.2e12, '1.2 trillion'], ['Quark skin', 8e21, '8 × 10^{21}'], ['Thinnest Higgs-off skin', 2.4e30, '2.4 × 10^{30}'], ['Full double bubble', 2.7e44, '2.7 × 10^{44}']]
  const f = new Fig(640, 330), y0 = 34, dy = 28, H = y0 + dy * rows.length
  const X = v => 246 + (Math.log10(v) + 36) / 82 * 290
  for (let p = -30; p <= 40; p += 10) { f.line(X(10 ** p), y0 - 6, X(10 ** p), H - 6, { c: HAIR, w: .8 }); f.text(X(10 ** p), H + 12, p === 0 ? '1' : `10^{${String(p).replace('-', '−')}}`, { z: 12 }) }
  f.line(X(2.5e8), y0 - 10, X(2.5e8), H - 6, { d: '6 4', c: GREY, w: 1.5 }); f.text(X(2.5e8), y0 - 16, 'most heat the hull can soak up, 250 million J', { z: 12.5 })
  rows.forEach(([l, v, s, door], i) => { const y = y0 + dy * i + 10; f.text(238, y + 4, l, { a: 'end', b: door }); f.dot(X(v), y, door || v < 2.5e8 ? BLUE : RED, 5.5); f.text(630, y + 4, s, { a: 'end', z: 12.5, b: door }) }); f.text(630, y0 - 16, 'joules', { a: 'end', c: GREY, z: 12.5 })
  f.line(246, H - 6, 540, H - 6, { w: 1 }); f.text(X(1e5), H + 32, 'energy, in joules; each gridline is ten billion times the last')
  return f
}

figs.branes = () => {
  const f = new Fig(640, 270), sheet = (y, fill, c) => f.poly([[70, y + 46], [400, y + 46], [490, y - 24], [160, y - 24]], { fill, c, close: true, w: 1.4 })
  sheet(196, GREYT, GREY)
  sheet(66, BLUET, BLUE)
  f.path('M262 84 C 234 116 290 144 262 184', { c: RED, w: 2, dash: '5 4' }); f.arrow(263, 183, 262, 197, { c: RED, w: 2 })
  f.circle(262, 70, 8, { fill: '#fff', w: 1.5 }); f.arrow(262, 82, 262, 52, { w: 1.6, h: 7 }); f.circle(262, 206, 8, { fill: '#fff', c: GREY, d: '3 2' })
  f.ellipse(262, 72, 74, 22, { c: BLUE, w: 2.4 }); f.arrow(333, 80, 327, 84, { c: BLUE, w: 2 })
  f.lead(268, 64, 330, 26, 'neutron, a tiny magnet', { a: 'start' }); f.lead(336, 72, 500, 64, 'coil and its field', { a: 'start' })
  f.text(82, 128, 'our sheet', { a: 'start' }); f.text(82, 258, 'hidden sheet', { a: 'start' })
  f.arrow(524, 100, 524, 196, { both: true, w: 1 }); f.lines(534, 144, ['distance', 'unknown'], { a: 'start', z: 12.5 })
  return f
}

figs.resonance = () => {
  const f = new Fig(640, 290), O = 183.25, hb = 6.582e-16, P = (t, d) => { const q = O * O + d * d; return O * O / q * Math.sin(t * Math.sqrt(q)) ** 2 }
  f.panel(8, 16, 'a', 'Chance of having crossed')
  const [X, Y] = f.axes(50, 62, 236, 170, { xr: [0, 26], yr: [0, 1.1], xt: [[0, '0'], [8.57, '8.6'], [17.14, '17'], [25.7, '26']], yt: [[0, '0'], [.25, '0.25'], [.5, '0.5'], [.75, '0.75'], [1, '1']], xl: 'time, in thousandths of a second', yl: 'probability' })
  f.curve(X, Y, t => P(t / 1000, 0), 0, 26, { c: BLUE }); f.curve(X, Y, t => P(t / 1000, 2.5 * O), 0, 26, { c: RED })
  f.text(X(12.9), Y(.72), 'in tune', { z: 12.5, halo: true }); f.text(X(18), Y(.21), 'out of tune', { z: 12.5, halo: true })
  f.panel(340, 16, 'b', 'How exact the tuning must be')
  const pk = e => P(1e9, 0) * 0 + O * O / (O * O + (e * 1e-13 / hb / 2) ** 2)
  const [U, W] = f.axes(395, 62, 225, 170, { xr: [-15, 15], yr: [0, 1.1], xt: [[-15, '−15'], [-10, '−10'], [-5, '−5'], [0, '0'], [5, '5'], [10, '10'], [15, '15']], yt: [[0, '0'], [.25, '0.25'], [.5, '0.5'], [.75, '0.75'], [1, '1']], xl: 'error in tuning, in 10^{−13} eV', yl: 'best chance' })
  f.curve(U, W, pk, -15, 15, { c: BLUE }); f.arrow(U(-2.41), W(.5), U(2.41), W(.5), { both: true, w: 1.1, h: 6 }); f.text(U(3.4), W(.5) + 4, '5 × 10^{−13} eV', { a: 'start', z: 12.5, halo: true })
  return f
}

figs.tilt = () => {
  const f = new Fig(640, 262), P = [['a', 'Separate gravity', .5, 0, 'one height is in tune'], ['b', 'Shared gravity', .5, .5, 'every height is in tune'], ['c', 'Held up by a magnet', 0, 0, 'every height is in tune']]
  P.forEach(([s, t, a, b, note], i) => {
    const x = 26 + 212 * i, y = 44, w = 160, h = 140, Y = (k, u, off) => y + 92 - k * (u - .5) * 130 + off
    f.panel(x - 10, 16, s, t)
    f.arrow(x, y + h, x, y - 2); f.arrow(x, y + h, x + w + 6, y + h); f.text(x + w / 2, y + h + 18, 'height', { z: 12.5 }); if (!i) f.text(x + 8, y + 8, 'energy', { a: 'start', z: 12.5 })
    const same = a === b, o1 = same ? -28 : 0, o2 = same ? 2 : 0
    f.line(x + 4, Y(b, 0, o2), x + w - 4, Y(b, 1, o2), { c: RED, w: 2 }); f.line(x + 4, Y(a, 0, o1), x + w - 4, Y(a, 1, o1), { c: BLUE, w: 2 })
    if (same) for (const u of [.12, .37, .62, .87]) f.arrow(x + 4 + u * (w - 8), Y(a, u, o1 + 3), x + 4 + u * (w - 8), Y(b, u, o2 - 3), { both: true, c: GREY, w: 1, h: 5 })
    else { f.circle(x + w / 2, Y(a, .5, 0), 8, { w: 1.4 }); f.lead(x + w / 2 + 7, Y(a, .5, 5), x + w / 2 + 26, y + 124, 'in tune', { a: 'start', z: 12, halo: true }) }
    f.text(x + w / 2, y + h + 38, note, { c: GREY, z: 12.5 })
  })
  f.line(150, 252, 174, 252, { c: BLUE, w: 2.4 }); f.text(180, 256, 'energy in our sheet', { a: 'start', z: 12.5 }); f.line(350, 252, 374, 252, { c: RED, w: 2.4 }); f.text(380, 256, 'energy in the hidden sheet', { a: 'start', z: 12.5 })
  return f
}

figs.neutral = () => {
  const f = new Fig(640, 300), Ge = 3.986004e14, Gs = 1.32712e20, D = 1.495979e11, g = r => (Ge / (r * 1e6) ** 2 - Gs / (D - r * 1e6) ** 2) * 1000
  const [X, Y] = f.axes(60, 40, 540, 190, { xr: [100, 1600], yr: [-10, 40], xt: [[100, '100'], [400, '400'], [700, '700'], [1000, '1,000'], [1300, '1,300'], [1600, '1,600']], yt: [[-10, '−10'], [0, '0'], [10, '10'], [20, '20'], [30, '30'], [40, '40']], xl: 'distance from Earth towards the Sun, in thousands of km', yl: 'net pull, in mm/s², towards Earth when positive' })
  f.line(60, Y(0), 600, Y(0), { c: GREY, w: 1.2 }); f.curve(X, Y, g, 100, 1600, { c: BLUE, N: 500 })
  f.dot(X(258.8), Y(0), RED, 6); f.lead(X(258.8) + 4, Y(0) - 5, X(330), Y(22), 'pulls cancel, 259,000 km', { a: 'start' }); f.text(X(330) + 4, Y(22) + 20, 'a whole craft is in tune here', { a: 'start', z: 12.5, c: GREY })
  f.line(X(384.4), Y(-10), X(384.4), Y(-10) - 8, { w: 1.2 }); f.text(X(384.4) + 5, Y(-10) - 4, 'Moon’s distance', { a: 'start', z: 12, c: GREY })
  f.dot(X(1491.6), Y(g(1491.6)), BLUE, 5); f.lead(X(1491.6), Y(g(1491.6)) - 5, X(1400), Y(11), 'L1: 5.9 mm/s² left over', { z: 12.5, dy: -6 })
  return f
}

figs.glue = () => {
  const f = new Fig(640, 280), at = (i, j) => [44 + i * 40, 60 + j * 34]
  f.panel(8, 16, 'a', 'One atom crossing alone breaks its bonds')
  f.rect(20, 38, 210, 112, { fill: BLUET, c: 'none', r: 4 }); f.rect(20, 206, 210, 50, { fill: GREYT, c: 'none', r: 4 })
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const gone = (a, b) => a === 2 && b === 1; for (const [a, b] of [[i + 1, j], [i, j + 1]]) if (a < 5 && b < 3) { const br = gone(i, j) || gone(a, b); f.line(...at(i, j), ...at(a, b), br ? { c: RED, d: '3 4', w: 2 } : { w: 2, c: GREY }) } }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) i === 2 && j === 1 ? f.circle(...at(i, j), 8, { fill: '#fff', c: RED, d: '3 2' }) : f.circle(...at(i, j), 8, { fill: '#fff', c: BLUE, w: 1.6 })
  f.arrow(124, 104, 124, 220, { c: RED, w: 1.8 }); f.circle(124, 231, 8, { fill: '#fff', c: RED, w: 1.8 }); f.text(238, 98, 'here', { a: 'start', z: 12.5 }); f.text(238, 235, 'there', { a: 'start', z: 12.5 }); f.text(134, 184, 'costs about 5 eV', { a: 'start', z: 12.5 })
  f.panel(330, 16, 'b', 'How far out of tune that is')
  const X = v => 352 + (Math.log10(v) + 14) / 16 * 270, y = 150
  f.line(352, y, 622, y, { w: 1 }); for (const p of [-14, -10, -6, -2, 2]) { f.line(X(10 ** p), y, X(10 ** p), y + 5, { w: 1 }); f.text(X(10 ** p), y + 19, `10^{${String(p).replace('-', '−')}}`, { z: 12 }) }
  f.text(487, y + 38, 'energy, in electronvolts')
  for (const [v, h, arr, c] of [[5e-13, 58, ['limit', '5 × 10^{−13}'], BLUE], [3.7e-6, 40, ['gravity on Earth,', 'across 3 m'], RED], [5, 58, ['one bond,', '5'], RED]]) { f.line(X(v), y, X(v), y - h + 14, { c, w: 1.6 }); f.dot(X(v), y, c, 5.5); f.lines(X(v), y - h - 8, arr, { z: 12.5 }) }
  f.arrow(X(5e-13), y + 62, X(5), y + 62, { both: true, w: 1.1, c: GREY }); f.text((X(5e-13) + X(5)) / 2, y + 80, 'ten trillion times', { z: 12.5 })
  return f
}

figs.plan = () => {
  const f = new Fig(640, 350), Q = [['1. Hold up cold neutrons so the tilt', 'cancels, and scan the magnetic field.', 'Do any vanish?'], ['2. Switch the field back.', 'Do they return?'], ['3. Try a whole neutral atom.', 'Does it cross in one piece?'], ['4. Try two bonded atoms.', 'Do they cross together?']]
  const N = ['The door is shut, or weaker than we can see.', 'They were lost some other way.', 'The door only takes single particles.', 'The glue wins. No solid can cross.'], Y0 = 12, H = 58, S = 74
  Q.forEach((q, i) => { const y = Y0 + S * i; box(f, 20, y, 270, H, q, { fill: BLUET, c: BLUE }); f.arrow(290, y + H / 2, 352, y + H / 2, { c: RED }); f.text(320, y + H / 2 - 7, 'no', { z: 12.5 }); box(f, 354, y + 10, 272, H - 20, [N[i]], { fill: REDT, c: RED }); f.arrow(155, y + H, 155, y + S - 1); f.text(164, y + H + 12, 'yes', { a: 'start', z: 12.5 }) })
  box(f, 20, Y0 + S * 4, 270, 40, ['5. A cloud acting as one, then a solid.'], { c: INK })
  return f
}
