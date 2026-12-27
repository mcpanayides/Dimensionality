// A small drawing kit for textbook-style line figures, written out as SVG.
export const INK = '#1b1b1b', BLUE = '#1f5fa8', RED = '#b8402a', GREY = '#6b7077', HAIR = '#d4d6d9',
  BLUET = '#dde8f4', REDT = '#f5dfd9', GREYT = '#efefed', WHITE = '#ffffff'
const n = v => +v.toFixed(2)
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
let uid = 0

// Label markup: *x* italic, _{x} subscript, ^{x} superscript.
function label(s) {
  let out = '', it = false, back = 0
  for (const [, sub, sup, star, ch] of String(s).matchAll(/_\{([^}]*)\}|\^\{([^}]*)\}|(\*)|([^*_^]+|[_^])/g)) {
    const style = it ? ' font-style="italic"' : ''
    if (star) it = !it
    else if (sub !== undefined) { out += `<tspan dy="${3 - back}" font-size="72%"${style}>${esc(sub)}</tspan>`; back = 3 }
    else if (sup !== undefined) { out += `<tspan dy="${-5 - back}" font-size="72%"${style}>${esc(sup)}</tspan>`; back = -5 }
    else { out += `<tspan${back ? ` dy="${-back}"` : ''}${style}>${esc(ch)}</tspan>`; back = 0 }
  }
  return out
}

export class Fig {
  constructor(w, h) { this.w = w; this.h = h; this.o = []; this.id = 'f' + ++uid; this.defs = '' }
  raw(s) { this.o.push(s); return this }
  line(x1, y1, x2, y2, { c = INK, w = 1.2, d = '' } = {}) { return this.raw(`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''} stroke-linecap="round"/>`) }
  poly(p, { c = INK, w = 1.2, d = '', fill = 'none', close = false, op = 1 } = {}) {
    return this.raw(`<path d="M${p.map(q => n(q[0]) + ' ' + n(q[1])).join('L')}${close ? 'Z' : ''}" fill="${fill}"${op < 1 ? ` fill-opacity="${op}"` : ''} stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`)
  }
  path(d, { c = INK, w = 1.2, dash = '', fill = 'none' } = {}) { return this.raw(`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`) }
  circle(x, y, r, { c = INK, w = 1.2, fill = 'none', d = '' } = {}) { return this.raw(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`) }
  ellipse(x, y, a, b, { c = INK, w = 1.2, fill = 'none', d = '' } = {}) { return this.raw(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${fill}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`) }
  dot(x, y, c = INK, r = 4) { return this.raw(`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1.5"/>`) }
  rect(x, y, w, h, { c = INK, sw = 1.2, fill = 'none', r = 0, d = '' } = {}) { return this.raw(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}"${d ? ` stroke-dasharray="${d}"` : ''}/>`) }
  text(x, y, s, { a = 'middle', c = INK, z = 13, b = false, halo = false } = {}) {
    return this.raw(`<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" fill="${c}" font-size="${z}"${b ? ' font-weight="600"' : ''}${halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"' : ''}>${label(s)}</text>`)
  }
  lines(x, y, arr, o = {}) { arr.forEach((s, i) => this.text(x, y + i * (o.lh ?? 16), s, o)); return this }
  arrow(x1, y1, x2, y2, { c = INK, w = 1.4, d = '', both = false, h = 8 } = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L
    const head = (x, y, s) => this.raw(`<path d="M${n(x)} ${n(y)}L${n(x - s * ux * h - uy * h * .38)} ${n(y - s * uy * h + ux * h * .38)}L${n(x - s * ux * h + uy * h * .38)} ${n(y - s * uy * h - ux * h * .38)}Z" fill="${c}"/>`)
    this.line(x1 + (both ? ux * h * .8 : 0), y1 + (both ? uy * h * .8 : 0), x2 - ux * h * .8, y2 - uy * h * .8, { c, w, d })
    head(x2, y2, 1); if (both) head(x1, y1, -1); return this
  }
  // straight leader from a part to its label
  lead(px, py, tx, ty, s, o = {}) { this.line(px, py, tx, ty, { c: GREY, w: .9 }); this.raw(`<circle cx="${n(px)}" cy="${n(py)}" r="2" fill="${GREY}"/>`); return this.text(tx + (o.a === 'start' ? 4 : o.a === 'end' ? -4 : 0), ty + (o.dy ?? 4), s, o) }
  hatch(c = GREY, gap = 6, ang = 45, w = 1) {
    const id = `${this.id}h${this.defs.length}`
    this.defs += `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><line x1="0" y1="0" x2="0" y2="${gap}" stroke="${c}" stroke-width="${w}"/></pattern>`
    return `url(#${id})`
  }
  clip(x, y, w, h) { const id = `${this.id}c${this.defs.length}`; this.defs += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`; this.raw(`<g clip-path="url(#${id})">`); return this }
  end() { return this.raw('</g>') }
  panel(x, y, s, t) { return this.raw(`<text x="${x}" y="${y}" font-size="13" fill="${INK}"><tspan font-weight="700">(${s})</tspan><tspan dx="5">${esc(t)}</tspan></text>`) }
  // Plot area. xt and yt are lists of [value, label]. Returns the two scales.
  axes(x, y, w, h, { xr, yr, xlog, ylog, xt = [], yt = [], xl = '', yl = '', grid = true }) {
    const sc = (r, log, a, b) => v => { const [p, q, t] = log ? [Math.log10(r[0]), Math.log10(r[1]), Math.log10(v)] : [r[0], r[1], v]; return a + (t - p) / (q - p) * (b - a) }
    const X = sc(xr, xlog, x, x + w), Y = sc(yr, ylog, y + h, y)
    for (const [v, s] of yt) { if (grid) this.line(x, Y(v), x + w, Y(v), { c: HAIR, w: .8 }); this.text(x - 7, Y(v) + 4, s, { a: 'end', z: 12 }) }
    for (const [v, s] of xt) { this.line(X(v), y + h, X(v), y + h + 5, { w: 1 }); this.text(X(v), y + h + 19, s, { z: 12 }) }
    this.line(x, y, x, y + h, { w: 1 }); this.line(x, y + h, x + w, y + h, { w: 1 })
    if (xl) this.text(x + w / 2, y + h + 38, xl)
    if (yl) this.text(x - 34, y - 12, yl, { a: 'start' })
    return [X, Y]
  }
  curve(X, Y, fn, a, b, o = {}) { const p = [], N = o.N ?? 240; for (let i = 0; i <= N; i++) { const t = o.log ? a * (b / a) ** (i / N) : a + (b - a) * i / N; p.push([X(t), Y(fn(t))]) } return this.poly(p, { w: 2, ...o }) }
  svg(title) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}" role="img" aria-label="${esc(title).replace(/"/g, '&quot;')}">${this.defs ? `<defs>${this.defs}</defs>` : ''}${this.o.join('')}</svg>` }
}
