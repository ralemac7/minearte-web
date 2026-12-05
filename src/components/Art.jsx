import PixelSprite, {
  DIAMOND,
  EMERALD,
  GOLD,
  SWORD,
  PICKAXE,
  APPLE,
  TORCH,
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

/** Composiciones de iconos para rellenar tarjetas */
function Spr({ s, size = 5, className = '' }) {
  return <PixelSprite {...s} size={size} className={className} />
}

const SCENES = {
  economia: (
    <>
      <IsoBlock kind="gold" size={72} />
      <div className="flex flex-col items-center gap-1">
        <Spr s={EMERALD} size={5} />
        <Spr s={GOLD} size={5} />
      </div>
      <Spr s={DIAMOND} size={4} className="hidden sm:block" />
    </>
  ),
  reinos: (
    <>
      <IsoBlock kind="grass" size={72} />
      <IsoBlock kind="stone" size={56} className="-ml-4 mt-6" />
      <Spr s={TORCH} size={7} className="hidden sm:block" />
    </>
  ),
  mazmorras: (
    <>
      <Spr s={SWORD} size={5} />
      <IsoBlock kind="diamond" size={56} />
      <Spr s={PICKAXE} size={5} />
    </>
  ),
  eventos: (
    <>
      <Spr s={APPLE} size={5} />
      <Spr s={HEART} size={6} />
      <Spr s={DIAMOND} size={5} />
      <Spr s={GOLD} size={5} className="hidden xl:block" />
    </>
  ),
}

export function Scene({ name, accent = '#f5a623', className = '' }) {
  return (
    <div
      aria-hidden
      className={`relative flex items-center justify-center gap-2 overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${accent}26, ${accent}0d 60%, transparent)` }}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `radial-gradient(${accent}33 2px, transparent 2px)`,
          backgroundSize: '16px 16px',
        }}
      />
      <div className="relative flex items-center justify-center gap-3 drop-shadow-[0_8px_6px_rgba(60,40,10,0.22)]">
        {SCENES[name]}
      </div>
    </div>
  )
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


