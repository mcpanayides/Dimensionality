// Figures for Parts I and II. Curves are calculated, not sketched.
import { Fig, INK, BLUE, RED, GREY, HAIR, BLUET, REDT, GREYT } from './draw.mjs'
const c = 2.99792458e8, G = 6.6743e-11
export const figs = {}

figs.sweep = () => {
  const f = new Fig(640, 200), V = [[46, 0], [0, -46], [20, -15], [27, 23]], names = ['Point', 'Line', 'Square', 'Cube', 'Tesseract']
  for (let d = 0; d <= 4; d++) {
    const N = 2 ** d, P = [...Array(N)].map((_, i) => V.slice(0, d).reduce((p, v, k) => i >> k & 1 ? [p[0] + v[0], p[1] + v[1]] : p, [0, 0]))
    const mx = P.map(p => p[0]), my = P.map(p => p[1]), cx = 64 + 128 * d - (Math.min(...mx) + Math.max(...mx)) / 2, cy = 78 - (Math.min(...my) + Math.max(...my)) / 2
    const at = i => [P[i][0] + cx, P[i][1] + cy]
    for (const last of [0, 1]) for (let i = 0; i < N; i++) for (let k = 0; k < d; k++) if (!(i >> k & 1) && (k === d - 1) == last)
      f.line(...at(i), ...at(i | 1 << k), last ? { c: BLUE, w: 1.8 } : { w: 1.3 })
    for (let i = 0; i < N; i++) f.raw(`<circle cx="${at(i)[0]}" cy="${at(i)[1]}" r="3" fill="${INK}"/>`)
    f.text(64 + 128 * d, 148, names[d], { b: true }); f.text(64 + 128 * d, 166, `${d} dimension${d === 1 ? '' : 's'}`, { c: GREY, z: 12 })
    f.text(64 + 128 * d, 183, `${N} corner${N > 1 ? 's' : ''}, ${d * N / 2} edge${d === 1 ? '' : 's'}`, { c: GREY, z: 12 })
    if (d < 4) f.arrow(116 + 128 * d, 78, 138 + 128 * d - (d === 3 ? 6 : 0), 78, { c: GREY, w: 1.1, h: 6 })
  }
  return f
}

figs.slice = () => {
  const f = new Fig(640, 270), R = 78, w = 44, x = 150, y = 160, r = Math.sqrt(R * R - w * w)
  f.panel(8, 16, 'a', 'Seen from the side, with one direction hidden')
  f.circle(x, y - w, R, { fill: BLUET, c: BLUE, w: 1.6 })
  f.line(20, y, 280, y, { w: 1.6 }); f.line(x - r, y, x + r, y, { c: RED, w: 4 })
  f.line(x, y - w, x, y, { d: '4 3' }); f.line(x, y - w, x + r, y); f.poly([[x, y - 8], [x + 8, y - 8], [x + 8, y]], { w: .9 })
  f.dot(x, y - w, INK, 3.5)
  f.text(x - 10, y - w / 2 + 4, '*w*', { a: 'end' }); f.text(x + 44, y - w / 2 - 6, '*R*'); f.text(x + r / 2, y + 17, '*r*', { c: INK })
  f.text(20, y + 18, 'our space', { a: 'start', c: GREY }); f.arrow(300, y, 300, y - 70); f.text(300, y - 78, '*w*')
  f.lines(150, 222, ['We see only the red slice.', 'Its size follows *r*² = *R*² − *w*².'], { c: GREY, z: 12.5 })
  f.panel(352, 16, 'b', 'What we would see as it crosses')
  const [X, Y] = f.axes(390, 100, 230, 110, { xr: [-1.25, 1.25], yr: [0, 1.1], xt: [[-1, '−1'], [0, '0'], [1, '1']], yt: [[0, '0'], [.5, '0.5'], [1, '1']], xl: 'position of the centre, *w* / *R*', yl: '*r* / *R*' })
  f.curve(X, Y, t => Math.sqrt(Math.max(0, 1 - t * t)), -1, 1, { c: RED }); f.line(X(-1.25), Y(0), X(-1), Y(0), { c: RED, w: 2 }); f.line(X(1), Y(0), X(1.25), Y(0), { c: RED, w: 2 })
  for (const t of [-.98, -.6, 0, .6, .98]) { const q = 24 * Math.sqrt(1 - t * t); f.circle(X(t), 56, q, { fill: REDT, c: RED }); f.ellipse(X(t), 56, q, q * .3, { c: RED, w: .7 }) }
  return f
}

figs.spacetime = () => {
  const f = new Fig(640, 310), x = 150, y = 165, L = 118, v = .42
  f.panel(8, 16, 'a', 'A spacetime diagram')
  f.poly([[x, y], [x - L, y - L], [x + L, y - L]], { fill: BLUET, c: 'none', close: true }).poly([[x, y], [x - L, y + L], [x + L, y + L]], { fill: GREYT, c: 'none', close: true })
  f.line(x - L, y - L, x + L, y + L, { d: '5 4', c: GREY }); f.line(x - L, y + L, x + L, y - L, { d: '5 4', c: GREY })
  f.arrow(x, y + L, x, y - L - 6); f.arrow(x - L - 6, y, x + L + 14, y); f.text(x - 9, y - L + 2, '*ct*', { a: 'end' }); f.text(x + L + 20, y + 4, '*x*', { a: 'start' })
  f.arrow(x - v * L * .8, y + L * .8, x + v * L, y - L, { c: RED }); f.arrow(x - L, y + v * L, x + L + 6, y - v * (L + 6), { c: RED })
  f.text(x + v * L + 8, y - L + 2, '*ct*′', { a: 'start' }); f.text(x + L + 12, y - v * L - 4, '*x*′', { a: 'start' })
  f.dot(x + 92, y - 20, INK, 4.5); f.text(x + 92, y + 18, 'event', { z: 12.5 })
  f.text(x - 40, y - 82, 'future', { c: GREY }); f.text(x + 34, y + 92, 'past', { c: GREY }); f.text(x - 112, y - 12, 'elsewhere', { c: GREY, a: 'start', z: 12 })
  f.panel(340, 16, 'b', 'How fast a moving clock runs')
  const [X, Y] = f.axes(385, 62, 225, 190, { xr: [0, 1], yr: [0, 1.05], xt: [[0, '0'], [.25, '25%'], [.5, '50%'], [.75, '75%'], [1, '100%']], yt: [[0, '0'], [.25, '0.25'], [.5, '0.5'], [.75, '0.75'], [1, '1']], xl: 'speed, as a share of light speed', yl: 'clock rate' })
  f.curve(X, Y, t => Math.sqrt(1 - t * t), 0, 1, { c: BLUE })
  for (const [s, l] of [[.866, '87%: half speed'], [.99, '99%: one seventh']]) { f.dot(X(s), Y(Math.sqrt(1 - s * s)), BLUE, 5); f.text(X(s) - 11, Y(Math.sqrt(1 - s * s)) + (s > .9 ? 6 : 14), l, { a: 'end', z: 12, halo: true }) }
  return f
}

figs.portal = () => {
  const f = new Fig(640, 300), cx = 158, cy = 162, b = 26, tilt = .3, zs = 34
  f.panel(8, 16, 'a', 'The simplest wormhole, drawn as a surface')
  const Lm = 116, pt = (l, p) => { const r = Math.hypot(b, l); return [cx + r * Math.cos(p), cy - zs * Math.asinh(l / b) + r * tilt * Math.sin(p)] }
  const range = (a, z, m) => [...Array(m + 1)].map((_, i) => a + (z - a) * i / m)
  for (let k = 0; k < 24; k++) { const p = k * Math.PI / 12; f.poly(range(0, -Lm, 30).map(l => pt(l, p)), { c: Math.sin(p) >= 0 ? '#9db4cf' : '#cfd9e6', w: .8 }) }
  for (const l of [-116, -92, -70, -50, -32, -16]) f.poly(range(0, 2 * Math.PI, 60).map(p => pt(l, p)), { c: '#9db4cf', w: .8 })
  for (const l of [116, 92, 70, 50, 32, 16]) f.poly(range(0, 2 * Math.PI, 60).map(p => pt(l, p)), { c: BLUE, w: .8, close: true, fill: l === 116 ? '#ffffff' : 'none' })
  for (let k = 0; k < 24; k++) f.poly(range(0, Lm, 30).map(l => pt(l, k * Math.PI / 12)), { c: BLUE, w: .8 })
  f.poly(range(0, 2 * Math.PI, 60).map(p => pt(0, p)), { c: RED, w: 2.2, close: true })
  f.text(cx, 40, 'one place', { c: GREY }); f.text(cx, 293, 'another place', { c: GREY }); f.lead(cx + b, cy, 236, cy, 'throat, radius *b*', { a: 'start' })
  f.panel(372, 16, 'b', 'Making its two ends disagree')
  const Y = t => 258 - t * 20.5, ax = 430, bx = t => ax + 84 + 96 * (1 - Math.abs(t - 5) / 5) * 1.0
  f.arrow(394, 262, 394, 42); f.text(394, 36, 'years at home', { z: 12, a: 'start' })
  f.line(ax, Y(0), ax, Y(10.2), { c: BLUE, w: 2.4 }); f.poly([[bx(0), Y(0)], [bx(5), Y(5)], [bx(10), Y(10)]], { c: RED, w: 2.4 })
  for (const t of [0, 5, 10]) f.text(388, Y(t) + 4, t, { a: 'end', z: 12 })
  f.arrow(bx(10), Y(10), ax + 3, Y(1.41), { d: '4 4', w: 1.3 })
  f.dot(ax, Y(1.41), BLUE, 5); f.dot(bx(10), Y(10), RED, 5)
  f.text(ax, 280, 'end A', {}); f.text(bx(0), 280, 'end B')
  f.text(ax + 9, Y(1.41) + 14, 'A reads 1.4', { a: 'start', z: 12 }); f.text(bx(10) + 10, Y(10) + 3, 'B reads 1.4', { a: 'start', z: 12 })
  f.lines(bx(5) - 34, Y(5) - 10, ['out and back', 'at 99% of', 'light speed'], { a: 'end', z: 12, c: GREY, lh: 14 })
  return f
}

figs.bending = () => {
  const f = new Fig(640, 292), cx = 330, cy = 140, s = 24
  f.clip(6, 6, 628, 264)
  for (const sgn of [1, -1]) for (const b of [.9, 1.7, 2.4, 2.75, 3.3, 4.1, 5.1]) {
    // u'' = -u + 1.5 u², in units of the horizon radius, starting far to the left
    let r0 = 14, ph = Math.asin(b / r0), u = 1 / r0, du = Math.sqrt(1 / b ** 2 - u * u + u ** 3), p = [], h = .002
    const F = q => -q + 1.5 * q * q, hit = b < Math.sqrt(27) / 2
    for (let i = 0; i < 9000 && u > 1 / 14.5 && u < 1; i++) {
      p.push([cx - s * Math.cos(ph) / u, cy - sgn * s * Math.sin(ph) / u])
      const k1 = du, l1 = F(u), k2 = du + h / 2 * l1, l2 = F(u + h / 2 * k1), k3 = du + h / 2 * l2, l3 = F(u + h / 2 * k2), k4 = du + h * l3, l4 = F(u + h * k3)
      u += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); du += h / 6 * (l1 + 2 * l2 + 2 * l3 + l4); ph += h
    }
    f.poly(p.filter((_, i) => i % 8 === 0 || i === p.length - 1), { c: hit ? RED : BLUE, w: 1.5 })
  }
  f.end(); f.circle(cx, cy, 1.5 * s, { d: '3 3', c: GREY }); f.circle(cx, cy, s, { fill: INK })
  f.line(20, 284, 44, 284, { c: RED, w: 2.4 }); f.text(50, 288, 'light that falls in', { a: 'start', z: 12.5 })
  f.line(190, 284, 214, 284, { c: BLUE, w: 2.4 }); f.text(220, 288, 'light that is bent but escapes', { a: 'start', z: 12.5 })
  f.line(430, 284, 454, 284, { c: GREY, d: '3 3', w: 1.4 }); f.text(460, 288, 'where light can orbit', { a: 'start', z: 12.5 })
  return f
}

figs.higgs = () => {
  const f = new Fig(640, 290)
  f.panel(8, 16, 'a', 'Energy of empty space')
  const [X, Y] = f.axes(48, 62, 250, 170, { xr: [-1.45, 1.45], yr: [0, 1.25], xt: [[-1, '−*v*'], [0, '0'], [1, '*v*']], yt: [], xl: 'strength of the Higgs field', yl: 'energy density' })
  f.clip(48, 62, 250, 172); f.curve(X, Y, t => (t * t - 1) ** 2, -1.45, 1.45, { c: BLUE }); f.end()
  f.arrow(X(.52), Y(0) - 1, X(.52), Y(1), { both: true, w: 1.1, h: 7 }); f.line(X(0), Y(1), X(.6), Y(1), { d: '3 3', c: GREY, w: 1 })
  f.circle(X(0), Y(1) - 7, 6, { fill: REDT, c: RED }); f.circle(X(-1), Y(0) - 7, 6, { fill: BLUET, c: BLUE })
  f.text(X(0), Y(1) - 20, 'massless layer', { z: 12.5 }); f.text(X(.56), Y(.55), '*ρ*', { a: 'start', halo: true }); f.lines(X(-.98), Y(.68), ['ordinary', 'space'], { z: 12, lh: 14 })
  f.panel(340, 16, 'b', 'The thinnest possible massless skin')
  const [U, W] = f.axes(385, 62, 230, 170, { xr: [-9, 9], yr: [0, 1.15], xt: [[-8, '−8'], [-4, '−4'], [0, '0'], [4, '4'], [8, '8']], yt: [[0, '0'], [.5, '0.5'], [1, '1']], xl: 'distance through the skin, in 1.6 × 10^{−18} m', yl: 'field strength / *v*' })
  f.poly([[U(-9), W(0)], ...[...Array(181)].map((_, i) => { const t = -9 + i / 10; return [U(t), W(Math.abs(Math.tanh(t / 2)))] }), [U(9), W(0)]], { fill: BLUET, c: 'none', close: true })
  f.curve(U, W, t => Math.abs(Math.tanh(t / 2)), -9, 9, { c: BLUE, N: 360 })
  f.lead(U(0), W(.06), U(3.2), W(.3), 'field off here', { a: 'start', z: 12.5 })
  return f
}

figs.bubble = () => {
  const f = new Fig(640, 290), x = 150, y = 152
  f.panel(8, 16, 'a', 'A cut through the bubble')
  const hatch = f.hatch(RED, 5, 45, 1.2)
  f.circle(x, y, 92, { fill: '#fff', c: RED }); f.circle(x, y, 92, { fill: hatch, c: RED }); f.circle(x, y, 76, { fill: '#fff', c: RED })
  f.circle(x, y - 26, 8); f.line(x, y - 18, x, y + 10); f.line(x - 14, y - 8, x + 14, y - 8); f.line(x, y + 10, x - 10, y + 32); f.line(x, y + 10, x + 10, y + 32)
  f.text(x, y + 54, 'ordinary space', { z: 12, c: GREY })
  f.lead(x + 62, y - 58, 244, 70, 'massless layer', { a: 'start', z: 12.5 }); f.text(248, 90, 'about 1 mm', { a: 'start', z: 12, c: GREY })
  f.arrow(x + 0, y, x - 76, y, { w: 1, h: 6 }); f.text(x - 44, y - 6, '*R* = 2 m', { z: 12, halo: true }); f.text(x, 268, 'flat, ordinary space far away', { z: 12, c: GREY })
  f.panel(352, 16, 'b', 'How fast clocks run, inside and out')
  const [X, Y] = f.axes(395, 62, 225, 170, { xr: [0, 12], yr: [0, 1.05], xt: [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12']], yt: [[0, '0'], [.25, '0.25'], [.5, '0.5'], [.75, '0.75'], [1, '1']], xl: 'distance from the centre, in metres', yl: 'clock rate' })
  const k = r => r < 2 ? .5 : Math.sqrt(1 - 1.5 / r)
  f.raw(`<rect x="${X(0)}" y="${Y(1.05)}" width="${X(2) - X(0)}" height="${Y(0) - Y(1.05)}" fill="${REDT}" fill-opacity=".6"/>`)
  f.curve(X, Y, k, 0, 12, { c: BLUE, N: 480 }); f.line(X(2), Y(0), X(2), Y(1.05), { c: RED, w: 1.6 })
  f.text(X(1), Y(.58), 'inside', { z: 12 }); f.text(X(7), Y(.74), 'outside', { z: 12 })
  return f
}

figs.cost = () => {
  const f = new Fig(640, 320), ship = s => 1e5 * c * c * (s - 1), bub = s => 2 * c ** 4 / 2 / G * (1 - 1 / s / s)
  const [X, Y] = f.axes(80, 40, 420, 225, { xr: [1, 8], yr: [1e18, 1e46], ylog: true, xt: [1, 2, 3, 4, 5, 6, 7, 8].map(v => [v, v + '×']), yt: [[1e18, '10^{18}'], [1e25, '10^{25}'], [1e32, '10^{32}'], [1e39, '10^{39}'], [1e46, '10^{46}']], xl: 'how many times slower the traveller’s clock runs', yl: 'energy, in joules' })
  f.raw(`<rect x="${X(5)}" y="40" width="${X(8) - X(5)}" height="${Y(1e35) - 40}" fill="${GREYT}"/>`)
  f.line(80, Y(1e46), 500, Y(1e46), { c: HAIR, w: .8 })
  f.curve(X, Y, bub, 1.0005, 8, { c: RED, log: true, N: 600 }); f.curve(X, Y, ship, 1.0005, 8, { c: BLUE, log: true, N: 600 })
  f.line(X(5), 40, X(5), Y(1e35), { d: '6 4', c: GREY, w: 1.4 }); f.lines(X(5) + 8, Y(1e41), ['past 5×, no known matter', 'could hold the shell up'], { a: 'start', z: 12 })
  f.lines(508, Y(bub(8)) - 2, ['bubble, 2 m', 'in radius'], { a: 'start' }); f.lines(508, Y(ship(8)) - 2, ['ship, 100', 'tonnes'], { a: 'start' })
  for (const [s, l] of [[2.029, '87%'], [2.294, '90%'], [7.089, '99%']]) { f.dot(X(s), Y(ship(s)), BLUE, 4.5); if (s !== 2.029) f.text(X(s), Y(ship(s)) + 20, (s < 3 ? '87% and ' : '') + l + ' of light speed', { z: 12 }) }
  f.arrow(X(3.4), Y(ship(3.4)) - 6, X(3.4), Y(bub(3.4)) + 6, { both: true, c: GREY, w: 1.1 }); f.text(X(3.4) + 9, Y(3e31), 'over 10^{21} times', { a: 'start', halo: true })
  return f
}

figs.solar = () => {
  const f = new Fig(640, 280), x = 150, y = 150, s = 21
  f.panel(8, 16, 'a', 'Where the bubble was put, to scale')
  f.raw(`<circle cx="${x}" cy="${y}" r="${2.75 * s}" fill="none" stroke="${GREYT}" stroke-width="${1.1 * s}"/>`)
  for (const [r, l, a] of [[1, 'Earth', 35], [1.52, 'Mars', 150], [5.2, 'Jupiter', 60]]) { f.circle(x, y, r * s, { c: GREY, w: 1 }); f.dot(x + r * s * Math.cos(a * Math.PI / 180), y - r * s * Math.sin(a * Math.PI / 180), BLUE, 4) }
  f.circle(x, y, 3.1 * s, { c: RED, w: 1.8 }); f.dot(x + 3.1 * s, y, RED, 5.5); f.circle(x, y, 5, { fill: INK })
  f.lead(x + s * .82, y - s * .57, 262, 74, 'Earth', { a: 'start', z: 12.5 }); f.text(x - 34, y - 30, 'Mars', { a: 'end', z: 12.5, halo: true }); f.text(x + 5.2 * s * .5 + 10, y - 5.2 * s * .866 - 2, 'Jupiter', { a: 'start', z: 12.5 })
  f.lead(x + 3.1 * s, y, 262, y, 'bubble', { a: 'start', z: 12.5 }); f.lead(x + 2.5 * s * .78, y + 2.6 * s * .63, 262, 224, 'asteroids', { a: 'start', z: 12.5 })
  f.panel(352, 16, 'b', 'What a stretched orbit does to sunlight')
  const [X, Y] = f.axes(395, 62, 225, 160, { xr: [0, .3], yr: [1, 3.6], xt: [[0, '0'], [.1, '0.1'], [.2, '0.2'], [.3, '0.3']], yt: [[1, '1'], [2, '2'], [3, '3']], xl: 'stretch of Earth’s orbit, *e*', yl: 'strongest ÷ weakest sunlight' })
  const q = e => ((1 + e) / (1 - e)) ** 2
  f.curve(X, Y, q, 0, .3, { c: BLUE }); f.dot(X(.0167), Y(q(.0167)), BLUE, 5); f.dot(X(.2), Y(q(.2)), RED, 5)
  f.lead(X(.0167), Y(q(.0167)) - 5, X(.03), Y(1.85), 'today, 1.07', { a: 'start', z: 12.5 }); f.text(X(.2) - 10, Y(q(.2)) - 6, 'with the bubble, 2.25', { a: 'end', z: 12.5, halo: true })
  return f
}
