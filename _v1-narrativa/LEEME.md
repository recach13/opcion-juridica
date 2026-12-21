# Opción Jurídica — Landing narrativa

Sitio de una sola página para el **Despacho de Abogados Opción Jurídica**
(Lic. Marco Antonio Huerta Soto — Hidalgo del Parral, Chihuahua).

Para verlo: doble clic en `index.html`.

## Cómo está construido

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura y textos |
| `styles.css` | Diseño completo (sin framework) |
| `script.js` | Motor narrativo de scroll |
| `img/` | Logotipo y fotografías |

**Librerías (por CDN, no hay que instalar nada):**

- **GSAP 3 + ScrollTrigger** — anima según la posición del scroll (`scrub`), no solo al entrar en pantalla. Es lo que permite que la imagen crezca gradualmente mientras bajas.
- **Lenis** — scroll suave con inercia, el "peso" que se siente al deslizar.
- Sin Tailwind: el diseño es tipográfico y editorial (escalas fluidas con `clamp()`, cuadrículas de una sola columna, líneas de 1px). En este caso el CSS a mano queda más limpio y liviano que las clases utilitarias.

**Si no hay internet o el CDN falla**, `script.js` detecta la ausencia de GSAP y activa un motor de respaldo con `IntersectionObserver`: se pierde el *scrub*, pero todo aparece y el sitio funciona igual.

## La historia

El sitio está escrito como un relato con seis capítulos, y **nada queda suelto**:
entre capítulo y capítulo hay un **interludio** — una frase a pantalla completa que
cierra lo anterior y abre lo siguiente. Ese es el hilo:

> Apertura → **I · La trayectoria** (diez años)
> → *«Pero los años, solos, no bastan…»*
> → Filosofía → **II · La convicción**
> → *«Creer es el principio. Lo que sigue es hacerlo…»*
> → **III · Lo que hacemos** (los servicios)
> → *«Ninguna materia se gana con técnica sola…»*
> → **IV · Lo que somos** (los 13 valores)
> → *«Trece principios, dos formas de ejercerlos, una sola persona…»*
> → Dos caminos → **V · Quién te representa**
> → La promesa → **VI · El primer paso**
> → *«Hasta aquí, nuestra historia. La que sigue es la tuya.»*

A la izquierda, una **guía de capítulos** fija (guiones con números romanos) marca
dónde vas y permite saltar. Aparece al salir de la portada y cambia de color según
el fondo. En móvil se convierte en una fila de guiones abajo.

## El recorrido (storytelling)

1. **Cortina** — el logo se dibuja trazo a trazo y se abre el sitio
2. **Apertura** — el título sube línea por línea desde abajo; al bajar hace parallax y se desvanece
3. **Capítulo I · La trayectoria** — las frases aparecen palabra por palabra, alternando izquierda / derecha / centro. Los contadores suben de 0 a su número
4. **Momento de foco** — una fotografía pequeña **crece hasta apoderarse de toda la pantalla** mientras pasa de blanco y negro a color; solo entonces entra el texto de Filosofía
5. **Capítulo II · La convicción** — Misión, Visión y Filosofía como una **baraja que se apila**: cada tarjeta se queda pegada y la siguiente se monta encima, con un escalón visible
6. **Capítulo III · Servicios** — la pieza central: el nombre del área queda **fijo a la izquierda** y va cambiando (con contador 01/05 y guiones de avance) mientras los servicios desfilan a la derecha en cascada
7. **Interludios** — frases a pantalla completa que enlazan un capítulo con el siguiente
8. **Capítulo IV · Valores** — la sección se **ancla** y los 13 valores desfilan **horizontalmente** mientras sigues bajando con la rueda. Es el único momento lateral del sitio, sobre azul profundo
9. **Dos caminos** (Consultor y Postulante) — una línea vertical se traza al bajar y **se parte en dos**; las columnas entran desde lados opuestos
10. **Capítulo V · Quién te representa** — sección propia: el retrato queda **anclado** a la izquierda y se descubre con una cortina de abajo hacia arriba mientras la foto se desacerca; a la derecha desfilan el nombre (línea por línea), la frase, las dos cédulas y los datos de trayectoria
11. **La promesa** (estrategia de calidad) — una línea se **va escribiendo** conforme lees los cuatro compromisos
12. **Capítulo VI · Contacto** — abre con *«Hasta aquí, nuestra historia. La que sigue es la tuya»*; formulario minimalista con etiquetas flotantes
13. **Cierre** con el eslogan

Extras: barra de progreso naranja→azul arriba, el capítulo actual escrito en la barra superior, menú a pantalla completa, y botón flotante de WhatsApp.

## Móvil

Conserva **toda** la narrativa de escritorio, no una versión recortada:

- La imagen sigue apoderándose de la pantalla (arranca al 55% en vez del 40%, para que se lea en pantalla angosta)
- El panel de servicios sigue fijo y cambiando solo — pasa de columna lateral a cabecera pegada arriba
- Los valores siguen desfilando en horizontal con la sección anclada
- Lenis va con `syncTouch`, así el deslizamiento con el dedo se siente igual que la rueda

Único caso donde cambia: pantallas de menos de 460px de alto (teléfono acostado), donde anclar estorba — ahí los valores se acomodan en cuadrícula.

---

## Paleta

Tomada del logotipo: **naranja + azul**, sobre blanco y negro.

| Variable | Color | Uso |
|---|---|---|
| `--orange` | `#f2681f` | Acento principal: números, líneas, foco |
| `--blue` | `#0e3a6b` | Fondos profundos (apertura, valores, cierre) |
| `--blue-br` | `#2f80ed` | Acento secundario, degradados con el naranja |
| `--black` | `#0a0b0d` | Secciones oscuras |
| `--paper` | `#f7f7f5` | Fondo claro |

Están todas al inicio de `styles.css`. Cambiar el tono exacto = cambiar una línea.

## PENDIENTE — datos que hay que reemplazar

Buscar y sustituir en `index.html` y `script.js`:

- `52TELEFONO` → número con lada país, ej. `526271234567` (está en enlaces `tel:`, `wa.me` y en la constante `WHATSAPP` de `script.js`)
- `(627) 000 0000` → teléfono en formato visible
- `contacto@opcionjuridica.mx` → correo real
- Enlaces de **Facebook / Instagram** en la sección `.info__social` (hoy están en `#`)
- **Horario de atención** (ahora es un horario de ejemplo)

> Sin oficina: se quitaron la dirección y el mapa. En su lugar el bloque
> "Dónde atendemos" dice cobertura (Parral y el estado) y **atención previa cita**.

## PENDIENTE — imágenes

Dentro de `img/`:

> ⚠️ **Las imágenes actuales son de relleno**, descargadas de `picsum.photos`
> solo para que se vea el diseño. **Hay que reemplazarlas antes de publicar**:
> no tienen nada que ver con el despacho y no conviene usar fotos de terceros
> en el sitio de un negocio real.

| Archivo | Uso | Tamaño sugerido | Estado |
|---|---|---|---|
| `filosofia.jpg` | La que se apodera de la pantalla en el 1er momento. Al no haber oficina, conviene una imagen conceptual: expediente, manos firmando, biblioteca jurídica, un detalle arquitectónico | **2000×1400 px, horizontal** | relleno |
| `abogado.jpg` | Retrato del Lic. Huerta Soto, 2º momento | **2000×1400 px, horizontal** | relleno |
| `og-portada.jpg` | Vista previa al compartir en redes | 1200×630 px | relleno |
| `favicon.png` | Ícono de pestaña | 512×512 px | falta |
| `logo.png` | Logotipo, si se quiere sustituir la balanza en SVG | PNG transparente | falta |

Importante: las dos primeras terminan **a pantalla completa**, así que conviene que sean horizontales y de buena resolución. Mientras no existan, se muestra un recuadro azul degradado que dice "Fotografía" — el efecto se ve igual, no se rompe nada.

## Otros pendientes

- **Aviso de Privacidad**: obligatorio por la LFPDPPP al recabar datos en el formulario. El enlace ya está puesto apuntando a `#aviso`, falta el texto.
- **Formulario**: hoy arma el mensaje y lo abre en WhatsApp. Si Telmex ofrece envío por correo desde el servidor, se cambia el `action` del `<form>`.
- **Precios**: no venían en la información, así que se invita a solicitar una valoración. Si se quiere publicar el costo de la consulta inicial, se agrega en la sección de servicios.
