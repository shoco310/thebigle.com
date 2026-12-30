/**
 * サイト用イラスト(public/images/illust/*.svg)を書き出す。
 *   node scripts/illustrations.mjs
 * 人物・道具・線幅・色を部品として共通化し、全イラストの画風を揃えている。
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const OUT = fileURLToPath(new URL('../public/images/illust/', import.meta.url))

const C = {
  ink: '#182F27', green: '#175C48', mid: '#5E9A80', soft: '#E4EEE8', leaf: '#A9CDB9',
  yellow: '#F4D547', ivory: '#F8F7F0', white: '#FFFFFF',
}
const SKIN = { a: '#FBE2CB', b: '#E3B48C', c: '#A9744F' }
const SW = 5

// ---- 基本の図形 -------------------------------------------------------
const g = (x, y, children, s = 1, extra = '') =>
  `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}${extra}">${children}</g>`
const p = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`
const r = (x, y, w, h, fill, rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`
const c = (x, y, rad, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" ${extra}/>`
const flat = (s) => `<g stroke="none">${s}</g>`
/** 文字の代わりの線 */
const line = (x, y, w, color = C.ink, width = SW) => p(`M${x} ${y}h${w}`, 'none', `stroke="${color}" stroke-width="${width}"`)

// ---- 人物 -------------------------------------------------------------
const HAIR_BACK = {
  bob: 'M-40 -8C-46 -48 -24 -62 2 -61C32 -61 48 -42 42 -8L44 34C34 42 24 42 18 38L-18 38C-26 42 -36 42 -44 34Z',
  long: 'M-40 -8C-46 -48 -24 -62 2 -61C32 -61 48 -42 42 -8C42 24 50 46 54 78C38 88 22 86 14 80L-14 80C-24 86 -40 88 -54 78C-48 46 -40 24 -40 -8Z',
}
const HAIR_FRONT = {
  short: 'M-34 2C-44 -40 -24 -60 4 -58C34 -60 46 -34 34 2C31 -4 30 -12 27 -22C10 -14 -10 -16 -22 -27C-28 -18 -31 -8 -34 2Z',
  side: 'M-34 4C-42 -34 -30 -54 -8 -56C20 -66 46 -44 34 4C31 -6 30 -16 25 -25C6 -20 -8 -26 -17 -35C-22 -20 -31 -12 -34 4Z',
  bob: 'M-34 6C-42 -34 -24 -56 2 -56C32 -56 42 -32 34 6C32 -10 26 -20 12 -30C2 -18 -22 -14 -30 -10C-33 -4 -34 0 -34 6Z',
  long: 'M-34 6C-42 -34 -24 -56 2 -56C32 -56 42 -32 34 6C32 -14 20 -26 2 -36C-16 -28 -30 -14 -34 6Z',
  bun: 'M-34 0C-40 -36 -22 -56 0 -56C24 -56 40 -36 34 0C28 -18 16 -30 0 -32C-16 -30 -28 -18 -34 0Z',
}
const CURLS = [[-33, -16, 15], [-30, -36, 16], [-13, -50, 17], [9, -53, 17], [28, -40, 16], [35, -18, 14]]

function hairFront(style, color) {
  if (style === 'curly') {
    return CURLS.map(([x, y, q]) => c(x, y, q, color)).join('') +
      flat(p('M-32 -14C-30 -40 30 -44 33 -14C24 -26 -20 -26 -32 -14Z', color))
  }
  return p(HAIR_FRONT[style], color)
}

/** 顔。look: 視線の向き(-1 左 / 0 正面 / 1 右) */
function head({ skin = 'a', hair = 'short', hairColor = C.ink, look = 0, glasses, beard, mouth = 'smile', tilt = 0 }) {
  const s = SKIN[skin]
  const d = look * 9
  const parts = []
  if (hair === 'bun') parts.push(c(-look * 12, -64, 17, hairColor))
  if (look <= 0) parts.push(p('M30 -4C42 -10 44 12 30 12', s))
  if (look >= 0) parts.push(p('M-30 -4C-42 -10 -44 12 -30 12', s))
  parts.push(p('M-31 -14C-31 -46 31 -46 31 -14L31 8C31 30 15 42 0 42C-15 42 -31 30 -31 8Z', s))
  if (beard) parts.push(p('M-31 4C-24 14 -18 12 -12 14Q0 8 12 14C18 12 24 14 31 4L31 10C31 32 15 45 0 45C-15 45 -31 32 -31 10Z', hairColor))
  parts.push(hairFront(hair, hairColor))
  parts.push(flat(`<ellipse cx="${d - 12}" cy="-1" rx="3.6" ry="4.8" fill="${C.ink}"/><ellipse cx="${d + 12}" cy="-1" rx="3.6" ry="4.8" fill="${C.ink}"/>`))
  if (glasses) {
    parts.push(`<g stroke-width="3.5">${c(d - 13, 0, 11, 'none')}${c(d + 13, 0, 11, 'none')}${p(`M${d - 2} -1q2 -2 4 0`)}</g>`)
  }
  parts.push(`<g stroke-width="3.5">${p(`M${d + look * 2} 6q${look < 0 ? -5 : 5} 7 0 8`)}${
    mouth === 'talk'
      ? p(`M${d - 8} 21q8 3 16 0q-1 11 -8 11q-7 0 -8 -11Z`, C.white)
      : p(`M${d - 8} 22q8 8 16 0`, 'none', beard ? `stroke="${C.white}"` : '')
  }</g>`)
  return `<g transform="rotate(${tilt})">${parts.join('')}</g>`
}

/** 輪郭つきの腕。points は肩→ひじ→手首 */
function arm(d, color, hand, skin = 'a', handShape = 'fist') {
  const [hx, hy, rot = 0] = hand
  const shape = handShape === 'open'
    ? `${p('M-13 8C-16 -4 -14 -14 -9 -14C-5 -14 -5 -8 -5 -6L-5 -22C-5 -28 3 -28 3 -22L4 -20C5 -26 12 -25 12 -19L12 2C12 14 -8 18 -13 8Z', SKIN[skin])}<g stroke-width="3">${p('M3 -20V-8')}</g>`
    : p('M-13 2C-14 -11 -4 -14 4 -13C14 -12 16 -2 14 6C11 15 -11 15 -13 2Z', SKIN[skin])
  // 肩の内側の輪郭を消して、胴とつなげる
  const [sx, sy] = d.match(/-?\d+/g).map(Number)
  const shoulder = flat(c(sx - Math.sign(sx) * 9, sy - 7, 15, color))
  return `${p(d, 'none', 'stroke-width="35"')}<g transform="translate(${hx} ${hy}) rotate(${rot})">${shape}</g>${p(d, 'none', `stroke="${color}" stroke-width="25"`)}${shoulder}`
}

/** 上半身。原点は顔の中心。h は胴の下端 */
function person({ top = C.green, style = 'tee', h = 230, arms = '', armsBack = '', inner = C.white, ...look }) {
  const s = SKIN[look.skin ?? 'a']
  const back = HAIR_BACK[look.hair]
  const torso = p(`M-24 58C-52 64 -66 78 -68 106L-72 ${h}L72 ${h}L68 106C66 78 52 64 24 58Q0 80 -24 58Z`, top)
  let detail = ''
  if (style === 'jacket') {
    detail = p('M-24 57L0 128L24 57Q0 78 -24 57Z', inner) + p(`M-24 57L-38 78L-24 88L0 130L24 88L38 78L24 57`, 'none') + p(`M0 130V${h}`)
  } else if (style === 'hoodie') {
    detail = p('M-26 56C-40 60 -40 78 -24 86Q0 98 24 86C40 78 40 60 26 56Q0 82 -26 56Z', top) + `<g stroke-width="3.5">${p('M-10 92V112M10 92V112')}</g>`
  } else if (style === 'shirt') {
    detail = p('M-22 56L-28 76L-6 84L0 74L6 84L28 76L22 56Q0 74 -22 56Z', C.white) + `<g stroke-width="3.5">${p(`M0 78V${h}`)}</g>`
  }
  return [
    back ? p(back, look.hairColor ?? C.ink) : '',
    armsBack,
    p('M-13 30V60Q0 76 13 60V30Z', s),
    torso, detail, arms, head(look),
  ].join('')
}

/** 後ろ姿(聴衆) */
function backView({ hair = 'short', hairColor = C.ink, skin = 'a', top = C.white, h = 200, arms = '' }) {
  const s = SKIN[skin]
  const hairShape = {
    short: 'M-34 6C-44 -38 -26 -58 0 -58C28 -58 44 -38 34 6C30 24 16 30 0 30C-16 30 -30 24 -34 6Z',
    bob: 'M-40 -8C-46 -46 -26 -60 0 -60C28 -60 46 -46 40 -8L44 34C28 46 -28 46 -44 34Z',
    long: 'M-40 -8C-46 -46 -26 -60 0 -60C28 -60 46 -46 40 -8C42 30 46 60 48 84C28 96 -28 96 -48 84C-46 60 -42 30 -40 -8Z',
    bun: 'M-34 4C-42 -38 -24 -54 0 -54C24 -54 42 -38 34 4C30 22 16 28 0 28C-16 28 -30 22 -34 4Z',
  }[hair === 'curly' ? 'short' : hair]
  return [
    arms,
    p('M-13 20V64H13V20Z', s),
    p(`M-22 54C-52 60 -68 76 -70 106L-74 ${h}L74 ${h}L70 106C68 76 52 60 22 54Q0 64 -22 54Z`, top),
    p('M-32 -4C-42 -8 -44 12 -32 12M32 -4C42 -8 44 12 32 12', s),
    hair === 'bun' ? c(0, -62, 17, hairColor) : '',
    hair === 'curly' ? [...CURLS, [-28, 6, 14], [28, 6, 14], [0, 18, 16]].map(([x, y, q]) => c(x, y, q, hairColor)).join('') + flat(c(0, -12, 34, hairColor)) : p(hairShape, hairColor),
  ].join('')
}

// ---- 道具 -------------------------------------------------------------
const codeMark = (x, y, s = 1, color = C.ink) =>
  g(x, y, `<g stroke="${color}">${p('M-14 -12L-28 0L-14 12M14 -12L28 0L14 12M6 -18L-6 18')}</g>`, s)

const laptopBack = (x, y, s = 1, mark = c(0, -52, 9, C.yellow)) =>
  g(x, y, `${r(-78, -104, 156, 104, C.white, 8)}${mark}${r(-94, -4, 188, 14, C.leaf, 7)}`, s)

const cup = (x, y, color = C.yellow) =>
  g(x, y, `${p('M20 -32H30C42 -32 42 -10 28 -10H20')}${p('M-20 -40H22L18 0H-16Z', color)}`)

const sheet = (x, y, { rot = 0, w = 110, h = 140, picture = C.leaf, s = 1 } = {}) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${r(-w / 2, -h / 2, w, h, C.white, 5)}${r(-w / 2 + 14, -h / 2 + 14, w - 28, h * 0.32, picture, 3)}${
    [0.58, 0.72, 0.86].map((k, i) => line(-w / 2 + 16, -h / 2 + h * k, (w - 32) * (i === 2 ? 0.6 : 1), C.ink, 4)).join('')}</g>`

const windowBox = (x, y, w, h, fill, inner) =>
  g(x, y, `${r(0, 0, w, h, fill, 10)}${p(`M0 30H${w}`)}${flat(c(18, 15, 4.5, C.ink) + c(33, 15, 4.5, C.ink) + c(48, 15, 4.5, C.ink))}${inner}`)

const check = (x, y, s = 1) => g(x, y, `${c(0, 0, 30, C.yellow)}${p('M-13 0L-3 11L14 -10', 'none', 'stroke-width="7"')}`, s)

const bubble = (x, y, w, h, fill, tail, inner = '') => {
  const t = tail === 'left' ? `M${w * 0.22} ${h}l-14 24l38 -24` : `M${w * 0.78} ${h}l14 24l-38 -24`
  return g(x, y, `${r(0, 0, w, h, fill, 18)}${p(t, fill)}${p(tail === 'left' ? `M${w * 0.22 + 4} ${h}h16` : `M${w * 0.78 - 20} ${h}h16`, 'none', `stroke="${fill}" stroke-width="8" stroke-linecap="butt"`)}${inner}`)
}

const plant = (x, y, s = 1) =>
  g(x, y, `${p('M0 0C-4 -40 -40 -46 -46 -76C-14 -78 2 -52 0 0Z', C.mid)}${p('M0 0C2 -48 28 -62 44 -92C54 -56 34 -22 0 0Z', C.leaf)}${p('M0 0C-8 -52 -2 -84 6 -112C24 -84 20 -40 0 0Z', C.green)}${p('M-28 -6H28L22 44H-22Z', C.yellow)}`, s)

const arrow = (d, tip, rot, color = C.ink) =>
  `<g stroke="${color}">${p(d, 'none', 'stroke-dasharray="2 14"')}<g transform="translate(${tip[0]} ${tip[1]}) rotate(${rot})">${p('M-12 -11L2 0L-12 11')}</g></g>`

const mic = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">${r(-7, 0, 14, 46, C.ink, 5)}${r(-13, -26, 26, 34, C.yellow, 13)}</g>`

/** 画面の端まで続く台。端の輪郭が見えないよう、外側まで描く */
const table = (y, w, h) => r(-10, y, w + 20, h, C.white, 0)

const svg = (w, h, bg, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}<g stroke="${C.ink}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" fill="none">${body}</g></svg>\n`

// ---- 場面 -------------------------------------------------------------
const scenes = {}

// 技術者・事業担当・広報担当が、一つのテーブルでアイデアを共有する
scenes.hero = svg(960, 760, null, [
  flat(p('M60 640V300C60 130 190 40 400 40H700C840 40 910 130 910 270V640Z', C.soft)),
  flat(c(790, 170, 104, C.yellow)),
  // 壁のボード:製品・記事・反応がつながる
  r(250, 76, 420, 214, C.white, 8),
  g(0, 0, windowBox(282, 108, 128, 100, C.leaf, codeMark(64, 66, 0.8))),
  arrow('M424 158H474', [482, 158], 0),
  sheet(548, 168, { w: 96, h: 124, picture: C.yellow }),
  p('M612 220V160M632 220V132M652 220V184', 'none', `stroke="${C.green}" stroke-width="11" stroke-linecap="butt"`),
  line(284, 248, 90, C.leaf, 8), line(284, 266, 54, C.leaf, 8),
  // 左:技術者
  g(214, 330, person({ skin: 'b', hair: 'curly', glasses: true, look: 1, top: C.yellow, style: 'hoodie', h: 330,
    arms: arm('M-56 96C-78 150 -70 190 -34 214', C.yellow, [-8, 222], 'b') + arm('M56 96C84 140 86 180 62 208', C.yellow, [44, 222], 'b') }), 1.2),
  // 中央:事業担当
  g(486, 330, person({ skin: 'a', hair: 'long', look: 0, mouth: 'talk', top: C.green, style: 'jacket', h: 330,
    arms: arm('M-56 96C-84 140 -76 186 -40 206', C.green, [-18, 206], 'a') + arm('M56 96C92 116 116 96 124 58', C.green, [128, 36, 8], 'a', 'open') }), 1.2),
  // 右:広報担当
  g(752, 338, person({ skin: 'c', hair: 'short', beard: true, look: -1, top: C.white, style: 'shirt', h: 330,
    arms: arm('M56 96C84 150 70 190 30 206', C.white, [6, 210], 'c') + arm('M-56 96C-82 146 -74 186 -48 204', C.white, [-28, 212], 'c') }), 1.2),
  // テーブル
  r(3, 604, 954, 40, C.white, 0), r(70, 644, 820, 116, C.green, 0),
  laptopBack(196, 612, 1.05, codeMark(0, -52, 0.9)),
  p('M420 622L560 622L584 592L444 592Z', C.white), line(462, 607, 84, C.mid, 5),
  cup(632, 618),
  p('M690 622L842 622L816 584L700 584Z', C.yellow), line(722, 602, 80), p('M758 586L786 540', 'none', 'stroke-width="9"'),
].join(''))

// 開発者がデモやチュートリアルで試し、実際に使う
scenes.developer = svg(800, 600, C.soft, [
  flat(c(640, 150, 120, C.yellow)),
  windowBox(64, 60, 226, 158, C.white, `${c(113, 94, 34, C.yellow)}${p('M104 78V110L130 94Z', C.ink)}`),
  arrow('M304 140C340 140 352 160 356 190', [357, 204], 88),
  windowBox(236, 226, 300, 210, C.green, `<g stroke-width="8">${
    [[24, 62, 54, C.yellow], [92, 62, 90, C.white], [48, 90, 70, C.leaf], [132, 90, 60, C.white], [48, 118, 110, C.white], [48, 146, 46, C.yellow], [108, 146, 80, C.leaf], [24, 174, 40, C.yellow]]
      .map(([x, y, w, col]) => line(x, y, w, col, 9)).join('')}</g>`),
  g(612, 272, person({ skin: 'a', hair: 'bob', look: -1, top: C.yellow, style: 'hoodie', h: 260,
    arms: arm('M-54 98C-86 134 -96 158 -92 184', C.yellow, [-90, 204], 'a') + arm('M54 98C78 150 50 196 4 204', C.yellow, [-18, 206], 'a') }), 1.18),
  table(498, 800, 120),
  p('M432 520H604L584 488H452Z', C.leaf), line(470, 505, 98, C.ink, 4),
  p('M352 436V498M420 436V498', C.white), r(320, 490, 132, 14, C.leaf, 7),
  plant(136, 470, 1.1),
  cup(736, 512, C.green),
  check(238, 418, 1.1),
].join(''))

// 技術者の知見が、記事や登壇を通じて読者に届く
scenes.branding = svg(800, 600, C.yellow, [
  flat(p('M250 600V210C250 120 310 70 400 70C490 70 550 120 550 210V600Z', C.ivory)),
  // 記事
  g(400, 236, `${r(-104, -134, 208, 268, C.white, 8)}${r(-80, -110, 160, 88, C.green, 4)}${codeMark(0, -66, 1.05, C.white)}${
    line(-78, 8, 156)}${line(-78, 36, 156)}${line(-78, 64, 156)}${line(-78, 92, 92)}`),
  arrow('M232 176C250 160 262 156 270 156', [280, 156], 0),
  arrow('M516 156C534 156 548 164 560 180', [566, 188], 50),
  // 話す技術者
  g(150, 262, person({ skin: 'c', hair: 'bun', look: 1, mouth: 'talk', top: C.green, style: 'tee', h: 290,
    arms: arm('M-54 98C-82 142 -74 172 -44 188', C.green, [-24, 194], 'c') + mic(28, 76, 8) + arm('M54 98C90 142 78 152 44 128', C.green, [28, 114], 'c') }), 1.15),
  // 読む人
  g(656, 270, person({ skin: 'a', hair: 'side', glasses: true, look: -1, top: C.white, style: 'shirt', h: 290,
    arms: `${arm('M-54 98C-84 146 -78 178 -58 190', C.white, [-46, 184], 'a')}${arm('M54 98C84 146 78 178 58 190', C.white, [46, 184], 'a')}${r(-44, 122, 88, 104, C.leaf, 8)}${line(-26, 148, 52, C.ink, 4)}${line(-26, 168, 52, C.ink, 4)}${line(-26, 188, 32, C.ink, 4)}` }), 1.15),
  table(520, 800, 100),
  sheet(322, 548, { rot: -78, w: 80, h: 110, s: 0.8, picture: C.yellow }),
  g(470, 542, `${p('M-62 0C-42 -14 -20 -14 0 0C20 -14 42 -14 62 0V-34C42 -48 20 -48 0 -34C-20 -48 -42 -48 -62 -34Z', C.leaf)}${p('M0 0V-34')}`),
].join(''))

// 候補者が仕事や開発文化を知り、企業と対話して判断する
scenes.recruiting = svg(800, 600, C.green, [
  flat(p('M96 600V250C96 150 170 86 280 86H520C630 86 704 150 704 250V600Z', C.soft)),
  // 職務紹介
  g(400, 214, `${r(-88, -118, 176, 222, C.white, 8)}${c(0, -72, 24, C.yellow)}${p('M-36 -22C-32 -52 32 -52 36 -22Z', C.yellow)}${
    [8, 42, 76].map((y) => `${p(`M-62 ${y}l8 8l14 -16`, 'none', `stroke="${C.green}" stroke-width="6"`)}${line(-24, y, y === 76 ? 60 : 84)}`).join('')}`),
  // 候補者
  g(178, 282, person({ skin: 'b', hair: 'long', look: 1, top: C.yellow, style: 'shirt', h: 290,
    arms: arm('M-54 98C-82 148 -70 186 -30 198', C.yellow, [-8, 200], 'b') + arm('M54 98C82 146 72 182 42 200', C.yellow, [22, 206], 'b') }), 1.15),
  // 企業の担当者
  g(622, 282, person({ skin: 'a', hair: 'short', look: -1, mouth: 'talk', top: C.white, style: 'jacket', inner: C.leaf, h: 290,
    arms: arm('M54 98C82 148 70 186 30 198', C.white, [8, 200], 'a') + arm('M-54 98C-84 140 -108 142 -122 132', C.white, [-142, 122, -70], 'a', 'open') }), 1.15),
  bubble(60, 74, 128, 84, C.white, 'left', `<g stroke-width="7">${p('M48 32C48 14 80 14 80 32C80 44 64 42 64 54')}</g>${flat(c(64, 67, 4.5, C.ink))}`),
  bubble(614, 70, 132, 84, C.yellow, 'right', `${line(28, 32, 76)}${line(28, 54, 48)}`),
  table(528, 800, 90),
  laptopBack(622, 540, 0.72), cup(250, 548, C.leaf),
  sheet(390, 552, { rot: 82, w: 74, h: 112, s: 0.8, picture: C.leaf }),
].join(''))

// ユーザー同士が勉強会で知見を共有し、助け合う
scenes.community = svg(800, 600, C.soft, [
  flat(c(400, 250, 220, C.white)),
  // 奥の人たち
  g(214, 196, person({ skin: 'a', hair: 'side', look: 1, top: C.yellow, h: 260,
    arms: arm('M54 98C88 116 104 90 106 52', C.yellow, [108, 30, 6], 'a', 'open') + arm('M-54 98C-78 144 -60 180 -20 188', C.yellow, [2, 190], 'a') }), 1.06),
  g(400, 170, person({ skin: 'c', hair: 'curly', look: 0, mouth: 'talk', top: C.green, style: 'shirt', h: 280,
    arms: arm('M-54 98C-84 146 -76 176 -52 194', C.green, [-34, 200], 'c') + arm('M54 98C84 146 76 176 52 194', C.green, [34, 200], 'c') }), 1.06),
  g(590, 196, person({ skin: 'b', hair: 'bob', glasses: true, look: -1, top: C.white, style: 'hoodie', h: 260,
    arms: arm('M-54 98C-84 140 -92 160 -78 186', C.white, [-62, 196], 'b') + arm('M54 98C78 144 60 180 26 188', C.white, [4, 190], 'b') }), 1.06),
  // テーブル
  `<ellipse cx="400" cy="446" rx="318" ry="76" fill="${C.leaf}"/>`,
  laptopBack(400, 446, 0.86),
  sheet(240, 440, { rot: -66, w: 70, h: 96, s: 0.86, picture: C.yellow }),
  p('M520 452L596 438L612 466L536 482Z', C.yellow), line(546, 460, 44, C.ink, 4),
  cup(312, 484, C.white),
  // 手前の人たち
  g(196, 470, backView({ hair: 'long', skin: 'b', top: C.white, h: 180 }), 1.15),
  g(606, 474, backView({ hair: 'short', skin: 'c', top: C.green, h: 180, arms: arm('M58 100C96 80 104 40 100 6', C.green, [100, -18, 0], 'c', 'open') }), 1.15),
  bubble(56, 60, 112, 72, C.yellow, 'right', `<g stroke-width="7">${p('M36 38l14 14l26 -30')}</g>`),
  bubble(640, 66, 112, 72, C.white, 'left', `${line(26, 28, 60)}${line(26, 48, 38)}`),
].join(''))

// 登壇者と参加者がいて、次の行動につながるイベント
scenes.events = svg(800, 600, C.yellow, [
  r(150, 60, 500, 290, C.white, 6),
  // スクリーンの内容:次の一歩へ
  [[240, 262, C.leaf], [330, 222, C.mid], [420, 182, C.green]].map(([x, y, col]) => r(x, y, 90, 310 - y, col, 0)).join(''),
  p('M466 182V104'), p('M466 106H526L510 126L526 146H466Z', C.yellow),
  line(190, 100, 120, C.leaf, 9), line(190, 126, 76, C.leaf, 9),
  // ステージ
  r(-10, 392, 820, 230, C.green, 0),
  g(632, 236, person({ skin: 'a', hair: 'bun', look: -1, mouth: 'talk', top: C.white, style: 'jacket', inner: C.yellow, h: 200,
    arms: arm('M-54 98C-86 108 -102 86 -106 52', C.white, [-108, 30, -8], 'a', 'open') + arm('M54 98C78 140 60 160 34 168', C.white, [14, 170], 'a') }), 1.05),
  p('M552 402L716 402L700 520H568Z', C.leaf), r(540, 386, 188, 22, C.white, 6), mic(596, 344, -10),
  // 参加者
  g(120, 452, backView({ hair: 'bob', skin: 'a', top: C.white, h: 200 }), 1.05),
  g(286, 470, backView({ hair: 'curly', skin: 'c', top: C.yellow, h: 200, arms: arm('M58 100C92 80 98 40 94 -6', C.yellow, [94, -30, 0], 'c', 'open') }), 1.05),
  g(462, 462, backView({ hair: 'bun', skin: 'a', top: C.leaf, h: 200 }), 1.05),
  g(700, 520, backView({ hair: 'long', skin: 'b', top: C.yellow, h: 200 }), 1.05),
].join(''))

// 話者と聴衆が、双方向に対話する
scenes.speaking = svg(800, 600, C.soft, [
  flat(p('M0 600V430H800V600Z', C.leaf)),
  g(0, 0, `${r(330, 64, 390, 250, C.white, 8)}${c(456, 190, 58, C.yellow)}${c(520, 190, 58, 'none')}${line(604, 150, 80)}${line(604, 178, 80)}${line(604, 206, 50)}`),
  g(198, 224, person({ skin: 'b', hair: 'bob', look: 1, mouth: 'talk', top: C.green, style: 'jacket', inner: C.white, h: 330,
    arms: `${mic(-26, 74, -8)}${arm('M-54 98C-90 142 -78 152 -44 126', C.green, [-26, 112], 'b')}${arm('M54 98C96 128 120 112 136 84', C.green, [146, 64, 30], 'b', 'open')}` }), 1.22),
  bubble(560, 250, 128, 82, C.yellow, 'left', `<g stroke-width="7">${p('M48 32C48 14 80 14 80 32C80 44 64 42 64 54')}</g>${flat(c(64, 67, 4.5, C.ink))}`),
  g(352, 462, backView({ hair: 'short', skin: 'c', top: C.yellow, h: 180 }), 1.1),
  g(536, 438, backView({ hair: 'bun', skin: 'a', top: C.white, h: 200, arms: arm('M58 100C94 80 102 44 98 10', C.white, [98, -14, 0], 'a', 'open') }), 1.1),
  g(716, 468, backView({ hair: 'curly', skin: 'b', top: C.green, h: 180 }), 1.1),
].join(''))

// 支援の進め方:5つの段階
const icon = (body) => svg(160, 160, null, flat(c(80, 84, 66, C.soft)) + body)
scenes['step-1'] = icon([ // 現状理解:資料を調べる
  r(34, 22, 78, 104, C.white, 5), line(50, 46, 46), line(50, 66, 46), line(50, 86, 26),
  p('M112 116L136 142', 'none', 'stroke-width="13"'), c(94, 96, 27, C.yellow), p('M82 92A14 14 0 0 1 96 82'),
].join(''))
scenes['step-2'] = icon([ // 戦略設計:道筋を描く
  p('M22 44L62 30L100 44L138 30V122L100 136L62 122L22 136Z', C.white), p('M62 30V122M100 44V136'),
  p('M40 108C56 84 76 112 92 84S116 74 120 62', 'none', `stroke="${C.green}" stroke-dasharray="1 11" stroke-width="6"`),
  c(40, 110, 7, C.green), p('M120 62C104 44 108 26 120 26S136 44 120 62Z', C.yellow),
].join(''))
scenes['step-3'] = icon([ // 実行:一つずつ進める
  r(32, 34, 88, 102, C.white, 6), r(56, 22, 40, 22, C.leaf, 5),
  p('M48 66l7 7l12 -14M48 92l7 7l12 -14', 'none', `stroke="${C.green}" stroke-width="6"`), line(80, 66, 26), line(80, 92, 26), line(50, 116, 30),
  `<g transform="translate(112 104) rotate(38)">${p('M-10 -46H10V22L0 40L-10 22Z', C.yellow)}${p('M-10 22H10')}</g>`,
].join(''))
scenes['step-4'] = icon([ // 測定・改善:結果を見て次に回す
  r(30, 88, 24, 44, C.leaf, 0), r(68, 66, 24, 66, C.mid, 0), r(106, 44, 24, 88, C.green, 0), line(20, 132, 120),
  p('M30 62C44 30 76 18 100 26'), p('M88 14L104 27L88 40'),
].join(''))
scenes['step-5'] = icon([ // 仕組み化:手順書として残す
  p('M34 104V40C34 30 40 26 50 26H122V108H50C40 108 34 112 34 120C34 130 40 134 50 134H122V108', C.white),
  p('M34 40C34 30 40 26 50 26H122V108H50C40 108 34 112 34 120Z', C.yellow), r(62, 46, 42, 28, C.white, 3), line(72, 60, 22, C.ink, 4), p('M52 121H112'),
].join(''))

mkdirSync(OUT, { recursive: true })
for (const [name, content] of Object.entries(scenes)) writeFileSync(`${OUT}${name}.svg`, content)
console.log(`${Object.keys(scenes).length} illustrations → public/images/illust/`)
