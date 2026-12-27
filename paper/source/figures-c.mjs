// Figures for "Filling the gaps". Curves are calculated from measured values, not sketched.
import { Fig, INK, BLUE, RED, GREY, HAIR, BLUET, REDT, GREYT } from './draw.mjs'
export const figs = {}
const box = (f, x, y, w, h, arr, o = {}) => { f.rect(x, y, w, h, { r: 5, fill: o.fill ?? '#fff', c: o.c ?? INK }); return f.lines(x + w / 2, y + h / 2 + 4.5 - (arr.length - 1) * 8, arr, { z: o.z ?? 12.5, b: o.b }) }

// Powers of ten between the best measurement and what the idea needs. Negative means already passed.
figs.reach = () => {
  const L = Math.log10, rows = [
    ['Keep a neutron in tune', L(2e-15 / 5e-13), 'done, 250 times finer than needed'],
    ['Run a clock at half speed', L(2 / 29.3), 'done, 29 times slower'],
    ['Slow time inside a heavy ball', L(7.6e-21 / 4.76e-22), '16 times short'],
    ['Hover on silent ion wind', L(1400 / 18), '80 times short'],
    ['Switch off the Higgs field', L(2.5e45 / 2.24e36), 'a billion times short'],
    ['Move a craft as one quantum object', L(2e29 / 7000), '10^{25} times short'],
    ['Hold a wormhole open', L(1.21e44 / 4.99e-15), '10^{58} times short']]
  const f = new Fig(640, 292), y0 = 30, dy = 30, H = y0 + dy * rows.length, X = v => 254 + (v + 4) / 66 * 360
  for (let p = 0; p <= 60; p += 10) { f.line(X(p), y0 - 8, X(p), H - 4, { c: p ? HAIR : INK, w: p ? .8 : 1.4 }); f.text(X(p), H + 13, p ? `10^{${p}}` : '1', { z: 12 }) }
  rows.forEach(([l, v, s], i) => { const y = y0 + dy * i + 9, c = v <= 0 ? BLUE : RED; f.text(244, y + 4, l, { a: 'end' }); f.line(X(0), y, X(v), y, { c, w: 3 }); f.dot(X(v), y, c, 5.5); v > 40 ? f.text(X(v) - 12, y - 7, s, { a: 'end', z: 12.5, halo: true }) : f.text(X(Math.max(v, 0)) + 11, y + 4, s, { a: 'start', z: 12.5, halo: true }) })
  f.text(X(29), H + 34, 'how many times more is needed than has been measured'); f.text(X(0), 14, 'already reached', { a: 'middle', z: 12.5, c: GREY })
  return f
}

figs.replay = () => {
  const f = new Fig(640, 300)
  f.panel(8, 16, 'a', 'One explosion, seen again')
  f.circle(40, 130, 7, { fill: RED, c: RED }); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; f.line(40 + 10 * Math.cos(a), 130 + 10 * Math.sin(a), 40 + 15 * Math.cos(a), 130 + 15 * Math.sin(a), { c: RED, w: 1.4 }) }
  f.ellipse(156, 130, 15, 30, { fill: GREYT, c: GREY }); f.text(156, 134, 'mass', { z: 12 })
  f.path('M54 122 C 110 90 190 88 262 124', { c: BLUE, w: 2 }); f.arrow(256, 121, 266, 126, { c: BLUE, w: 2 })
  f.path('M50 144 C 90 214 200 222 264 143', { c: BLUE, w: 2, dash: '6 4' }); f.arrow(259, 149, 266, 140, { c: BLUE, w: 2 })
  f.circle(280, 132, 9, { fill: '#fff', w: 1.5 }); f.text(280, 160, 'us', { z: 12.5 }); f.text(40, 164, 'star', { z: 12.5 })
  f.text(156, 84, 'short way round', { z: 12.5 }); f.text(156, 224, 'long way round', { z: 12.5 })
  f.arrow(30, 262, 300, 262, { w: 1.1 }); for (const [x, s] of [[92, 'November 2014'], [226, '376 days later']]) { f.dot(x, 262, RED, 5); f.text(x, 284, s, { z: 12.5 }) }
  f.panel(350, 16, 'b', 'An explosion from 1572, seen in 2008')
  f.circle(382, 190, 7, { fill: RED, c: RED }); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; f.line(382 + 10 * Math.cos(a), 190 + 10 * Math.sin(a), 382 + 15 * Math.cos(a), 190 + 15 * Math.sin(a), { c: RED, w: 1.4 }) }
  f.arrow(402, 190, 594, 190, { c: BLUE, w: 2 }); f.text(498, 208, 'straight here: 1572', { z: 12.5 })
  for (const [x, y, r] of [[446, 72, 14], [462, 62, 16], [480, 72, 13], [463, 78, 15]]) f.circle(x, y, r, { fill: GREYT, c: 'none' }); f.text(463, 74, 'dust', { z: 12 })
  f.line(390, 177, 450, 92, { c: BLUE, w: 2, d: '6 4' }); f.arrow(478, 90, 596, 180, { c: BLUE, w: 2, d: '6 4' }); f.lines(552, 104, ['by way of dust:', '436 years later'], { a: 'start', z: 12.5 })
  f.circle(608, 190, 9, { fill: '#fff', w: 1.5 }); f.text(608, 218, 'us', { z: 12.5 }); f.text(382, 222, 'star', { z: 12.5 })
  f.text(632, 284, 'Not to scale.', { a: 'end', z: 12, c: GREY })
  return f
}

figs.beside = () => {
  const f = new Fig(640, 274), X = v => 30 + (Math.log10(v) + 6) / 7.2 * 262, y = 150
  f.panel(8, 16, 'a', 'How big could a hidden direction be?')
  f.rect(X(3e-5), y - 34, 292 - X(3e-5), 34, { fill: REDT, c: 'none' }); f.rect(30, y - 34, X(3e-5) - 30, 34, { fill: BLUET, c: 'none' }); f.line(X(3e-5), y - 44, X(3e-5), y, { w: 1.6 })
  f.text((30 + X(3e-5)) / 2, y - 12, 'possible', { z: 12 }); f.text((X(3e-5) + 292) / 2 - 4, y - 12, 'ruled out by gravity', { z: 12.5 })
  f.line(30, y, 292, y, { w: 1 }); for (const p of [-6, -4, -2, 0]) { f.line(X(10 ** p), y, X(10 ** p), y + 5, { w: 1 }); f.text(X(10 ** p), y + 19, p ? `10^{${String(p).replace('-', '−')}}` : '1', { z: 12 }) }
  f.text(161, y + 38, 'radius, in metres'); f.text(X(3e-5), y - 52, '30 millionths of a metre', { z: 12.5 })
  f.lead(X(1.5), y - 20, X(.32), y - 74, 'our craft', { z: 12.5, dy: -5 })
  f.panel(346, 16, 'b', 'A stand-in made from one atom')
  const xs = [372, 432, 492, 552, 612], yy = 122
  f.text(492, yy + 42, 'states inside the atom, used as places', { z: 12.5 })
  xs.forEach((x, i) => { f.line(x - 17, yy, x + 17, yy, { w: 2.4 }); f.text(x, yy + 20, String(i + 1), { z: 12, c: GREY }); if (i < 4) { f.path(`M${x + 5} ${yy - 9} C ${x + 18} ${yy - 36} ${x + 42} ${yy - 36} ${x + 53} ${yy - 12}`, { c: RED, w: 1.6 }); f.arrow(x + 51, yy - 16, x + 55, yy - 8, { c: RED, w: 1.6, h: 7 }) } })
  f.circle(432, yy - 9, 7, { fill: BLUET, c: BLUE, w: 1.6 }); f.text(492, 76, 'laser light', { z: 12.5 })
  f.arrow(372, 184, 612, 184, { w: 1.1 }); f.text(492, 203, 'the imitation direction')
  f.lines(492, 234, ['Two real directions and two of these', 'make a space with four.'], { z: 12.5, c: GREY })
  return f
}

figs.teleport = () => {
  const f = new Fig(640, 262)
  f.rect(14, 40, 236, 178, { r: 8, fill: BLUET, c: 'none' }); f.rect(390, 40, 236, 178, { r: 8, fill: REDT, c: 'none' }); f.text(132, 30, 'here'); f.text(508, 30, 'there')
  f.circle(58, 84, 13, { fill: '#fff', c: BLUE, w: 2 }); f.arrow(50, 92, 66, 76, { c: BLUE, w: 2, h: 7 }); f.lines(80, 80, ['1. the original,', 'with its pattern'], { a: 'start', z: 12.5 })
  f.circle(58, 168, 13, { fill: '#fff', w: 1.6 }); f.circle(430, 168, 13, { fill: '#fff', w: 1.6 })
  f.path(Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${(71 + i * 346 / 120).toFixed(1)} ${(168 + 7 * Math.sin(i / 120 * Math.PI * 16)).toFixed(1)}`).join(''), { c: GREY, w: 1.3 }); f.text(320, 196, '2. a linked pair, shared beforehand', { z: 12.5, halo: true })
  box(f, 176, 100, 66, 40, ['3. joint', 'test'], { z: 12.5 }); f.arrow(72, 90, 72, 90.01, { c: 'none' })
  f.arrow(70, 98, 174, 116, { w: 1.1, h: 6 }); f.arrow(70, 160, 174, 130, { w: 1.1, h: 6 })
  f.arrow(242, 114, 398, 114, { c: RED, w: 2 }); f.text(320, 92, '4. an ordinary signal,', { z: 12.5, halo: true }); f.text(320, 107, 'no faster than light', { z: 12.5, halo: true })
  box(f, 400, 96, 74, 38, ['5. adjust'], { z: 12.5 }); f.arrow(432, 154, 436, 136, { w: 1.1, h: 6 }); f.arrow(474, 115, 526, 115, { w: 1.4 })
  f.circle(544, 115, 13, { fill: '#fff', c: BLUE, w: 2 }); f.arrow(536, 123, 552, 107, { c: BLUE, w: 2, h: 7 }); f.lines(544, 146, ['6. the pattern,', 'on new matter'], { z: 12.5 })
  f.text(320, 246, 'The test in step 3 wipes the pattern from the original, so there is never a copy.', { z: 12.5, c: GREY })
  return f
}

figs.swap = () => {
  const f = new Fig(640, 290), A = 4 * .56 / 1.56 ** 2, k = 1.267e3 * 7.58e-5, P = x => A * Math.sin(k * x) ** 2
  f.panel(8, 16, 'a', 'Measured: neutrinos changing type')
  const [X, Y] = f.axes(50, 62, 236, 170, { xr: [0, 75], yr: [0, 1.1], xt: [[0, '0'], [25, '25'], [50, '50'], [75, '75']], yt: [[0, '0'], [.25, '0.25'], [.5, '0.5'], [.75, '0.75'], [1, '1']], xl: 'distance ÷ energy, in km per MeV', yl: 'chance of having changed' })
  f.curve(X, Y, P, 0, 75, { c: BLUE }); f.text(X(16.4), Y(P(16.4)) - 9, 'changed', { z: 12.5, halo: true }); f.text(X(32.7), Y(.71), 'back', { z: 12.5, halo: true }); f.text(X(32.7), Y(.71) + 15, 'again', { z: 12.5, halo: true }); f.arrow(X(32.7), Y(.71) + 22, X(32.7), Y(.06), { c: GREY, w: 1.1, h: 6 })
  f.panel(340, 16, 'b', 'How finely neutrons can be tuned')
  const U = v => 362 + (Math.log10(v) + 15.4) / 5.8 * 262, y = 200
  f.line(362, y, 624, y, { w: 1 }); for (const p of [-15, -14, -13, -12, -11, -10]) { f.line(U(10 ** p), y, U(10 ** p), y + 5, { w: 1 }); f.text(U(10 ** p), y + 19, `10^{−${-p}}`, { z: 12 }) } f.text(493, y + 38, 'energy, in electronvolts')
  f.line(U(2e-15), y, U(2e-15), 98, { c: BLUE, w: 1.6 }); f.dot(U(2e-15), y, BLUE, 5.5); f.lines(U(2e-15) - 14, 74, ['reached with', 'neutrons'], { a: 'start', z: 12.5 })
  f.line(U(5e-13), y, U(5e-13), 142, { c: RED, w: 1.6 }); f.dot(U(5e-13), y, RED, 5.5); f.lines(U(5e-13), 118, ['needed for', 'the door'], { z: 12.5 })
  f.line(U(1.02e-10), y, U(1.02e-10), 98, { c: GREY, w: 1.6 }); f.dot(U(1.02e-10), y, GREY, 5.5); f.lines(U(1.02e-10) + 14, 74, ['1 mm of height,', 'on Earth'], { a: 'end', z: 12.5 })
  f.arrow(U(2e-15) + 4, 170, U(5e-13) - 4, 170, { both: true, w: 1, h: 6, c: GREY }); f.text((U(2e-15) + U(5e-13)) / 2, 163, '250 times', { z: 12 })
  return f
}

figs.oneness = () => {
  const f = new Fig(640, 292), at = (x, y, i, j) => [x + i * 24, y + j * 24]
  f.panel(8, 16, 'a', 'Two ways to move a solid')
  const lat = (x, y, o = {}) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) for (const [a, b] of [[i + 1, j], [i, j + 1]]) if (a < 4 && b < 2) { const g = o.gone && ((i === o.gone[0] && j === o.gone[1]) || (a === o.gone[0] && b === o.gone[1])); f.line(...at(x, y, i, j), ...at(x, y, a, b), { c: g ? RED : o.c ?? GREY, w: 1.6, d: g ? '3 3' : o.d ?? '' }) }
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) f.circle(...at(x, y, i, j), 6, { fill: '#fff', c: o.gone && i === o.gone[0] && j === o.gone[1] ? RED : o.a ?? BLUE, w: 1.5, d: o.gone && i === o.gone[0] && j === o.gone[1] ? '2.5 2' : o.d ?? '' }) }
  f.text(24, 52, 'All in step: no bond stretches', { a: 'start', z: 12.5 }); lat(32, 76, { a: '#a9c3e0', c: HAIR }); lat(56, 76, { a: '#7fa6d1', c: HAIR }); f.arrow(140, 88, 172, 88, { c: BLUE, w: 1.8 }); lat(188, 76)
  f.text(24, 160, 'One at a time: every bond breaks', { a: 'start', z: 12.5 }); lat(32, 184, { gone: [2, 0] }); f.arrow(120, 184, 190, 184, { c: RED, w: 1.8 }); f.circle(204, 184, 6, { fill: '#fff', c: RED, w: 1.5 })
  f.lines(24, 246, ['Laboratories do the first.', 'The door would do the second.'], { a: 'start', z: 12.5, c: GREY })
  f.panel(330, 16, 'b', 'Largest objects sent several ways at once')
  const [X, Y] = f.axes(388, 62, 232, 176, { xr: [1996, 2029], yr: [10, 1e5], ylog: true, xt: [[2000, '2000'], [2010, '2010'], [2020, '2020']], yt: [[10, '10'], [100, '100'], [1000, '1,000'], [1e4, '10,000'], [1e5, '100,000']], xl: 'year published', yl: 'atoms in each object' })
  const D = [[1999, 60, 'carbon ball, 60', 8, 18, 'start'], [2013, 810, '810', -9, -5, 'end'], [2019, 2000, '2,000', -9, -5, 'end'], [2026, 7000, 'sodium, 7,000', 6, -12, 'end']]
  f.poly(D.map(d => [X(d[0]), Y(d[1])]), { c: BLUE, w: 1.4, d: '4 4' }); for (const [t, v, s, dx, dy, a] of D) { f.dot(X(t), Y(v), BLUE, 5.5); f.text(X(t) + dx, Y(v) + dy, s, { a, z: 12.5, halo: true }) }
  return f
}
