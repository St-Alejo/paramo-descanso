# PLAN — 26 · Páramo, casa de descanso

> Sitio ficticio de portafolio. Referencia de **lenguaje de movimiento**: caso "Safron" de MDX (ver `research/RESEARCH.md`).
> Marca, paleta, tipografía, textos, modelos e imágenes son **nuevos**. Nada del sitio de referencia se copia.
> Estado: **en ejecución** — ver la sección «Estado» al final.

## 0. Resumen ejecutivo

- **Qué es:** showroom digital de *Páramo*, taller bogotano de colchones y ropa de cama hechos a mano con lana de oveja boyacense y látex natural. No se "añade al carrito": se **configura la firmeza** y se **agenda una cita privada por WhatsApp**.
- **Idea central de la experiencia:** el visitante baja despacio por el colchón como quien baja del páramo a la sabana: niebla → lana → látex → madera. Dos escenas ancladas sostienen el sitio (oficio en 4 tiempos y anatomía 3D).
- **Diferencia clave frente a la referencia:** allá el "3D" son 400 fotogramas pre-renderizados (decenas de MB, sin interacción). Aquí es **3D real** (React Three Fiber, un GLB < 2 MB) que además responde al **configurador de firmeza**. Más ligero, interactivo y con fallback estático.
- **Stack:** Next.js (App Router) + TypeScript + Tailwind · GSAP + ScrollTrigger + SplitText + Flip · Lenis · React Three Fiber + drei · `next-intl` (rutas `/es`, `/en`) · Playwright · Vercel.

---

## 1. Marca

### 1.1 Nombre y concepto
**Páramo — casa de descanso** (EN: *Páramo — house of rest*). Se mantiene el nombre: es corto, colombiano, evoca frío limpio, niebla y silencio, y no se encontró ninguna marca de colchones con ese nombre en Colombia (búsqueda del 2026-12-05). Slug: `26-paramo-descanso`.

- **Promesa:** "Dormir como duerme la montaña."
- **Origen ficticio:** taller fundado en 2011 en Bogotá (Quinta Camacho); lana de rebaños de Sogamoso, Iza y Monguí (Boyacá), lavada y cardada a mano; látex natural de savia de *Hevea*; funda de algodón orgánico; base de madera de pino pátula reforestado.
- **Símbolo:** el **frailejón** (*Espeletia*): roseta de hojas aterciopeladas que guarda agua y calor. Emblema = roseta vista desde arriba, en línea fina. Sirve de sello giratorio, forma de máscara y marcador.
- **Modelos** (nombres de páramos): **Ocetá** (firme), **Chingaza** (medio), **Sumapaz** (reserva, doble capa de lana).

### 1.2 Voz
Lujo **calmado**: frases cortas, concretas, sensoriales. Se habla de materia y de manos, no de "tecnología del sueño". Sin superlativos, sin signos de admiración, tuteo cálido en ES; EN sobrio y directo.

| Sí | No |
|---|---|
| "Lana que respira. Látex que sostiene." | "¡El mejor colchón del mundo!" |
| "Tarda once días. No sabemos hacerlo más rápido." | "Tecnología revolucionaria de 7 zonas" |
| "Ven a acostarte. Con cita, sin afán." | "Compra ya · Oferta limitada" |

### 1.3 Paleta (contraste WCAG calculado)

| Token | Hex | Uso |
|---|---|---|
| `niebla` | `#F2EFE7` | fondo claro principal |
| `lana` | `#E5DFD0` | superficies, tarjetas sobre claro |
| `turba` | `#1B211D` | texto principal, fondo oscuro (verde-negro de turbera) |
| `musgo` | `#3D4D3A` | fondo de acento, menú-cortina, botones |
| `piedra` | `#565C52` | texto secundario sobre claro |
| `bruma` | `#C8C5B6` | texto secundario sobre oscuro |
| `ocre` | `#8A5A12` | acento de texto/enlaces sobre claro (flor seca) |
| `frailejon` | `#D9A93A` | acento sobre oscuro, sello, detalles (flor del frailejón) |
| `ruana` | `#8F4426` | acento cálido puntual (terracota de ruana) |

| Texto / fondo | Ratio | Veredicto |
|---|---|---|
| turba / niebla | 14.26 | AAA |
| turba / lana | 12.32 | AAA |
| musgo / niebla | 7.87 | AAA |
| piedra / niebla | 6.00 | AA |
| piedra / lana | 5.18 | AA |
| ocre / niebla | 5.15 | AA |
| ocre / lana | 4.45 | **solo texto ≥ 24 px o negrita ≥ 18.66 px** (usar `ruana` 5.23 para texto pequeño sobre `lana`) |
| ruana / niebla | 6.05 | AA |
| niebla / turba | 14.26 | AAA |
| bruma / turba | 9.45 | AAA |
| frailejon / turba | 7.56 | AAA |
| niebla / musgo | 7.87 | AAA |
| lana / musgo | 6.81 | AA |
| frailejon / musgo | 4.17 | **solo texto grande / decorativo** |
| turba / frailejon | 7.56 | AAA (botón primario sobre oscuro) |

Regla: texto sobre fotografía siempre con velo `turba` ≥ 45 % o degradado; se verifica con axe en E2E.
Se aleja a propósito del negro + dorado + crema de la referencia: aquí domina **verde turba + niebla**, con ocre como chispa.

### 1.4 Tipografía (libres, Google Fonts vía `next/font`, variables, subset latin)
- **Títulos:** *Fraunces* (variable: `opsz`, `wght`, `SOFT`, `WONK`). Mayúsculas no; caja baja con `opsz` alto, peso 300–400, `SOFT 100` para calidez "de lana".
- **Palabra de acento:** *Fraunces Italic* con `WONK 1` (reemplaza a la caligráfica de la referencia: mismo recurso de "otra voz", otra personalidad).
- **Texto y UI:** *Schibsted Grotesk* (variable 400–700). Etiquetas en versalitas espaciadas (`tracking 0.14em`, 12–13 px).
- Escala fluida con `clamp()`: display `clamp(2.75rem, 7.2vw, 7.5rem)`, h2 `clamp(2rem, 4.4vw, 4.25rem)`, cuerpo `clamp(1rem, 0.95rem + 0.2vw, 1.125rem)`, línea 1.5; títulos 0.95–1.05.
- Presupuesto: ≤ 3 archivos woff2, ≤ 120 KB en total, `display: swap`, `adjustFontFallback`.

### 1.5 Dirección de arte
- Fotografía/renders: luz fría de mañana con niebla, interiores de madera clara y lino; nunca dorados ni mármol.
- Ilustración botánica **en línea** (frailejón, espiga de pasto de páramo, oveja criolla, flor): SVG de trazo único 1–1.25 px, dibujables por scroll.
- Textura: grano sutil (PNG 128 px en mosaico, 3–4 % opacidad) sobre fondos planos.
- Formas: radios pequeños (4–6 px) en tarjetas; el único círculo es el sello. Líneas de 1 px `turba/15 %`.
- Detalle propio: **curvas de nivel** (isolíneas topográficas) como patrón de fondo que se desplaza levemente con el scroll.

---

## 2. Mapa del sitio y rutas

`next-intl` con prefijo siempre visible y rutas traducidas. `/` redirige según `Accept-Language` (por defecto `es`).

| Página | ES | EN | Contenido |
|---|---|---|---|
| Inicio | `/es` | `/en` | experiencia completa (secc. 3) |
| Colección | `/es/colchones` | `/en/mattresses` | 3 colchones + ropa de cama |
| Detalle | `/es/colchones/[slug]` | `/en/mattresses/[slug]` | visor 3D + configurador + ficha |
| Materiales | `/es/materiales` | `/en/materials` | anatomía 3D larga (6 capas) |
| El taller | `/es/taller` | `/en/workshop` | historia, proceso de 11 días, personas |
| Showroom | `/es/showroom` | `/en/showroom` | cita privada: horarios, mapa estático, formulario → WhatsApp |
| Preguntas | `/es/preguntas` | `/en/faq` | acordeones por tema + índice lateral |
| Legales | `/es/garantia`, `/es/privacidad` | `/en/warranty`, `/en/privacy` | texto simple |
| 404 | — | — | ilustración + volver |

Navegación: logo centrado; "Menú" a la izquierda; a la derecha selector **ES · EN** y botón "Agendar cita". Menú-cortina a pantalla completa con las 6 páginas numeradas.
Pie: emblema grande en línea, columnas (Explorar / Visítanos / Escríbenos), WhatsApp, Instagram ficticio, selector de idioma, aviso "Sitio ficticio de portafolio".

Datos de contacto ficticios: Cra. 9 #69-42, Quinta Camacho, Bogotá · lun–sáb 10:00–18:00 con cita · WhatsApp `+57 300 000 0000` (variable `NEXT_PUBLIC_WHATSAPP`, número de demostración).

### 2.1 Catálogo (COP, IVA incluido)

| Producto | Firmeza base | Capas | Desde (Sencillo 100×190) | Queen 160×190 | King 200×200 |
|---|---|---|---|---|---|
| **Ocetá** | Firme | lana 3 cm · látex firme 14 cm · base pino | $3.480.000 | $5.200.000 | $6.900.000 |
| **Chingaza** | Media | lana 4 cm · látex medio 16 cm · base pino | $4.250.000 | $6.400.000 | $8.300.000 |
| **Sumapaz** | Media-suave | doble lana 4+3 cm · látex zonificado 18 cm · base pino | $5.900.000 | $8.900.000 | $11.600.000 |
| Almohada de lana | — | — | $240.000 | | |
| Cobija "Ruana" | — | — | $520.000 | | |
| Protector de algodón | — | — | $380.000 (Queen) | | |

Tamaños: Sencillo 100×190 · Doble 140×190 · Queen 160×190 · King 200×200. Formato con `Intl.NumberFormat('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0})`; en EN se muestra `COP 6,400,000`.
**Configurador:** firmeza (Suave / Media / Firme) · opción **dos lados distintos** (+$350.000) · tamaño → precio en vivo + resumen + botón "Agendar por WhatsApp" con mensaje prellenado.

---

## 3. Inicio — sección por sección

Curvas propias (equivalentes en sensación a las observadas, definidas por nosotros en `lib/motion.ts`):

```
ease.calma  = cubic-bezier(0.6, 0.06, 0.04, 1)    // reveals: arranque contenido, frenada larga
ease.telon  = CustomEase "M0,0 C0.36,0 0.46,0.14 0.5,0.5 0.54,0.86 0.64,1 1,1"   // cortinas, menú, loader
ease.hover  = cubic-bezier(0.62, 0.05, 0, 1)      // transiciones CSS de hover (0.6 s)
dur: corta 0.4 · base 1 · reveal 1.4 · telon 1.6 · lenta 2.4
scrub: 1 (general) · 1.3 (trazos) · true (pin/flip)
lenis: wheelMultiplier 0.65, duration 1.05, sin suavizado táctil
```

| # | Sección | Contenido ES | Contenido EN | Animación equivalente e implementación |
|---|---|---|---|---|
| 0 | **Telón de entrada** (solo 1.ª visita por sesión) | Emblema + "Páramo" | igual | Overlay `niebla` montado **desde JS** (sin JS no existe). Emblema se dibuja con `stroke-dashoffset` 0.9 s; telón sube con `clip-path` 1.1 s `ease.telon`. **Total ≤ 1.2 s**, no espera recursos. El hero ya está pintado debajo (LCP no se retrasa). `sessionStorage` evita repetirlo. |
| 1 | **Hero** | Etiqueta: "Colchones hechos a mano · Bogotá". H1: "Dormir como *duerme* la montaña". Párrafo: "Lana de oveja boyacense y látex natural, cosidos a mano en nuestro taller. Se prueban con cita, sin afán." CTA: "Agendar cita privada" · "Ver la colección" | "Handmade mattresses · Bogotá". H1: "Sleep the way the mountain *sleeps*". "Boyacá sheep's wool and natural latex, hand-stitched in our workshop. Tried by appointment, never in a hurry." CTA: "Book a private visit" · "See the collection" | Imagen a sangre (`next/image` `priority`, AVIF) con `scale 1.08→1` en 2.4 s `ease.calma`. H1 con **SplitText** (líneas + caracteres, máscara por línea): `yPercent 100→0`, stagger 0.03, 1.4 s; palabra en itálica entra 0.15 s después. Párrafo y CTAs: `y 24→0` + fade, delay 0.5. **Sello** (emblema + texto circular) gira 360°/14 s en CSS. Indicador "Desliza" con línea en bucle. Sale con fade scrub al irse. |
| 2 | **Manifiesto** (imagen que crece) | "(01) El origen". Título: "Donde nace el agua, *nace* el descanso". Texto: "A 3.200 metros, la lana crece densa para aguantar la helada. Esa misma fibra regula tu temperatura toda la noche." | "(01) Origin". "Where water is born, rest *begins*". "At 3,200 metres wool grows dense to endure the frost. That same fibre regulates your temperature all night." | Título y párrafo con reveal por palabras. Imagen central (ovejas en niebla) **crece hasta pantalla completa**: `ScrollTrigger` con `pin` + **GSAP Flip** entre dos contenedores (`Flip.fit`/`Flip.from`, `ease:none`, `scrub:true`); título/emblema `autoAlpha→0`, `scale→0.94`. Solo ≥ 1024 px y horizontal; en móvil la imagen entra a ancho completo con parallax leve (`yPercent -6`, scrub). |
| 3 | **El oficio en cuatro tiempos** (pin, 4 pantallas) | "(02) El oficio". "Cuatro *tiempos*, once días". ① **Esquila** — "Una vez al año, en verano. Compramos el vellón entero a 14 familias de Sogamoso, Iza y Monguí." ② **Cardado** — "Lavamos con agua tibia y jabón de coco; cardamos a mano hasta que la lana se vuelve nube." ③ **Capitoné** — "216 puntadas atraviesan el colchón de lado a lado. Ninguna lleva pegante." ④ **Reposo** — "Cada pieza descansa 48 horas antes de salir. Como el pan." | "(02) The craft". "Four *movements*, eleven days". ① **Shearing** — "Once a year, in summer. We buy the whole fleece from 14 families in Sogamoso, Iza and Monguí." ② **Carding** — "Washed in warm water and coconut soap, carded by hand until the wool turns to cloud." ③ **Tufting** — "216 stitches run through the mattress side to side. None uses glue." ④ **Resting** — "Every piece rests 48 hours before leaving. Like bread." | Contenedor `sticky` de 100vh dentro de un wrapper de 400vh. Entrada: textos desde `blur(16px)`, panel translúcido `scaleY 0→1` desde abajo (scrub 1.4). Timeline scrub 1 con 4 etapas: fondo siguiente se revela con **`mask-image` en barrido vertical** + `scale 1.06→1`; el bloque de texto cambia con cruce (`yPercent ∓8`, fade, 0.9 s `ease.calma`, espejado por dirección). **Marcadores** a la derecha: línea recta → **curva de nivel** (interpolación de `d` con `gsap` + paths de igual número de puntos, sin MorphSVG) y color `bruma→niebla`. Navbar pasa a claro. Móvil: mismas 4 etapas, panel abajo, marcadores como puntos. |
| 4 | **Voces** | "(03) Quienes ya duermen aquí". 3 testimonios ficticios (Mariana R., Chapinero · Andrés y Lucía, Chía · Sofía T., Villa de Leyva). Título: "Lo que se dice *en voz baja*". | "(03) Those who already sleep here". "What people say *quietly*". | Tarjetas: `x 48→0` + fade, 0.8 s, stagger 0.1, reversible. Título por palabras. En móvil carrusel con **scroll-snap CSS** (sin Swiper) + puntos. |
| 5 | **Composición editorial** | Palabra gigante en itálica: "*Calma*". "Tres colchones. Una sola forma de hacerlos." + párrafo + "Conocer la colección". | "*Calm*". "Three mattresses. One way of making them." + "Meet the collection". | Palabra display cruza una foto vertical (mezcla `mix-blend-mode: difference` descartada por legibilidad → dos capas con `clip-path` para cambiar de color al cruzar). Fotos con parallax diferencial (`yPercent` −4 / −10 / −16, scrub 1). Hover de imagen: reposo `scale 1.08` + 85 % → `scale 1` + 100 %, 1 s `ease.hover`. |
| 6 | **Anatomía** (escena 3D anclada, 6 pantallas escritorio / 5 móvil) | "(04) Por dentro". Tarjetas: ① **Funda de algodón orgánico** — "Tejida en Medellín. Se quita y se lava." ② **Lana de páramo** — "4 cm de vellón cardado. Abriga en la helada, refresca en el veranillo." ③ **Látex natural** — "Savia de árbol vulcanizada sin rellenos. Sostiene sin hundirse." ④ **Base de pino pátula** — "Madera reforestada, listones que dejan respirar." Versos: "En el silencio / *de la niebla*" · "el cuerpo / *suelta* su peso" · "y la montaña / *te sostiene*". | ① **Organic cotton cover** — "Woven in Medellín. Zips off, washes clean." ② **Páramo wool** — "4 cm of carded fleece. Warm in the frost, cool in the dry spell." ③ **Natural latex** — "Tree sap, vulcanised with no fillers. Holds without sinking." ④ **Pátula pine base** — "Reforested timber, slats that let it breathe." Lines: "In the silence / *of the mist*" · "the body / *lets go* of its weight" · "and the mountain / *holds you*". | **R3F** (ver §5). `Canvas` sticky; un solo `ScrollTrigger` (scrub 1) escribe `progress` en un store (ref, sin re-render) y `useFrame` lo amortigua (`damp`). Coreografía: 0–15 % colchón entero girando 20°; 15–55 % **capas se separan en Y** (explosión) mientras la cámara baja capa a capa (macro con DOF ligero solo en gama alta); 55–75 % vista explotada 3/4; 75–100 % se recompone y la cámara sube a cenital sobre el capitoné con el emblema bordado. Tarjetas de vidrio (`backdrop-filter`) entran/salen por callback espejado: `autoAlpha` + `yPercent ∓8`, 1 s `ease.calma`. Versos: `scale 0.98→1` + fade. Pie de sección cambia de color con la luz de la escena. **Fallback** (sin WebGL / reduced-motion / `saveData`): 4 renders estáticos AVIF apilados con las mismas tarjetas en flujo normal. |
| 7 | **Máscara de frailejón** → Colección | Marquee: "lana · látex · algodón · madera · tiempo ·". Título: "La *colección*". Pestañas: Ocetá · Chingaza · Sumapaz, con firmeza, precio "desde" y "Ver y configurar". | Marquee: "wool · latex · cotton · timber · time ·". "The *collection*". "View and configure". | La roseta del emblema como `clip-path`/máscara SVG: `scale 1→14` (9 en móvil) + `rotate 30°`, scrub 1.1, revela la galería oscura; marquee CSS 32 s se desvanece. Tarjeta: hijos `yPercent 10→0` + fade, stagger 0.1, 1.2 s `ease.telon`. Pestañas: titular sale por palabras (0.4 s `power2.in`), entra el nuevo (0.5 s `power2.out`); carril se recentra (`x`, 0.8 s `ease.calma`); imagen con cruce + `scale 1.04→1`. Teclado: `role="tablist"`, flechas. |
| 8 | **Configurador breve** (nuevo, no existe en la referencia) | "(05) A tu medida". "Elige cómo quieres *caer*". Deslizador Suave—Media—Firme, interruptor "Dos lados distintos", tamaño. Resumen + precio + "Agendar cita por WhatsApp". | "(05) Made to measure". "Choose how you want to *land*". "Two different sides". "Book by WhatsApp". | Mini-canvas R3F (misma malla, LOD bajo) o SVG de corte transversal en fallback: el espesor/color de la capa de látex interpola (0.6 s `ease.calma`) y, con dos lados, el corte se divide. Precio con conteo (`gsap.to` sobre número, 0.5 s). Botón genera `https://wa.me/<n>?text=<mensaje codificado>`. |
| 9 | **Showroom** | "(06) Ven a acostarte". "Con cita, *sin afán*". Dirección, horario, "45 minutos solo para ti. Té de coca o café de Nariño." CTA WhatsApp + "Cómo llegar". | "(06) Come lie down". "By appointment, *never rushed*". "45 minutes just for you." | Imagen con revelado `clip-path inset(12% → 0)` + `scale 1.1→1`, scrub 1. Curvas de nivel del fondo se desplazan (`backgroundPosition`, scrub). |
| 10 | **Preguntas** | 5 preguntas (entrega en Bogotá y resto del país, 100 noches de prueba, garantía 10 años, cuidado de la lana, alergias). | ídem | `<details>` nativos estilizados; apertura animando `grid-template-rows 0fr→1fr` 0.6 s `ease.hover`; icono rota 45°. Cierra hermanos (JS progresivo). |
| 11 | **Pie** | Emblema gigante, columnas, idioma, legales, "Hecho a mano en Bogotá". | "Handmade in Bogotá". | Emblema se **dibuja con el scroll** (`stroke-dashoffset`, scrub 1.3). Botón volver arriba → `lenis.scrollTo(0, {duration:1.6})`. |

**Menú-cortina:** entra desde abajo con `clip-path` (1.5 s `ease.telon`), la página baja a `autoAlpha 0.1`; ítems `y 20→0` stagger 0.05 desde t=0.5; ilustración `scale 0.92→1` 2 s; al cerrar la cortina **sigue subiendo**. Trampa de foco, `Esc`, `aria-expanded`, `inert` en el fondo, bloqueo de Lenis.
**Transiciones entre páginas:** cortina `musgo` de 0.7 s (sale) + 0.9 s (entra) con `ease.telon`, hecha con `template.tsx` + un proveedor que intercepta `<Link>`; al terminar, `ScrollTrigger.refresh()` y scroll a 0.
**Selector de idioma:** `ES · EN` en navbar y pie; cambia de ruta equivalente conservando el scroll aproximado (`scroll: false` + restauración por porcentaje) y el estado del configurador (query `?f=media&t=queen&d=1`).

### 3.1 Otras páginas (resumen de contenido)
- **Colección:** rejilla de 3 colchones (tarjeta grande con render, firmeza en escala de 5 puntos, "desde") + 3 complementos. Hover de imagen descrito arriba.
- **Detalle:** a la izquierda visor 3D orbitable (drei `OrbitControls` limitado, `PresentationControls` en táctil) con botón "Ver por dentro" (explota capas); a la derecha configurador completo, ficha técnica en tabla, cuidados, CTA WhatsApp fijo en móvil.
- **Materiales:** la escena de anatomía en versión larga (6 tarjetas: funda, lana, entretela, látex, yute, base) + sección de procedencia con mapa SVG de Boyacá dibujado por scroll.
- **El taller:** historia en bloques editoriales, línea de tiempo de los 11 días (trazo SVG que avanza con scrub 1.3), retratos (3 artesanos ficticios).
- **Showroom:** formulario (nombre, fecha preferida, franja, modelo de interés) → **no envía a servidor**: compone el mensaje de WhatsApp y muestra confirmación; validación accesible.
- **Preguntas:** acordeones por tema + índice lateral cuyos marcadores hacen línea→curva al pasar cada bloque.

---

## 4. Assets

### 4.1 Modelar en Blender (MCP)
| Asset | Detalle | Salida |
|---|---|---|
| **Colchón por capas** | 5 mallas separadas: `funda` (acolchado capitoné con 24 botones, normal map horneado), `lana` (capa irregular, desplazamiento → normal), `latex` (losa con patrón de perforaciones en **alpha/normal**, no geometría), `yute` (lámina fina), `base` (marco + 12 listones). Queen 160×190×28 cm. Origen en el centro de cada capa para explotar en Y. | `colchon.glb` — objetivo **≤ 1.2 MB**, tope 2 MB: ≤ 45 k triángulos, **Meshopt** + cuantización (`gltf-transform optimize`), texturas **KTX2/Basis** 1024 px (base color + normal + ORM empaquetado), 3 materiales máx. por capa |
| LOD bajo | misma jerarquía, ≤ 8 k triángulos, texturas 512 | `colchon-lod.glb` ≤ 350 KB (configurador y móvil gama baja) |
| Emblema bordado | decal plano con normal | incluido en `funda` |
| **Renders de respaldo** | 4 vistas (entero, explotado 3/4, macro lana, cenital capitoné) + 1 por capa, Cycles, fondo `niebla` | AVIF 1600 px y 800 px, ≤ 90 KB c/u |
| Escena de dormitorio (hero, showroom) | habitación sencilla: madera clara, lino, ventana con niebla; colchón sobre base | 2 renders AVIF (escritorio 2400×1350 ≤ 220 KB, móvil 1080×1600 ≤ 110 KB) |
| HDRI | estudio suave propio (o Poly Haven CC0) reducido a 256 px `.hdr`/KTX2 | ≤ 120 KB |

### 4.2 Generar (Higgsfield, **pocos créditos → máximo 6 imágenes**; si no alcanzan, se sustituyen por banco libre)
1. Ovejas criollas en ladera con niebla y frailejones (Manifiesto).
2. Manos cardando lana (Oficio ②).
3. Aguja larga atravesando capitoné (Oficio ③).
4. Retrato de artesana en taller (El taller).
5. Textura macro de vellón (fondos).
6. Imagen Open Graph base (1200×630) — o se compone desde render + tipografía sin gastar crédito.

### 4.3 Bancos libres (Unsplash / Pexels, licencia verificada y anotada en `docs/creditos.md`)
- Paisaje de páramo (Sumapaz/Chingaza/Ocetá), frailejones en primer plano.
- Esquila / vellón (Oficio ①), pan o lino reposando (Oficio ④, metáfora).
- Interiores de madera clara para complementos.

### 4.4 Dibujar a mano en código (SVG propios)
- Emblema-roseta de frailejón (línea), logotipo "Páramo" (Fraunces ajustada), sello circular con texto.
- 4 ilustraciones botánicas de trazo único (frailejón de perfil, flor, espiga, oveja).
- Curvas de nivel (patrón), marcadores línea/curva, mapa de Boyacá, iconos (flecha, más, WhatsApp, cerrar).
- Favicon, `apple-touch-icon`, máscara de la sección 7.

---

## 5. Arquitectura

```
26-paramo-descanso/
├─ app/
│  ├─ [locale]/
│  │  ├─ layout.tsx            # <html lang>, fuentes, Providers, Navbar, Footer
│  │  ├─ template.tsx          # cortina de transición entre páginas
│  │  ├─ page.tsx              # Inicio (RSC: compone secciones)
│  │  ├─ colchones/page.tsx · colchones/[slug]/page.tsx
│  │  ├─ materiales/ · taller/ · showroom/ · preguntas/ · garantia/ · privacidad/
│  │  └─ not-found.tsx
│  ├─ sitemap.ts · robots.ts · opengraph-image.tsx · manifest.ts
│  └─ globals.css              # tokens (@theme), base, utilidades de máscara
├─ components/
│  ├─ layout/     Navbar, MenuCortina, Footer, SelectorIdioma, Telon, SkipLink
│  ├─ motion/     SmoothScroll (Lenis+ticker), Reveal, SplitReveal, FadeGroup, Marquee, Sello, DrawPath
│  ├─ sections/   Hero, Manifiesto, Oficio, Voces, Editorial, Anatomia, Coleccion, ConfiguradorBreve, Showroom, Faq
│  ├─ three/      EscenaAnatomia (client, dynamic ssr:false), Colchon, Luces, CamaraRig, VisorProducto, Fallback
│  ├─ configurador/  Configurador, DeslizadorFirmeza, Resumen, BotonWhatsApp
│  └─ ui/         Boton, Etiqueta, Acordeon, Tabs, Tarjeta
├─ lib/
│  ├─ motion.ts          # eases, duraciones, registerPlugin único, helpers matchMedia
│  ├─ useGsap.ts         # wrapper de @gsap/react useGSAP con scope y revert
│  ├─ capacidades.ts     # WebGL2, reduced-motion, saveData, deviceMemory → nivel 'alto' | 'medio' | 'estatico'
│  ├─ productos.ts       # catálogo tipado + precios
│  ├─ precio.ts          # cálculo + formato COP
│  ├─ whatsapp.ts        # construcción del enlace y mensaje ES/EN
│  └─ store.ts           # zustand: configuración; ref mutable de progreso 3D
├─ i18n/  routing.ts (pathnames traducidos) · request.ts · navigation.ts
├─ messages/  es.json · en.json
├─ public/  modelos/*.glb · img/ · ilustraciones/*.svg · basis/ (transcoder) · og/
├─ tests/e2e/  *.spec.ts · fixtures
├─ docs/  capturas, creditos.md
├─ research/  RESEARCH.md · capturas/
├─ middleware.ts (next-intl) · next.config.ts · playwright.config.ts · README.md · PLAN.md
```

Decisiones:
- **RSC por defecto**; solo son cliente los componentes con animación/estado. Texto siempre en el HTML del servidor (SEO, sin JS legible).
- **GSAP**: registro único; todo dentro de `useGSAP` con `scope` (revert automático al desmontar/cambiar de ruta); `gsap.matchMedia()` para `(min-width:1024px) and (orientation:landscape)`, móvil y `prefers-reduced-motion`.
- **Lenis**: un proveedor en el layout; `gsap.ticker` lo mueve; `lenis.on('scroll', ScrollTrigger.update)`; se desactiva en reduced-motion y en táctil queda scroll nativo. `data-lenis-prevent` en paneles con scroll propio.
- **R3F**: `dynamic(() => import(...), { ssr:false })` y montaje con `IntersectionObserver` a 1.5 pantallas de distancia; `frameloop="demand"` + `invalidate()` cuando cambia el progreso; `dpr={[1, 1.75]}`; `PerformanceMonitor` de drei baja calidad (sin DOF, sin sombras de contacto) si caen los fps; `useGLTF` con Meshopt + KTX2; `Suspense` con el render estático como placeholder (sin salto de layout). Sin posprocesado en móvil.
- **Niveles de capacidad** (`capacidades.ts`): `alto` (3D completo), `medio` (LOD, sin DOF), `estatico` (renders AVIF). `estatico` se fuerza con reduced-motion, sin WebGL2, `saveData` o `?estatico=1` (útil para pruebas).
- **i18n**: `next-intl`, `generateStaticParams` para ambos locales (todo **SSG**), `alternates.languages` + `hreflang`, `lang` correcto, JSON-LD `LocalBusiness` + `Product`.
- **Sin backend**: el formulario y el configurador desembocan en `wa.me`. Sin cookies ni analítica.
- **Calidad**: ESLint + `tsc --noEmit` + Prettier; `@axe-core/playwright` en E2E; Lighthouse CI local (`lhci` o `unlighthouse`) como paso de verificación.
- **Git**: repo propio en `26-paramo-descanso` (público en GitHub), hook `commit-msg` del template, Conventional Commits en español, autor Steven, **sin atribución a Claude**; un commit por cambio coherente y al cerrar cada fase con pruebas en verde; `git push` tras cada fase.

---

## 6. Presupuesto de rendimiento

| Métrica (móvil, Lighthouse: Moto G Power, 4G lenta) | Objetivo | Tope |
|---|---|---|
| **LCP** | ≤ 2.0 s | **< 2.5 s** |
| CLS | ≤ 0.02 | < 0.05 |
| INP / TBT | TBT ≤ 150 ms | TBT < 250 ms |
| JS inicial de ruta (gzip, sin three) | ≤ 130 KB | 160 KB |
| Chunk 3D diferido (three + R3F + drei usado, gzip) | ≤ 230 KB | 280 KB |
| **GLB principal** | ≤ 1.2 MB | **< 2 MB** |
| GLB LOD | ≤ 350 KB | 500 KB |
| Fuentes | ≤ 120 KB | 150 KB |
| Imagen LCP (móvil) | ≤ 110 KB AVIF | 150 KB |
| Transferencia inicial total (antes de scroll) | ≤ 800 KB | 1 MB |
| Transferencia total home tras scroll completo | ≤ 4 MB | 5 MB (la referencia supera con creces esto solo en fotogramas) |
| Lighthouse (4 categorías) | ≥ 95 | ≥ 90 |
| FPS en escena 3D (portátil medio) | 60 | ≥ 45; móvil ≥ 30 |

Tácticas: hero SSR con `priority` y `sizes`; telón que no bloquea el pintado; `content-visibility: auto` en secciones bajas; imágenes `next/image` AVIF/WebP; `will-change` solo durante animación; pins con `anticipatePin`; `ScrollTrigger.config({ ignoreMobileResize: true })`; nada de `backdrop-filter` sobre el canvas en móvil (se sustituye por fondo sólido 85 %).

---

## 7. Fases, criterios de aceptación y verificación

Cada fase termina con: `npm run lint && npm run typecheck && npm run build` sin errores, E2E de la fase en verde, commit(s) y push.

| Fase | Entregable | Criterios de aceptación | Cómo se verifica |
|---|---|---|---|
| **F0 · Cimientos** | Repo, Next+TS+Tailwind, tokens, fuentes, `next-intl` con rutas traducidas, layout, Navbar/Footer estáticos, selector de idioma, README inicial, Playwright configurado | `/` redirige a `/es`; `/es` y `/en` renderizan con `lang` correcto; tokens de color/tipo aplicados; hook `commit-msg` activo; build limpio | E2E `i18n.spec` (básico) + `smoke.spec`; `git log` sin atribuciones; revisión visual 390/1440 |
| **F1 · Contenido estático completo** | Todas las secciones del home y páginas internas **sin animación**, con textos ES/EN, imágenes provisionales, catálogo y precios COP, FAQ con `<details>`, formulario y enlaces WhatsApp | Sitio navegable y legible sin JS; un solo `h1` por página; axe sin violaciones serias; responsive 375/768/1024/1440 sin scroll horizontal | E2E `contenido.spec`, `a11y.spec`, `responsive.spec`, `whatsapp.spec`; Playwright con `javaScriptEnabled:false` |
| **F2 · Sistema de movimiento** | Lenis, `lib/motion`, `Reveal`/`SplitReveal`/`FadeGroup`, sello, marquee, cambio de color del navbar, telón de entrada, menú-cortina, transición de página, hovers | Reveals reversibles; telón ≤ 1.2 s y solo 1.ª visita; menú accesible (foco atrapado, Esc); **reduced-motion** desactiva Lenis/scrub/pins; LCP móvil < 2.5 s | E2E `menu.spec`, `reveals.spec`, `reduced-motion.spec`, `transiciones.spec`; Lighthouse móvil |
| **F3 · Escenas ancladas 2D** | Manifiesto (Flip+pin), Oficio en 4 tiempos (pin + máscaras + marcadores), editorial con parallax, máscara de frailejón → colección con pestañas, trazos por scroll | Cada pin entra y sale sin saltos al subir y bajar; en móvil el Manifiesto no ancla; pestañas operables por teclado; sin CLS por pins | E2E `scroll-escenas.spec`, `tabs.spec`; grabación de vídeo de Playwright revisada; comparación con `research/capturas/home-scroll-1440.mp4` (ritmo) |
| **F4 · Assets 3D** | Modelo por capas en Blender, GLB optimizado + LOD, renders de respaldo, HDRI, imágenes finales (generadas/banco) optimizadas, `docs/creditos.md` | `colchon.glb` < 2 MB (objetivo 1.2), ≤ 45 k tris, carga en `gltf-viewer` sin avisos; renders ≤ 90 KB; todas las imágenes con licencia anotada | `gltf-transform inspect`; script `npm run check:assets` (falla si excede tamaños); revisión visual en visor |
| **F5 · Anatomía 3D + configurador** | Escena R3F anclada con coreografía por scroll, tarjetas y versos, niveles de capacidad y fallback estático; visor de producto; configurador con precio en vivo y WhatsApp; persistencia en query | Progreso 0→1 mueve capas y cámara de forma monótona y reversible; sin WebGL o con reduced-motion aparece el fallback con el mismo contenido; el canvas no se descarga hasta acercarse; ≥ 45 fps en portátil; cambiar firmeza actualiza 3D, precio y enlace | E2E `anatomia-3d.spec`, `sin-webgl.spec`, `configurador.spec`; traza de rendimiento de Chrome; prueba manual en móvil real |
| **F6 · Pulido, SEO y accesibilidad** | Metadatos por página, OG, sitemap, robots, JSON-LD, 404, favicon, estados de foco, revisión de textos ES/EN, microdetalles (grano, curvas de nivel) | Checklist `_recursos/checklist-calidad.md` completo; Lighthouse ≥ 90 (objetivo 95) en las 4 categorías, móvil y escritorio; consola sin errores | Lighthouse en `/es`, `/en`, detalle y materiales; E2E `seo.spec`, suite completa en Chromium + WebKit + móvil emulado |
| **F7 · Entrega** | README final (plantilla) con capturas, repo público en GitHub, despliegue en Vercel, nota para la sesión orquestadora con URL y datos para el índice raíz | Producción responde 200 en ambas lenguas; E2E de humo contra la URL de Vercel en verde; README con capturas móvil/escritorio | `vercel --prod`; `PLAYWRIGHT_BASE_URL=<url> npx playwright test smoke`; nota en la carpeta compartida (el `README.md` raíz lo edita solo la orquestadora) |

Riesgos y mitigación:
- **GLB pesado / capitoné costoso** → perforaciones y acolchado por normal map; presupuesto verificado por script en F4.
- **Pin + Lenis + App Router** (saltos al cambiar de ruta) → `useGSAP` con revert, `ScrollTrigger.refresh()` tras transición y tras cargar fuentes (`document.fonts.ready`).
- **Créditos de Higgsfield escasos** → máximo 6 imágenes; plan B con banco libre y renders propios.
- **SplitText y accesibilidad** → `aria-label` en el contenedor + `aria-hidden` en fragmentos; re-split en `resize` con `autoSplit`.
- **Flip en resize/orientación** → reconstrucción con debounce dentro de `matchMedia`.
- **WebKit/iOS**: `backdrop-filter` y `mask-image` con prefijos; probar en proyecto WebKit de Playwright.

---

## 8. Pruebas E2E (Playwright)

Proyectos: `chromium-desktop` (1440×900), `webkit-desktop`, `mobile-chrome` (Pixel 7, 412×915), `mobile-safari` (iPhone 14, 390×844). Utilidades: `scrollSuave(page, y)` (rueda en pasos + espera a que `scrollY` se estabilice), `esperarQuieto(locator)` (dos lecturas iguales de `getBoundingClientRect`/`opacity`), `page.emulateMedia({ reducedMotion })`. Los componentes exponen `data-testid` y estados (`data-estado`, `data-etapa`, `data-progreso`) para afirmar sin depender de píxeles.

**Humo y contenido**
1. `/` redirige a `/es`; `/en` carga; ambas con `<html lang>` correcto y un único `h1`.
2. Todas las rutas del mapa responden 200 en ES y EN; 404 personalizada para ruta inexistente.
3. Sin JavaScript: hero, textos de todas las secciones, precios y enlaces de WhatsApp visibles; no hay telón que tape.
4. Consola sin errores ni *warnings* de hidratación al recorrer el home completo.

**Selector de idioma**
5. Cambiar ES→EN en el home lleva a `/en`, traduce H1 y CTA, y actualiza `lang` y `hreflang`.
6. Desde `/es/colchones/chingaza` cambia a `/en/mattresses/chingaza` (ruta traducida equivalente).
7. El cambio de idioma conserva la configuración (`?f=…&t=…&d=…`) y aproximadamente la posición de scroll.
8. Precios: `$ 6.400.000` en ES y `COP 6,400,000` en EN; el mensaje de WhatsApp sale en el idioma activo.
9. El selector es operable con teclado y anuncia el idioma actual (`aria-current`).

**Scroll y escenas**
10. Telón de entrada: visible en la primera visita, desaparece en ≤ 1.5 s, no reaparece al navegar ni al recargar en la misma sesión.
11. Hero: tras el telón, el H1 está completamente visible (todas las líneas con `opacity 1` y `translateY 0`).
12. Reveals: un bloque bajo el pliegue está oculto antes de entrar, visible al entrar y vuelve a ocultarse al subir (reversible).
13. Manifiesto (escritorio): durante el pin la imagen crece de < 45 % a ≥ 98 % del ancho del viewport y la sección permanece fija; al subir vuelve al tamaño inicial.
14. Manifiesto (móvil): no hay pin (`position` no fija, el scroll avanza 1:1).
15. Oficio: al recorrer el tramo anclado, `data-etapa` pasa 1→2→3→4 en orden, y 4→1 al subir; el marcador activo coincide; el texto visible corresponde a la etapa.
16. Navbar cambia de tema (`data-tema="claro|oscuro"`) al entrar en secciones oscuras y lo restaura al salir.
17. Máscara de frailejón: la galería no es visible al inicio del tramo y lo es por completo al final; el marquee queda con `opacity 0`.
18. Pie: "volver arriba" lleva a `scrollY ≈ 0` con desplazamiento animado.
19. No hay desbordamiento horizontal en ningún punto del recorrido (375, 768, 1024, 1440).
20. Tras cambiar de página y volver, los pins funcionan (no quedan ScrollTriggers huérfanos: `ScrollTrigger.getAll().length` estable).

**Animaciones 3D**
21. El chunk de three **no** se solicita antes de acercarse a la sección (se inspecciona la red); sí se solicita al llegar.
22. Con el canvas montado, `data-progreso` crece de 0 a 1 de forma monótona al bajar y decrece al subir.
23. Las tarjetas de capa aparecen en orden (funda → lana → látex → base) y nunca hay dos visibles a la vez; después aparecen los tres versos.
24. Captura visual (tolerancia amplia) a progreso 0, 0.5 y 1 para detectar escena vacía o negra (`toHaveScreenshot` con `maxDiffPixelRatio`).
25. Visor de producto: arrastrar rota el modelo (`data-rotacion` cambia); "Ver por dentro" alterna `data-explotado`.
26. El GLB servido pesa < 2 MB (se lee `content-length` de la respuesta).

**Fallback sin WebGL**
27. Con `--disable-gpu`/WebGL deshabilitado (o `?estatico=1`): no se crea `<canvas>`, se muestran los renders estáticos con las mismas 4 tarjetas y versos en flujo normal, y no se descarga el chunk 3D.
28. Si el GLB falla (ruta interceptada con 500), aparece el fallback sin errores no controlados.
29. Configurador en modo estático: el corte SVG refleja la firmeza elegida.

**Reduced motion**
30. Con `reducedMotion: 'reduce'`: no hay telón; Lenis inactivo (`html` sin clase `lenis`); ninguna sección usa pin; todo el contenido es visible sin interacción (`opacity 1`); marquee y sello detenidos.
31. La anatomía muestra el fallback estático; el menú abre/cierra con fundido ≤ 200 ms.
32. El recorrido completo mide menos altura que en modo normal (sin tramos anclados) y no hay texto cortado.

**Menú móvil**
33. El botón abre el menú (`aria-expanded="true"`), el fondo queda inerte y no hace scroll.
34. El foco queda atrapado dentro; `Esc` cierra y devuelve el foco al botón.
35. Tocar un enlace navega, cierra el menú y la página nueva empieza arriba.
36. Selector de idioma y "Agendar cita" son alcanzables dentro del menú en 390 px; objetivos táctiles ≥ 44 px.
37. Rotar a horizontal con el menú abierto no rompe el layout.

**Configurador y WhatsApp**
38. Cambiar firmeza, tamaño y "dos lados" actualiza el precio según `lib/precio.ts` (casos tabulados).
39. El enlace generado es `https://wa.me/<número>?text=…` y el texto decodificado contiene modelo, tamaño, firmeza y precio.
40. La configuración persiste en la URL y se restaura al recargar.
41. Formulario de showroom: validación accesible (mensajes asociados por `aria-describedby`), envío compone el enlace correcto.

**Accesibilidad y SEO**
42. axe sin violaciones `serious`/`critical` en home, detalle, showroom (ES y EN), incluidos contrastes.
43. Navegación completa por teclado: *skip link*, orden lógico, foco siempre visible; pestañas con flechas; acordeones con Enter/Espacio.
44. Titulares divididos exponen el texto completo a tecnologías de apoyo (nombre accesible = frase entera).
45. `<title>` y `meta description` únicos por página e idioma; OG presente; `sitemap.xml` lista ambas lenguas; `robots.txt` válido.

**Rendimiento (verificación fuera de Playwright o con CDP)**
46. Lighthouse móvil: LCP < 2.5 s, CLS < 0.05, puntuaciones ≥ 90.
47. Script `check:assets`: GLB, fuentes e imagen LCP dentro del presupuesto; JS inicial de ruta ≤ 160 KB gzip (lee el *build manifest*).

## Estado

_Actualizado: 2026-12-06._

| Fase | Estado | Commit |
|---|---|---|
| F0 Base (Next.js, i18n, marca) | Hecha | `a496855` |
| F1 Contenido sin animación | Hecha | `ed3038f` |
| F2 Movimiento (Lenis, reveals, telón, menú, transiciones) | Hecha | `92a1c3e` |
| F3 Escenas ancladas (manifiesto, oficio, máscara) | Hecha | `95414fc` |
| F4 Assets 3D con Blender | Hecha | `ea1b8cb` |
| F5 Anatomía R3F, visor y configurador 3D | Hecha | `392e687` |
| F6 SEO, a11y, Lighthouse, suite completa ×2 | Hecha | `e4774d9` |
| F7 README, GitHub, Vercel, pruebas en vivo | Hecha | `2bed1d7` |

**Último paso hecho:** F7 — README con capturas propias; repo público https://github.com/St-Alejo/paramo-descanso; producción en https://paramo-descanso.vercel.app (proyecto de Vercel enlazado al repo, variables `NEXT_PUBLIC_WHATSAPP` y `NEXT_PUBLIC_SITE_URL` en producción y preview). En vivo: suite completa 204/204 dos veces seguidas sin reintentos; Lighthouse móvil ×2 con rendimiento 88–99 y 100 en accesibilidad, buenas prácticas y SEO.
**Siguiente paso:** ninguno obligatorio. Mejoras opcionales en «Pendientes».

### Pendientes (no bloquean)

- Un clic en un radio del configurador **antes de hidratar** se pierde (React restablece el control). Las pruebas esperan a la hidratación; para usuarios reales se podría leer la selección del DOM al montar.
- La hidratación de la portada sigue siendo una tarea larga (~100–170 ms con CPU ×4). Partirla con Suspense rompía el modo sin JS; otra vía sería convertir en servidor más partes de `ColeccionTabs` y `Configurador`.

### Decisiones tomadas durante la ejecución

- **i18n nativo en lugar de next-intl:** segmento `app/[lang]/`, diccionarios TS en `messages/`, carpetas físicas en español y `rewrites` para las rutas en inglés (`/en/mattresses` → `/en/colchones`, etc.), con redirecciones 308 de las rutas físicas a las canónicas. Menos dependencias y todo SSG.
- **Tema del navbar** medido en cada scroll (no con posiciones precalculadas), porque los pins cambian el alto de la página.
- **Reveals de grupo:** desplazamiento lateral solo en ≥ 1024 px; por debajo, vertical, para no salir del viewport.
- **Playwright local:** 2 workers, 1 reintento y sin trazas; la máquina se satura con más.
- **Texturas WebP en lugar de KTX2:** no hay `toktx` en la máquina; con WebP + Meshopt el GLB queda en 400 KB (objetivo 1,2 MB).
- **Assets 3D por código:** `scripts/blender/colchon.py` genera geometría y texturas (numpy) en Blender sin interfaz, sin tocar la sesión de Blender abierta de Raíz. Los intermedios (`*-raw.glb`, texturas, PNG) no se versionan.
- **Sin render de dormitorio:** el showroom conserva la foto real `editorial-cuarto.jpg`; un cuarto en CG sencillo se veía peor.
- **GLB descargado con `fetch` propio** (`components/three/datos.ts`) y pasado como URL blob al lienzo: un 500 se convierte en respaldo estático sin errores no controlados, que `useGLTF` dejaba escapar.
- **Cámara de la anatomía:** claves encuadradas para 16:10; en vertical se alejan con `(1,45 / aspecto)^0,85`.
- **Rendimiento móvil (Lighthouse):** el suelo del LCP simulado lo ponían las fuentes (310 KB). Fraunces recortada a Latin-1, peso 300–420 y SOFT fijo en 100 (143 KB en vez de 264 KB; las cifras de precio pasan de SOFT 50 a 100). GSAP y Lenis van en un chunk diferido (`MovimientoDiferido`), la entrada de la portada es CSS con palabras partidas en el servidor, la inicialización de animaciones cede el hilo entre pasos y three se monta en el visor tras la primera interacción, con el render como póster.
- **Telón en CSS puro:** antes lo retiraba GSAP desde el chunk diferido (o un respaldo a los 3,2 s) y el LCP esperaba a eso. Ahora dura ~1,3 s sin JS de por medio; el script de cabecera escucha su `animationend`.
- **Sin límites de Suspense por sección:** partían la hidratación (TBT −60 %), pero en el HTML estático React emite cada tramo como fragmento oculto que solo un script recoloca, así que sin JS el contenido desaparecía. Se descartó; el ahorro vino de mover la detección de WebGL2 (crear un contexto de prueba) a `requestIdleCallback`.
- **Fuentes de imagen hasta 600 KB:** next/image entrega variantes AVIF/WebP redimensionadas; las fotos con niebla y grano no bajan de ~500 KB sin perder calidad.

---

## Rediseño v2 — lujo cálido (2026-12-06)

Brief: `docs/REDISENO-V2.md`. Antes: capturas en `research/capturas/v2/antes-*` (ignorado por git) e inspector de la skill
*design-taste-frontend* en `.taste-skill/before` (13 FAIL, 10 WARN).

### Crítica (design-taste-frontend, sobre las capturas del antes)

1. **El primer pantallazo no muestra el producto.** Niebla gris y una cerca; el titular en tres líneas; etiqueta-ceja encima.
2. **Huecos.** Las cuatro escenas ancladas (manifiesto 11 pantallas, oficio 400vh, máscara, anatomía 3D 500svh) dejan
   bloques casi negros de 2 000–3 000 px en captura completa o con scroll rápido. El inspector mide 4 tramos vacíos a 768/390.
3. **Paleta fría** (verde turba, gris niebla) contra una promesa de lana y madera; fotos de banco grises.
4. **Ornamento de plantilla:** cejas «(02) El oficio», contador «04 / 04», ~20 etiquetas mayúsculas espaciadas, filetes de
   1 px, tarjetas con borde en Voces, sombras de texto.
5. **Composición repetida:** casi todas las secciones son «título a la izquierda + bloque a la derecha».

### Dirección

Repartida con `draw.mjs` (seed 2139079220): **«The object, large»** — el colchón más grande de lo razonable, detalles en
primer plano, hechos en líneas cortas, una sola forma de comprar. Ajustes con razón:
- **Hero:** el brief manda el dormitorio a sangre (`hero-dormitorio.webp`) en vez del objeto recortado; el objeto grande
  llega en la secuencia de capas y en la colección.
- **Paleta:** el mostaza/negro repartido choca con el material; se conservan las proporciones (un fondo, una tinta, un
  acento) con colores del sujeto: arena `#ECE5D8` (fondo), lino `#E0D5C2` (superficie), nogal `#2B2119` (tinta y campo
  oscuro), tierra `#5F5145` (secundario), oliva `#55552F` (botones/campos), ocre `#8A5A12` y frailejón `#D9A93A` (acento).
  Se remapean los tokens existentes (`niebla`, `lana`, `turba`, `musgo`, `piedra`, `bruma`) para no tocar cada componente.
- **Tipografía de marca** (Fraunces + Schibsted). Se mantiene la palabra de acento en itálica del titular: el brief dice que
  funciona y es la firma de la marca (la regla de la skill la desaconseja; queda anotado).

**La idea:** en esta página, *las cuatro capas que cosemos a mano* se vuelven *el objeto grande que se desarma con el scroll*.
(Prueba del competidor: otra marca de colchones no tiene funda capitoné + coco + lana boyacense + látex de Hevea.)
**Lo vivo:** el configurador — firmeza, tamaño y dos lados con el precio real y el mensaje de WhatsApp ya escrito.

### Secciones de la portada (orden del argumento)

| # | Sección | Afirmación → prueba | Composición |
|---|---|---|---|
| 1 | Hero | Un colchón hecho a mano para dormir mejor → el dormitorio con el colchón | Foto a sangre 100svh, velo cálido abajo-izquierda, titular 2 líneas («Duerme como la *montaña*»), una frase, un botón + enlace |
| 2 | Origen | La lana viene del páramo → `paramo-dorado` | Foto 21:9 a sangre + columna estrecha de texto (sin pin) |
| 3 | **Capas** (firma) | Cuatro materiales, cero pegantes → las 4 capas | Escenario fijado; el colchón armado se desarma, cada capa recibe su nombre y una frase, y se vuelve a armar |
| 4 | Oficio | Once días de trabajo manual → esquila, cardado, capitoné, reposo | Cuatro paneles a sangre de 100svh en flujo, con el verbo grande sobre cada foto |
| 5 | Colección | Tres firmezas, un mismo oficio → los modelos | El objeto sobre un disco de color; lista de nombres que cambia disco, firmeza y precio |
| 6 | Configurador | Tu colchón y su precio, sin vendedor → configurador | Se conserva; se limpia de ornamento |
| 7 | Voces | Quien ya duerme así → tres citas | Foto `ropa-cama` + citas grandes sin tarjetas |
| 8 | Showroom | Se prueba con cita → `showroom.webp` | Foto a sangre con tarjeta de visita opaca |
| 9 | Preguntas | Dudas reales → acordeón | Título ancho, preguntas sangradas a la columna 5, sin filetes |
| 10 | Pie | Cierre → nombre a todo lo ancho sobre `paramo-dorado` oscurecida | — |

Fuera: Manifiesto anclado (Flip 11 pantallas), Editorial «Calma», marquee + máscara de frailejón, anatomía 3D en la portada
(la ficha conserva el visor 3D). Etiquetas: frase corta en caja normal a 15 px, sin mayúsculas espaciadas.

### Movimiento

- **Firma:** la secuencia de capas (GSAP + ScrollTrigger, `y` y opacidad de las etiquetas; 190svh en escritorio, 160svh en
  móvil; scrub 1 / 0,6). Sin JS o con reduced-motion: las capas ya separadas (estado final de la imagen) con la lista de capas al lado.
- Hero: la foto entra con un leve `scale` 1.06→1 y el titular con máscaras por palabra (CSS, ya existe).
- Oficio: paneles en flujo normal (el sticky apilado dejaba pantallas vacías en captura completa); cada foto pasa de
  scale 1,12 a 1 al entrar.
- Entradas por sección: título, texto e imagen escalonados 60–90 ms (los reveals existentes).
- Feedback en botones, pestañas y radios; el resto quieto.

### Assets

Fotos v2 (Higgsfield, GPT Image 2.6) + dos nuevas para el oficio (`oficio-esquila-v2`, `oficio-reposo-v2`) = 15 en total.
Se borran las fotos grises que dejen de usarse. GLB: se comparan `colchon.glb` (Blender) y `colchon-hf.glb` (Higgsfield) en
el visor de la ficha y se conserva uno.

### Estado v2 (2026-12-06)

- **Portada:** Hero (dormitorio a sangre) → Origen → Capas (fijada 190svh / 160svh) → Oficio (4 paneles en flujo) →
  Colección (disco de color + colchón recortado) → Configurador → Voces → Showroom → Preguntas → Pie con el páramo.
- **GLB:** se conserva el de Higgsfield (más realista), convertido a Meshopt (730 KB), llevado a proporciones Queen, con
  entorno cálido de Lightformers y sombra de contacto. Se borran el modelo de Blender y el LOD. El GLB es una sola malla:
  «Ver por dentro» muestra la foto de las cuatro capas sobre el visor.
- **Imágenes:** `sizes` calculado según el recorte `cover` (el hero en móvil pedía la variante de 390 px y se veía borroso).
  La foto del hero carga eager con prioridad baja: el LCP es el texto, y así no compite con las fuentes.
- **Pruebas:** 196 E2E (4 proyectos), 20 omitidas por diseño; nuevas: capas (orden, pin, armado), oficio en flujo, sin
  huecos de una pantalla, sin desbordamiento.
- **Lighthouse móvil (local):** `/es` 84–90, `/en` 80, `/es/colchones/chingaza` 80–87, `/es/materiales` 86–87;
  accesibilidad, buenas prácticas y SEO 100 en las cuatro.
- **Pendiente honesto:** la captura completa a 1440 deja una pantalla de fondo liso bajo la secuencia de capas (es el
  recorrido fijado, visto sin scroll); no hay secuencia de fotogramas CGI como en sitios de referencia.

## Rediseño v3 — secuencias con el scroll (2026-12-06)

Brief completo en `docs/REDISENO-V3.md`. Motor y coreografías con código propio (nada copiado de la referencia).

- **Portada:** Hero → Origen (la foto crece hasta la pantalla: Flip + pin, solo ≥ 1024 px apaisado) → **Película**
  (secuencia de 240 fotogramas en `<canvas>` fijo, 900svh / 650svh en móvil) → Oficio en etapas fijadas (máscara de abajo
  arriba, índice lateral cuya línea se vuelve onda) → Colección → Configurador → Voces → Showroom con cierre (el frailejón
  escala ×15 y gira 35° hasta revelar la casa) → Preguntas → Pie. Se retira Capas y sus cuatro imágenes.
- **Motor (`lib/secuencia.ts`):** lee `manifest.json` (`frames`, `pattern` `{dir}/%04d.webp`, `landscape`/`portrait`);
  carga por pasos 1/8 → 1/4 → 1/2 → todo con 6 descargas a la vez y `decode()`; pinta el fotograma cargado más cercano
  con ajuste *cover* y DPR ≤ 2; solo repinta si cambia; variante `p/` en vertical o < 768 px y cambia al girar.
  La descarga empieza a 1,5 pantallas de la sección **y** tras el primer gesto de desplazamiento (quien no baja no
  descarga fotogramas ni compiten con el LCP). Sin JS, con reduced-motion o si fallan los fotogramas: póster
  (`<picture>` con `poster-p.webp` en vertical) y tarjetas y versos en flujo.
- **Línea de tiempo (scrub 1.05):** coco (fotograma 78) → tarjeta de vidrio → lana (104) → tarjeta → látex (150) →
  tarjeta → bordado (200) → hasta 239 mientras sube un velo de lana y entran tres versos por palabras en turba
  (el bordado es claro: nada de oscurecer).
- **Global:** reveals `blur(20px) → 0` con `cubic-bezier(0.6, 0.08, 0.02, 0.99)` (`ease: "sf"`), Lenis `wheelMultiplier`
  0,6.
- **Pruebas:** 202 pasan, 22 omitidas por diseño (4 proyectos). Nuevas: la película avanza (índice > 0), queda fijada y
  muestra las 3 tarjetas y el último verso; origen crece; oficio por etapas con onda y máscara; cierre ×15; reduced-motion
  con póster y lienzo oculto; sin JS con póster y materiales.
- **Pendiente honesto:** Lighthouse local de esta sesión no es fiable (otras sesiones con `next dev` activos: TBT de 2–5 s
  incluso en páginas que v3 no tocó); la medición válida es la de producción.
