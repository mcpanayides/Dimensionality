// Turns paper.md, the figures and ../../REFERENCES.md into ../dimensionality.pdf.
// Run: npm install, then npm run build. Needs Microsoft Edge or Chrome (set BROWSER to its path if it isn't found).
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import katex from 'katex'
import { figs as A } from './figures-a.mjs'
import { figs as B } from './figures-b.mjs'
import { figs as C } from './figures-c.mjs'

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'build'), pdf = join(out, 'paper.pdf'), final = join(here, '..', 'dimensionality.pdf')
const REPO = 'https://github.com/mcpanayides/Dimensionality/blob/main/', figs = { ...A, ...B, ...C }
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const die = m => { throw new Error(m) }

// --- references: keyed by first author and year, for example Sarrazin2012
const refs = {}
{
  const seen = {}, list = readFileSync(join(here, '../../REFERENCES.md'), 'utf8').split('## Data and patents')[0].split('\n').filter(l => l.startsWith('- '))
  const keys = list.map(l => { const m = l.match(/^- (.*?) \((\d{4})\)\. "/); return m[1].split(/, | and others/)[0].normalize('NFC').replace(/ /g, '') + m[2] })
  keys.forEach(k => seen[k] = (seen[k] ?? 0) + 1)
  const at = {}
  list.forEach((l, i) => { const k = keys[i], key = seen[k] > 1 ? k + 'abc'[at[k] = (at[k] ?? -1) + 1] : k; refs[key] = l.slice(2).replace(/ Used in \[note[\s\S]*$/, '') })
}
const cited = []
const cite = k => { refs[k] ?? die('No reference: ' + k); if (!cited.includes(k)) cited.push(k); return cited.indexOf(k) + 1 }
const notes = Object.fromEntries((readFileSync(join(here, '../../README.md'), 'utf8').match(/notes\/\d\d-[\w-]+\.md/g) ?? []).map(p => [+p.slice(6, 8), p]))

// --- first pass: number everything that can be referred to
const src = readFileSync(join(here, 'paper.md'), 'utf8').replace(/\r/g, ''), [front, ...rest] = src.split(/\n(?=:::abstract)/), body = rest.join('\n')
const slug = s => s.toLowerCase().replace(/\{.*?\}/g, '').trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const num = { fig: {}, eq: {}, tab: {}, sec: {} }, toc = []
{
  let s = 0, t = 0
  for (const l of body.split('\n')) {
    let m
    if (m = l.match(/^# (.*)/)) { const plain = /\{\.plain\}/.test(l), title = m[1].replace(/\s*\{.*?\}/g, ''); t = 0; const n = plain ? 'A' : String(++s); num.sec[slug(m[1])] = n; toc.push({ d: 1, n, title, id: slug(m[1]) }) }
    else if (m = l.match(/^## (.*)/)) { const n = `${s}.${++t}`; num.sec[slug(m[1])] = n; toc.push({ d: 2, n, title: m[1].replace(/\s*\{.*?\}/g, ''), id: slug(m[1]) }) }
    if (m = l.match(/^\{\{fig (\w+)\|/)) num.fig[m[1]] = Object.keys(num.fig).length + 1
    if (m = l.match(/^\$\$.*\$\$\s*\{#(\w+)\}/)) num.eq[m[1]] = Object.keys(num.eq).length + 1
    if (m = l.match(/^Table: .*\{#(\w+)\}/)) num.tab[m[1]] = Object.keys(num.tab).length + 1
  }
}

// --- inline text
const BADGE = { E: ['Established', 'be'], T: ['Published theory', 'bt'], O: ['Our estimate', 'bo'], S: ['Speculation', 'bs'] }
function inline(s) {
  const keep = [], hold = h => `\u0001${keep.push(h) - 1}\u0002`
  s = s.replace(/\$([^$]+)\$/g, (_, m) => hold(katex.renderToString(m, { throwOnError: true, output: 'html' })))
    .replace(/\{([ETOS])\}/g, (_, k) => hold(`<span class="badge ${BADGE[k][1]}">${BADGE[k][0]}</span>`)).replace(/A\* /g, () => hold('A*') + ' ')
    .replace(/\{note:(\d+)\}/g, (_, k) => hold(`<a href="${REPO}${notes[k] ?? die('No note ' + k)}">note\u00a0${k}</a>`))
    .replace(/\{(fig|eq|tab|sec):([\w-]+)\}/g, (_, k, id) => hold(`<a href="#${k}-${id}">${num[k][id] ?? die(`No ${k} ${id}`)}</a>`))
    .replace(/\[@([^\]]+)\]/g, (_, l) => hold('[' + l.split(/;\s*@/).map(k => { const n = cite(k); return `<a href="#ref-${n}">${n}</a>` }).join(', ') + ']'))
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, (_, t, u) => hold(`<a href="${u}">${esc(t)}</a>`))
  return esc(s)
    .replace(/(\d(?:\.\d+)?)e(-?\d+)\b/g, (_, a, b) => `${a}\u00a0×\u00a010<sup>${b.replace('-', '−')}</sup>`)
    .replace(/10\^\{?(-?\d+)\}?/g, (_, b) => `10<sup>${b.replace('-', '−')}</sup>`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/(^|[\s(“"])'/g, '$1‘').replace(/'/g, '’').replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”').replace(/(\d) (metres|joules|million|billion|km|GW|kilowatts|tonnes|°C)\b/g, '$1\u00a0$2')
    .replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i])
}

// --- blocks
function blocks(text) {
  const o = [], L = text.split('\n'); let i = 0, cap = null
  while (i < L.length) {
    const l = L[i]; let m
    if (!l.trim()) { i++; continue }
    if (m = l.match(/^:::(\w+) ?(.*)/)) { const a = []; i++; while (L[i] !== ':::') a.push(L[i++]); i++; o.push(`<aside class="box ${m[1]}">${m[2] ? `<h4>${inline(m[2])}</h4>` : ''}${blocks(a.join('\n'))}</aside>`); continue }
    if (m = l.match(/^(#{1,3}) (.*)/)) {
      const d = m[1].length, id = slug(m[2]), n = d < 3 ? num.sec[id] : null, badge = m[2].match(/\{([ETOS])\}/)
      o.push(`<h${d + 1} id="sec-${id}">${n ? `<span class="n">${n === 'A' ? 'Appendix' : n}</span>` : ''}<span class="t">${inline(m[2].replace(/\s*\{.*?\}/g, ''))}</span>${badge ? inline(badge[0]) : ''}</h${d + 1}>`); i++; continue
    }
    if (m = l.match(/^\{\{fig (\w+)\|(.*)\}\}$/)) {
      const c = inline(m[2]), svg = (figs[m[1]] ?? die('No figure ' + m[1]))().svg(c.replace(/<[^>]*>/g, ''))
      o.push(`<figure id="fig-${m[1]}">${svg}<figcaption><b>Figure ${num.fig[m[1]]}.</b> ${c}</figcaption></figure>`); i++; continue
    }
    if (m = l.match(/^\$\$(.*)\$\$\s*(?:\{#(\w+)\})?$/)) { o.push(`<div class="eq"${m[2] ? ` id="eq-${m[2]}"` : ''}><span></span>${katex.renderToString(m[1], { displayMode: true, throwOnError: true, output: 'html' })}<span class="no">${m[2] ? `(${num.eq[m[2]]})` : ''}</span></div>`); i++; continue }
    if (m = l.match(/^Table: (.*?)\s*\{#(\w+)\}/)) { cap = m; i++; continue }
    if (l.startsWith('|')) {
      const r = []; while (L[i]?.startsWith('|')) r.push(L[i++].slice(1, -1).split('|').map(c => inline(c.trim())))
      o.push(`<table${cap ? ` id="tab-${cap[2]}"` : ''}>${cap ? `<caption><b>Table ${num.tab[cap[2]]}.</b> ${inline(cap[1])}</caption>` : ''}<thead><tr>${r[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${r.slice(2).map(q => `<tr>${q.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`); cap = null; continue
    }
    if (l.startsWith('- ')) { const a = []; while (L[i]?.startsWith('- ')) a.push(`<li>${inline(L[i++].slice(2))}</li>`); o.push(`<ul>${a.join('')}</ul>`); continue }
    const a = []; while (i < L.length && L[i].trim() && !/^(:::|#|\$\$|\||- |\{\{)/.test(L[i])) a.push(L[i++]); o.push(`<p>${inline(a.join(' '))}</p>`)
  }
  return o.join('\n')
}

const F = front.split('\n').filter(Boolean), main = blocks(body.replace(/^:::abstract\n[\s\S]*?\n:::\n/, '')), abstract = blocks(body.match(/^:::abstract\n([\s\S]*?)\n:::/)[1])
const cut = main.indexOf('<h2 id="sec-values-used-plain"') < 0 ? main.search(/<h2 id="sec-values-used/) : main.indexOf('<h2 id="sec-values-used-plain"')
const refList = cited.map((k, i) => `<li id="ref-${i + 1}">${inline(refs[k].replace(/\[doi:([^\]]+)\]/g, '[doi:$1]'))}</li>`).join('\n')
const css = readFileSync(join(here, 'paper.css'), 'utf8'), mod = p => pathToFileURL(join(here, 'node_modules', p)).href
const page = nums => `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>${F[0].slice(2)}</title><meta name="author" content="${F[2]}">
<link rel="stylesheet" href="${mod('katex/dist/katex.min.css')}">${['400', '400-italic', '600', '700', '700-italic'].map(w => `<link rel="stylesheet" href="${mod(`@fontsource/stix-two-text/${w}.css`)}">`).join('')}
<style>${css}</style></head><body>
<header><h1>${inline(F[0].slice(2))}</h1><p class="sub">${inline(F[1].slice(3))}</p><p class="by">${inline(F[2])}</p><p class="date">${inline(F[3])}</p></header>
<section class="abstract"><h4>Abstract</h4>${abstract}</section>
<nav><h4>Contents</h4>${toc.concat({ d: 1, n: '', title: 'References', id: 'references' }).map(t => `<a class="d${t.d}" href="#sec-${t.id}"><span class="n">${t.n}</span><span>${inline(t.title)}</span><i></i><span>${nums[t.id] ?? ''}</span></a>`).join('')}</nav>
<main>${main.slice(0, cut)}${main.slice(cut)}
<h2 id="sec-references"><span class="t">References</span></h2><ol class="refs">${refList}</ol></main></body></html>`

const browser = [process.env.BROWSER, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p)) ?? die('No browser found. Set BROWSER.')
mkdirSync(out, { recursive: true })
const html = join(out, 'paper.html')
const print = nums => { rmSync(pdf, { force: true }); writeFileSync(html, page(nums)); execFileSync(browser, ['--headless=new', '--disable-gpu', `--user-data-dir=${join(out, 'profile')}`, '--no-pdf-header-footer', '--generate-pdf-document-outline', '--virtual-time-budget=8000', `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: 'ignore', timeout: 60000 }); existsSync(pdf) || die('The browser made no PDF.') }
print({})
try { // second pass: read the page numbers back for the contents list
  const pages = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8', maxBuffer: 1e8 }).split('\f'), nums = {}
  const flat = pages.map(p => p.replace(/[’]/g, "'").replace(/\s+/g, ' '))
  for (const t of toc.concat({ n: '', title: 'References', id: 'references' })) { const want = `${t.n === 'A' ? 'Appendix' : t.n} ${t.title}`.trim(); for (let i = flat.length - 1; i > 0; i--) if (flat[i].includes(want)) { nums[t.id] = i + 1; if (t.id !== 'references') break; } }
  if (!flat[1]?.includes('1 How to read this paper')) die('The contents list no longer fits on page 1, so its page numbers would be wrong.')
  if (Object.keys(nums).length) print(nums)
  console.log('pages', pages.length - 1, 'contents entries with a page number', Object.keys(nums).length, 'of', toc.length + 1)
} catch (e) { console.error('Contents list left without page numbers:', e.message.split('\n')[0]); process.exitCode = 1 }
rmSync(join(out, 'profile'), { recursive: true, force: true })
try { copyFileSync(pdf, final) } catch (e) { console.error(`Could not replace ${final} (${e.code}). Is it open in another program? The new version is ${pdf}`); process.exitCode = 1 }
console.log('figures', Object.keys(num.fig).length, '| unused figures', Object.keys(figs).filter(k => !num.fig[k]).join(' ') || 'none', '| equations', Object.keys(num.eq).length, '| tables', Object.keys(num.tab).length, '| references', cited.length, 'of', Object.keys(refs).length)
