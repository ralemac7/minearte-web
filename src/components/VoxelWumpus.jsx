/**
 * Mascota "tipo Wumpus" modelada con vóxeles y renderizada en 3D (SVG, vista 3/4).
 * Modelo propio, dibujado a mano: no es un asset oficial de Discord.
 * Ejes: x derecha, y arriba, z hacia el espectador.
 */

const BODY = ['#7aa7ff', '#6c9bff', '#82aeff', '#729fff']
const DARK = ['#5f8ff5', '#5584ec', '#6a98fa']
const LIGHT = ['#cfe0ff', '#c2d7ff', '#dbe8ff']
const EYE = ['#17172b']
const NOSE = ['#3b55e0']
const LEAF = ['#3fc23f', '#35b035']
const STEM = ['#2f9a2f']

const vox = new Map()
const key = (x, y, z) => `${x},${y},${z}`
const put = (x, y, z, c) => vox.set(key(x, y, z), c)
const del = (x, y, z) => vox.delete(key(x, y, z))
const has = (x, y, z) => vox.has(key(x, y, z))

function box(x0, x1, y0, y1, z0, z1, c) {
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) put(x, y, z, c)
}

/* ---------- piernas y pies ---------- */
box(4, 6, 0, 3, 3, 6, DARK)
box(9, 11, 0, 3, 3, 6, DARK)
box(4, 6, 0, 1, 7, 8, DARK)
box(9, 11, 0, 1, 7, 8, DARK)

/* ---------- cuerpo ---------- */
box(3, 12, 4, 10, 2, 7, BODY)
box(5, 10, 5, 9, 8, 8, LIGHT) // barriga
box(3, 12, 4, 4, 2, 2, DARK)

/* ---------- brazos ---------- */
box(13, 14, 3, 9, 3, 6, DARK) // derecho, colgando
box(13, 14, 2, 3, 3, 6, BODY)
box(-3, 2, 7, 9, 3, 5, DARK) // izquierdo: brazo extendido hacia fuera
box(-6, -4, 8, 12, 3, 5, BODY) // mano levantada saludando
box(-6, -4, 12, 12, 3, 5, LIGHT)

/* ---------- cabeza ---------- */
box(0, 15, 11, 21, 0, 8, BODY)
// bordes redondeados
for (let z = 0; z <= 8; z++) {
  ;[0, 15].forEach((x) => {
    del(x, 21, z)
    del(x, 11, z)
  })
}
for (let y = 11; y <= 21; y++) {
  ;[0, 15].forEach((x) => {
    del(x, y, 8)
    del(x, y, 0)
  })
}
for (let x = 0; x <= 15; x++) {
  del(x, 21, 8)
  del(x, 21, 0)
}
// cara: hocico claro que sobresale hacia delante
box(4, 11, 12, 17, 8, 9, LIGHT)
del(4, 12, 9)
del(11, 12, 9)
del(4, 17, 9)
del(11, 17, 9)
box(2, 3, 13, 19, 8, 8, EYE) // ojo izquierdo (alto y estrecho)
box(12, 13, 13, 19, 8, 8, EYE) // ojo derecho
put(3, 19, 8, '#7e9bff') // brillo de los ojos
put(13, 19, 8, '#7e9bff')
// ventanas de la nariz y boca sobre el hocico
box(6, 6, 14, 15, 9, 9, NOSE)
box(9, 9, 14, 15, 9, 9, NOSE)
box(7, 8, 12, 12, 9, 9, NOSE)

/* ---------- orejas grandes ---------- */
box(16, 18, 12, 20, 1, 7, DARK)
del(18, 20, 1)
del(18, 20, 7)
del(18, 12, 1)
del(18, 12, 7)
box(18, 18, 13, 19, 2, 6, LIGHT)
box(-3, -1, 12, 20, 1, 7, DARK)

/* ---------- brote ---------- */
box(7, 8, 22, 23, 3, 4, STEM)
box(6, 9, 24, 24, 2, 5, LEAF)
box(9, 11, 23, 23, 3, 4, LEAF)

/* ---------- render ---------- */
const YAW = (28 * Math.PI) / 180
const PITCH = (24 * Math.PI) / 180
const cy = Math.cos(YAW)
const sy_ = Math.sin(YAW)
const cp = Math.cos(PITCH)
const sp = Math.sin(PITCH)

const P = (x, y, z) => {
  const d = x * sy_ + z * cy
  return [x * cy - z * sy_, d * sp - y * cp]
}

function hash(x, y, z) {
  return (Math.imul(x + 31, 73856093) ^ Math.imul(y + 17, 19349663) ^ Math.imul(z + 7, 83492791)) >>> 0
}

function pick(c, x, y, z) {
  return typeof c === 'string' ? c : c[hash(x, y, z) % c.length]
}

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16)
  const ch = (v) => Math.max(0, Math.min(255, Math.round(v * f)))
  return `rgb(${ch((n >> 16) & 255)},${ch((n >> 8) & 255)},${ch(n & 255)})`
}

function build() {
  const order = (x, y, z) => x * sy_ * cp + z * cy * cp + y * sp
  const cells = [...vox.entries()]
    .map(([k, c]) => ({ p: k.split(',').map(Number), c }))
    .sort((a, b) => order(...a.p) - order(...b.p))

  const polys = []
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity

  const add = (pts, fill) => {
    pts.forEach(([px, py]) => {
      minX = Math.min(minX, px)
      maxX = Math.max(maxX, px)
      minY = Math.min(minY, py)
      maxY = Math.max(maxY, py)
    })
    polys.push({ points: pts.map(([px, py]) => `${px.toFixed(3)},${py.toFixed(3)}`).join(' '), fill })
  }

  for (const {
    p: [x, y, z],
    c,
  } of cells) {
    const base = pick(c, x, y, z)
    const lit = 0.9 + Math.min(1, y / 24) * 0.14
    if (!has(x, y + 1, z)) {
      add([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], shade(base, 1.12 * lit))
    }
    if (!has(x, y, z + 1)) {
      add([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], shade(base, 1.0 * lit))
    }
    if (!has(x + 1, y, z)) {
      add([P(x + 1, y, z), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z)], shade(base, 0.74 * lit))
    }
  }

  return { polys, viewBox: `${minX - 0.2} ${minY - 0.2} ${maxX - minX + 0.4} ${maxY - minY + 0.4}` }
}

const MODEL = build()

export default function VoxelWumpus({ className = '' }) {
  return (
    <svg
      viewBox={MODEL.viewBox}
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Mascota de la comunidad en versión voxel"
    >
      {MODEL.polys.map((p, i) => (
        <polygon key={i} points={p.points} fill={p.fill} stroke={p.fill} strokeWidth="0.05" strokeLinejoin="round" />
      ))}
    </svg>
  )
}
