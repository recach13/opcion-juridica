# Opción Jurídica — Landing

Sitio de una sola página para el **Despacho de Abogados Opción Jurídica**
(Lic. Marco Antonio Huerta Soto — Hidalgo del Parral, Chihuahua).
Tel. y WhatsApp: **(627) 111 8692**.

Para verlo: doble clic en `index.html`.

> La versión anterior (narrativa con GSAP, Lenis, interludios y valores en
> horizontal) está respaldada en `_v1-narrativa/`.

## La idea

**Lo que la hace página de despacho:** habla del problema del cliente antes que
del despacho ("¿Qué te está pasando?"), el abogado da la cara desde la portada,
el teléfono está siempre a la vista, explica cómo se trabaja paso a paso y
responde las preguntas que todos hacen.

**Lo que le da personalidad:** se ve como un **escrito judicial**.

- **Papel bond y tinta violeta.** No hay negro en ningún lado; el violeta es la
  tinta de los sellos de goma.
- **Raya de margen naranja** que corre por todo el documento, con los números
  romanos de cada sección en el margen, como folios.
- **La promesa** está redactada como puntos petitorios: *PRIMERO.—*, *SEGUNDO.—*…
- **La Justicia del logo**, vectorizada, en grande en la portada.
- **Un solo sello.** Es lo único que se mueve: cae una vez sobre la portada al cargar.

## Cómo está construido

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura, textos y datos estructurados (JSON-LD `LegalService`) |
| `styles.css` | Diseño completo, sin framework |
| `script.js` | Enlaces de WhatsApp con mensaje y formulario. Sin librerías |
| `img/` | Logo, licenciado, Justicia en SVG, favicon |

**Tipografía** (Google Fonts): *Libre Caslon Display* para títulos, *Libre Caslon
Text* para los textos con voz del despacho e *Instrument Sans* para el texto de uso.

**WhatsApp:** todo enlace con `data-wa="…"` abre el chat con ese mensaje ya escrito
("Hola, me despidieron sin pagarme lo que me toca. ¿Me pueden orientar?"). El
número sale de la constante `WHATSAPP` en `script.js`.

## Recorrido

1. **Portada**: quién es, la frase del despacho, WhatsApp y teléfono; la Justicia del logo con el sello en el hueco bajo la balanza
2. **I · ¿Qué te está pasando?**: 10 situaciones reales; cada una abre WhatsApp con ese tema
3. **II · Lo que hacemos**: las cinco materias con todos sus servicios y un botón de consulta por materia
4. **III · Cómo trabajamos**: los 4 pasos, del primer mensaje a la representación
5. **IV · Quién te representa** (fondo oscuro): el licenciado recortado dentro del círculo del sello, trayectoria, cifras, cédulas con enlace para verificarlas en la SEP, consultor y postulante
6. **V · Lo que nos sostiene**: misión, visión, filosofía y los 13 valores en corto
7. **La promesa**: los cuatro compromisos como puntos petitorios
8. **VI · Preguntas frecuentes**: 8 preguntas en acordeón
9. **VII · El primer paso**: formulario que abre WhatsApp con el mensaje armado y los datos de contacto
10. **Pie**: el logo, el eslogan y los datos legales

## Paleta

Tomada del logotipo real: **naranja + lila**, con tinta violeta.

| Variable | Color | Uso |
|---|---|---|
| `--tinta` | `#33285e` | Títulos y botones |
| `--noche` | `#1e1738` | Secciones oscuras ("Quién te representa", pie) |
| `--lila` | `#7a64a8` | Lila del logo |
| `--sello` | `#e8743f` | Naranja del logo: sello, raya de margen, Justicia |
| `--sello-texto` | `#ad4a14` | Naranja para texto chico (pasa contraste) |
| `--papel` | `#fcfcfa` | Fondo |
| `--texto` | `#2b2640` | Texto corrido |

Están todas al inicio de `styles.css`.

## Imágenes (`img/`)

| Archivo | Qué es |
|---|---|
| `logo.png` | Logo con colores originales y sin fondo, para fondos oscuros (pie) |
| `logo-papel.png` | Logo con lila más profundo y trazo reforzado, para el papel (barra de arriba) |
| `temis.svg` | La Justicia y la balanza del logo, vectorizadas (nítidas a cualquier tamaño) |
| `licenciado.webp` | El licenciado de medio cuerpo, sin fondo, 1200×2063. Sale de la foto original (250 px) escalada con IA (Higgsfield, 4K) y recortada de nuevo. Si hay una foto buena, sustituirla |
| `licenciado-original.png` | La foto original de baja resolución, de respaldo |
| `favicon.png`, `apple-touch-icon.png` | La balanza sobre violeta |
| `og-portada.jpg` | El logo sobre violeta, para cuando se comparte el enlace |

---

## Cambios del 20-dic-2026

- Sección "Quién te representa" rehecha: retrato dentro de un disco con la cabeza fuera, sello "+10 años", sin sticky (ya no se encima).
- Texto recortado de ~1,350 a ~980 palabras: 6 casos, 19 servicios, 6 principios, 5 preguntas. Los 7 principios que salieron van en una línea.
- **Rediseño visual "tipografía gigante"** (referencia: ario.law en Awwwards):
  - Portada: "OPCIÓN JURÍDICA" en letras enormes que entran una por una y se separan, giran y se desvanecen al bajar (detrás del bloque de texto). La Justicia cruza entre ellas y el sello cae encima.
  - Cada materia es un capítulo: número gigante de contorno con parallax y nombre enorme que entra deslizando.
  - Pie: el nombre otra vez, enorme y de contorno.
  - Además: aparición suave al hacer scroll y aro del retrato girando lento.
  - El mismo estilo en toda la página: casos numerados en líneas enormes, pasos con números de contorno, apellido gigante en "Quién te representa", misión/visión grandes, promesa, preguntas y contacto.
  - Sello separado de las letras (en el hueco junto a la Justicia). Crédito "Sitio web por Geck Codex" en el pie.
  - Todo es CSS + un poco de JS (`script.js`, bloque "Portada"), sin librerías. Se apaga con "reducir movimiento".
  - Respaldo del estilo anterior en la carpeta temporal de la sesión (`styles.antes-gigante.css`, `script.antes-gigante.js`).
- **Promesa** reescrita: ya no ofrece "resultados superiores a los esperados".
- **Aviso de Privacidad** redactado (desplegable al pie, se abre con el enlace). Que el licenciado lo revise.

## PENDIENTE: confirmar con el licenciado

- **Correo**: `contacto@opcionjuridica.mx` es de ejemplo.
- **Facebook / Instagram** en `.info__redes` (hoy están en `#`).
- **Horario de atención** (es de ejemplo).
- **Primera consulta**: ¿es gratis o cuánto cuesta? La pregunta frecuente dice "pregúntanos".
- **Urgencias penales**: si atiende detenciones fuera de horario, decirlo en la portada.
- **Testimonios o reseñas de Google**: no se pueden inventar.
- **"Cómo trabajamos" y preguntas frecuentes**: que el licenciado los revise, sobre todo el paso 3 (honorarios) y los plazos laborales.
- **Aviso de Privacidad**: revisarlo y agregar el domicilio completo del despacho si lo quiere.
