/**
 * サイト用イラスト(public/images/illust/*.svg)を書き出す。
 *   node scripts/illustrations.mjs
 * 輪郭線を使わない平面的な画風。人物は関節の座標から組み立て、色と描き方を全イラストで共通化している。
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const OUT = fileURLToPath(new URL('../public/images/illust/', import.meta.url))

const C = {
  ink: '#1F1F1F', white: '#FFFFFF', paper: '#F5F5F5', gray: '#C9CDD2',
  green: '#0B8A68', yellow: '#FFCB2B', coral: '#F4573D', sky: '#25B4E3', navy: '#2D468F',
  violet: '#B57AE0', pink: '#FF9FC6', brown: '#8A4322', mint: '#A5E0C9', cream: '#FFE9B8', ice: '#CDEBFA', orange: '#F5942E',
}
const SKIN = { a: '#FFC9B8', b: '#F3A683', c: '#B06A48' }
const HAIR = { black: '#262329', brown: '#7A3E22', gold: '#D9982B', red: '#B5472A' }

const n = (v) => Math.round(v * 10) / 10
/** 色を暗くする(しわ・影の線に使う) */
const dark = (hex, k = 0.8) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')

// ---- 基本の図形 -------------------------------------------------------
const g = (x, y, body, { s = 1, rot = 0, flip = false } = {}) =>
  `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${n(rot)})` : ''}${s !== 1 || flip ? ` scale(${flip ? -s : s} ${s})` : ''}">${body}</g>`
const p = (d, fill) => `<path d="${d}" fill="${fill}"/>`
const ln = (d, color, w = 4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const r = (x, y, w, h, fill, rx = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${fill}"/>`
const c = (x, y, q, fill) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(q)}" fill="${fill}"/>`
const el = (x, y, rx, ry, fill) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" fill="${fill}"/>`

/** 先に向かって太さが変わる手足。pts = [x, y, 半径] の並び */
function limb(pts, color) {
  let s = ''
  pts.forEach(([x, y, q], i) => {
    s += c(x, y, q, color)
    if (!i) return
    const [a, b, k] = pts[i - 1]
    const len = Math.hypot(x - a, y - b) || 1
    const ux = -(y - b) / len
    const uy = (x - a) / len
    s += p(`M${n(a + ux * k)} ${n(b + uy * k)}L${n(x + ux * q)} ${n(y + uy * q)}L${n(x - ux * q)} ${n(y - uy * q)}L${n(a - ux * k)} ${n(b - uy * k)}Z`, color)
  })
  return s
}

// ---- 手 ---------------------------------------------------------------
/** 原点が手首、上が指先。thumb は親指の側(-1 左 / 1 右) */
function hand(type, skin, thumb = 1) {
  const s = skin
  const d = dark(skin, 0.82)
  const palm = limb([[0, 0, 9], [0, -13, 12]], s)
  const body = {
    open: palm + limb([[-8, -18, 4.6], [-13, -38, 3.8]], s) + limb([[-2, -20, 4.8], [-4, -44, 3.9]], s) + limb([[4, -20, 4.8], [5, -43, 3.9]], s) +
      limb([[9, -17, 4.4], [13, -35, 3.6]], s) + limb([[8, -8, 5.5], [22, -20, 4]], s),
    fist: limb([[0, 0, 9], [0, -12, 13]], s) + limb([[8, -8, 5], [2, -17, 4.6]], s) + ln('M-9 -13V-19M-3 -15V-21', d, 2),
    point: limb([[0, 0, 9], [0, -11, 12]], s) + limb([[-6, -16, 5], [-6, -42, 4]], s) + limb([[9, -8, 5], [15, -20, 4]], s) + ln('M1 -17V-12M6 -15V-10', d, 2),
    thumb: limb([[0, 0, 9], [0, -11, 13]], s) + limb([[9, -12, 5.5], [20, -28, 4.6]], s) + ln('M-9 -12H-2M-8 -6H-2', d, 2),
  }[type]
  return thumb === 1 ? body : g(0, 0, body, { flip: true })
}

/** 腕の向きに合わせて手を付ける */
const handAt = (from, to, type, skin, { rot = 0, thumb = 1, s = 1 } = {}) =>
  g(to[0], to[1], hand(type, skin, thumb), { s, rot: (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI + 90 + rot })

// ---- 頭 ---------------------------------------------------------------
const HAIR_BACK = {
  bob: 'M-37 -8C-46 -44 -24 -60 2 -59C32 -59 46 -42 38 -8L44 30C32 42 24 38 18 34L-18 34C-26 38 -34 42 -44 30Z',
  long: 'M-37 -8C-46 -46 -24 -60 2 -59C32 -59 48 -42 40 -8C40 28 58 46 50 84C36 94 20 90 12 80L-12 80C-22 90 -38 94 -52 84C-58 46 -38 28 -37 -8Z',
  tail: 'M8 -50C40 -64 70 -44 64 -8C62 14 74 24 82 26C60 40 40 24 42 0C43 -18 34 -28 14 -30Z',
}
const HAIR_FRONT = {
  short: 'M-35 4C-46 -38 -28 -62 2 -60C16 -68 44 -48 35 4C31 -4 31 -14 27 -23C10 -15 -8 -18 -20 -29C-28 -18 -30 -8 -35 4Z',
  side: 'M-34 6C-46 -32 -34 -54 -10 -57C18 -70 50 -44 34 6C31 -6 30 -16 25 -25C6 -20 -8 -26 -17 -35C-22 -20 -31 -12 -34 6Z',
  bob: 'M-35 8C-44 -34 -24 -57 2 -57C32 -57 44 -32 35 8C32 -10 26 -20 12 -30C2 -18 -22 -14 -30 -10C-33 -4 -34 0 -35 8Z',
  long: 'M-35 8C-44 -34 -24 -57 2 -57C32 -57 44 -32 35 8C32 -14 20 -26 2 -36C-16 -28 -30 -14 -35 8Z',
  tail: 'M-35 4C-42 -38 -22 -58 0 -58C26 -58 42 -38 35 4C28 -18 16 -30 0 -32C-16 -30 -28 -18 -35 4Z',
}
HAIR_FRONT.bun = HAIR_FRONT.tail
const CURLS = [[-33, -14, 14], [-32, -34, 16], [-15, -50, 17], [9, -54, 18], [29, -40, 16], [35, -16, 13]]

function head({ skin, hair = 'short', hairColor = HAIR.black, look = 0, glasses, beard, mouth = 'open', cap, tilt = 0 }) {
  const d = look * 10
  const sh = dark(skin, 0.78)
  let s = ''
  if (HAIR_BACK[hair] && hair !== 'long') s += hair === 'tail' && look > 0 ? g(0, 0, p(HAIR_BACK.tail, hairColor), { flip: true }) : p(HAIR_BACK[hair], hairColor)
  if (hair === 'bun') s += c(-look * 14, -66, 18, hairColor)
  if (look <= 0) s += el(33, 3, 8, 10, skin) + ln('M33 -1q4 3 0 8', sh, 2.5)
  if (look >= 0) s += el(-33, 3, 8, 10, skin) + ln('M-33 -1q-4 3 0 8', sh, 2.5)
  s += p('M-33 -14C-33 -48 33 -48 33 -14L32 10C31 32 15 43 0 43C-15 43 -31 32 -32 10Z', skin)
  if (beard) s += p('M-32 4C-24 15 -16 11 -10 13Q0 9 10 13C16 11 24 15 32 4L31 14C28 36 14 47 0 47C-14 47 -28 36 -31 14Z', hairColor)
  if (hair === 'curly') s += CURLS.map(([x, y, q]) => c(x, y, q, hairColor)).join('') + p('M-34 -12C-32 -44 32 -46 35 -12C24 -26 -20 -26 -34 -12Z', hairColor)
  else s += p(HAIR_FRONT[hair], hairColor)
  if (cap) s += p('M-37 -20C-38 -66 38 -66 37 -20Z', cap) + limb([[look * 20, -21, 6], [look * 58, -19, 5]], dark(cap))
  if (!beard) s += c(d - 21, 13, 7, '#FF7F6E66') + c(d + 21, 13, 7, '#FF7F6E66')
  s += c(d - 12, -2, 3.4, C.ink) + c(d + 12, -2, 3.4, C.ink)
  s += ln(`M${n(d - 17)} -13q5 -4 10 -1M${n(d + 7)} -14q5 -3 10 1`, hairColor, 3)
  if (glasses) s += `<g fill="none" stroke="${C.ink}" stroke-width="3"><circle cx="${d - 13}" cy="-1" r="10"/><circle cx="${d + 13}" cy="-1" r="10"/><path d="M${d - 3} -2h6"/></g>`
  s += ln(`M${n(d + look * 2)} 3q${look < 0 ? -7 : 7} 9 0 10`, sh, 3)
  s += mouth === 'open'
    ? p(`M${n(d - 10)} 20Q${n(d)} 24 ${n(d + 10)} 20C${n(d + 10)} 36 ${n(d - 10)} 36 ${n(d - 10)} 20Z`, '#C8202F') + p(`M${n(d - 9)} 20.4Q${n(d)} 24 ${n(d + 9)} 20.4L${n(d + 8)} 25Q${n(d)} 27 ${n(d - 8)} 25Z`, C.white)
    : ln(`M${n(d - 8)} 22q8 8 16 0`, beard ? C.white : '#C8202F', 3.5)
  return g(0, 4, s, { rot: tilt, s: 0.88 })
}

// ---- 人物 -------------------------------------------------------------
let uid = 0
/**
 * 原点は顔の中心。立ち姿で足元は y=452。
 * la / ra: 画面の左腕・右腕 { e: ひじ, w: 手首, hand, rot, thumb, back(胴の後ろ), prop(手より後ろに描く小物) }
 * ll / rl: 画面の左脚・右脚 { k: ひざ, a: 足首, dir: つま先の向き, hip }
 */
function person(o) {
  const {
    top = C.green, bottom = C.navy, shoe = C.coral, sleeve = 'long', la, ra, ll, rl, skirt, style, dots, legs = true,
    legOrder = 'lr', hem = 236, front = '', behind = '', lean = 0,
  } = o
  const skin = SKIN[o.skin ?? 'a']
  const id = `t${uid++}`
  const shade = dark(top)
  const torso = `M-24 48C-58 54 -72 78 -70 118L-60 ${hem}Q0 ${hem + 14} 60 ${hem}L70 118C72 78 58 54 24 48Q0 62 -24 48Z`

  const arm = (a, side) => {
    if (!a) return ''
    const sh = [side * 50, 80]
    const cloth = sleeve === 'long'
      ? limb([[...sh, 23], [...a.e, 19], [n(a.w[0] + (a.e[0] - a.w[0]) * 0.14), n(a.w[1] + (a.e[1] - a.w[1]) * 0.14), 15]], top)
      : limb([[...sh, 24], [n(sh[0] + (a.e[0] - sh[0]) * 0.72), n(sh[1] + (a.e[1] - sh[1]) * 0.72), 22]], top)
    const bare = sleeve === 'long' ? limb([[...a.e, 10], [...a.w, 9]], skin) : limb([[...sh, 14], [...a.e, 13], [...a.w, 9]], skin)
    // 胴と重なる部分だけに影の線を入れ、同じ色でも腕の形が分かるようにする
    const edge = a.back ? '' : `<g clip-path="url(#${id})">${g(-side * 4, 3, limb([[...sh, 21], [...a.e, sleeve === 'long' ? 20 : 15], ...(sleeve === 'long' ? [[...a.w, 15]] : [])], shade))}</g>`
    const bend = sleeve === 'long' ? ln(`M${n(a.e[0] - 7)} ${n(a.e[1] - 5)}q6 5 13 2`, shade, 3) : ''
    return edge + (a.prop ?? '') + bare + cloth + bend + (a.hand ? handAt(a.e, a.w, a.hand, skin, { rot: a.rot, thumb: a.thumb ?? -side }) : '')
  }

  const leg = (l, side) => {
    if (!l) return ''
    const hip = l.hip ?? [side * 28, hem - 6]
    const dir = l.dir ?? side
    const foot = g(l.a[0], l.a[1], p('M-15 -14H15C17 0 44 2 46 18Q46 22 42 22H-13Q-17 22 -17 18Z', shoe) + r(-17, 16, 63, 7, C.white, 3), { flip: dir < 0, rot: l.rot ?? 0 })
    const bs = dark(bottom)
    return (skirt ? limb([[...hip, 16], [...l.k, 14], [...l.a, 10]], skin) : '') + foot +
      (skirt ? '' : limb([[...hip, 32], [...l.k, 27], [l.a[0], l.a[1] - 14, 21]], bottom) + ln(`M${n(l.k[0] - 10)} ${n(l.k[1] - 6)}q10 7 20 2`, bs, 3))
  }

  let detail = ''
  if (style === 'jacket') detail = p('M-24 48L0 134L24 48Q0 62 -24 48Z', o.inner ?? C.white) + ln(`M-25 50L-36 76L-22 84L0 136L22 84L36 76L25 50M0 136V${hem + 4}`, shade, 3.5)
  if (style === 'hoodie') detail = p('M-28 46C-44 54 -40 74 -24 80Q0 92 24 80C40 74 44 54 28 46Q0 72 -28 46Z', shade) + ln('M-9 88V112M9 88V112', C.white, 3.5)
  if (style === 'shirt') detail = p('M-23 46L-30 66L-7 78L0 64L7 78L30 66L23 46Q0 62 -23 46Z', C.white) + ln(`M0 72V${hem + 2}`, shade, 3)
  if (style === 'stripe') detail = `<g clip-path="url(#${id})">${[92, 124, 156, 188, 220].map((y) => r(-90, y, 180, 12, o.inner ?? C.white)).join('')}</g>`
  if (style === 'overall') detail = p(`M-38 130H38L44 ${hem + 9}H-44Z`, bottom) + ln('M-36 134L-34 58M36 134L34 58', bottom, 11) + c(-35, 136, 5, C.yellow) + c(35, 136, 5, C.yellow)
  if (dots) detail += `<g clip-path="url(#${id})">${[[-40, 100], [0, 96], [40, 104], [-22, 134], [20, 138], [-46, 164], [0, 172], [44, 170], [-24, 206], [22, 208]].map(([x, y]) => c(x, y, 5.5, dots)).join('')}</g>`

  const legsSvg = legs ? (legOrder === 'lr' ? leg(ll, -1) + leg(rl, 1) : leg(rl, 1) + leg(ll, -1)) : ''
  const skirtSvg = skirt ? p(`M-58 ${hem - 14}H58L${88} ${hem + 108}Q0 ${hem + 128} -88 ${hem + 108}Z`, skirt) + ln(`M-24 ${hem + 40}L-32 ${hem + 104}M24 ${hem + 40}L32 ${hem + 104}`, dark(skirt), 3) : ''
  const upper = [
    la?.back ? arm(la, -1) : '', ra?.back ? arm(ra, 1) : '',
    HAIR_BACK[o.hair] && o.hair === 'long' ? g(0, 4, p(HAIR_BACK.long, o.hairColor ?? HAIR.black), { s: 0.88 }) : '',
    `<clipPath id="${id}"><path d="${torso}"/></clipPath>`,
    p(torso, top), limb([[0, 26, 13], [0, 52, 14]], dark(skin, 0.88)), p('M-22 47Q0 74 22 47Q0 52 -22 47Z', dark(skin, 0.88)), detail,
    head({ ...o, skin }),
    la && !la.back ? arm(la, -1) : '', ra && !ra.back ? arm(ra, 1) : '',
  ].join('')
  return behind + legsSvg + skirtSvg + (lean ? `<g transform="rotate(${lean} 0 ${hem})">${upper}</g>` : upper) + front
}
const stand = { ll: { k: [-32, 336], a: [-36, 430] }, rl: { k: [32, 336], a: [36, 430] } }
const walk = { ll: { k: [-54, 330], a: [-92, 418], dir: 1, rot: 12 }, rl: { k: [44, 334], a: [58, 430], dir: 1 } }

/** 後ろ姿(聴衆) */
function back({ hair = 'short', hairColor = HAIR.black, skin = 'a', top = C.white, h = 230, ra, la }) {
  const s = SKIN[skin]
  const shape = {
    short: 'M-35 6C-45 -38 -26 -58 0 -58C28 -58 45 -38 35 6C30 26 16 32 0 32C-16 32 -30 26 -35 6Z',
    bob: 'M-40 -8C-46 -46 -26 -60 0 -60C28 -60 46 -46 40 -8L46 34C28 46 -28 46 -46 34Z',
    long: 'M-40 -8C-46 -46 -26 -60 0 -60C28 -60 46 -46 40 -8C42 30 50 60 52 92C28 104 -28 104 -52 92C-50 60 -42 30 -40 -8Z',
  }[hair] ?? 'M-35 4C-43 -38 -24 -56 0 -56C24 -56 43 -38 35 4C30 24 16 30 0 30C-16 30 -30 24 -35 4Z'
  const arm = (a, side) => a ? limb([[side * 50, 84, 24], [...a.e, 19], [n(a.w[0]), n(a.w[1]), 14]], top) + handAt(a.e, a.w, a.hand ?? 'open', s, { thumb: -side }) : ''
  return arm(la, -1) + arm(ra, 1) + p(`M-24 48C-62 54 -78 82 -80 120L-84 ${h}H84L80 120C78 82 62 54 24 48Z`, top) + limb([[0, 20, 14], [0, 52, 15]], dark(s, 0.88)) +
    el(-35, 4, 8, 10, s) + el(35, 4, 8, 10, s) +
    (hair === 'curly' ? [...CURLS, [-28, 8, 14], [28, 8, 14], [0, 20, 16]].map(([x, y, q]) => c(x, y, q, hairColor)).join('') + c(0, -12, 36, hairColor) : p(shape, hairColor) + (hair === 'bun' ? c(0, -62, 18, hairColor) : ''))
}

// ---- 小物 -------------------------------------------------------------
const text = (x, y, w, color = C.gray, h = 7) => r(x, y, w, h, color, h / 2)
const code = (x, y, s = 1, color = C.white) => g(x, y, ln('M-15 -13L-29 0L-15 13M15 -13L29 0L15 13M6 -19L-6 19', color, 7), { s })
const laptop = (x, y, s = 1, color = C.gray, rot = 0) => g(x, y, r(-66, -88, 132, 90, color, 9) + c(0, -44, 9, C.white) + r(-78, -3, 156, 12, dark(color, 0.75), 6), { s, rot })
const mug = (x, y, color = C.coral, s = 1) => g(x, y, `<path d="M14 -28h8a10 10 0 0 1 0 20h-8" fill="none" stroke="${color}" stroke-width="7"/>` + p('M-18 -38H18L15 0H-15Z', color), { s })
const mic = (x, y, rot = 0, s = 1) => g(x, y, limb([[0, 0, 6], [0, 42, 5]], C.ink) + c(0, -10, 14, '#6B7078') + ln('M-10 -14H10M-12 -7H12', C.ink, 2) + r(-10, 0, 20, 7, C.ink, 3), { rot, s })
const bubble = (x, y, w, h, fill, body = '', tail = -1) => g(x, y, r(0, 0, w, h, fill, Math.min(28, h / 2)) + p(tail < 0 ? `M${w * 0.2} ${h - 6}L${w * 0.14} ${h + 24}L${w * 0.46} ${h - 6}Z` : `M${w * 0.8} ${h - 6}L${w * 0.86} ${h + 24}L${w * 0.54} ${h - 6}Z`, fill) + body)
const paper = (x, y, { w = 100, h = 128, rot = 0, s = 1, picture = C.sky, fill = C.white } = {}) =>
  g(x, y, r(-w / 2, -h / 2, w, h, fill, 6) + r(-w / 2 + 12, -h / 2 + 12, w - 24, h * 0.36, picture, 4) + [0.6, 0.73, 0.86].map((k, i) => text(-w / 2 + 12, -h / 2 + h * k, (w - 24) * (i === 2 ? 0.6 : 1), C.gray, 6)).join(''), { rot, s })
const bars = (x, y, data, w = 22, gap = 10) => data.map(([h, col], i) => r(x + i * (w + gap), y - h, w, h, col, 3)).join('')
const plant = (x, y, s = 1, pot = C.coral) => g(x, y, p('M0 -40C-8 -84 -44 -90 -54 -122C-16 -126 4 -92 0 -40Z', C.green) + p('M0 -40C4 -92 34 -104 54 -136C64 -96 38 -62 0 -40Z', '#35B489') + p('M0 -40C-12 -96 -4 -134 8 -164C28 -130 22 -80 0 -40Z', '#077355') + p('M-32 -46H32L25 0H-25Z', pot) + r(-36, -52, 72, 14, dark(pot, 0.88), 4), { s })
const win = (x, y, w, h, bar, body, fill = C.white) => g(x, y, r(0, 0, w, h, fill, 14) + p(`M14 0H${w - 14}A14 14 0 0 1 ${w} 14V32H0V14A14 14 0 0 1 14 0Z`, bar) + c(20, 16, 5, C.white) + c(37, 16, 5, C.white) + c(54, 16, 5, C.white) + body)
const megaphone = (x, y, rot = 0, s = 1) => g(x, y, p('M0 -14L74 -46V46L0 14Z', C.sky) + el(74, 0, 13, 46, C.yellow) + r(-26, -16, 30, 32, C.ink, 8) + r(-4, 12, 14, 32, C.ink, 6), { rot, s })
const spark = (x, y, color = C.yellow, s = 1, rot = 0) => g(x, y, p('M-6 0L-15 -34L3 -38Z', color) + p('M12 2L22 -34L38 -24Z', color) + p('M-22 8L-48 -14L-36 -26Z', color), { s, rot })
const star = (x, y, q, color) => p(`M${x} ${y - q}Q${x + q * 0.2} ${y - q * 0.2} ${x + q} ${y}Q${x + q * 0.2} ${y + q * 0.2} ${x} ${y + q}Q${x - q * 0.2} ${y + q * 0.2} ${x - q} ${y}Q${x - q * 0.2} ${y - q * 0.2} ${x} ${y - q}Z`, color)
const heart = (x, y, s, color) => g(x, y, p('M0 26C-46 -4 -28 -34 0 -14C28 -34 46 -4 0 26Z', color), { s })
const question = (x, y, color) => ln(`M${x - 13} ${y - 10}C${x - 13} ${y - 30} ${x + 15} ${y - 30} ${x + 15} ${y - 10}C${x + 15} ${y + 2} ${x} ${y} ${x} ${y + 10}`, color, 8) + c(x, y + 25, 5, color)
const tick = (x, y, color, s = 1) => g(x, y, ln('M-13 0L-3 11L15 -11', color, 8), { s })

const svg = (w, h, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${bg ? r(0, 0, w, h, bg) : ''}${body}</svg>\n`
const scenes = {}

// ---- トップ:さまざまな役割の人が、伝える・試す・つながる -------------
scenes.hero = () => svg(1450, 640, null, g(24, 0, [
  // 奥:発信の場になる画面・記事・グラフ
  win(214, 44, 250, 176, C.sky, code(76, 104, 1.1, C.coral) + text(126, 72, 96) + text(126, 94, 70, C.mint) + text(126, 116, 88) + text(126, 138, 50, C.yellow)),
  bars(980, 330, [[90, C.mint], [150, C.yellow], [200, C.sky], [270, C.violet]], 40, 10),
  plant(48, 616, 1.15, C.coral),
  // 1 吹き出しの看板を掲げる人
  g(150, 178, person({ skin: 'a', hair: 'tail', hairColor: HAIR.brown, look: 1, top: C.violet, bottom: C.yellow, shoe: C.sky, ...walk,
    behind: '',
    la: { e: [-86, 10], w: [-62, -66], hand: 'fist', back: true }, ra: { e: [92, 14], w: [70, -64], hand: 'fist', back: true } })),
  bubble(68, 8, 172, 98, C.coral, heart(58, 50, 0.9, C.white) + text(92, 34, 52, C.white, 9) + text(92, 56, 34, C.white, 9), -1),
  // 3 メガホンで発信する人
  g(452, 172, person({ skin: 'c', hair: 'curly', look: 1, top: C.coral, bottom: C.navy, shoe: C.yellow, ...stand, dots: C.pink,
    la: { e: [-104, 130], w: [-58, 196], hand: 'fist', rot: 0 }, ra: { e: [104, 98], w: [86, 38], hand: 'fist', prop: megaphone(72, 18, -12, 0.95) } })),
  // 2 記事を見せる人(片ひざ)
  g(318, 358, person({ skin: 'b', hair: 'side', look: -1, glasses: true, top: C.navy, bottom: '#5F78A8', shoe: C.brown, style: 'jacket', hem: 190, inner: C.ice,
    ll: { k: [-92, 178], a: [-88, 250], dir: -1 }, rl: { k: [36, 246], a: [112, 250], dir: 1, rot: 0 },
    la: { e: [-94, 134], w: [-56, 116], hand: 'fist' }, ra: { e: [84, 150], w: [26, 158], hand: 'fist', prop: paper(-14, 122, { rot: -6, w: 92, h: 112, picture: C.yellow }) } })),
  // 4 ノートパソコンで試す人(箱に座る)
  r(560, 494, 170, 128, C.orange, 16), r(560, 494, 170, 22, dark(C.orange, 0.88), 11),
  g(640, 292, person({ skin: 'a', hair: 'bob', hairColor: HAIR.red, look: -1, top: C.green, bottom: C.brown, shoe: C.pink, style: 'hoodie', hem: 212,
    ll: { k: [-92, 224], a: [-96, 306], dir: -1 }, rl: { k: [72, 238], a: [52, 306], dir: 1 },
    la: { e: [-90, 136], w: [-58, 180], hand: 'fist' }, ra: { e: [84, 140], w: [30, 180], hand: 'fist' }, front: laptop(-26, 206, 0.92, C.gray, -3) })),
  // 5 話す人
  g(806, 158, person({ skin: 'b', hair: 'short', hairColor: HAIR.gold, look: 1, top: C.yellow, bottom: C.sky, shoe: C.ink, ...stand, style: 'jacket', inner: C.white,
    la: { e: [-92, 118], w: [-34, 72], hand: 'fist', prop: mic(-22, 42, 12) }, ra: { e: [112, 64], w: [166, 6], hand: 'open' } })),
  // 6 教え合う二人
  g(990, 224, person({ skin: 'c', hair: 'bun', look: 1, top: C.pink, skirt: C.navy, shoe: C.coral, bottom: C.navy, ll: { k: [-22, 330], a: [-26, 384] }, rl: { k: [24, 330], a: [28, 384] }, hem: 216,
    la: { e: [-88, 144], w: [-46, 206], hand: 'fist' }, ra: { e: [96, 130], w: [138, 92], hand: 'point', rot: 10 } })),
  g(1196, 330, person({ skin: 'a', hair: 'curly', hairColor: HAIR.brown, look: -1, beard: true, top: C.sky, bottom: C.coral, shoe: C.green, style: 'stripe', inner: C.ice, hem: 200,
    ll: { k: [-88, 196], a: [-82, 276], dir: -1 }, rl: { k: [46, 262], a: [126, 276], dir: 1 }, legOrder: 'rl',
    la: { e: [-92, 130], w: [-56, 158], hand: 'fist', prop: r(-84, 66, 84, 112, C.yellow, 10) + tick(-42, 104, C.coral) + text(-70, 136, 56, C.white) + text(-70, 152, 36, C.white) }, ra: { e: [92, 132], w: [70, 186], hand: 'fist' } })),
  // 7 手を振る参加者
  g(1306, 178, person({ skin: 'b', hair: 'long', look: -1, top: C.orange, bottom: C.green, shoe: C.violet, style: 'overall', ...stand,
    la: { e: [-94, 60], w: [-88, -18], hand: 'open' }, ra: { e: [88, 146], w: [54, 206], hand: 'fist' } })),
  bubble(890, 20, 116, 78, C.green, question(58, 38, C.white), -1),
  star(560, 90, 24, C.yellow), star(700, 52, 16, C.pink), star(1160, 210, 20, C.coral),
].join('')))

// ---- 企業理念:アイデアや技術が実る木を、みんなで育てる ----------------
scenes.vision = () => svg(800, 600, '#D8F1FB', [
  c(640, 120, 62, C.yellow),
  el(400, 610, 560, 92, '#A5E0C9'),
  ln('M400 540C392 440 410 380 400 250M400 430C350 400 320 370 300 320M402 390C450 370 480 340 500 300', C.brown, 24),
  c(300, 230, 88, C.green), c(400, 160, 112, '#13A57E'), c(506, 226, 92, C.green), c(400, 268, 80, '#13A57E'),
  c(296, 226, 40, C.coral), code(296, 226, 0.72), c(396, 126, 44, C.white), heart(396, 126, 0.85, C.coral),
  c(508, 222, 42, C.violet), bubble(484, 202, 48, 32, C.white), c(404, 262, 38, C.yellow), tick(403, 262, C.ink, 1),
  g(136, 200, person({ skin: 'c', hair: 'bun', look: 1, top: C.yellow, bottom: C.navy, shoe: C.coral, hem: 200, style: 'overall',
    ll: { k: [-30, 280], a: [-34, 350] }, rl: { k: [30, 280], a: [36, 350] },
    la: { e: [-84, 140], w: [16, 172], hand: 'fist' }, ra: { e: [98, 116], w: [142, 158], hand: 'fist',
      prop: ln('M112 170a34 30 0 0 1 62 0', C.coral, 9) + r(106, 170, 74, 64, C.coral, 10) + ln('M178 214L222 176', C.coral, 13) + ln('M214 164L236 188', C.coral, 9) + [[240, 202], [250, 226], [236, 238], [256, 254], [240, 270]].map(([x, y]) => el(x, y, 4, 8, C.sky)).join('') } })),
  g(664, 210, person({ skin: 'a', hair: 'short', hairColor: HAIR.brown, look: -1, top: C.pink, bottom: C.coral, shoe: C.navy, hem: 200, style: 'shirt',
    ll: { k: [-30, 272], a: [-36, 342] }, rl: { k: [30, 272], a: [34, 342] },
    la: { e: [-92, 60], w: [-116, -6], hand: 'open' }, ra: { e: [84, 146], w: [18, 170], hand: 'fist', prop: p('M-34 160H56L46 214H-24Z', C.orange) + c(-6, 158, 17, C.yellow) + c(26, 156, 17, C.sky) } })),
  g(560, 548, p('M0 0C-6 -22 -26 -24 -32 -40C-10 -42 2 -26 0 0ZM0 0C2 -26 18 -30 30 -48C36 -26 22 -10 0 0Z', C.green)),
].join(''))

// ---- サービス ---------------------------------------------------------
// 開発者が動画やコード例で製品を試す
scenes.developer = () => svg(800, 600, '#D8F1FB', [
  win(70, 64, 372, 272, C.navy, [[30, 64, 60, C.yellow], [102, 64, 110, C.white], [54, 94, 84, C.mint], [150, 94, 120, C.pink], [54, 124, 150, C.white], [54, 154, 60, C.yellow], [126, 154, 90, C.sky], [30, 184, 46, C.coral], [30, 214, 130, C.white]].map(([x, y, w, k]) => text(x, y, w, k, 12)).join(''), '#26355F'),
  win(330, 250, 176, 126, C.coral, c(88, 80, 28, C.yellow) + p('M80 66V94L104 80Z', C.ink)),
  g(590, 176, person({ skin: 'a', hair: 'bob', hairColor: HAIR.brown, look: -1, top: C.yellow, bottom: C.green, shoe: C.coral, style: 'hoodie', hem: 220,
    ll: { k: [-120, 236], a: [-124, 352], dir: -1 }, rl: { k: [-62, 252], a: [-58, 356], dir: -1 }, legOrder: 'rl',
    la: { e: [-108, 134], w: [-152, 178], hand: 'fist' }, ra: { e: [58, 160], w: [-26, 188], hand: 'fist' },
    behind: r(-62, 238, 150, 28, C.violet, 14) + r(4, 260, 18, 110, dark(C.violet), 0) + r(-46, 362, 118, 16, dark(C.violet), 8) })),
  r(250, 384, 236, 18, C.white, 9), r(272, 400, 16, 170, C.white), r(446, 400, 16, 170, C.white),
  laptop(392, 376, 0.95), mug(286, 384, C.coral),
  plant(130, 572, 1.2, C.yellow),
  r(0, 572, 800, 28, C.sky),
].join(''))

// 技術者の話が記事になり、読者に届く
scenes.branding = () => svg(800, 600, '#FFEBA6', [
  g(400, 246, r(-112, -164, 224, 320, C.white, 14) + r(-90, -142, 180, 112, C.green, 8) + code(0, -86, 1.3) + [-6, 20, 46, 72].map((y) => text(-90, y, 180, C.gray, 9)).join('') + text(-90, 98, 110, C.gray, 9) + c(70, 120, 18, C.coral) + heart(70, 119, 0.42, C.white), { rot: -4 }),
  g(168, 140, person({ skin: 'c', hair: 'bun', look: 1, top: C.coral, bottom: C.navy, shoe: C.yellow, ...stand, style: 'shirt',
    la: { e: [-92, 124], w: [-34, 82], hand: 'fist', prop: mic(-22, 50, 12) }, ra: { e: [104, 86], w: [142, 24], hand: 'open' } }), { s: 0.94 }),
  g(636, 246, person({ skin: 'a', hair: 'side', look: -1, glasses: true, top: C.sky, bottom: C.violet, shoe: C.green, hem: 210,
    ll: { k: [-98, 226], a: [-94, 304], dir: -1 }, rl: { k: [-30, 240], a: [-22, 304], dir: -1 }, legOrder: 'rl',
    behind: r(-72, 224, 164, 104, C.green, 18),
    la: { e: [-94, 138], w: [-62, 116], hand: 'fist' }, ra: { e: [76, 150], w: [8, 128], hand: 'fist', prop: g(-26, 100, r(-54, -40, 108, 76, C.pink, 8) + r(-2, -40, 4, 76, dark(C.pink))) } })),
  star(296, 66, 20, C.coral), star(560, 92, 26, C.white), star(712, 140, 16, C.green),
  r(0, 572, 800, 28, C.yellow),
].join(''))

// 候補者と企業が、対話して互いを知る
scenes.recruiting = () => svg(800, 600, '#FFDDE8', [
  g(400, 170, r(-96, -122, 192, 236, C.white, 14) + c(0, -72, 26, C.yellow) + p('M-42 -14C-38 -50 38 -50 42 -14Z', C.yellow) + [18, 50, 82].map((y, i) => tick(-64, y, [C.coral, C.green, C.sky][i], 0.7) + text(-38, y - 5, i === 2 ? 70 : 104, C.gray, 9)).join('')),
  g(186, 238, person({ skin: 'b', hair: 'long', look: 1, top: C.green, bottom: C.yellow, shoe: C.coral, style: 'shirt', hem: 210,
    ll: { k: [36, 236], a: [30, 312], dir: 1 }, rl: { k: [100, 226], a: [96, 312], dir: 1 },
    behind: r(-92, 224, 170, 112, C.sky, 18) + r(-104, 96, 40, 240, dark(C.sky, 0.9), 18),
    la: { e: [-84, 146], w: [-20, 196], hand: 'fist' }, ra: { e: [88, 142], w: [122, 96], hand: 'open' } })),
  g(616, 238, person({ skin: 'a', hair: 'short', look: -1, top: C.navy, bottom: '#5F78A8', shoe: C.brown, style: 'jacket', inner: C.pink, hem: 210,
    ll: { k: [-100, 226], a: [-96, 312], dir: -1 }, rl: { k: [-36, 236], a: [-30, 312], dir: -1 }, legOrder: 'rl',
    behind: r(-78, 224, 170, 112, C.coral, 18) + r(64, 96, 40, 240, dark(C.coral, 0.9), 18),
    la: { e: [-96, 138], w: [-128, 90], hand: 'open' }, ra: { e: [84, 148], w: [14, 190], hand: 'fist' } })),
  bubble(38, 52, 132, 88, C.violet, question(66, 42, C.white), 1),
  bubble(636, 48, 128, 84, C.yellow, text(28, 28, 72, C.white, 10) + text(28, 48, 46, C.white, 10), -1),
  r(338, 452, 124, 16, C.white, 8), r(392, 466, 16, 106, C.white), mug(372, 452, C.green, 0.85), mug(428, 452, C.orange, 0.85),
  r(0, 572, 800, 28, C.pink),
].join(''))

// ユーザー同士が集まり、知見を教え合う
scenes.community = () => svg(800, 600, '#CFF0E2', [
  c(400, 236, 206, '#E9FAF3'),
  g(170, 176, person({ skin: 'a', hair: 'short', hairColor: HAIR.red, look: 1, top: C.yellow, sleeve: 'short', bottom: C.navy, legs: false, hem: 300,
    la: { e: [-92, 150], w: [-40, 206], hand: 'fist' }, ra: { e: [96, 74], w: [104, 0], hand: 'open' } })),
  g(326, 150, person({ skin: 'c', hair: 'curly', look: 1, top: C.coral, legs: false, hem: 320, dots: C.yellow,
    la: { e: [-86, 150], w: [-44, 212], hand: 'fist' }, ra: { e: [84, 150], w: [42, 206], hand: 'fist' } })),
  g(486, 156, person({ skin: 'b', hair: 'bun', look: -1, glasses: true, top: C.violet, legs: false, hem: 320, style: 'hoodie',
    la: { e: [-90, 140], w: [-60, 206], hand: 'fist' }, ra: { e: [86, 150], w: [46, 208], hand: 'fist' } })),
  g(640, 178, person({ skin: 'a', hair: 'long', hairColor: HAIR.gold, look: -1, top: C.sky, legs: false, hem: 300, style: 'shirt',
    la: { e: [-96, 134], w: [-132, 186], hand: 'point' }, ra: { e: [90, 150], w: [40, 212], hand: 'fist' } })),
  el(400, 440, 356, 70, C.white), p('M330 500H470L500 600H300Z', C.gray),
  laptop(402, 440, 0.95, C.ink), paper(540, 436, { rot: 74, s: 0.72, picture: C.coral, fill: C.cream }), paper(256, 442, { rot: -70, s: 0.72, picture: C.green, fill: C.ice }),
  mug(168, 434, C.green), mug(640, 446, C.coral),
  g(150, 484, back({ hair: 'bob', skin: 'b', hairColor: HAIR.black, top: C.green })),
  g(650, 492, back({ hair: 'short', skin: 'c', top: C.orange, ra: { e: [104, 70], w: [94, -14] } })),
  bubble(44, 34, 116, 76, C.coral, tick(58, 38, C.white, 1.1), 1), bubble(548, 22, 116, 76, C.yellow, heart(58, 38, 0.8, C.coral), 1),
].join(''))

// 登壇者と参加者がいるイベント
scenes.events = () => svg(800, 600, '#E9DBF8', [
  r(130, 44, 540, 316, C.white, 16),
  bars(176, 316, [[70, C.mint], [120, C.yellow], [176, C.coral]], 56, 18),
  text(176, 84, 150, C.violet, 14), text(176, 112, 96, C.gray, 10),
  star(626, 92, 24, C.yellow),
  [90, 170, 250, 330, 410, 490, 570, 650, 710].map((x, i) => p(`M${x - 34} 0H${x + 34}L${x} 46Z`, [C.coral, C.yellow, C.sky, C.green, C.pink][i % 5])).join(''),
  r(0, 420, 800, 180, C.violet), r(0, 420, 800, 16, dark(C.violet, 0.88)),
  g(520, 152, person({ skin: 'b', hair: 'bob', look: -1, top: C.green, skirt: C.navy, bottom: C.navy, shoe: C.coral, hem: 200, style: 'jacket', inner: C.yellow,
    ll: { k: [-20, 260], a: [-24, 276] }, rl: { k: [20, 260], a: [24, 276] }, la: { e: [-108, 74], w: [-158, 26], hand: 'open' }, ra: { e: [92, 118], w: [34, 78], hand: 'fist', prop: mic(22, 48, -12) } }), { s: 0.94 }),
  g(104, 466, back({ hair: 'curly', skin: 'c', top: C.yellow })),
  g(272, 482, back({ hair: 'long', hairColor: HAIR.brown, skin: 'a', top: C.coral, la: { e: [-100, 72], w: [-92, -14] } })),
  g(444, 474, back({ hair: 'short', hairColor: HAIR.gold, skin: 'b', top: C.sky })),
  g(690, 470, back({ hair: 'bun', skin: 'a', top: C.white, ra: { e: [98, 70], w: [80, -16] } })),
].join(''))

// 話者と聴衆が、双方向に対話する
scenes.speaking = () => svg(800, 600, '#FFDFD5', [
  r(320, 56, 420, 270, C.white, 16), c(452, 190, 70, C.sky), `<circle cx="530" cy="190" r="70" fill="${C.yellow}" style="mix-blend-mode:multiply"/>`,
  text(636, 150, 74, C.gray, 10), text(636, 180, 74, C.gray, 10), text(636, 210, 44, C.gray, 10),
  g(190, 118, person({ skin: 'a', hair: 'bob', look: 1, top: C.navy, bottom: C.coral, shoe: C.yellow, ...stand, style: 'jacket', inner: C.yellow,
    la: { e: [-92, 122], w: [-34, 78], hand: 'fist', prop: mic(-22, 46, 12) }, ra: { e: [112, 92], w: [156, 34], hand: 'open' } })),
  r(0, 572, 800, 28, C.coral),
  g(372, 470, back({ hair: 'short', skin: 'c', top: C.green })),
  g(540, 446, back({ hair: 'bun', hairColor: HAIR.red, skin: 'a', top: C.violet, h: 260, ra: { e: [104, 64], w: [96, -24] } })),
  g(712, 476, back({ hair: 'curly', skin: 'b', hairColor: HAIR.brown, top: C.yellow })),
  bubble(690, 296, 96, 72, C.green, question(48, 34, C.white), -1),
].join(''))

// ---- THE BIGLEの関わり方(手元の場面・円形) ----------------------------
const bigArm = (from, to, sleeveColor, skin, type, o = {}) => {
  const k = 0.52
  const cut = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k]
  return limb([[...from, 34], [...to, 23]], skin) + limb([[...from, 58], [...cut, 47]], sleeveColor) + handAt(from, to, type, skin, { s: 2.5, ...o })
}
const round = (bg, body) => svg(480, 480, null, `<clipPath id="r"><circle cx="240" cy="240" r="240"/></clipPath><g clip-path="url(#r)">${r(0, 0, 480, 480, bg)}${body}</g>`)

scenes['value-1'] = () => round('#D8F1FB', [ // 戦略:道筋に付箋を置く
  g(240, 200, r(-168, -110, 336, 240, C.white, 16) + ln('M-128 84C-90 10 -40 110 0 30S80 -20 120 -62', C.mint, 14) + c(-128, 84, 17, C.green) + c(-22, 62, 15, C.sky) + r(-140, -84, 74, 66, C.yellow, 5) + text(-128, -66, 50, C.white, 8) + text(-128, -48, 32, C.white, 8) + r(28, 58, 74, 54, C.pink, 5) + text(40, 74, 48, C.white, 8), { rot: -4 }),
  r(286, 66, 88, 80, C.coral, 6), tick(330, 104, C.white, 1.4),
  bigArm([452, 440], [372, 214], C.sky, SKIN.b, 'point', { rot: -8, thumb: -1 }),
].join(''))
scenes['value-2'] = () => round('#FFDFD5', [ // 実行:部門をつなぐ
  bigArm([-10, 420], [128, 296], C.yellow, SKIN.c, 'fist'), bigArm([490, 420], [352, 296], C.green, SKIN.a, 'fist', { thumb: -1 }),
  g(240, 200, p('M-112 -70H-8V-24A24 24 0 1 1 -8 24V70H-112Q-120 70 -120 62V-62Q-120 -70 -112 -70Z', C.coral) + code(-66, 0, 1)),
  g(252, 200, p('M112 -70H-6V-24A24 24 0 1 1 -6 24V70H112Q120 70 120 62V-62Q120 -70 112 -70Z', C.sky) + heart(70, 0, 0.95, C.white)),
  g(150, 262, limb([[-6, 16, 13], [18, -8, 11]], SKIN.c)), g(330, 262, limb([[6, 16, 13], [-18, -8, 11]], SKIN.a)),
  spark(240, 104, C.yellow, 1.3),
].join(''))
scenes['value-3'] = () => round('#E9DBF8', [ // 引き継ぎ:ガイドを手渡す
  bigArm([-20, 300], [132, 262], C.violet, SKIN.a, 'fist', { thumb: -1 }), bigArm([500, 200], [350, 236], C.coral, SKIN.b, 'fist', { thumb: -1 }),
  g(240, 236, r(-78, -104, 156, 208, C.green, 12) + r(-78, -104, 26, 208, dark(C.green), 10) + r(-34, -72, 92, 58, C.white, 6) + text(-20, -56, 62, C.gray, 8) + text(-20, -38, 40, C.gray, 8) + tick(12, 40, C.yellow, 2), { rot: -7 }),
  g(160, 262, limb([[-10, 0, 14], [20, -12, 12]], SKIN.a)), g(322, 226, limb([[10, 2, 14], [-20, 10, 12]], SKIN.b)),
  star(120, 116, 22, C.yellow), star(368, 372, 26, C.sky),
].join(''))

// ---- 進め方のアイコン -------------------------------------------------
const icon = (bg, body) => svg(160, 160, null, c(80, 80, 76, bg) + body)
scenes['step-1'] = () => icon('#D8F1FB', r(40, 30, 70, 92, C.white, 7) + text(52, 48, 46) + text(52, 64, 46) + text(52, 80, 26) + limb([[112, 114, 7], [130, 134, 8]], C.ink) + c(97, 97, 25, C.sky) + c(97, 97, 16, C.white))
scenes['step-2'] = () => icon('#FFEBA6', p('M26 50L62 36L98 50L134 36V112L98 126L62 112L26 126Z', C.white) + p('M62 36L98 50V126L62 112Z', '#EDEDED') + ln('M44 104C56 82 78 108 92 84S110 76 114 66', C.green, 6) + p('M114 68C96 48 102 28 114 28S132 48 114 68Z', C.coral) + c(114, 44, 6, C.white))
scenes['step-3'] = () => icon('#FFDDE8', r(38, 36, 76, 94, C.white, 8) + r(58, 27, 36, 20, C.violet, 6) + tick(56, 68, C.green, 0.6) + tick(56, 94, C.green, 0.6) + text(72, 64, 30) + text(72, 90, 30) + g(116, 96, r(-9, -44, 18, 60, C.yellow) + p('M-9 16H9L0 34Z', C.cream) + r(-9, -52, 18, 12, C.coral, 4), { rot: 34 }))
scenes['step-4'] = () => icon('#CFF0E2', bars(38, 122, [[34, C.sky], [56, C.yellow], [82, C.coral]], 22, 9) + ln('M36 70L64 46L84 54L112 26M96 25H113V42', C.ink, 6))
scenes['step-5'] = () => icon('#E9DBF8', r(42, 30, 78, 100, C.green, 8) + r(42, 30, 15, 100, dark(C.green), 6) + r(68, 46, 40, 26, C.white, 4) + tick(88, 100, C.yellow, 1))

mkdirSync(OUT, { recursive: true })
for (const [name, draw] of Object.entries(scenes)) {
  uid = 0
  writeFileSync(`${OUT}${name}.svg`, draw())
}
console.log(`${Object.keys(scenes).length} illustrations → public/images/illust/`)
