# RESEARCH — referencia "Safron" (MDX) para el proyecto 26 · Páramo

> Fecha: 2026-12-05 · Referencia: caso https://mdx.so/projects/safron · sitio en vivo https://safronhome.com
> Objetivo: entender **lenguaje de movimiento y experiencia** (ritmo, transiciones, scroll, reveals, "3D", timings).
> **No se reutiliza** código, modelos, imágenes, textos, logo ni nombre. Los valores numéricos de abajo son
> observaciones de comportamiento para reproducir la *sensación* con implementación y contenido propios.

## 0. Cómo se investigó (y límites)

| Método | Qué dio | Límite |
|---|---|---|
| Playwright (Chrome real, headless) a **1440×900** y **390×844** (móvil táctil, DPR 2) | 154 capturas en `capturas/` (hojas de contacto en `capturas/hojas/`), vídeo del scroll completo del home (`capturas/home-scroll-1440.gif` y `.mp4`), métricas (FCP/LCP/CLS, peso) | Headless: sin hover real salvo el probado en /shop; LCP sin throttling de red |
| Lectura estática de los bundles públicos (`/_astro/*.js`, HTML+CSS inline) | Librerías, eases, duraciones, triggers de ScrollTrigger, config de Lenis, lógica de la secuencia | Código minificado: nombres de funciones no significativos |
| REA `analyze_javascript_application` (estructura) | Inventario: 3 fuentes JS, 162 k nodos AST, sin módulos dinámicos ni workers. Evidence `ev_e71c581f…3d4` | Sin análisis semántico; no ejecuta nada |
| Navegador integrado + `performance` API | Detección de libs en runtime, lista de recursos, alturas de sección | Panel oculto → capturas inestables (por eso Playwright) |

**Claude in Chrome no estuvo disponible** (extensión desconectada); se sustituyó por Playwright con Chrome instalado, que
da el mismo resultado visual. REA por CDP (`capture_browser_scenario`) no hizo falta: la lectura de bundles respondió todo.

Convención de capturas: `d1440-NN-<sección>-y<scrollY>.png` (escritorio), `m390-…` (móvil), `…-p-<página>-N.png` (páginas internas),
`…-menu-*.png`, `d1440-reduced-motion-hero.png`, `d1440-sin-js-hero.png`.

---

## 1. Stack detectado

| Capa | Hallazgo | Evidencia |
|---|---|---|
| Framework | **Astro** con `ClientRouter` (View Transitions, fallback `animate`); router propio por `pathname` que monta/desmonta animaciones en `astro:page-load` | `<meta name="astro-view-transitions-enabled">`, scripts `/_astro/ClientRouter…js`, `PageLayout…js` |
| Animación | **GSAP 3.14.2** + ScrollTrigger, SplitText, Flip, CustomEase, MorphSVG (en el bundle también Observer/Draggable/ScrollSmoother sin uso aparente) | `registerPlugin(...)`, `version:"3.14.2"` |
| Scroll suave | **Lenis** — `wheelMultiplier: 0.6`, `duration: 1`, `allowNestedScroll`, movido por `gsap.ticker` (`lagSmoothing(0)`), `lenis.on('scroll', ScrollTrigger.update)`; arranca en `scrollTo(0, immediate)` | clase `W_` del bundle; `html.lenis` |
| Carrusel | **Swiper** (speed 800 ms, paginación custom con SVG) | testimonios en móvil |
| **"3D"** | **No hay WebGL / three.js.** El producto 3D es una **secuencia de 400 fotogramas AVIF pre-renderizados** (Blender, según el caso de MDX) dibujados en un `<canvas>` 2D y controlados por scroll | `canvas#homepage-canvas` dentro de `.sequence`; rutas `/assets/secuence/{landscape,portrait}/…` |
| Comercio | API propia sobre Shopify (productos, colecciones, carrito, auth) | `fetch(…/products)`, `priceRange.minVariantPrice` |
| Tipos | Garamond (texto y títulos), Cinzel (mayúsculas display), "New Icon Script" (caligráfica de acento), en **.woff** (no woff2) | 4 archivos, 565 KB |
| Iconos | Font Awesome 6.5 por CDN (carga diferida con `media=print`) | `<link … all.min.css>` |
| Paleta | negro `#0b0b0b`, dorado `#967544`, crema `#efeae4`, amarillo mantequilla `#efd39a`/`#ffecc4` | CSS inline |

Unidades: `font-size` en `rem` con raíz fluida (títulos 7–8 rem, cuerpo 1.6 rem) y `clamp()` para mínimos/máximos.
Breakpoints por **orientación** (`orientation: portrait/landscape`), no por ancho — 23 reglas `portrait`.

---

## 2. Curvas y constantes de movimiento (el "ADN")

| Nombre | Definición | Uso |
|---|---|---|
| `SF-ease` | `cubic-bezier(0.6, 0.08, 0.02, 0.99)` — arranque contenido, frenada larguísima | 25 usos: reveals de texto, fades, tarjetas de la secuencia |
| `SF-hop` | Curva in-out simétrica muy marcada (S pronunciada, tipo `power4.inOut` suavizada) | Loader, menú, entrada del hero, tarjetas de galería |
| `SF-loader` | `cubic-bezier(0.65, 0.01, 0.05, 0.99)` | definida, casi sin uso |
| CSS `--ease` | `cubic-bezier(.77, 0, .175, 1)` | transiciones CSS de 0.6–1 s |
| CSS hover | `cubic-bezier(.625, .05, 0, 1)` 0.6 s (transform) / 1 s (imagen) | flechas, subrayados, zoom de imagen |

Patrones constantes:
- **Duraciones largas**: 1 s (30 usos), 1.2–1.5 s (reveals), 2 s (loader/menú imagen), 3 s (zoom-out del hero). Nada baja de 0.3 s.
- **Scrub con inercia**: `scrub: 1.05` (9 usos), 1.1, 1.3, 1.5; `true` solo para pin/flip. Sumado a Lenis (0.6×) da el ritmo "sin prisa".
- **Stagger corto en texto** (0.03 s por carácter/palabra), **0.05–0.1 s** en listas, **0.5** en timelines scrubbed (reparto por etapas).
- **Reversible**: los reveals usan `toggleActions: "play none none reverse"` → al subir se deshacen.
- **Desplazamientos pequeños**: `yPercent: -8…10`, `scale: 0.98↔1`, `0.8/0.9→1`; el drama lo ponen máscaras (`clip-path`, `mask-image`) y el blur (`blur(20px)→0`), no las distancias.

---

## 3. Home — inventario de secciones (escritorio 1440×900, altura total ≈ 19 676 px ≈ 21.9 pantallas)

| # | Sección (clase) | Top (px) | Alto | Qué es | Capturas |
|---|---|---|---|---|---|
| 0 | `.loader` | fijo | 100vh | Cortina crema con logo y botánica en línea | `d1440-00a` |
| 1 | `.hero` | 0 | 900 | Foto de dormitorio a sangre, H1 de 3 líneas (mayúsculas + palabra caligráfica dorada), sello circular giratorio, párrafo abajo-derecha, "scroll down" vertical | `d1440-00b` |
| 2 | `.about` | 900 | 1827 | Fondo crema, etiqueta "(01)", titular centrado, párrafo, imagen que **crece hasta ocupar la pantalla** (Flip + pin) | `d1440-01…03` |
| 3 | `.s2-height` (pin) | 1827 | 2700 (3 pantallas) | "Proceso en etapas": panel de texto translúcido a la izquierda, fondo que cambia 3 veces con barrido de máscara, marcadores laterales que se transforman | `d1440-04…09` |
| 4 | `.proof` | 4527 | 783 | Testimonios: 3 tarjetas + foto, titular debajo | `d1440-10` |
| 5 | `.confort` | 5387 | 900 | Composición editorial: palabra caligráfica gigante que cruza una foto vertical + 2 fotos pequeñas + texto + CTA | `d1440-11…12` |
| 6 | `.premium` | 6287 | 900 | Titular centrado + collage de muestras de material + tarjeta de producto con pestañas (precio, CTA) | `d1440-13…14` |
| 7 | `.sequence-height` | 7187 | **9000 (10 pantallas)** | **Secuencia "3D"**: canvas sticky a pantalla completa; el colchón se desarma en capas mientras entran 3 tarjetas de material y luego 3 versos gigantes | `d1440-15…25` |
| 8 | `.clip-height` + `.s4` | 16187 | 1800 | Transición por **máscara**: una forma (flor del logo) escala ×15 y rota 35° revelando la galería; marquee de texto que se desvanece; galería con marco redondeado, miniatura y 3 pestañas | `d1440-26…27` |
| 9 | `.faqs` | 17987 | 789 | Acordeón de 5 preguntas, numerado | `d1440-28…30` |
| 10 | footer | — | ~900 | Fondo mantequilla, emblema enorme en línea, columnas de enlaces, botón "volver arriba" | `d1440-31-fin` |
| — | Menú | overlay | 100vh | Cortina dorada con lista numerada en dos columnas e imagen/emblema | `d1440-menu-*` |

Proporción de scroll: **46 % del recorrido es la secuencia 3D**, 14 % el pin de etapas. El sitio es, en esencia, dos escenas ancladas unidas por secciones editoriales cortas.

---

## 4. Animaciones, una por una

Formato: **disparador → propiedades → duración / easing**.

### 4.1 Preloader + entrada del hero (al cargar)
1. Imagen de fondo del loader: `autoAlpha 0→1`, `scale 1.2→1` — 1.2 s, `power3.out`.
2. Logo del loader: se "pinta" de izquierda a derecha con `clip-path` (versión tenue debajo, versión llena encima) — **2 s**, `SF-hop`.
3. Al terminar (t≈2 s) arranca un timeline (defaults 1.5 s `SF-hop`):
   - Cortina `.loader`: `clip-path` de rectángulo completo → colapsado arriba (sube como persiana) — 2 s.
   - Logo + fondo del loader: `autoAlpha→0`, `scale→1.3` — 2 s (se "acercan" y disuelven).
   - Imagen del hero: `scale 1.1→1` — **3 s**, `SF-ease` (zoom-out lento que sigue cuando ya se ve todo).
   - H1 dividido en **líneas + caracteres con máscara por línea** (SplitText): `yPercent 100→0`, `autoAlpha 0→1`, stagger **0.03 s**, delay 0.3 s.
   - Párrafo: `yPercent 30→0` + fade, delay 0.6 s. Sello/logo: `scale 0.8→1` + fade, 1.2 s, delay 0.3 s.
4. El progreso **no** depende de la carga real (es coreografía fija ≈ 4 s). En páginas internas hay un `setTimeout` de 5 s que quita `data-loading`.

### 4.2 Reveals genéricos (todas las páginas)
| Atributo | Disparador | Animación |
|---|---|---|
| `[data-split="words|chars|lines"]` | `top 90%`, reversible | SplitText con máscara por línea; `yPercent 100→0` + fade, **1.5 s**, stagger 0.03, `SF-ease` |
| `[data-fade] [data-fade-el='{…}']` | `top 90%` (`top 100%` en hero), reversible | desde `autoAlpha 0` + offset/escala declarados en el atributo → reposo; **1.3 s**, delay `índice × 0.1`, `SF-ease` |
| `[data-fade-cards] [data-fade-card]` | `top 90%`, reversible | `x: 50→0` + fade, 0.8 s, stagger 0.1, `SF-ease` (testimonios) |
| `[data-fade-out]` | scrub, de `bottom 60%` (30 % en vertical) a `bottom 0%` | `autoAlpha→0` al salir por arriba |
| `[data-nav-color]` | sección cruza el 10 % superior | alterna clase de color del navbar (claro/oscuro) |
| `[data-scroll-down-trigger]` | cruza el 80 % | alterna color del indicador "scroll down" |
| `[data-rotating]` | CSS | sello circular: `rotate 360°` cada **10 s** lineal |
| `[data-draw-loop]` | CSS | trazos SVG: `stroke-dashoffset` dibuja (40 %) – pausa – borra, en bucle |
| Indicador scroll | CSS `infiniteLine` | línea vertical `scaleY 0→1` (origen arriba) y `1→0` (origen abajo) en bucle |
| Marquee | CSS | `translateX(-100%)` en **30 s** lineal infinito |

### 4.3 "About" → imagen que crece (Flip + pin, solo horizontal)
- `ScrollTrigger` en `.about`, `start: top 0`, `endTrigger: .s2-height`, `pin: true`, `pinSpacing: false`, `scrub: true`.
- La imagen (`data-flip-element="target"`) se re-parenta entre contenedores (`wrapper`) y `Flip.from(state, {absolute:true, ease:"none"})` interpola posición/tamaño: de tarjeta centrada (~520 px) a **pantalla completa**.
- A la vez, titular, etiqueta, logo y retrato: `autoAlpha→0`, `scale→0.9`, stagger 0.1.
- En vertical (móvil) **no hay pin ni Flip**: la imagen simplemente está a ancho completo.
- Se recalcula en `resize` con debounce de 700 ms.

### 4.4 Etapas ancladas `.s2` (3 pantallas de scroll)
- Entrada (scrub 1.5, de `top 80%` a `top 0%`): textos desde `filter: blur(20px)`; panel translúcido `scaleY 0→1` desde abajo; marcadores laterales desde blur + fade.
- Timeline principal scrub (`top top` → `bottom bottom`): a 20 % y 65 % del progreso cambia `data-animated-area` 1→2→3 (el CSS intercambia el bloque de texto con transición de 0.6–1 s).
- Fondos: cada imagen oculta se revela con `mask-image: linear-gradient(...)` que **barre de abajo arriba** + `scale→1`, `stagger 0.5`, scrub 1.05 (arranca 400 px después del inicio).
- Parallax de la imagen: `y: -10`, `scale 1.05`, stagger 0.5, scrub 1.05.
- Marcadores (índice lateral derecho): la línea recta **se transforma en una onda** (MorphSVG) y el texto pasa de blanco 47 % a blanco pleno, stagger 0.5, scrub 1.05.
- El "scroll down" y el navbar cambian de color al entrar/salir.

### 4.5 Secuencia "3D" (10 pantallas)
**Carga**: se dispara una sola vez cuando el hero sale (≈ primer scroll): 400 imágenes en **10 lotes**, **6 en paralelo**, pausa de 80 ms entre lotes, `img.decode()` asíncrono; al 100 % → `ScrollTrigger.refresh()`. Dos juegos: horizontal **1920×1080** y vertical **600×1300**; cambia al rotar.

**Pintado**: canvas a tamaño del viewport × `min(dpr, 2)`; cada fotograma se dibuja en un canvas-buffer con ajuste tipo *cover* y luego se copia. Solo repinta si cambió el índice **y** la velocidad de Lenis > 0.2 (evita trabajo en reposo).

**Timeline** (duración virtual 20, `scrub: 1.05`, `start: "clamp(top top)"`, `end: bottom bottom`):

| t (de 20) | ≈ scroll | Evento (tweens de 1 s `SF-ease`, disparados por callback y **espejados según dirección**) |
|---|---|---|
| 0 → 19 | 0–95 % | índice de fotograma 0→399, `ease: none`, redondeado |
| 3 | 15 % | tarjeta 1 sale (`autoAlpha→0`, `yPercent→-8`), tarjeta 2 entra |
| 5 | 25 % | pie de sección cambia de color (fondo oscuro) |
| 6 | 30 % | tarjeta 2 → tarjeta 3 |
| 8.3 | 41 % | pie vuelve a color claro |
| 9 | 45 % | tarjeta 3 y lema salen; **verso 1** entra (`scale 0.98→1` + fade) |
| 12 | 60 % | verso 1 → verso 2 |
| 15 | 75 % | verso 2 → verso 3 |
| 17.5 | 87 % | verso 3 sale |

Narrativa visual de los fotogramas: fondo claro → muelle individual envuelto en tela → matriz de muelles ensacados (naranja) → látex perforado (macro, oscuro) → capa gel/fría (azul translúcido) → **vista explotada** de todas las capas en esquina → superficie acolchada con botones → macro del tejido con el emblema bordado. Cámara: macros con poca profundidad de campo y travellings lentos; las tarjetas son de vidrio esmerilado (`backdrop-filter`).

### 4.6 Transición por máscara `.clip` → galería
- Timeline scrub 1.1 sobre `.clip-height`: fondo `autoAlpha→0` (0.4), logo `autoAlpha→0` + `scale→0.8` (2), navbar cambia de color.
- Segundo timeline scrub 1.1 (`top 5%` → `bottom +100 %` horizontal / `+300 %` vertical): el *path* de la forma escala **×15** (×10 en vertical) y **rota 35°** con origen en el centro → la forma "se come" la pantalla y deja ver la galería; el marquee se desvanece.
- Contenido de la tarjeta de galería: hijos desde `yPercent 10` + fade, stagger 0.1, **1.2 s**, `SF-hop`, espejado por dirección.

### 4.7 Galería con pestañas (`.s4`)
- Clic en pestaña: titular activo sale por palabras (`yPercent→-100`, 0.4 s, stagger 0.05, `power2.in`), entra el nuevo (`yPercent 100→0`, 0.5 s, stagger 0.07, `power2.out`, solape −0.1).
- El carril de pestañas **se recentra** en la pestaña activa: `x` animado 0.8 s `SF-ease`. Imagen y miniatura cambian por clase (crossfade CSS).
- Bloqueo de re-clic mientras anima.

### 4.8 FAQ
Acordeón por atributo (`data-accordion-status`), animado con **CSS** (grid-rows / transición 0.6 s `--ease`); cierra hermanos. En `/faqs`: índice lateral cuyos marcadores hacen el mismo morph línea→onda al pasar cada bloque (`top 20%`), y clic → `lenis.scrollTo(target, {duration:1, offset:-150})`.

### 4.9 Menú
- Clic en "MENU": overlay con `clip-path` de colapsado-abajo → rectángulo completo (**sube** como cortina), 1.5 s `SF-hop`.
- Página detrás: `autoAlpha→0.1` en 1.3 s. Navbar pasa a claro a t=0.8.
- Ítems: `y 20→0` + fade, stagger 0.05, desde t=0.5. Imagen: `scale 0.9→1` + fade, **2 s**, desde 0.4. Pie: stagger 0.1. Línea: `scaleX 0→1` desde el centro.
- Cierre: `clip-path` colapsa **hacia arriba** (la cortina sigue subiendo), página vuelve a `autoAlpha 1`. Bloqueo durante la animación.
- El botón alterna "MENU"/"CLOSE" (icono de 2 líneas → cruz).

### 4.10 Hovers (CSS, solo `hover:hover and pointer:fine`)
- Imágenes de tarjeta (`.is--hover-image`): reposo `scale(1.1)` + `opacity .8` sobre fondo negro → hover `scale(1)` + `opacity 1`, **1 s** `cubic-bezier(.625,.05,0,1)` (zoom-out + aclarado). Captura `d1440-p-shop-hover`.
- Botones/enlaces con flecha: desplazamiento de la flecha y subrayado, 0.6 s, mismo bezier; color 0.3 s `ease-out`.

### 4.11 Transiciones entre páginas
`ClientRouter` de Astro con fallback `animate` (crossfade nativo de View Transitions). Al llegar: `lenis.scrollTo(0, immediate)`, se matan todos los ScrollTriggers y se recrea el contexto GSAP (`gsap.context().revert()`). No hay cortina propia entre páginas.

---

## 5. Páginas internas (resumen)

| Ruta | Estructura | Animación propia |
|---|---|---|
| `/materials` | **Misma secuencia de 400 fotogramas**, pero con **6 tarjetas** (t = 3, 6, 9, 12, 15, 17.5) en vez de 3 tarjetas + 3 versos | carga inmediata (sin esperar scroll) |
| `/about-us` | hero + bloques editoriales + tarjetas conmutables | un trazo SVG decorativo (`#drawing-path`) que **se dibuja con el scroll** a lo largo de 3 secciones (scrub 1.3) |
| `/craftsmanship` | bloques editoriales | reveals genéricos |
| `/shop` | 2 rejillas (productos y colección premium), orden, paginación por cursor, esqueletos de carga | hover de imagen |
| `/product/[handle]` | galería + variantes + añadir al carrito | reveals genéricos |
| `/faqs` | acordeones por tema + índice lateral con morph | ver 4.8 |
| `/contact-us`, legales, cuenta | formularios, texto | reveals genéricos |

Capturas: `d1440-p-*` y `m390-p-*`.

---

## 6. Móvil (390×844)

- Todo el layout cambia por **orientación**: tipografía fluida, una columna, navbar con "MENU" a la izquierda y carrito a la derecha.
- **Sin pin/Flip** en "About"; el resto de pins (etapas, secuencia, máscara) **sí** se mantienen.
- Secuencia con fotogramas **verticales 600×1300** (mucho más ligeros) y `frameDuration` 0.95.
- Máscara: escala ×10 y recorrido de +300 %.
- Testimonios pasan a Swiper (arrastre, 800 ms).
- Lenis no suaviza el táctil (`syncTouch: false`) → scroll nativo en móvil; los `scrub` dan la inercia.
- Menú: misma cortina, lista en una columna.

Medidas móvil: altura total ≈ 18 520 px (≈ 21.9 pantallas, igual proporción que escritorio); "About" mide exactamente 1 pantalla
(sin tramo anclado); etapas 3 pantallas; secuencia 10 pantallas; máscara 2 pantallas. Las tarjetas de la secuencia pasan abajo a
ancho completo y los versos se parten en 3–4 líneas. Hoja de contactos: `capturas/hojas/m-home.jpg`.
La captura del menú móvil no se obtuvo (el disparador visible en vertical es el icono, no el texto); el comportamiento es el mismo timeline.

---

## 7. Rendimiento observado

Medido con Chrome headless, sin throttling, caché vacía, conexión doméstica (orientativo):

| Métrica | Home escritorio (carga inicial) |
|---|---|
| TTFB | ~0.45–0.75 s |
| FCP | ~1.1 s (es el loader) |
| **LCP** | **~4.4 s** — el hero solo aparece cuando acaba la coreografía del loader (2 s + 2 s) |
| CLS | 0.008 |
| Peticiones / peso inicial | 32 / **1.84 MB** |
| JS | 164 KB transferidos (≈ 485 KB sin comprimir: GSAP+plugins, Lenis, Swiper, lógica de tienda en todas las páginas) |
| Fuentes | **565 KB** en `.woff` (Garamond Regular 228 KB + Bold 251 KB) |
| Imágenes | ~1.1 MB AVIF (una de 322 KB) |

| **Secuencia (tras el primer scroll)** | **400 AVIF**: horizontal ≈ **10.4 MB** (muestreo 1/10: 4 KB el primero, 13 KB a mitad, **96 KB** el último), vertical ≈ **3 MB** (muestreo 1/20) |
| Home completo tras recorrerlo | escritorio > 12 MB · móvil ≈ 5 MB (la API de recursos se satura a 250 entradas; cifras extrapoladas) |

| Página (escritorio / móvil) | LCP | Peso |
|---|---|---|
| Home | 4.4 s / 1.6 s* | 1.84 MB / 1.68 MB (+ secuencia) |
| /materials | 1.5 s / 2.8 s | 0.9 MB + secuencia |
| /craftsmanship | 1.7 s / **5.5 s** | 0.9 MB |
| /shop | 3.0 s / 2.0 s | **2.66 MB** (imágenes de producto sin redimensionar) |
| /product/… | 3.4 s / 1.8 s | **3.7 MB** |
| /about-us · /contact-us · /faqs | 0.7–2.3 s | 0.2–0.6 MB |

\* En móvil el "LCP" de 1.6 s corresponde a la imagen del loader; el contenido real del hero no es visible hasta ≈ 4 s.
Sin throttling: con 4G lenta y CPU ×4 todas estas cifras empeoran sensiblemente; se usan solo como comparación relativa.

Otros hallazgos:
- **Sin `prefers-reduced-motion`**: 0 reglas CSS y ninguna comprobación en JS; con la preferencia activa, Lenis y toda la coreografía siguen igual (verificado, `d1440-reduced-motion-hero.png`).
- **Sin JS** la cortina del loader no se retira nunca (verificado, `d1440-sin-js-hero.png`): todo el contenido queda tapado.
- `<html lang="es">` en un sitio en inglés; un solo idioma.
- `Cache-Control: max-age=0` en los fotogramas → revalidación de 400 archivos en cada visita.
- El loader es tiempo fijo: penaliza igual con caché caliente.
- Texto dividido por caracteres con `role="text"` (no estándar) — riesgo para lectores de pantalla.
- Acordeón FAQ sin `aria-expanded` aparente; foco visible no verificado.
- Font Awesome completo para un puñado de iconos.

---

## 8. Qué copiar (sensación) y qué mejorar

**Conservar como lenguaje:**
1. Ritmo lento y continuo: Lenis ~0.6× + scrub ≈ 1 + duraciones de 1–2 s con curva de frenada larga.
2. Revelado por **máscaras** (cortinas `clip-path`, barrido `mask-image`, forma que escala) en lugar de grandes desplazamientos.
3. Titulares con una palabra de acento en otra voz tipográfica, revelados por línea/carácter con máscara.
4. Dos escenas ancladas como columna vertebral: "etapas" (3 pantallas) y "anatomía del producto" (≈ 10 pantallas) con tarjetas de vidrio y versos.
5. Reversibilidad total al subir; navbar e indicadores que cambian de color según la sección.
6. Menú-cortina que entra por abajo y sale por arriba.

**Mejorar en Páramo:**
| Problema en la referencia | Mejora |
|---|---|
| "3D" = 400 imágenes (decenas de MB, sin interacción) | **3D real** con R3F: un GLB < 2 MB, capas que se separan por scroll, y **configurador de firmeza** que modifica el modelo en vivo. Póster estático como fallback |
| LCP ~4.4 s por loader bloqueante | Hero SSR con imagen prioritaria visible **bajo** una cortina ≤ 1.2 s solo en primera visita; LCP < 2.5 s en móvil |
| Sin reduced-motion | Modo reducido completo: sin Lenis, sin pins, sin scrub; contenido en flujo normal con fades cortos |
| Sin JS = pantalla bloqueada | Contenido visible sin JS (cortina solo se monta desde JS) |
| Fuentes 565 KB woff | 2 familias variables woff2 subseteadas (< 120 KB), `next/font` |
| JS global con tienda en todas las páginas | División por ruta; three/R3F en carga diferida solo donde hay canvas |
| Un idioma, `lang` incorrecto | ES/EN con rutas, `hreflang`, selector visible |
| "Añadir al carrito" como único camino | **Cita privada por WhatsApp** con mensaje prellenado según la configuración (coherente con "showroom privado") |
| Breakpoints solo por orientación | Orientación + ancho (tablets horizontales, móviles apaisados) |
| Accesibilidad floja en texto dividido y acordeón | `aria-label` en el titular + `aria-hidden` en fragmentos; `<details>`/`aria-expanded`; foco visible; navegación por teclado del menú con trampa de foco |
