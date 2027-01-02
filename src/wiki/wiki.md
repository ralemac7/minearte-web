<!--
NOTAS PARA EL DESARROLLADOR WEB (no se muestran en la web)
- Cada "## " es una categoría del menú lateral; cada "### " es una página o apartado.
- Símbolos: ⛁ monedas · ◆ gemas · ❖ runas.
- Colores de rareza: común #6BD968 · rara #66C7FF · épica #C38BFF · legendaria #FFD54A.
- Imágenes en la carpeta img/: 17 cabeceras (1600x320) y 11 esquemas.
- Los comentarios "CAPTURA" marcan dónde va cada captura del juego y con qué nombre guardarla.
- Las cabeceras ya llevan el título: si se usan, se puede ocultar visualmente el "## " para no repetirlo.
- Datos sacados de la configuración del servidor el 2 de enero de 2027.
-->

# Wiki de Minearte Survival

Todo lo que necesitas saber para jugar: cómo entrar, ganar dinero, proteger tu base, conseguir llaves y sobrevivir a las mazmorras.

**Categorías**

1. [Primeros pasos](#primeros-pasos)
2. [Mundos y viajes](#mundos-y-viajes)
3. [Protecciones](#protecciones)
4. [Economía](#economía)
5. [Progreso](#progreso)
6. [Cajas y llaves](#cajas-y-llaves)
7. [Mazmorras](#mazmorras)
8. [PvP, KOTH y tumbas](#pvp-koth-y-tumbas)
9. [Eventos y minijuegos](#eventos-y-minijuegos)
10. [Pesca](#pesca)
11. [Mascotas](#mascotas)
12. [Encantamientos](#encantamientos)
13. [Clanes](#clanes)
14. [Rangos y tienda web](#rangos-y-tienda-web)
15. [Comandos](#comandos)
16. [Reglas](#reglas)
17. [Ayuda y preguntas frecuentes](#ayuda-y-preguntas-frecuentes)

---

## Primeros pasos

![Primeros pasos](img/cab-01-primeros-pasos.png)

### Cómo entrar

| | Java | Bedrock (móvil, consola, Windows) |
|---|---|---|
| **IP** | `mc.minearte.net` | `mc.minearte.net` |
| **Puerto** | No hace falta | `19132` |
| **Versión** | De la 1.21 a la 26.4 | Una versión reciente |

**En Java:** Multijugador → Añadir servidor → escribe la IP → Hecho.

**En Bedrock:** Jugar → Servidores → Añadir servidor → escribe la IP y el puerto.

Java y Bedrock juegan juntos en el mismo servidor. Los jugadores de Bedrock llevan un punto delante del nombre (por ejemplo, `.Pepe`).

### Registro e inicio de sesión

| Cómo juegas | Qué tienes que hacer |
|---|---|
| **Java premium** (cuenta comprada) | Entras automáticamente. Si te pregunta si usas una cuenta premium, confírmalo y vuelve a conectarte |
| **Java no premium** | Te registras la primera vez e inicias sesión en las siguientes |
| **Bedrock** | Entras automáticamente |

**Si te pide contraseña:**

1. La primera vez, escribe `/register <contraseña> <contraseña>` (la misma dos veces).
2. Las demás veces, escribe `/login <contraseña>`.

- Tienes **90 segundos** para hacerlo.
- La contraseña debe tener entre **5 y 32 caracteres**. No uses la misma que en otros sitios ni se la des a nadie, tampoco al staff.
- Si te equivocas, el servidor te desconecta. Vuelve a entrar y prueba otra vez. Con muchos fallos, tu conexión queda bloqueada 15 minutos.
- Para cambiarla, usa `/changepass <contraseña actual> <contraseña nueva>`.
- El nombre debe tener entre 3 y 16 caracteres: letras sin acentos, números y guion bajo.

### Con qué empiezas

Al entrar por primera vez recibes:

- **500 ⛁** para tus primeras compras.
- **Una mena de carbón**, que protege una zona de 21x21 bloques.
- **El kit básico**: espada, pico, hacha y pala de piedra encantados, armadura de cuero naranja y 16 filetes.

### Tus primeros 10 minutos

<!-- CAPTURA: guardar como img/captura-menu.png y quitar este comentario:
![El menú principal abierto con /menu](img/captura-menu.png)
-->

1. Escribe `/menu`: desde ahí se llega a casi todo.
2. Usa `/rtp` o el portal de viaje aleatorio del spawn para ir a un lugar del mundo principal.
3. Busca un sitio para tu base y **coloca la mena de carbón**. Todo lo que quede dentro está protegido.
4. Guarda el sitio con `/sethome`. Podrás volver con `/home`.
5. Elige un oficio en `/jobs` y empieza a ganar monedas.
6. Mira tus misiones en `/quests` y recoge tu premio en `/daily`.
7. Vota con `/votar`: te llevas VIP durante un día, 50 ⛁ y una llave común.
8. Vincula tu cuenta con Discord usando `/vincular` y consigue una llave rara.

### Kits

Se reclaman en `/kits` o con `/kit <nombre>`.

| Kit | Quién | Cada | Contenido |
|---|---|---|---|
| **Básico** | Todos | 7 días | Espada de piedra (Filo I), pico, hacha y pala de piedra (Eficiencia II), armadura de cuero y 16 filetes. Todo con Irrompibilidad II |
| **Común** | VIP o superior | 7 días | Espada de piedra (Filo II, Saqueo I), pico (Eficiencia III, Fortuna I), hacha y pala (Eficiencia III), armadura de cota de malla (Protección I) y 16 filetes. Todo con Irrompibilidad II |

---

## Mundos y viajes

![Mundos y viajes](img/cab-02-mundos.png)

### Mundos

<!-- CAPTURA: guardar como img/captura-spawn.png y quitar este comentario:
![Vista general del spawn](img/captura-spawn.png)
-->

Se abren con `/mundos`.

| Mundo | Para qué sirve |
|---|---|
| **Spawn** | Punto de encuentro: tiendas, cajas, zona AFK, pesca y eventos |
| **Overworld** | El mundo principal. Aquí construyes y proteges tu base |
| **Recursos** | Mundo para picar y talar sin estropear el principal. **Se reinicia el día 1 de cada mes** |
| **Nether** | Dimensión del Nether |
| **End** | Dimensión del End |

> ⚠ **No construyas ni dejes objetos en Recursos.** El día 1 de cada mes, sobre las **05:00** (hora de España), se borra entero y se genera un mapa nuevo. Se avisa en el chat 10 minutos antes. Tampoco se pueden poner protecciones ni homes.

Para viajar al Nether y al End desde el menú, antes tienes que haber entrado en esa dimensión.

### Warps

<!-- CAPTURA: guardar como img/captura-warps.png y quitar este comentario:
![El menú de /warp](img/captura-warps.png)
-->

Se abren con `/warp`, o directamente con `/warp <nombre>`.

| Warp | Qué hay |
|---|---|
| `Eventos` | Zona de eventos y minijuegos |
| `Mazmorras` | Lobby de las mazmorras |
| `Cajas` | Cajas de premios y piñata |
| `ArenaPvP` | Arena de combate y KOTH. **Si mueres, pierdes tu inventario** |
| `Pesca` | Zona de pesca y torneos |
| `Nether` y `End` | Entradas a cada dimensión |

### Homes

- `/sethome <nombre>` guarda tu posición.
- `/home <nombre>` te lleva. `/home` a secas abre el menú.
- `/delhome <nombre>` lo borra.

| | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| **Homes** | 3 | 5 | 7 | 10 |

### Teletransporte aleatorio

`/rtp` te lleva a un punto al azar del mundo principal, a un máximo de 4.800 bloques del centro. También puedes cruzar el portal del spawn.

| | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| **Espera entre usos** | 10 min | 7 min | 5 min | 2 min |

### Viajar con otros jugadores

- `/tpa <jugador>` pide ir con alguien.
- `/tpahere <jugador>` le pide que venga contigo.
- `/tpaccept` acepta y `/tpadeny` rechaza. La petición caduca a los 60 segundos.

### Volver atrás

- **VIP:** `/back` vuelve al sitio en el que estabas antes de teletransportarte.
- **Arte y Arte+:** `/back` funciona también después de morir.

> Casi todos los teletransportes tardan **3 segundos**. Si te mueves, se cancelan. En combate no puedes teletransportarte.

---

## Protecciones

![Protecciones](img/cab-03-protecciones.png)

Las protecciones son bloques especiales, las **menas**. Al colocar una, protege la zona que la rodea **desde el fondo del mundo hasta el cielo**. Nadie puede romper, construir ni abrir cofres dentro sin tu permiso.

### Tipos de mena

![Tamaño de las cuatro menas vistas desde arriba: 21x21, 41x41, 61x61 y 101x101](img/esquema-protecciones.png)

| Mena | Zona | Precio |
|---|---|---|
| **Carbón** | 21x21 | 1.000 ⛁ (la primera es gratis) |
| **Hierro** | 41x41 | 3.500 ⛁ |
| **Diamante** | 61x61 | 15.000 ⛁ |
| **Esmeralda** | 101x101 | 300 ◆ |

Se compran en `/protecciones`. También salen en cajas y como premio al subir de nivel.

| | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| **Protecciones** | 3 | 4 | 5 | 6 |

### Cómo se usa

<!-- CAPTURA: guardar como img/captura-proteccion-bordes.png y quitar este comentario:
![Una base con los bordes visibles (/ps view)](img/captura-proteccion-bordes.png)
-->

1. Coloca la mena en el **centro** de la zona que quieras proteger.
2. Escribe `/ps view` para ver los bordes.
3. Añade a tus amigos con `/ps add <jugador>`.
4. Para mover la protección, rompe la mena y la recuperas, o usa `/ps unclaim`.

Tus zonas no pueden solaparse con las de otros jugadores. Si dos zonas tuyas se tocan, puedes unirlas con `/ps merge`.

### Qué protege

Dentro de tu zona están desactivados de serie el PvP, la dinamita y los daños de creepers, withers y bolas de fuego de ghast.

Puedes cambiar estos ajustes con `/ps flag <ajuste> <valor>`:

| Ajuste | Qué controla |
|---|---|
| `pvp` | El combate entre jugadores. Aunque lo permitas, cada jugador necesita tener su PvP activado |
| `mob-spawning` | La aparición de criaturas |
| `creeper-explosion` | Las explosiones de creepers |
| `wither-damage` | El daño del wither |
| `ghast-fireball` | Las bolas de fuego de los ghasts |
| `greeting-action` y `farewell-action` | Los mensajes de entrada y salida |

Ejemplo: `/ps flag pvp allow` lo permite y `/ps flag pvp deny` lo prohíbe.

### Comandos de protecciones

| Comando | Qué hace |
|---|---|
| `/protecciones` | Menú para comprar menas |
| `/ps add <jugador>` · `/ps remove <jugador>` | Añade o quita un miembro |
| `/ps addowner <jugador>` · `/ps removeowner <jugador>` | Añade o quita un dueño |
| `/ps info` | Información de la zona en la que estás |
| `/ps list` | Lista de tus zonas |
| `/ps view` | Muestra los bordes |
| `/ps name <nombre>` | Pone nombre a la zona |
| `/ps home <nombre>` | Te lleva a una de tus zonas |
| `/ps sethome` | Cambia el punto de llegada de la zona |
| `/ps hide` · `/ps unhide` | Oculta o muestra la mena |
| `/ps merge` | Une zonas tuyas que se toquen |
| `/ps unclaim` | Recoge la mena y quita la protección |
| `/ps help` | Lista completa |

---

## Economía

![Economía](img/cab-04-economia.png)

### Las tres monedas

![Cómo se consiguen y para qué sirven monedas, gemas y runas](img/esquema-monedas.png)

| Moneda | Cómo se consigue | Para qué sirve | ¿Se puede enviar? |
|---|---|---|---|
| **Monedas ⛁** | Oficios, misiones, ventas, votos, niveles, mazmorras, cajas | Tienda, subastas, protecciones, tiendas de cofre | Sí, con `/pay` |
| **Gemas ◆** | Mazmorras, misiones difíciles, niveles, recompensas diarias, pase, cajas, Mercado AFK y tienda web | Mercado negro, mascotas y mena de esmeralda | No |
| **Runas ❖** | Estando en la zona AFK | Mercado AFK | No |

- `/monedas` y `/gemas` muestran tu saldo.
- `/pay <jugador> <cantidad>` envía monedas.
- `/baltop` muestra los jugadores más ricos.

### Cómo ganar monedas

1. **Completa las misiones diarias.** Solo con las cinco ganas 340 ⛁, además de llaves y 1 ◆.
2. **Trabaja en tu oficio.** Cuanto más subes, más paga.
3. **Vende lo que no uses** en `/shop`.
4. **Vende a otros jugadores**, que suelen pagar mejor que la tienda.
5. **Vota cada día** y recoge tu recompensa diaria.
6. **Cambia runas** por monedas en el Mercado AFK.

### Tienda del servidor

<!-- CAPTURA: guardar como img/captura-tienda.png y quitar este comentario:
![El menú de /shop](img/captura-tienda.png)
-->

Se abre con `/shop` o `/tienda`. Tiene 10 secciones: Bloques, Naturaleza, Granja, Comida, Minerales, Botín de criaturas, Herramientas y combate, Armaduras, Tintes y colores, y Varios.

`/sell` sirve para vender sin buscar cada objeto.

#### Qué te compra la tienda

Precio **por unidad**.

| Minerales | Precio |
|---|---|
| Lingote de netherita | 210 ⛁ |
| Bloque de diamante | 72 ⛁ |
| Chatarra de netherita | 50 ⛁ |
| Bloque de esmeralda | 18 ⛁ |
| Bloque de hierro u oro | 9 ⛁ |
| Diamante | 8 ⛁ |
| Bloque de cobre | 2,25 ⛁ |
| Esmeralda | 2 ⛁ |
| Bloque de carbón o lapislázuli | 1,125 ⛁ |
| Hierro u oro (lingote o en bruto) | 1 ⛁ |
| Bloque de redstone | 0,45 ⛁ |
| Cobre (lingote o en bruto) | 0,25 ⛁ |
| Carbón, lapislázuli y cuarzo del Nether | 0,125 ⛁ |
| Polvo de redstone | 0,0625 ⛁ |

| Botín de criaturas | Precio |
|---|---|
| Calavera de esqueleto del wither | 20 ⛁ |
| Caparazón de shulker y tótem de la inmortalidad | 10 ⛁ |
| Fragmento de eco | 5 ⛁ |
| Caparazón de nautilo | 2 ⛁ |
| Perla de ender y lágrima de ghast | 1 ⛁ |
| Vara de blaze, vara de breeze, membrana de phantom y pata de conejo | 0,4 ⛁ |
| Cuero | 0,1875 ⛁ |
| Pólvora, ojo de araña, bola de slime, crema de magma y tinta luminosa | 0,125 ⛁ |
| Hueso, cuerda, tinta, piel de conejo, fragmento y cristales de prismarina | 0,0625 ⛁ |
| Pluma | 0,0312 ⛁ |
| Carne podrida | 0,0156 ⛁ |

| Granja, madera y piedra | Precio |
|---|---|
| Calabaza | 0,125 ⛁ |
| Trigo | 0,0938 ⛁ |
| Zanahoria, patata, remolacha, caña de azúcar, verruga del Nether, cacao y lana blanca | 0,0625 ⛁ |
| Troncos y tallos de cualquier tipo | 0,0625 ⛁ |
| Rodaja de sandía, cactus y bayas dulces | 0,0312 ⛁ |
| Bambú, alga, roca y pizarra profunda labrada | 0,0156 ⛁ |

#### Qué vende la tienda

Precio **por unidad**, en ⛁.

**Minerales:** carbón 3 · cobre (lingote o en bruto) 4 · hierro (lingote o en bruto) 15 · oro (lingote o en bruto) 20 · redstone 2 · lapislázuli 3 · cuarzo del Nether 3 · polvo de piedra luminosa 3 · fragmento de amatista 4 · esmeralda 60 · diamante 150 · bloque de amatista 16 · bloque de redstone 18 · bloque de carbón 27 · bloque de lapislázuli 27 · bloque de cobre 36 · bloque de hierro 135 · bloque de oro 180 · bloque de esmeralda 540 · bloque de diamante 1.350

**Herramientas y combate:** pala de piedra 1 · espada de piedra 2 · pico y hacha de piedra 3 · pala de hierro 25 · azada de hierro 40 · espada de hierro 45 · pico y hacha de hierro 60 · pala de diamante 180 · espada y azada de diamante 350 · pico y hacha de diamante 500 · escudo 50 · arco 40 · ballesta 60 · flecha 2 · flecha espectral 4 · caña de pescar 25 · tijeras 30 · mechero 20 · catalejo 60 · brújula 25 · reloj 30 · pincel 10 · cohete 3 · bola de nieve 1

**Armaduras:**

| Material | Casco | Pechera | Pantalones | Botas | Caballo |
|---|---|---|---|---|---|
| Cuero | 20 | 30 | 25 | 15 | 30 |
| Cota de malla | 60 | 100 | 90 | 50 | — |
| Cobre | — | — | — | — | 60 |
| Hierro | 90 | 140 | 120 | 70 | 130 |
| Oro | 100 | 160 | 140 | 80 | 170 |
| Diamante | 800 | 1.250 | 1.100 | 650 | 1.200 |

Caparazón de tortuga: 150.

**Comida:** galleta 1 · alga seca 1 · bacalao cocinado 2 · patata asada 2 · manzana 2 · bayas luminosas 2 · carne cruda (ternera, cerdo o pollo) 2 · pan 3 · pollo, cordero, salmón y conejo cocinados 3 · filete 4 · chuleta cocinada 4 · tarta de calabaza 4 · estofado de champiñones 5 · sopa de remolacha 5 · botella de miel 6 · estofado de conejo 8 · zanahoria dorada 12 · pastel 25 · manzana dorada 200

**Granja:** semillas de trigo, remolacha, calabaza y sandía 1 · zanahoria 1 · patata 1 · rodaja de sandía 1 · bambú 1 · alga 1 · bayas dulces 1 · polvo de hueso 2 · trigo 2 · remolacha 2 · caña de azúcar 2 · cactus 2 · verruga del Nether 2 · cacao 2 · champiñones 2 · huevo 2 · lana blanca 2 · calabaza 3 · semillas de flor de antorcha 3 · vaina de planta jarra 3 · calabaza tallada 4 · sandía 9 · bala de heno 18

**Botín de criaturas:** carne podrida 1 · pluma 1 · hueso 2 · cuerda 2 · saco de tinta 2 · fragmento de prismarina 2 · piel de conejo 2 · ojo de araña 3 · cristales de prismarina 3 · pólvora 4 · bola de slime 4 · crema de magma 4 · cuero 4 · tinta luminosa 4 · membrana de phantom 10 · pata de conejo 10 · vara de blaze 15 · lágrima de ghast 20 · vara de breeze 20 · perla de ender 25 · caparazón de nautilo 100 · caparazón de shulker 300

**Naturaleza:** tronco de cualquier madera 3 · tallo carmesí y distorsionado 4 · brote de cualquier árbol 5 · azalea 5 · azalea florecida 6 · enredadera, hierba, helecho, alfombra de musgo y hojas de roble 1 · hojas de cerezo, nenúfar, pétalos rosas y liquen luminoso 2 · diente de león, amapola, rubiácea, tulipanes, margarita y aciano 2 · orquídea azul, allium, lirio de los valles, girasol, lila, rosal, peonía y flor de cactus 3 · plantaforma grande 8 · flor de esporas 30

**Bloques:** roca, pizarra profunda labrada, granito, diorita, andesita, tierra, grava, arena y netherrack 1 · piedra, pizarra profunda, toba, bloque de hierba, arena roja, arenisca, cristal, bloque de nieve, piedra negra y basalto 2 · ladrillos de piedra, arcilla, terracota, hielo, musgo, piedra del End, arena de almas, tierra de almas, ladrillos de piedra negra pulida y fruta coral 3 · ladrillos, ladrillos del Nether, bloque de magma, bloques de verrugas, necelio y ladrillos de piedra del End 4 · ladrillos rojos del Nether 5 · hielo compacto, púrpur y prismarina 6 · piedra luminosa y luz de hongo 10 · bloque y ladrillos de cuarzo 12 · obsidiana, linterna marina y ranaluces 20 · obsidiana llorosa 30

**Tintes y colores** (los 16 colores): tinte 2 · lana 3 · hormigón 3 · cristal tintado 3 · terracota 4

**Varios:** antorcha 1 · escalera de mano 1 · palanca 1 · botón de piedra 1 · papel 2 · frasco de cristal 2 · mesa de trabajo 2 · antorcha de redstone 2 · placa de presión 2 · horno 3 · raíl 3 · libro 6 · gancho de cuerda 6 · cofre 8 · barril 8 · repetidor 8 · soltador 8 · diana 8 · farol 10 · marco 10 · hoguera 10 · ahumador 10 · bloque musical 10 · frasco de experiencia 12 · observador 12 · comparador 15 · dispensador 15 · lámpara de redstone 15 · raíl detector y activador 15 · pistón 20 · pistón adhesivo 25 · rienda 25 · sensor de luz solar 25 · raíl propulsor 25 · cama blanca 30 · bloque de miel 30 · bloque de slime 40 · alto horno 50 · cubo 60 · magnetita 60 · cubo de agua 65 · vagoneta 75 · tolva 80 · vagoneta con cofre 85 · cubo de lava 90 · caldero 140 · soporte para pociones 150 · etiqueta 150 · vagoneta con tolva 150 · silla de montar 200 · cofre de ender 400 · yunque 600 · mesa de encantamientos 600 · caja de shulker 650

> Los precios pueden cambiar. El precio válido es siempre el que ves en `/shop`.

### Subastas

Se abren con `/ah` o `/subastas`. Pones un objeto a la venta con el precio que quieras y otro jugador lo compra aunque no estés conectado. No hay comisión.

| | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| **Objetos a la vez** | 5 | 10 | 15 | 20 |
| **Duración** | 2 días | 3 días | 4 días | 5 días |

Si nadie lo compra, lo recuperas desde los objetos caducados del mismo menú.

### Intercambios

`/trade <jugador>` abre una ventana para cambiar objetos, monedas y experiencia de forma segura. Las gemas y las runas no se pueden intercambiar.

- Tenéis que estar a **menos de 10 bloques**.
- La petición caduca al minuto.
- También puedes pedirlo con shift + clic sobre el jugador.
- Revisa siempre la ventana antes de aceptar. Estafar está prohibido.

### Tiendas de cofre

![Ejemplo de cartel de tienda: línea vacía, cantidad, precio y objeto](img/esquema-tienda-cofre.png)

Monta tu propia tienda con un cofre y un cartel. Crearla es gratis y no hay impuestos.

Coloca un cofre y, pegado a él, un cartel con estas cuatro líneas:

1. Déjala vacía: se rellena con tu nombre.
2. La cantidad por venta, por ejemplo `16`.
3. El precio. `B 50` vende por 50 ⛁, `S 20` compra por 20 ⛁ y `B 50:S 20` hace las dos cosas.
4. El nombre del objeto, o `?` para que se rellene solo.

El precio de compra a otros jugadores no puede ser mayor que el de venta. Con `/iteminfo` ves el nombre exacto del objeto que llevas en la mano.

### Mercado negro

<!-- CAPTURA: guardar como img/captura-mercado-negro.png y quitar este comentario:
![El menú de /mercadonegro](img/captura-mercado-negro.png)
-->

Está en el spawn y en `/mercadonegro`. Vende equipo con encantamientos exclusivos a cambio de **gemas**.

**Armas**

| Objeto | Rareza | Precio | Encantamientos |
|---|---|---|---|
| Colmillo Sangriento (espada) | Legendario | 300 ◆ | Filo IV, Sangrado III, Robo de vida II |
| Furia del Coloso (espada) | Épica | 270 ◆ | Filo IV, Goliat II, Críticos II |
| Hacha del Verdugo | Épica | 270 ◆ | Filo IV, Tajo II, Shura |
| Filo de la Sombra (espada) | Épico | 250 ◆ | Filo IV, Apagón II, Ninja II |
| Lluvia de Flechas (arco) | Legendaria | 300 ◆ | Poder IV, Disparo triple, Disparo rápido II |
| Arco del Trueno | Épico | 250 ◆ | Poder IV, Thor II, Cegadora II |
| Ballesta del Cazador | Épica | 240 ◆ | Carga rápida II, Cazajefes III, Perforacráneos II |
| Tridente del Tifón | Épico | 250 ◆ | Empalamiento III, Lealtad III, Contagio, Estela II |

**Herramientas**

| Objeto | Rareza | Precio | Encantamientos |
|---|---|---|---|
| Corazón de Dinamita (pico) | Legendario | 340 ◆ | Eficiencia V, Minería explosiva |
| Pico del Contrabandista | Legendario | 300 ◆ | Saca un generador de monstruos con su criatura. Un solo uso |
| Rompevetas (pico) | Épico | 210 ◆ | Eficiencia IV, Minero de vetas II, Telequinesis |
| Forja del Abismo (pico) | Épica | 190 ◆ | Eficiencia IV, Toque infernal, Telequinesis |
| Talaárboles (hacha) | Épico | 190 ◆ | Eficiencia IV, Leñador III, Telequinesis |
| Excavadora (pala) | Rara | 150 ◆ | Eficiencia IV, Excavación II |
| Cosechadora Eterna (azada) | Rara | 130 ◆ | Eficiencia III, Replantar, Recolección II |
| Caña de la Tormenta | Rara | 100 ◆ | Suerte marina II, Atracción II, Chispas II |

**Armaduras y defensa**

| Objeto | Rareza | Precio | Encantamientos |
|---|---|---|---|
| Alas del Wyvern (élitros) | Legendarias | 380 ◆ | Ahorro de cohetes II, Wyvern |
| Coraza del Titán (pechera) | Legendaria | 300 ◆ | Protección III, Vigor, Resistencia II |
| Grebas de Hiedra (pantalones) | Épicas | 210 ◆ | Protección III, Hiedra venenosa |
| Botas del Viento | Épicas | 210 ◆ | Protección III, Caída de pluma III, Aerodinámica II, Paso ligero |
| Yelmo del Espectro (casco) | Épico | 170 ◆ | Protección III, Respiración en bloques II, Aparición |
| Égida del Rebote (escudo) | Rara | 150 ◆ | Rebote II, Adrenalina II |

Todo lleva además Irrompibilidad III, menos el Pico del Contrabandista.

> **Pico del Contrabandista:** haz **clic derecho** sobre el generador. No lo piques: si lo rompes, se pierde.

### Zona AFK y Mercado AFK

<!-- CAPTURA: guardar como img/captura-zona-afk.png y quitar este comentario:
![La zona AFK del spawn](img/captura-zona-afk.png)
-->

En el spawn hay una zona en la que ganas **1 ❖ por minuto** solo por estar dentro. Las runas se cambian hablando con el NPC **Mercado AFK**, al lado de la zona.

| Premio | Precio | Tiempo aproximado |
|---|---|---|
| 50 ⛁ | 25 ❖ | 25 min |
| 250 ⛁ | 100 ❖ | 1 h 40 min |
| 1.200 ⛁ | 400 ❖ | 6 h 40 min |
| 5 ◆ | 250 ❖ | 4 h 10 min |
| 10 ◆ | 500 ❖ | 8 h 20 min |
| 25 ◆ | 1.200 ❖ | 20 h |
| Llave común | 100 ❖ | 1 h 40 min |
| Llave rara | 400 ❖ | 6 h 40 min |
| Llave épica | 1.200 ❖ | 20 h |

---

## Progreso

![Progreso](img/cab-05-progreso.png)

### Oficios

<!-- CAPTURA: guardar como img/captura-oficios.png y quitar este comentario:
![El menú de /jobs](img/captura-oficios.png)
-->

Elige tu trabajo en `/jobs`. Cobras por hacer lo de siempre: picar, talar, pescar... Hay 10 oficios y cada uno llega al **nivel 50**.

| Oficio | Cómo se cobra | Detalles |
|---|---|---|
| **Minero** | Cada 15 bloques picados | Hay que usar un pico. Piedra: cada 25. Netherrack y similares: cada 60 |
| **Leñador** | Cada 10 troncos talados | |
| **Granjero** | Cada 25 cultivos cosechados | Solo cuentan los maduros |
| **Pescador** | Cada 2 capturas | Máximo 200 capturas por hora |
| **Cazador** | Cada 3 monstruos | No cuentan los de generadores |
| **Constructor** | Cada 20 bloques colocados | Máximo 1.500 por hora. Romper lo colocado descuenta |
| **Fundidor** | Cada 20 objetos fundidos | |
| **Herrero** | Por cada herramienta fabricada | De hierro o mejor |
| **Apicultor** | Cada 2 abejas criadas | |
| **Encantador** | Por cada objeto encantado | Paga más que el resto |

**Cuánto pagan:** 1 ⛁ al empezar y 1 ⛁ más cada 5 niveles (11 ⛁ en el nivel 50). El Encantador empieza en 2 ⛁ y suma 1 ⛁ cada 3 niveles.

- Entrar y salir de un oficio es gratis, y **tu nivel se conserva** si vuelves.
- No cuentan los bloques que hayas puesto tú.
- Dentro de las mazmorras los oficios no dan nada.

| | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| **Oficios a la vez** | 1 | 2 | 3 | 4 |

### Misiones

<!-- CAPTURA: guardar como img/captura-misiones.png y quitar este comentario:
![El menú de /quests](img/captura-misiones.png)
-->

Se abren con `/quests` o `/misiones`. Las diarias y semanales empiezan solas.

| | Cuántas | Se renuevan |
|---|---|---|
| **Diarias** | 5: 2 fáciles, 2 medias y 1 difícil | Cada medianoche |
| **Semanales** | 8: 2 fáciles, 3 medias y 3 difíciles | Cada lunes |

| Recompensa | Fácil | Media | Difícil |
|---|---|---|---|
| **Diaria** | 30 ⛁ y 20 EXP del pase | 60 ⛁, llave común y 30 EXP | 160 ⛁, llave común, 1 ◆ y 45 EXP |
| **Semanal** | 200 ⛁ y 60 EXP | 400 ⛁, llave rara, 1 ◆ y 90 EXP | 720 ⛁, llave rara, 2 ◆ y 130 EXP |

#### Catálogo de misiones

Son cadenas permanentes: cada misión desbloquea la siguiente y todas dan más que la anterior. Hay ocho categorías: **Minería, Agricultura, Pesca, Leñador, Combate, Exploración, Alquimia y cocina, y Aventura**.

Cada una tiene 120 misiones, menos Exploración, que tiene 109. Las primeras dan unas 20 ⛁, y por el camino consigues llaves comunes y raras. La última da **1.000 ⛁ y 3 llaves raras**.

### Recompensas diarias

![Calendario con los premios de los 30 días](img/esquema-recompensas-diarias.png)

Recoge tu premio cada día con `/daily`. Cuantos más días seguidos entres, mejor es. Al completar los 30 días, la racha empieza de nuevo. Si te saltas un día, pierdes ese premio. **Arte+** puede recuperar los perdidos.

| Día | Premio | Día | Premio | Día | Premio |
|---|---|---|---|---|---|
| 1 | Llave común | 11 | 330 ⛁ | 21 | 630 ⛁ y 5 ◆ |
| 2 | 60 ⛁ | 12 | 360 ⛁ | 22 | Llave épica |
| 3 | 90 ⛁ | 13 | Llave rara | 23 | 690 ⛁ |
| 4 | Llave común | 14 | 390 ⛁ y 3 ◆ | 24 | 720 ⛁ |
| 5 | 150 ⛁ | 15 | Llave rara | 25 | Llave épica |
| 6 | Llave común | 16 | 480 ⛁ | 26 | Llave épica |
| 7 | 210 ⛁ y 2 ◆ | 17 | 510 ⛁ | 27 | 810 ⛁ |
| 8 | 240 ⛁ | 18 | Llave rara | 28 | 840 ⛁ |
| 9 | Llave común | 19 | Llave épica | 29 | 870 ⛁ |
| 10 | Llave rara | 20 | 600 ⛁ | 30 | 2 llaves épicas |

### Niveles

![Premios de los niveles 5, 25, 50, 75 y 100](img/esquema-niveles.png)

Tu nivel sube con el **tiempo de juego**. Ganas 1 punto de esencia cada 2 minutos, siempre que no estés AFK. Míralo en `/nivel`. Hay 100 niveles.

Cada nivel da monedas:

| Niveles | Monedas por nivel |
|---|---|
| 2 a 10 | 15 ⛁ |
| 11 a 25 | 30 ⛁ |
| 26 a 50 | 60 ⛁ |
| 51 a 75 | 100 ⛁ |
| 76 a 100 | 150 ⛁ |

Y estos niveles dan un premio extra:

| Nivel | Premio extra |
|---|---|
| 5 | Mena de carbón y llave común |
| 10, 20, 30 y 40 | Llave común y 10 ◆ |
| 15, 35, 45, 55, 65, 85 y 95 | Llave común |
| 25, 60, 70, 80 y 90 | Llave rara y 20 ◆ |
| 50 | Mena de hierro, llave épica y 30 ◆ |
| 75 | Llave épica y 30 ◆ |
| 100 | **Mena de diamante, llave legendaria y 50 ◆** |

### Pase de batalla

<!-- CAPTURA: guardar como img/captura-pase.png y quitar este comentario:
![El menú de /pase](img/captura-pase.png)
-->

Se abre con `/pase`. **Temporada 1:** del 24 de diciembre de 2026 al 31 de enero de 2027. Tiene 30 niveles, con un premio gratis en cada uno y otro más con el pase premium.

Los premios se recogen a mano en el menú. Si compras el premium más tarde, puedes reclamar los niveles que ya tengas.

**Cómo ganar EXP del pase**

| Acción | EXP |
|---|---|
| Misión diaria (fácil, media, difícil) | 20, 30, 45 |
| Misión semanal (fácil, media, difícil) | 60, 90, 130 |
| Votar | 25 |
| Reclamar el tesoro de una mazmorra | 20 |
| Picar mena de diamante, mena de esmeralda o escombros ancestrales | 3, 4, 8 |
| Matar un piglin bruto | 5 |
| Matar un guardián anciano | 30 |
| Matar un warden | 50 |
| Matar un wither | 60 |
| Matar al dragón del End | 100 |

No cuentan las criaturas de generadores ni los bloques puestos por jugadores. Para llegar al nivel 30 hacen falta 6.148 EXP.

**Premios**

| Nivel | Gratis | Premium |
|---|---|---|
| 1 | 16 filetes | 15 ◆ |
| 2 | 16 panes | 16 marcos luminosos |
| 3 | 100 ⛁ | 20 ◆ |
| 4 | 32 antorchas | Llave rara |
| 5 | Llave común | Molde de armadura: Duna |
| 6 | 8 lingotes de hierro | 20 ◆ |
| 7 | 10 ◆ | 3 etiquetas |
| 8 | 8 zanahorias doradas | Molde de armadura: Buscacaminos |
| 9 | 100 ⛁ | 20 ◆ |
| 10 | Llave común | Disco Pigstep |
| 11 | 8 botellas de experiencia | Llave rara |
| 12 | 8 botellas de experiencia | 25 ◆ |
| 13 | 150 ⛁ | Molde de armadura: Costa |
| 14 | 1 etiqueta | 25 ◆ |
| 15 | 15 ◆ | **Mascota exclusiva: Champiñaca** |
| 16 | Llave común | 16 botellas de experiencia |
| 17 | 16 filetes | 25 ◆ |
| 18 | 150 ⛁ | Llave rara |
| 19 | 3 manzanas doradas | 16 linternas marinas |
| 20 | 16 faroles | 30 ◆ |
| 21 | 150 ⛁ | Molde de armadura: Anfitrión |
| 22 | Llave común | 30 ◆ |
| 23 | 8 cohetes | 32 cohetes |
| 24 | 25 ◆ | Disco Otherside |
| 25 | 150 ⛁ | Caja de shulker naranja |
| 26 | 2 manzanas doradas | 8 esponjas |
| 27 | Llave rara | 40 ◆ |
| 28 | 16 zanahorias doradas | 32 botellas de experiencia |
| 29 | Silla de montar | Llave épica |
| 30 | Mena de carbón | **Brasa Primigenia** (pico único) |

La **Brasa Primigenia** lleva Eficiencia IV, Irrompibilidad III, Minero de vetas II, Telequinesis, Prospector del Nether y Autorreparación. La Champiñaca se recoge en la tienda de mascotas por 1 ◆.

### Mochila

`/mochila` o `/bp` abre un espacio extra que llevas siempre encima. No admite cajas de shulker ni sacos.

| | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| **Filas** | 1 | 2 | 3 | 4 |

### Tops

En el spawn están los rankings de **dinero, gemas, tiempo jugado y asesinatos**. El de asesinatos cambia entre semana, mes y desde siempre al hacer clic. En la zona de pesca y en el lobby de mazmorras hay tops propios.

---

## Cajas y llaves

![Cajas y llaves](img/cab-06-cajas.png)

Las cajas están en `/warp Cajas`. **Clic izquierdo** para ver los premios y **clic derecho** para abrirla. Cada apertura gasta una llave y da un premio.

Las llaves son **virtuales**: se guardan en tu saldo, no ocupan sitio en el inventario y no se pierden al morir. Encima de cada caja ves cuántas llaves tienes de ese tipo.

### Cómo conseguir llaves

![Las cinco cajas y dónde conseguir sus llaves](img/esquema-cajas.png)

| Llave | Dónde |
|---|---|
| **Común** | Votar, misiones diarias medias y difíciles, catálogo de misiones, recompensas diarias, niveles, pase, mazmorras, torneo de pesca, Mercado AFK |
| **Rara** | Vincular Discord, misiones semanales medias y difíciles, catálogo, recompensas diarias, niveles, pase premium, piñata, torneo de pesca, mazmorras, Mercado AFK |
| **Épica** | Recompensas diarias, niveles 50 y 75, piñata, pase premium, Mercado AFK, otras cajas |
| **Legendaria** | Nivel 100, piñata, Olimpiadas, caja épica y caja KOTH |
| **KOTH** | Ganar el KOTH |

### Premios de la caja común

- **Dinero:** 150, 300 o 750 ⛁ · 3 o 10 ◆
- **Materiales:** 16 de hierro, 16 de carbón, 8 de oro, 2 diamantes, 32 troncos de roble, 32 antorchas, 4 perlas de ender
- **Consumibles:** 16 filetes, 2 manzanas doradas, 16 botellas de experiencia
- **Equipo:** una pieza común (piedra y cota de malla)
- **Libros:** Primer golpe I, Telequinesis I
- **Otros:** mena de carbón, 1 llave común, 1 llave rara

### Premios de la caja rara

- **Dinero:** 500, 1.000 o 2.500 ⛁ · 10 o 25 ◆
- **Materiales:** 4 bloques de hierro, 5 diamantes, 8 esmeraldas, 8 perlas de ender
- **Consumibles:** 4 manzanas doradas, 32 botellas de experiencia
- **Equipo:** una pieza rara (hierro) o la Caña de la Tormenta
- **Libros:** Reparación, Primer golpe II, Telequinesis I, Minero de vetas I
- **Otros:** mena de carbón o de hierro, 2 llaves comunes, 1 llave épica

### Premios de la caja épica

- **Dinero:** 2.000, 5.000 o 10.000 ⛁ · 30 o 75 ◆
- **Consumibles:** manzana dorada encantada, tótem de la inmortalidad
- **Equipo:** una pieza épica (diamante), Cosechadora Eterna, Égida del Rebote, Forja del Abismo o Talaárboles
- **Libros:** Toque infernal I, Robo de vida II, Leñador III, Replantar I, Minero de vetas II
- **Otros:** mena de hierro o de diamante, 2 llaves raras, 1 llave legendaria

### Premios de la caja legendaria

- **Dinero:** 8.000 o 20.000 ⛁ · 100 ◆
- **Materiales y consumibles:** 2 lingotes de netherita, 3 manzanas doradas encantadas, 2 tótems
- **Equipo:** una pieza legendaria (netherita), Alas del Wyvern, Colmillo Sangriento, Coraza del Titán, Corazón de Dinamita, Filo de la Sombra, Lluvia de Flechas o Rompevetas
- **Libros:** Robo de vida IV, Autorreparación II, Vínculo de alma I, Minero de vetas IV
- **Otros:** mena de diamante o de esmeralda, 2 llaves épicas

### Premios de la caja KOTH

- **Dinero:** 5.000 o 12.000 ⛁ · 50 o 150 ◆
- **Materiales y consumibles:** lingote de netherita, 16 perlas de ender, 64 botellas de experiencia, 2 manzanas doradas encantadas, tótem
- **Equipo:** una pieza legendaria (netherita), Arco del Trueno, Ballesta del Cazador, Colmillo Sangriento, Furia del Coloso o Hacha del Verdugo
- **Libros:** Sangrado III, Críticos II, Robo de vida III
- **Otros:** mena de diamante, 1 llave épica, 1 llave legendaria

### Equipo de las cajas

| Rareza | Material | Encantamientos principales |
|---|---|---|
| **Común** | Cota de malla y piedra | Protección I, Filo II, Eficiencia III, Irrompibilidad II |
| **Rara** | Hierro | Protección II, Filo III, Eficiencia III, Irrompibilidad III |
| **Épica** | Diamante | Protección III, Filo IV, Eficiencia IV, Irrompibilidad III |
| **Legendaria** | Netherita | Protección IV, Filo V, Eficiencia V, Irrompibilidad III |

Además, los cascos llevan Respiración, las botas Caída de pluma, las espadas Saqueo y los picos Fortuna.

### Piñata

<!-- CAPTURA: guardar como img/captura-pinata.png y quitar este comentario:
![Una piñata en la zona de cajas](img/captura-pinata.png)
-->

Cada **30 votos** entre todos aparece una piñata en `/warp Cajas`. Se avisa un minuto antes.

- **Cada golpe** puede darte 5 ⛁ (40 %), una llave común (1 %) o una llave rara (0,3 %).
- **Cuando revienta**, todos los conectados reciben **1 llave rara** y, con suerte, una épica (30 %) o una legendaria (5 %).

---

## Mazmorras

![Mazmorras](img/cab-07-mazmorras.png)

Superas salas de criaturas y jefes, solo o en grupo de **hasta 4 jugadores**. Entra con `/warp Mazmorras` y habla con el NPC, o usa `/mazmorras`.

### Cómo empezar

<!-- CAPTURA: guardar como img/captura-mazmorras-lobby.png y quitar este comentario:
![El lobby de las mazmorras](img/captura-mazmorras-lobby.png)
-->

1. Únete a una sala de espera.
2. Con **4 jugadores** empieza sola en 10 segundos.
3. Si sois menos, vota con `/dungeon vote`. Tenéis que aceptar todos.

Cuantos menos seáis, más fáciles son los enemigos: la dificultad baja al 85 % con 3, al 70 % con 2 y al 45 % en solitario.

### Cómo funciona

- Entras con **tu propio equipo** y no se desgasta.
- Cada puerta se abre al completar la sala.
- Algunas criaturas son **élite**, más fuertes: rápidas, blindadas, vampíricas o explosivas, entre otras.
- No puedes teletransportarte ni usar el cofre de ender.
- Si te desconectas, tienes **3 minutos** para volver con `/dungeon rejoin`.
- No te quedes AFK: recibirás un aviso y puedes quedar fuera.

### Caer y reanimar

Si te quedas sin vida no mueres: caes al suelo. Un compañero puede **reanimarte agachándose a tu lado** antes de que pasen 60 segundos. El grupo tiene **3 reanimaciones** por partida. Si se acaban, quedas fuera y sigues la partida como espectador.

### Fichas y recompensa

El cofre final cuesta **40 fichas**.

- Empiezas con 120, que es también el máximo.
- Recuperas 1 ficha cada 8 minutos, **aunque no estés conectado**.
- Tenéis **2 minutos** para abrir el cofre tras ganar. Si no lo abres, pierdes el premio.
- Puedes ganar hasta 50 ◆ al día en mazmorras.

### Templo Tropical

![Recorrido de las nueve salas del Templo Tropical](img/esquema-templo-tropical.png)

Un templo perdido en la selva, custodiado por saqueadores, bestias y el sumo sacerdote del ídolo. Recomendado para 4 jugadores. Tiempo máximo: **45 minutos**.

| Sala | Qué hay |
|---|---|
| Campamento del valle | Entrada |
| Vestíbulo del templo | Combate |
| Galería del oeste | Combate |
| Cámara del saqueador | **Jefe:** Capitán de los saqueadores (550 de vida) |
| Corredor de las raíces | Combate |
| Cañón de la laguna | **Jefe:** Guardián de la laguna (900 de vida) |
| Pasillos de las enredaderas | Objetivo: acaba con el Chamán del templo |
| Sala del ídolo | **Jefe final:** Sumo sacerdote del ídolo (1.400 de vida, 3 fases) |
| Tesoro del templo | Cofre de recompensa |

**Recompensa para cada jugador**

| Premio | Probabilidad |
|---|---|
| 200 ⛁, 20 ◆ y 20 EXP del pase | Siempre |
| 150 ⛁ extra (dos tiradas) | 50 % cada una |
| Llave común | 90 % |
| 3 manzanas doradas | 30 % |
| Llave rara | 7 % |
| Libro Minero de vetas IV | 1 % |
| Filo de la Sombra | 1 % |

### Comandos de mazmorras

| Comando | Qué hace |
|---|---|
| `/dungeon` | Abre el menú |
| `/dungeon join` | Entra en una sala de espera |
| `/dungeon group` | Menú del grupo |
| `/dungeon invite <jugador>` · `/dungeon accept` | Invita o acepta |
| `/dungeon vote` | Propone empezar ya |
| `/dungeon leave` | Sale de la sala o la partida |
| `/dungeon rejoin` | Vuelve tras una desconexión |
| `/dungeon claim` | Reclama la recompensa |
| `/dungeon collect` | Recoge premios que no cabían |
| `/dungeon tokens` | Muestra tus fichas |
| `/dungeon top` | Mejores tiempos |

---

## PvP, KOTH y tumbas

![PvP, KOTH y tumbas](img/cab-08-pvp.png)

### Activar el PvP

El PvP está **desactivado de serie**. Lo cambias con `/pvp`, con 15 segundos de espera entre cambios. En la arena siempre está activo.

### Reglas del combate

Al pegar o recibir un golpe entras en combate durante **15 segundos**. Mientras dure:

- No puedes teletransportarte, volar con élitros ni usar cohetes.
- Solo funcionan los comandos de mensajes privados.
- Sí puedes usar perlas de ender, fruta coral y tótems.

> ⚠ **Si te desconectas en combate, mueres** y sueltas todo tu inventario y tu experiencia.

**Esperas en combate**

| Objeto | Espera |
|---|---|
| Carga de viento | 1 s |
| Perla de ender | 3 s |
| Tridente | 5 s |
| Manzana dorada | 30 s |
| Manzana dorada encantada | 60 s |

Al reaparecer tienes 3 segundos de protección.

### Arena PvP

<!-- CAPTURA: guardar como img/captura-arena.png y quitar este comentario:
![La arena PvP vista desde la grada](img/captura-arena.png)
-->

Se llega con `/warp ArenaPvP`. Es un todos contra todos con tu propio equipo. **Si mueres, puedes perder tus objetos** y el staff no los devuelve. Lleva solo lo que estés dispuesto a perder.

### KOTH

![Los cuatro pasos para ganar el KOTH](img/esquema-koth.png)

**Viernes, sábado y domingo a las 20:00** (hora de España), en la arena PvP.

1. Ve con `/warp ArenaPvP`.
2. Sube a la plataforma del faro.
3. **Aguanta 3 minutos seguidos** capturándola. Si te echan, la cuenta vuelve a empezar.
4. Quien lo consigue gana una **llave KOTH**.

Dura 15 minutos como máximo. Hacen falta al menos 4 jugadores conectados para que empiece.

### Tumbas

![Duración de la tumba: 1 h, 1 h 30 min con Arte y 2 h con Arte+](img/esquema-tumbas.png)

Al morir, tus objetos y **toda tu experiencia** se guardan en una tumba en el sitio donde caíste.

| | Usuario y VIP | Arte | Arte+ |
|---|---|---|---|
| **Duración** | 1 h | 1 h 30 min | 2 h |
| **Teletransporte a la tumba** | 150 ⛁ | 150 ⛁ | 75 ⛁ |

- **Clic derecho** abre la tumba. **Shift + clic derecho** lo recoge todo de golpe.
- `/aclist` muestra tus tumbas y dónde están. `/actp` te lleva pagando.
- **No están protegidas:** cualquiera puede abrirlas y quedarse con todo, y **no se considera robo**. Date prisa.
- El tiempo sigue corriendo aunque te desconectes. Cuando acaba, los objetos caen al suelo.
- Puedes tener hasta 5 tumbas a la vez.

---

## Eventos y minijuegos

![Eventos y minijuegos](img/cab-09-eventos.png)

### Eventos en directo

`/eventos` muestra los próximos eventos y sirve para apuntarse. Se avisa en el chat 30, 10 y 1 minuto antes, y también en Discord.

### Olimpiadas

<!-- CAPTURA: guardar como img/captura-olimpiadas.png y quitar este comentario:
![Una prueba de las Olimpiadas](img/captura-olimpiadas.png)
-->

Un torneo por puntos de alrededor de 75 minutos. Tu inventario se guarda al entrar y se te devuelve al salir. Entre prueba y prueba hay un descanso y se vota la siguiente.

| Prueba | En qué consiste |
|---|---|
| **Barcos** | Carrera de 3 vueltas por un circuito de hielo con puntos de control |
| **Tiro con arco** | 5 minutos disparando a dianas. Las lejanas valen más y las doradas, el doble |
| **Minería** | 5 minutos para sacar los mejores minerales |
| **Pesca** | 5 minutos. El pez tropical es el que más puntúa |
| **Spleef** | Rompe la nieve y sé la última persona en pie. 3 rondas |
| **Parkour** | Carrera de saltos con puntos de control |
| **TNT Run** | El suelo desaparece al pisarlo. 3 rondas |
| **Sumo** | Echa a los demás de la plataforma. 3 rondas |
| **Dropper** | Cae hasta el agua sin tocar nada |

**Puntos por prueba:** 10, 8, 7, 6, 5, 4, 3 y 2 para los ocho primeros, más 1 por participar. La última prueba vale un 50 % más.

Hay premio para los tres primeros de la clasificación final: llaves de cajas y gemas. Los premios exactos se anuncian en cada edición.

### Juegos de chat

Cada **25 minutos** sale un reto en el chat. La primera persona que acierta se lleva **30 ⛁**. Tienes 20 segundos.

| Juego | Qué hay que hacer |
|---|---|
| **Reacción** | Escribir lo que sale lo antes posible |
| **Al revés** | Escribir bien una palabra que está al revés |
| **Ordenar letras** | Adivinar la palabra desordenada |
| **Completar** | Poner las letras que faltan |

En `/chatgames` están los **desafíos** diarios y semanales y las **rachas**, que dan hierro, oro, esmeraldas y diamantes.

### Votar

Vota cada día con `/votar`. Te llevas:

- **Rango VIP** durante 1 día
- **50 ⛁**
- **1 llave común**
- **25 EXP** del pase
- Un voto más para la **piñata**

Después de votar en la web, vuelve a escribir `/votar` para canjear el voto.

### Vincular Discord

1. Escribe `/vincular` en el juego y recibirás un código.
2. Entra en nuestro Discord, canal `#vincular-mc`, pulsa **Vincular** y escríbelo. Caduca a los 5 minutos.
3. Recibes **1 llave rara** (solo la primera vez) y tus rangos se ven como roles.

Para soltar la cuenta, usa `/desvincular`.

---

## Pesca

![Pesca](img/cab-10-pesca.png)

En `/warp Pesca` puedes pescar **peces especiales** que no salen en ningún otro sitio. Véndelos al momento con el NPC de la zona.

| Rareza | Peces | Venta |
|---|---|---|
| **Basura** | Bota vieja, lata oxidada, alga enredada, palo mojado, botella vacía | 0 ⛁ |
| **Común** | Sardina, boquerón, caballa, jurel, merluza, bacalao, trucha, salmonete, carpa, pez payaso | 1 ⛁ |
| **Rara** | Dorada, lubina, salmón, pez globo, pulpo, anguila, pez ángel | 2 ⛁ |
| **Épica** | Atún rojo, pez espada, mantarraya, calamar brillante | 4 ⛁ |
| **Legendaria** | Tiburón blanco, cría de kraken, carpa dorada | 15 ⛁ |

### Torneo de pesca

![Horario y premios del torneo de pesca](img/esquema-torneo-pesca.png)

Todos los días a las **15:00, 21:00 y 03:00** (hora de España). Dura **10 minutos** y el objetivo cambia: el pez más grande, el mayor número de peces o el mayor tamaño total.

| Puesto | Premio |
|---|---|
| 1.º | 250 ⛁ y 1 llave rara |
| 2.º | 150 ⛁ y 1 llave común |
| 3.º | 100 ⛁ |

### Cañas de pescar

<!-- CAPTURA: guardar como img/captura-zona-pesca.png y quitar este comentario:
![La zona de pesca](img/captura-zona-pesca.png)
-->

Las vende el NPC de la zona.

| Caña | Precio | Encantamientos |
|---|---|---|
| Caña de pescar | 25 ⛁ | Ninguno |
| Caña resistente | 60 ⛁ | Irrompibilidad II |
| Caña con atracción | 100 ⛁ | Atracción I |
| Caña rápida | 200 ⛁ | Atracción II, Irrompibilidad II |
| Caña de maestro | 600 ⛁ | Atracción III, Suerte marina III, Irrompibilidad III |

`/pesca` abre el menú de pesca.

---

## Mascotas

![Mascotas](img/cab-11-mascotas.png)

Las mascotas te siguen, luchan contigo y suben de nivel. Se compran con **gemas** en `/mascotas` o en el NPC del spawn.

| Mascota | Rareza | Precio | Vida | Daño |
|---|---|---|---|---|
| Conejo | Común | 130 ◆ | 8 | 1 |
| Gallina | Común | 130 ◆ | 8 | 1 |
| Cerdo | Común | 210 ◆ | 16 | 2 |
| Oveja | Común | 210 ◆ | 14 | 2 |
| Gato | Rara | 340 ◆ | 14 | 3 |
| Zorro | Rara | 340 ◆ | 14 | 3 |
| Lobo | Rara | 510 ◆ | 20 | 4 |
| Panda | Rara | 510 ◆ | 24 | 4 |
| Caballo | Épica | 680 ◆ | 24 | 3 |
| Llama | Épica | 680 ◆ | 24 | 3 |
| Gólem de nieve | Épica | 850 ◆ | 8 | 1 |
| Oso polar | Épica | 1.000 ◆ | 30 | 6 |
| Enderman | Legendaria | 1.700 ◆ | 40 | 7 |
| Gólem de hierro | Legendaria | 2.100 ◆ | 60 | 10 |
| Champiñaca | Exclusiva | Nivel 15 del pase premium | 16 | 2 |

| | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| **Mascotas** | 1 | 2 | 3 | 4 |

### Cuidados

<!-- CAPTURA: guardar como img/captura-mascota.png y quitar este comentario:
![Un jugador con su mascota](img/captura-mascota.png)
-->

- **Hambre:** baja con el tiempo. Dale de comer con clic derecho. Lo que más llena es la zanahoria dorada, seguida del filete y la chuleta cocinados.
- **Si pasa hambre**, pega la mitad y no se cura.
- **Si muere**, reaparece sola: 30 segundos más 2 por cada nivel.
- **Experiencia:** sube matando criaturas, hasta el nivel 30. También gana una parte de lo que mates tú.
- Las mascotas **no atacan a jugadores** y no entran en la arena PvP, las mazmorras ni las Olimpiadas.

### Ramas de habilidades

![Las cuatro ramas de habilidades y el nivel de cada una](img/esquema-mascotas.png)

Elige una con `/mascota rama`.

| Rama | Qué da al subir de nivel |
|---|---|
| **Combate** | Más daño y vida. Empuje (5), fuego (10) y rayos (15) |
| **Defensa** | Mucha vida y armadura. Regeneración (5), espinas (8) y pisotones (15) |
| **Utilidad** | Mochila (1), recoger objetos (3), montura (5), control (8) y faro (10) |
| **Distancia** | Dispara flechas que ralentizan (5), envenenan (10) y marchitan (15) |

Entre paréntesis, el nivel de mascota necesario. En el nivel 5 todas desbloquean el **comportamiento**: pacífico, normal o agresivo.

**Control:** con un palo en la mano le indicas adónde ir.

**Faro:** da un efecto a tu alrededor, en un radio de 16 bloques. Empieza con velocidad y visión nocturna. Al mejorarlo añade prisa, salto y respiración acuática; después resistencia y resistencia al fuego; y por último fuerza, regeneración y suerte.

### Comandos de mascotas

| Comando | Qué hace |
|---|---|
| `/mascota` | Menú principal |
| `/mascota tienda` | Tienda |
| `/mascota llamar` · `/mascota guardar` | La trae o la guarda |
| `/mascota elegir` | Cambia de mascota activa |
| `/mascota lista` · `/mascota info` | Tus mascotas y su estado |
| `/mascota nombre` | Le cambia el nombre (100 ◆) |
| `/mascota rama` · `/mascota habilidades` | Elige rama y ve sus habilidades |
| `/mascota comportamiento` | Cambia cómo actúa |
| `/mascota mochila` · `/mascota recoger` · `/mascota faro` | Usa esas habilidades |
| `/mascota liberar` | La suelta **para siempre**: pierdes su nivel y su mochila |

---

## Encantamientos

![Encantamientos](img/cab-12-encantamientos.png)

Además de los de Minecraft, hay unos 80 encantamientos propios. Salen en la **mesa de encantamientos**, con **aldeanos** y en **cofres y botín** del mundo. Algunos vienen ya puestos en el equipo de las cajas y del mercado negro.

La lista completa está en el juego, en el NPC **Encantamientos** del spawn. Con `/enchantinfo <nombre>` ves los detalles de uno.

**Límites:** cada objeto admite **1 hechizo** y hasta **3 especiales**. Del resto no hay límite.

### Hechizos

Se activan **agachándote y haciendo clic derecho**. No funcionan si llevas un escudo en la otra mano.

| Hechizo | En | Nivel máx. | Efecto | Recarga |
|---|---|---|---|---|
| **Dinamita** | Pico | II | Mina un área de 5x5 (I) o 9x9 (II). Hay que apuntar a un bloque | 60 s |
| **Rayos X** | Pico | III | Las menas cercanas brillan a través de las paredes | 90 s |
| **Vitalidad** | Espada, hacha, pico, pala | I | Te devuelve toda la vida | 7 min 30 s |
| **Embestida** | Espada | II | Te impulsa hacia delante | 40 s |
| **Temblor** | Espada | III | Daña a todas las criaturas de alrededor | 40 s |
| **Transmisión** | Espada | II | Te teletransporta 5 (I) o 7 (II) bloques hacia delante | 90 s |
| **Ascenso** | Espada | II | Te hace levitar un instante | 90 s |
| **Tormenta de almas** | Espada | II | Más daño durante unos segundos a cambio de 3 corazones | 180 s |

> El encantamiento Rayos X es legal. Los programas o packs de x-ray, no.

### Espadas y hachas

| Encantamiento | En | Nivel máx. | Efecto |
|---|---|---|---|
| Abrasión | Espada, hacha | II | Desgasta la armadura de tu rival |
| Apagón | Espada | IV | Puede dar oscuridad a tu rival |
| Aturdimiento | Espada, arco, tridente, ballesta | III | 5 %, 7,5 % o 10 % de aturdir a una criatura 2 segundos |
| Azote del End | Espada, hacha | VI | Más daño a criaturas del End |
| Afinidad con el End | Espada, arco, tridente | IV | Del 30 % al 60 % más de daño en el End |
| Afinidad con el Nether | Espada, arco, tridente | IV | Del 30 % al 60 % más de daño en el Nether |
| Cafeína | Espada | III | 5 % más de velocidad de ataque por nivel al correr |
| Confusión | Espada | IV | Puede desordenar la barra rápida de tu rival |
| Cosecha de shulker | Espada | III | Más botín de los shulkers |
| Críticos | Espada, hacha | III | 10 % más de daño crítico por nivel |
| Cubismo | Espada, hacha, arco, ballesta | VII | 5 % más de daño por nivel a slimes y cubos de magma |
| Destreza | Espada, hacha | II | 10 % más de velocidad de ataque por nivel |
| Goliat | Espada | VI | Más daño a rivales con más vida que tú |
| Introversión | Espada | V | Más daño cuerpo a cuerpo contra jugadores |
| Matanza | Espada | V | Más daño a criaturas pasivas |
| Ninja | Espada | V | Más daño mientras vas agachado |
| Primer golpe | Espada, hacha | V | 50 % más de daño a víctimas con toda la vida, y 20 % más por nivel |
| Remate | Espada, hacha | V | Más daño cuanta menos vida le quede a tu rival |
| Resplandor | Espada | V | 4 % más de daño por nivel al warden |
| Robo de vida | Espada | VI | Te cura un 10 % del daño por nivel |
| Sangrado | Espada | VII | Puede hacer sangrar a tu rival |
| Shura | Hacha | II | Más daño crítico con menos de la mitad de la vida |
| Tajo | Hacha | IV | Golpea también a las criaturas cercanas |
| Uno para todos | Espada, hacha | I | Muchísimo más daño, pero es incompatible con todos los demás |

### Arcos, ballestas y tridentes

| Encantamiento | En | Nivel máx. | Efecto |
|---|---|---|---|
| Cazajefes | Arco, ballesta | VIII | 10 % más de daño a jefes por nivel |
| Cegadora | Arco, ballesta | VI | Puede cegar a tu rival |
| Contagio | Tridente | II | Puede crear una nube de veneno donde cae |
| Disparo rápido | Arco | VI | Dispara a toda velocidad sin tensar del todo |
| Disparo triple | Arco | I | Dispara 3 flechas en vez de 1 |
| Escarcha | Arco | III | Puede congelar a tu rival |
| Estela | Tridente | III | 8 % más de velocidad por nivel al llevarlo en la mano |
| Francotirador | Arco, ballesta | IV | Más daño cuanto más lejos llega la flecha |
| Golpe aéreo | Arco, ballesta | III | 10 % más de daño por nivel en el aire |
| Perforacráneos | Arco, ballesta, tridente | III | 10 % más de daño por nivel a la cabeza |
| Salto warp | Arco | I | Te teletransporta hasta quien aciertes |
| Thor | Arco, ballesta | VI | Puede lanzar rayos sobre tu rival |

### Herramientas

| Encantamiento | En | Nivel máx. | Efecto |
|---|---|---|---|
| Excavación | Pala | V | 1 bloque extra por nivel |
| Leñador | Hacha | VI | Tala hasta 4 troncos por nivel de una vez |
| Minería explosiva | Pico | III | 5 % por nivel de minar un área de 3x3 |
| Minero de vetas | Pico | IV | Mina de una vez hasta 5, 8, 11 o 14 minerales de la veta |
| Prospector del Nether | Pico | II | Más escombros ancestrales |
| Recolección | Azada | IV | Más manzanas al romper hojas |
| Replantar | Azada | I | Los cultivos se replantan solos |
| Telequinesis | Pico, espada, hacha | I | El botín va directo a tu inventario |
| Toque infernal | Pico | I | Funde lo que minas |
| Chispas | Caña | V | En tormentas, puede lanzar un rayo al enemigo enganchado |

### Armaduras, escudos y élitros

| Encantamiento | En | Nivel máx. | Efecto |
|---|---|---|---|
| Adrenalina | Escudo | III | Fuerza durante un momento al bloquear |
| Rebote | Escudo | III | Devuelve el 30 %, 40 % o 50 % del daño |
| Aerodinámica | Botas | IV | 5 % más de velocidad por nivel |
| Escapada | Botas | II | 10 % más de velocidad por nivel con poca vida |
| Huida | Botas | II | Impulso de velocidad al recibir daño |
| Paso ligero | Botas | I | No pisoteas los cultivos |
| Aparición | Casco | II | Al morir dejas una nube dañina |
| Respiración en bloques | Casco | III | 15 % por nivel de ignorar la asfixia |
| Aura | Pechera, pantalones | II | Los jugadores cercanos reciben menos daño |
| Metabolismo | Pechera | II | 12,5 % más de hambre recuperada por nivel al comer |
| Resistencia | Pechera | IV | 20 % menos de hambre por nivel al correr |
| Hiedra venenosa | Pantalones | II | Envenena a quien te ataca |
| Defensa arcana | Armadura | V | 4 % por nivel de ignorar el daño de pociones |
| Desvanecer | Armadura | II | Puede volverte invisible al recibir daño |
| Fortaleza | Armadura | II | 2 % más de daño infligido por nivel |
| Trabajador incansable | Armadura | III | 2 % más de experiencia de oficio por nivel |
| Vigor | Armadura | II | Vida extra |
| Ahorro de cohetes | Élitros | III | 20 % por nivel de no gastar el cohete |
| Wyvern | Élitros | II | 10 % más de daño cuerpo a cuerpo por nivel |

### Para cualquier objeto

| Encantamiento | Nivel máx. | Efecto |
|---|---|---|
| Autorreparación | III | El objeto se repara solo con el tiempo |
| Vínculo de alma | I | **Conservas el objeto al morir** |

Hay dos más de combate: **Sabiduría** (III), que aumenta la experiencia que sueltan las criaturas, y **Herida** (VII), que puede causar daño durante varios segundos.

### Maldiciones

No se pueden quitar con la piedra de afilar.

| Maldición | Efecto |
|---|---|
| De la torpeza | 15 % de no romper el bloque |
| De la inofensividad | 15 % de que tu ataque no haga nada |
| Del infortunio | 15 % de que el bloque no suelte nada |
| Del hambre | Pierdes un 50 % más de hambre |
| De la permanencia | El objeto no se puede modificar en el yunque |

---

## Clanes

![Clanes](img/cab-13-clanes.png)

Juega con tus amigos y subid juntos de nivel. Todo está en `/clan`. **Crear un clan cuesta 750 ⛁.** La etiqueta tiene entre 2 y 5 caracteres y el nombre, entre 2 y 32.

### Qué ofrece un clan

<!-- CAPTURA: guardar como img/captura-clan.png y quitar este comentario:
![El menú de /clan](img/captura-clan.png)
-->

- **Etiqueta y estandarte** propios.
- **Chat privado** para los miembros.
- **Homes de clan**, a los que puede viajar todo el grupo.
- **Buzón** para dejar mensajes.
- **Rangos internos** con permisos configurables.
- **Aliados y rivales.**
- **Fuego amigo** que podéis activar o desactivar.
- **Niveles**, del 1 al 20.

### Subir de nivel

Cada nivel pide puntos, miembros, un tiempo desde que se creó el clan y monedas de quien lo sube. Se ganan puntos al sumar miembros, ascenderlos y hacer alianzas o rivalidades. Se pierden si se marchan.

| Nivel | Miembros | Tiempo | Coste | Premio |
|---|---|---|---|---|
| 1 | 2 | 1 h | — | |
| 2 | 2 | 6 h | 100 ⛁ | |
| 3 | 3 | 12 h | 150 ⛁ | |
| 4 | 3 | 1 día | 200 ⛁ | |
| **5** | 4 | 1 día | 300 ⛁ | 100 ⛁ y llave común |
| 6 | 4 | 1,5 días | 400 ⛁ | |
| 7 | 5 | 2 días | 500 ⛁ | |
| 8 | 5 | 2,5 días | 600 ⛁ | |
| 9 | 6 | 3 días | 750 ⛁ | |
| **10** | 6 | 4 días | 1.000 ⛁ | 250 ⛁ y llave rara |
| 11 | 7 | 5 días | 1.100 ⛁ | |
| 12 | 7 | 6 días | 1.250 ⛁ | |
| 13 | 8 | 7 días | 1.400 ⛁ | |
| 14 | 8 | 8 días | 1.600 ⛁ | |
| **15** | 9 | 9 días | 2.000 ⛁ | 400 ⛁ y llave rara |
| 16 | 10 | 10 días | 2.200 ⛁ | |
| 17 | 10 | 11 días | 2.500 ⛁ | |
| 18 | 11 | 12 días | 2.800 ⛁ | |
| 19 | 12 | 13 días | 3.200 ⛁ | |
| **20** | 12 | 14 días | 4.000 ⛁ | 750 ⛁ y llave épica |

El nivel 5 pide además tener un estandarte de clan. Los premios son para **quien los recoja**, así que poneos de acuerdo.

### Comandos de clanes

| Comando | Qué hace |
|---|---|
| `/clan` | Menú del clan |
| `/clan create` | Crea un clan |
| `/clan member invite <jugador>` | Invita a alguien |
| `/clan join` · `/clan deny` | Acepta o rechaza una invitación |
| `/clan member kick <jugador>` | Expulsa a un miembro |
| `/clan promote` · `/clan demote` | Sube o baja de rango |
| `/clan changeleader` | Cede el liderazgo |
| `/clan chat` | Activa o desactiva el chat del clan |
| `/clan home` | Homes del clan |
| `/clan ff` | Activa o desactiva el fuego amigo |
| `/clan ally` · `/clan rival` | Gestiona aliados y rivales |
| `/clan mail` | Buzón del clan |
| `/clan banner` | Estandarte del clan |
| `/clan rewards` | Recompensas pendientes |
| `/clan info` · `/clan list` | Información y lista de clanes |
| `/clan leave` · `/clan disband` | Sal del clan o bórralo |
| `/clan help` | Lista completa |

---

## Rangos y tienda web

![Rangos y tienda web](img/cab-14-rangos.png)

Los rangos dan comodidad y estética. La tienda está en [tienda.minearte.net](https://tienda.minearte.net).

- **VIP:** gratis. Se consigue votando y dura 1 día por voto.
- **Arte:** en la tienda o con tu suscripción de Twitch.
- **Arte+:** en la tienda.

### Comparativa

<!-- CAPTURA: guardar como img/captura-rangos-chat.png y quitar este comentario:
![El chat con los prefijos VIP, ARTE y ARTE+](img/captura-rangos-chat.png)
-->

| Ventaja | Usuario | VIP | Arte | Arte+ |
|---|---|---|---|---|
| Prefijo en chat, tab y sobre la cabeza | — | ✔ | ✔ | ✔ |
| Colores en el chat | — | — | ✔ | ✔ |
| Homes | 3 | 5 | 7 | 10 |
| Protecciones | 3 | 4 | 5 | 6 |
| Oficios a la vez | 1 | 2 | 3 | 4 |
| Mascotas | 1 | 2 | 3 | 4 |
| Filas de mochila | 1 | 2 | 3 | 4 |
| Subastas a la vez | 5 | 10 | 15 | 20 |
| Duración de las subastas | 2 días | 3 días | 4 días | 5 días |
| Espera de `/rtp` | 10 min | 7 min | 5 min | 2 min |
| Duración de la tumba | 1 h | 1 h | 1 h 30 min | 2 h |
| Teletransporte a la tumba | 150 ⛁ | 150 ⛁ | 150 ⛁ | 75 ⛁ |
| `/back` tras teletransportarte | — | ✔ | ✔ | ✔ |
| `/back` tras morir | — | — | ✔ | ✔ |
| `/workbench` | — | ✔ | ✔ | ✔ |
| `/enderchest`, `/rename` y `/bottle` | — | — | ✔ | ✔ |
| `/anvil` | — | — | — | ✔ |
| Recoger generadores con toque de seda | — | — | ✔ | ✔ |
| Recuperar recompensas diarias perdidas | — | — | — | ✔ |

VIP incluye además el **kit común** cada 7 días.

**Generadores de monstruos:** con Arte o Arte+ los recoges picándolos con un pico con toque de seda, y conservan su criatura. Sin rango puedes usar el Pico del Contrabandista.

**Botellas de experiencia:** `/bottle` guarda tu experiencia en una botella que puedes regalar o vender. Se pierde entre un 5 % y un 15 %.

### Otros productos

- **Pase de batalla premium:** desbloquea los 30 premios premium de la temporada.
- **Gemas:** packs de gemas para usar en el juego.
- **Tags:** un símbolo junto a tu nombre en el chat y en el tab. Se eligen con `/tags`.

### Entrega

Las compras se entregan con el jugador conectado al servidor. Escribe tu nombre tal cual. En Bedrock, **incluye el punto inicial** (`.Nombre`). Si algo no llega, avisa en Discord.

---

## Comandos

![Comandos](img/cab-15-comandos.png)

Las secciones de protecciones, mazmorras, mascotas y clanes tienen su propia lista.

### General

| Comando | Qué hace |
|---|---|
| `/menu` | Menú principal |
| `/ayuda` | Lista de comandos |
| `/reglas` | Normas |
| `/list` | Jugadores conectados |
| `/helpop <mensaje>` | Pide ayuda al staff conectado |
| `/web` · `/discord` | Web y Discord |
| `/instagram` · `/tiktok` · `/youtube` · `/x` | Redes sociales |
| `/rangos` · `/vip` · `/arte` · `/arte+` | Ventajas de los rangos |

### Viajar

| Comando | Qué hace |
|---|---|
| `/spawn` | Ir al spawn |
| `/mundos` · `/warp` | Menús de mundos y warps |
| `/rtp` | Lugar aleatorio |
| `/home` · `/sethome` · `/delhome` | Tus casas |
| `/tpa` · `/tpahere` · `/tpaccept` · `/tpadeny` | Viajar con otros jugadores |
| `/back` | Volver atrás (VIP o superior) |

### Economía

| Comando | Qué hace |
|---|---|
| `/monedas` · `/gemas` | Tu saldo |
| `/pay <jugador> <cantidad>` | Enviar monedas |
| `/baltop` | Los más ricos |
| `/shop` · `/sell` | Tienda y venta |
| `/ah` | Subastas |
| `/trade <jugador>` | Intercambio |
| `/mercadonegro` | Mercado negro |
| `/iteminfo` · `/shopinfo` | Ayuda para tiendas de cofre |

### Progreso y premios

| Comando | Qué hace |
|---|---|
| `/jobs` | Oficios |
| `/quests` | Misiones |
| `/daily` | Recompensas diarias |
| `/nivel` | Tu nivel |
| `/pase` | Pase de batalla |
| `/kits` | Kits |
| `/votar` | Votar y canjear el voto |
| `/vincular` · `/desvincular` | Cuenta de Discord |
| `/eventos` | Eventos |
| `/chatgames` | Juegos de chat |
| `/pesca` | Pesca |
| `/enchantinfo <nombre>` | Información de un encantamiento |

### Combate y muerte

| Comando | Qué hace |
|---|---|
| `/pvp` | Activa o desactiva tu PvP |
| `/aclist` | Lista de tus tumbas |
| `/actp` | Ir a tu tumba pagando |

### Chat y comodidad

| Comando | Qué hace |
|---|---|
| `/msg <jugador> <mensaje>` · `/r <mensaje>` | Mensaje privado y respuesta |
| `/tags` | Elegir tag |
| `/skin <nombre>` | Cambiar tu skin |
| `/login` · `/register` · `/changepass` | Iniciar sesión, registrarte y cambiar la contraseña |
| `/mochila` | Tu mochila |
| `/sit` · `/lay` · `/bellyflop` · `/spin` · `/crawl` | Sentarse, tumbarse, boca abajo, girar y arrastrarse |
| `/workbench` | Mesa de trabajo (VIP o superior) |
| `/enderchest` · `/rename` · `/bottle` | Arte o superior |
| `/anvil` | Arte+ |

---

## Reglas

![Reglas](img/cab-16-reglas.png)

### Chat

- Respeta a todos: sin insultos, acoso ni discriminación.
- Sin spam, flood, abuso de mayúsculas ni publicidad.
- No compartas datos personales tuyos ni de otros.

### Juego limpio

- Prohibidos hacks, x-ray, autoclicker y macros.
- Si encuentras un bug o una forma de duplicar objetos, repórtalo y no lo uses.
- Una cuenta por persona: nada de multicuentas.

### Convivencia

- Prohibido el griefing y el robo, aunque no haya protección.
- No construyas pegado a otros jugadores sin su permiso.
- Nada de construcciones ofensivas ni máquinas de lag.
- Prohibidas las trampas con `/tpa` y matar en bucle.

> Recoger la tumba de otro jugador **no cuenta como robo**: las tumbas no están protegidas y cualquiera puede abrirlas.

### Economía

- Prohibido estafar en `/trade`, `/ah` o tiendas de cofre.
- No vendas cuentas ni objetos por dinero real.

### Staff

- Haz caso al staff y no te hagas pasar por él.
- Evadir una sanción con otra cuenta es baneo permanente.

Incumplir las reglas puede suponer aviso, mute, expulsión o baneo.

---

## Ayuda y preguntas frecuentes

![Ayuda y preguntas frecuentes](img/cab-17-ayuda.png)

### Necesito ayuda del staff

Escribe `/helpop` y tu duda. Si no hay nadie conectado, pregunta en [discord.minearte.net](https://discord.minearte.net).

### ¿Cómo reporto a un tramposo?

En Discord, con pruebas: una captura o un vídeo.

### No puedo entrar

Comprueba que usas la IP `mc.minearte.net` y una versión de Java entre la 1.21 y la 26.4. En Bedrock, añade el puerto `19132`. El servidor se reinicia **todos los días a las 07:00** (hora de España): si es esa hora, espera unos minutos.

### He olvidado mi contraseña

Pide ayuda al staff en Discord.

### ¿Cómo protejo mi casa?

Coloca la mena de carbón que recibes al empezar. Está explicado en [Protecciones](#protecciones).

### No me deja colocar la mena

Puede ser por tres motivos: estás en el spawn o en el mundo de recursos, la zona choca con la de otro jugador, o has llegado a tu límite de protecciones.

### He muerto. ¿Dónde están mis cosas?

En una tumba en el sitio donde caíste. Usa `/aclist` para ver las coordenadas. Tienes 1 hora, y más con Arte o Arte+.

### ¿Me pueden matar en cualquier sitio?

No. El PvP está desactivado hasta que escribas `/pvp`. La excepción es la arena.

### No me pagan en mi oficio

Comprueba en `/jobs` que lo tienes activo. Recuerda que se cobra cada varias acciones, que no cuentan los bloques puestos por ti y que Pescador y Constructor tienen un máximo por hora.

### Mi hechizo no funciona

Agáchate, haz clic derecho y quítate el escudo de la otra mano. Mira también si sigue en recarga.

### ¿Cómo consigo gemas sin pagar?

En las mazmorras, con misiones difíciles, subiendo de nivel, con las recompensas diarias, en el pase gratuito, en las cajas y cambiando runas en el Mercado AFK.

### ¿Cómo consigo VIP?

Vota con `/votar`. Dura un día y puedes repetir cada día.

### He perdido todo lo que tenía en Recursos

Ese mundo se borra el día 1 de cada mes. Construye siempre en el mundo principal.

### ¿Puedo jugar con amigos de otra plataforma?

Sí. Java y Bedrock comparten servidor.

### He comprado algo y no me ha llegado

Entra al servidor con la misma cuenta y espera un momento. Si sigue sin llegar, abre un ticket en Discord con tu nombre y el comprobante.
