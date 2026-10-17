export const SERVER = {
  name: 'Minearte Survival',
  mode: 'Survival Custom',
  version: '26.3',
  javaIp: 'mc.minearte.net',
  bedrockIp: 'mc.minearte.net',
  bedrockPort: '19132',
  discord: 'https://discord.minearte.net',
  store: 'https://tienda.minearte.net',
  statusApi: 'https://api.mcsrvstat.us/2/mc.minearte.net',
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Estado', href: '#estado' },
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Rangos', href: '#rangos' },
  { label: 'FAQ', href: '#faq' },
]

export const FAQ = [
  {
    q: '¿Cómo entro desde Minecraft Java?',
    a: 'Abre Minecraft Java Edition con la versión 26.3, ve a Multijugador → Añadir servidor y escribe mc.minearte.net como dirección. No necesitas indicar puerto.',
  },
  {
    q: '¿Cómo entro desde Bedrock, móvil o consolas?',
    a: 'En Bedrock ve a Jugar → Servidores → Añadir servidor. Escribe mc.minearte.net como dirección y 19132 como puerto. En Xbox, PlayStation y Switch, Mojang bloquea añadir servidores externos desde el menú: puedes hacerlo con un truco de DNS o enlazando tu cuenta desde nuestro Discord, donde te ayudamos paso a paso.',
  },
  {
    q: '¿Qué versión necesito?',
    a: 'La versión 26.3, que es la última compatible con el servidor. Java y Bedrock juegan juntos gracias al crossplay.',
  },
  {
    q: '¿Qué normas básicas hay?',
    a: 'Respeto entre jugadores, nada de hacks ni autoclickers, cero grifeo, sin estafas en la economía y sin publicidad de otros servidores. Las normas completas están fijadas en nuestro Discord.',
  },
  {
    q: '¿Cómo protejo mis construcciones?',
    a: 'Con el sistema de Reinos y protecciones anti-grifeo reclamas tus terrenos y decides quién puede construir, abrir cofres o interactuar en ellos.',
  },
  {
    q: '¿Los rangos dan ventajas injustas?',
    a: 'No. Los rangos de apoyo son comodidades y cosméticos que ayudan a mantener el servidor. Todo lo importante del progreso se consigue jugando.',
  },
]

export const FEATURES = [
  {
    icon: 'Coins',
    title: 'Economía de jugadores',
    text: 'Los precios los marcáis vosotros. Comercia en tiendas y mercados, vende tus cosechas y construye tu fortuna con una economía guiada por la comunidad.',
    tag: 'Oferta y demanda',
  },
  {
    icon: 'ShieldCheck',
    title: 'Reinos y protecciones',
    text: 'Reclama tu territorio, invita a tus amigos y duerme tranquilo: protecciones anti-grifeo que cuidan cada cofre y cada construcción.',
    tag: 'Anti-grifeo',
  },
  {
    icon: 'Swords',
    title: 'Mazmorras y misiones',
    text: 'Dungeons personalizadas, jefes únicos y misiones exclusivas con recompensas que no encontrarás en ningún otro servidor.',
    tag: 'Contenido custom',
  },
  {
    icon: 'CalendarDays',
    title: 'Eventos semanales',
    text: 'Cada semana hay algo nuevo: concursos de construcción, cacerías, torneos y sorpresas con premios para toda la comunidad.',
    tag: 'Cada semana',
  },
]

export const RANKS = [
  {
    name: 'VIP',
    color: 'from-lime-500 to-emerald-500',
    perks: ['Prefijo VIP en chat y tab', 'Kit semanal de recursos', '2 hogares extra', 'Acceso a colores de chat'],
  },
  {
    name: 'VIP+',
    color: 'from-sky-500 to-blue-500',
    perks: ['Todo lo de VIP', 'Kit diario de comida', '4 hogares extra', 'Partículas cosméticas', 'Canal VIP en Discord'],
  },
  {
    name: 'MVP',
    color: 'from-amber-500 to-orange-500',
    featured: true,
    perks: ['Todo lo de VIP+', 'Reino ampliado', '6 hogares extra', 'Mascotas y sombreros cosméticos', 'Acceso anticipado a eventos'],
  },
  {
    name: 'Legend',
    color: 'from-fuchsia-500 to-purple-600',
    perks: ['Todo lo de MVP', 'Prefijo animado exclusivo', 'Hogares ilimitados', 'Cosméticos únicos Legend', 'Voz en las encuestas de novedades'],
  },
]
