import PixelSprite from './PixelSprite'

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
