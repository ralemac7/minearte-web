export const SERVER = {
  name: 'Minearte Survival',
  mode: 'Survival Custom',
  version: '26.3',
  javaIp: 'mc.minearte.net',
  bedrockIp: 'mc.minearte.net',
  bedrockPort: '19132',
  discord: 'https://discord.minearte.net',
  // Enlaces opcionales: si se rellenan, aparece el botón correspondiente en la sección de rangos.
  voteUrl: 'https://www.40servidoresmc.es/minearte-survival/votar',
  twitchUrl: 'https://www.twitch.tv/petecuh', // canal de Twitch
  shopUrl: '/tienda/',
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

// how: 'vote' (40servidoresmc) | 'twitch' (suscripción) | 'shop' (tienda)
export const RANKS = [
  {
    name: 'VIP',
    how: 'vote',
    howTitle: 'Se consigue votando',
    howText: 'Vota al servidor en 40servidoresmc y consigue el rango VIP.',
    perks: ['Prefijo VIP en el chat y el tab', 'Kit de recursos de VIP', 'Hogares extra', 'Colores de chat'],
  },
  {
    name: 'Arte',
    how: 'shop',
    also: 'twitch',
    howTitle: 'En la tienda o con tu suscripción',
    howText: 'Cómpralo en la tienda o consíguelo suscribiéndote al canal de Twitch.',
    perks: ['Prefijo Arte exclusivo en el chat y el tab', 'Cosméticos exclusivos', 'Hogares extra', 'Apoyas directamente al canal'],
  },
  {
    name: 'Arte+',
    how: 'shop',
    howTitle: 'Disponible en la tienda',
    howText: 'Consigue el rango Arte+ en la tienda del servidor.',
    featured: true,
    perks: ['Todas las ventajas de Arte', 'Prefijo Arte+ en el chat y el tab', 'Más cosméticos', 'Más hogares'],
  },
]


// Reglas del servidor (página /reglas/). Cada bloque es una categoría con su lista de normas.
// Son de ejemplo: edita aquí los textos y se actualiza la página.
export const RULES = [
  {
    title: 'Respeto',
    items: [
      'Trata a todos los jugadores y al staff con respeto. Los insultos, las burlas y el acoso no se toleran.',
      'No se permite la discriminación de ningún tipo ni los mensajes de odio.',
      'Evita el spam, las mayúsculas excesivas y el flood en el chat.',
    ],
  },
  {
    title: 'Juego limpio',
    items: [
      'Está prohibido usar hacks, autoclickers, x-ray o cualquier modificación que dé ventaja injusta.',
      'No se permite aprovechar bugs ni duplicar objetos. Si encuentras uno, avisa al staff.',
      'No intentes evadir una sanción con otra cuenta.',
    ],
  },
  {
    title: 'Construcciones y protecciones',
    items: [
      'El grifeo está prohibido: no destruyas ni modifiques construcciones ajenas sin permiso.',
      'Reclama tus terrenos con el sistema de protecciones y respeta los de los demás.',
      'Las construcciones ofensivas o que causen lag pueden ser retiradas por el staff.',
    ],
  },
  {
    title: 'Economía',
    items: [
      'Las estafas en tiendas y mercados están prohibidas y se sancionan.',
      'No se permite comprar o vender objetos, rangos o cuentas por dinero real fuera de la tienda oficial.',
    ],
  },
  {
    title: 'Publicidad y cuentas',
    items: [
      'No se permite hacer publicidad de otros servidores, canales o webs.',
      'No compartas datos personales tuyos ni de otros jugadores.',
      'Eres responsable de tu cuenta: no la prestes ni compartas tu contraseña.',
    ],
  },
  {
    title: 'Staff y sanciones',
    items: [
      'Las decisiones del staff se respetan. Si no estás de acuerdo, discútelo con calma en el Discord.',
      'Las sanciones dependen de la gravedad y de si hay reincidencia: pueden ir desde un aviso hasta un baneo permanente.',
      'El staff puede sancionar conductas no recogidas aquí si perjudican al servidor o a la comunidad.',
    ],
  },
]
