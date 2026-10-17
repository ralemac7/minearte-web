/** Dibuja pixel-art a partir de filas de texto y una paleta. '.' = transparente. */
export default function PixelSprite({ rows, palette, size = 4, className = '', style }) {
  const h = rows.length
  const w = rows[0].length
  const rects = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = palette[row[x]]
      if (c) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c} />)
    }
  })
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w * size}
      height={h * size}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden
    >
      {rects}
    </svg>
  )
}

const DIAMOND_ROWS = [
  '..bbbbbbb..',
  '.bcwcccddb.',
  'bcwccccdddb',
  'bccccccdddb',
  '.bcccccddb.',
  '..bcccddb..',
  '...bcddb...',
  '....bdb....',
  '.....b.....',
]

export const DIAMOND = {
  rows: DIAMOND_ROWS,
  palette: { b: '#0b6b73', c: '#4ff0e0', w: '#c9fffa', d: '#1fb5b0' },
}

export const EMERALD = {
  rows: DIAMOND_ROWS,
  palette: { b: '#0a5c25', c: '#4ce07a', w: '#d2ffe0', d: '#1fa04a' },
}

export const GOLD = {
  rows: DIAMOND_ROWS,
  palette: { b: '#8a5a00', c: '#ffd23f', w: '#fff4b8', d: '#e09a10' },
}

export const SWORD = {
  rows: [
    '..........bb',
    '.........bcb',
    '........bcb.',
    '.......bcb..',
    '......bcb...',
    '.bb..bcb....',
    '..bbbcb.....',
    '...bbb......',
    '..bgbbb.....',
    '.bgb........',
    'bgb.........',
    '.b..........',
  ],
  palette: { b: '#2f3b3d', c: '#7fe8f5', g: '#8a5a35' },
}

export const PICKAXE = {
  rows: [
    '..bbbbbbbb..',
    '.bccccccccb.',
    'bcccbbbbcccb',
    'bcb..bgb.bcb',
    'bb...bgb..bb',
    '.....bgb....',
    '.....bgb....',
    '.....bgb....',
    '.....bgb....',
    '.....bgb....',
    '.....bgb....',
    '......b.....',
  ],
  palette: { b: '#3a3a3a', c: '#dcdcdc', g: '#9a6a3a' },
}

export const APPLE = {
  rows: [
    '.....g..',
    '..ggg.g.',
    '.rrrrrr.',
    'rrhrrrrr',
    'rrrrrrrr',
    'rrrrrrrr',
    '.rrrrrr.',
    '..rr.rr.',
  ],
  palette: { r: '#d82a2a', h: '#ff9c9c', g: '#3d8f2a' },
}

export const TORCH = {
  rows: ['.y.', 'yoy', '.o.', '.b.', '.b.', '.b.', '.b.', '.b.'],
  palette: { y: '#ffe45c', o: '#ff9d1c', b: '#8a5a35' },
}

/** Mascota estilo "Wumpus" dibujada a mano en pixel-art (versión propia, no es un asset oficial) */
export const WUMPUS = {
  rows: [
    '................',
    '....oooooooo....',
    '..oobbbbbbbboo..',
    '.oblllbbbbbbbbo.',
    '.obwwwwbbwwwwbo.',
    '.obwppwbbwppwbo.',
    '.obwppwbbwppwbo.',
    '.obwwwwbbwwwwbo.',
    '.obbbbbbbbbbbbo.',
    '.obbbmmmmmmbbbo.',
    '..obbbbmmbbbbo..',
    '..oobbbbbbbboo..',
    '...ooobbbbooo...',
    '....oo....oo....',
  ],
  palette: { o: '#2f3a9e', b: '#8c9bff', l: '#c3ccff', w: '#ffffff', p: '#1b1b3a', m: '#1b1b3a' },
}

export const HEART = {
  rows: ['.rr.rr.', 'rhrrrrr', 'rrrrrrr', 'rrrrrrd', '.rrrrd.', '..rrd..', '...d...'],
  palette: { r: '#e22d2d', h: '#ff9c9c', d: '#a01212' },
}

export const CLOUD = {
  rows: [
    '.....wwww.........',
    '...wwwwwwww.wwww..',
    '..wwwwwwwwwwwwwwww',
    '.wwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwww',
    'sswwwwwwwwwwwwwwss',
  ],
  palette: { w: '#ffffff', s: '#dbeefb' },
}

export const SUN = {
  rows: [
    '..yyyyyy..',
    '.yyyyyyyy.',
    'yyyyyyyyyy',
    'yyyyyyyyyy',
    'yyyyyyyyyy',
    'yyyyyyyyyy',
    'yyyyyyyyyy',
    'yyyyyyyyyy',
    '.yyyyyyyy.',
    '..yyyyyy..',
  ],
  palette: { y: '#ffe45c' },
}

/** Bloque isométrico estilo Minecraft */
const BLOCKS = {
  grass: { top: '#66b843', l: '#8a5a35', r: '#6b4526', sl: '#4f9a31', sr: '#3f7f28', dot: '#a47348' },
  dirt: { top: '#8a5a35', l: '#7a4f2d', r: '#5f3d21', sl: '#7a4f2d', sr: '#5f3d21', dot: '#a47348' },
  stone: { top: '#9a9a9a', l: '#808080', r: '#666666', sl: '#808080', sr: '#666666', dot: '#b5b5b5' },
  gold: { top: '#ffe066', l: '#f0b429', r: '#c98a10', sl: '#f0b429', sr: '#c98a10', dot: '#fff4b8' },
  diamond: { top: '#9a9a9a', l: '#808080', r: '#666666', sl: '#808080', sr: '#666666', dot: '#4ff0e0' },
}

export function IsoBlock({ kind = 'grass', size = 80, className = '', style }) {
  const c = BLOCKS[kind]
  const grass = kind === 'grass'
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} shapeRendering="crispEdges" className={className} style={style} aria-hidden>
      <polygon points="50,0 100,25 50,50 0,25" fill={c.top} />
      <polygon points="0,25 50,50 50,100 0,75" fill={c.l} />
      <polygon points="100,25 50,50 50,100 100,75" fill={c.r} />
      {grass && (
        <>
          <polygon points="0,25 50,50 50,64 0,39" fill={c.sl} />
          <polygon points="100,25 50,50 50,64 100,39" fill={c.sr} />
        </>
      )}
      <g fill={c.dot}>
        <rect x="10" y="62" width="8" height="8" />
        <rect x="28" y="74" width="8" height="8" />
        <rect x="64" y="70" width="8" height="8" />
        <rect x="82" y="56" width="8" height="8" />
        <rect x="38" y="60" width="6" height="6" />
      </g>
      <polyline points="0,25 50,50 100,25" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2" />
      <polyline points="50,50 50,100" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2" />
    </svg>
  )
}
