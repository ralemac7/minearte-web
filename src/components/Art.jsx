import PixelSprite, {
  DIAMOND,
  EMERALD,
  GOLD,
  HEART,
  IsoBlock,
} from './PixelSprite'

/** Avatar de jugador genérico (cabeza + hombros) en pixel-art */
const HEAD_ROWS = [
  'hhhhhhhh',
  'hhhhhhhh',
  'hssssssh',
  'swbssbws',
  'ssssssss',
  'ssmmmmss',
  'ssssssss',
  'tttttttt',
  'tttttttt',
]

export const SKINS = {
  a: { h: '#4b2e1a', s: '#e8b48a', t: '#2f7fd1' },
  b: { h: '#1f1f1f', s: '#b97a4f', t: '#d94a3a' },
  c: { h: '#e6c14a', s: '#f3c9a4', t: '#3aa655' },
  d: { h: '#7a3b1d', s: '#8a5a3a', t: '#8a4fd1' },
}

export function PlayerHead({ skin = 'a', size = 6, className = '' }) {
  const p = SKINS[skin]
  return (
    <PixelSprite
      rows={HEAD_ROWS}
      size={size}
      className={className}
      palette={{ h: p.h, s: p.s, t: p.t, w: '#ffffff', b: '#3a2a8a', m: '#8a4a3a' }}
    />
  )
}

/** Composiciones pixel-art de cada rango */
function Spr({ s, size = 5, className = '' }) {
  return <PixelSprite {...s} size={size} className={className} />
}

export function RankArt({ name }) {
  const map = {
    VIP: <Spr s={EMERALD} size={7} />,
    'VIP+': <Spr s={DIAMOND} size={7} />,
    MVP: <Spr s={GOLD} size={7} />,
    Arte: (
      <div className="flex items-end gap-2">
        <Spr s={GOLD} size={5} />
        <IsoBlock kind="gold" size={52} />
        <Spr s={DIAMOND} size={5} />
      </div>
    ),
    'Arte+': (
      <div className="flex items-end gap-2">
        <Spr s={DIAMOND} size={5} />
        <IsoBlock kind="gold" size={64} />
        <Spr s={EMERALD} size={5} />
      </div>
    ),
    Legend: (
      <div className="flex items-end gap-1">
        <Spr s={HEART} size={5} />
        <IsoBlock kind="diamond" size={56} />
        <Spr s={HEART} size={5} />
      </div>
    ),
  }
  return map[name]
}


