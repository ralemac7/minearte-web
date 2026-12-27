export const SERVER = {
  name: 'Minearte Survival',
  mode: 'Survival Custom',
  javaIp: 'mc.minearte.net',
  bedrockIp: 'mc.minearte.net',
  bedrockPort: '19132',
  discord: 'https://discord.minearte.net',
  // Enlaces opcionales: si se rellenan, aparece el botón correspondiente en la sección de rangos.
  voteUrl: 'https://www.40servidoresmc.es/minearte-survival/votar',
  twitchUrl: 'https://www.twitch.tv/petecuh', // canal de Twitch
  shopUrl: '/tienda/',
  instagramUrl: 'https://www.instagram.com/mineartesurv/',
  tiktokUrl: 'https://www.tiktok.com/@minearte.net',
  youtubeUrl: 'https://youtube.com/@mineartesurv',
  xUrl: 'https://x.com/MinearteSurv',
  email: 'contacto.minearte@gmail.com',
  statusApi: 'https://api.mcsrvstat.us/2/mc.minearte.net',
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Características', href: '/#caracteristicas' },
  { label: 'Rangos', href: '/#rangos' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Reglas', href: '/reglas/' },
  { label: 'Tienda', href: SERVER.shopUrl },
]

export const FAQ = [
  {
    q: '¿Cómo entro desde Minecraft Java?',
    a: 'Abre Minecraft Java Edition con la última versión compatible, ve a Multijugador → Añadir servidor y escribe mc.minearte.net como dirección. No necesitas indicar puerto.',
  },
  {
    q: '¿Cómo entro desde Bedrock, móvil o consolas?',
    a: 'En Bedrock ve a Jugar → Servidores → Añadir servidor. Escribe mc.minearte.net como dirección y 19132 como puerto. En Xbox, PlayStation y Switch, Mojang bloquea añadir servidores externos desde el menú: puedes hacerlo con un truco de DNS o enlazando tu cuenta desde nuestro Discord, donde te ayudamos paso a paso.',
  },
  {
    q: '¿Qué versión necesito?',
    a: 'La última versión compatible con el servidor. Si tienes dudas, pregúntanos en Discord. Java y Bedrock juegan juntos gracias al crossplay.',
  },
  {
    q: '¿Qué normas básicas hay?',
    a: 'Respeto entre jugadores, nada de hacks ni autoclickers, cero grifeo, sin estafas en la economía y sin publicidad de otros servidores.',
    link: { href: '/reglas/', label: 'Ver todas las normas' },
  },
  {
    q: '¿Cómo protejo mis construcciones?',
    a: 'Con las protecciones anti-grifeo reclamas tus terrenos y decides quién puede construir, abrir cofres o interactuar en ellos.',
  },
  {
    q: '¿Los rangos dan ventajas injustas?',
    a: 'No. Los rangos son comodidades y cosméticos. El rango VIP se consigue votando al servidor en 40servidoresmc, el rango Arte en la tienda o suscribiéndote en Twitch, y el rango Arte+ en la tienda. Todo lo importante del progreso se consigue jugando.',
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
    title: 'Protecciones',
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

// how: 'vote' (40servidoresmc) | 'twitch' (suscripción) | 'shop' (tienda)
export const RANKS = [
  {
    name: 'VIP',
    how: 'vote',
    howTitle: 'Se consigue votando',
    howText: 'Vota al servidor en 40servidoresmc y consigue el rango VIP.',
    // si la lista queda vacía, la tarjeta pone "disponibles próximamente"
    perks: [
      'Prefijo VIP',
      '5 homes y 4 protecciones',
      '2 trabajos y 2 filas de mochila',
      '10 objetos en subasta a la vez',
      '/workbench y /back',
      '/rtp (espera de 7 minutos)',
      'Kit común cada 7 días',
    ],
  },
  {
    name: 'Arte',
    how: 'shop',
    also: 'twitch',
    howTitle: 'En la tienda o con tu suscripción',
    howText: 'Cómpralo en la tienda o consíguelo suscribiéndote al canal de Twitch.',
    perks: [
      'Prefijo Arte y colores en el chat',
      '7 homes y 5 protecciones',
      '3 trabajos y 3 filas de mochila',
      '15 objetos en subasta a la vez',
      '/enderchest, /rename, /bottle y /back al morir',
      '/rtp (espera de 5 minutos)',
      'Recoge spawners con toque de seda',
    ],
  },
  {
    name: 'Arte+',
    how: 'shop',
    howTitle: 'Disponible en la tienda',
    howText: 'Consigue el rango Arte+ exclusivamente en la tienda del servidor.',
    featured: true,
    perks: [
      'Todo lo de Arte, con prefijo Arte+',
      'Tags de banderas de 21 países para el chat y el tab',
      '10 homes y 6 protecciones',
      '4 trabajos y 4 filas de mochila',
      '20 objetos en subasta a la vez',
      '/anvil para abrir un yunque',
      '/rtp (espera de 2 minutos)',
      'Recupera recompensas diarias perdidas',
    ],
  },
]


// Reglas del servidor (página /reglas/). Cada bloque es una categoría con su lista de normas.
// Son las mismas que se muestran dentro del juego.
export const RULES = [
  {
    title: 'Chat',
    items: [
      'Respeta a todos: sin insultos, acoso ni discriminación.',
      'Sin spam, flood, abuso de mayúsculas ni publicidad.',
      'No compartas datos personales tuyos ni de otros.',
    ],
  },
  {
    title: 'Juego limpio',
    items: [
      'Prohibidos hacks, x-ray, autoclicker y macros.',
      'Si encuentras un bug o dupe, repórtalo y no lo uses.',
      'Una cuenta por persona: nada de multicuentas.',
    ],
  },
  {
    title: 'Convivencia',
    items: [
      'Prohibido el griefing y el robo, aunque no haya protección.',
      'No construyas pegado a otros jugadores sin su permiso.',
      'Nada de construcciones ofensivas ni máquinas de lag.',
      'Prohibidas las trampas con /tpa y matar en bucle.',
    ],
  },
  {
    title: 'Economía',
    items: [
      'Prohibido estafar en /trade, /ah o tiendas de cofre.',
      'No vendas cuentas ni objetos por dinero real.',
    ],
  },
  {
    title: 'Staff',
    items: [
      'Haz caso al staff y no te hagas pasar por él.',
      'Evadir una sanción con otra cuenta es baneo permanente.',
    ],
  },
]
