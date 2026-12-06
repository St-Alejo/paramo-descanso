# Páramo — casa de descanso

> Showroom digital de un taller bogotano de colchones hechos a mano con lana de oveja boyacense y látex natural: se configura la firmeza en 3D y se agenda una cita privada por WhatsApp. Negocio ficticio creado para el portafolio.

**Demo:** https://paramo-descanso.vercel.app

![Captura](./docs/captura-desktop.png)

## Tipo y objetivo
- **Tipo:** experimental (sitio de marca con scroll narrativo y 3D en tiempo real)
- **Rubro:** colchones y ropa de cama artesanales de gama alta
- **Idioma:** ES-EN (`/es`, `/en`, con rutas traducidas: `/en/mattresses`, `/en/workshop`…)
- **Objetivo del sitio:** convertir visitas en citas privadas al showroom, con el modelo, el tamaño, la firmeza y el precio ya elegidos en el mensaje de WhatsApp

## Dirección de arte
- **Estilo:** lujo cálido con scroll cinematográfico (rediseño v3). El dormitorio a sangre abre la página; al bajar, una película de 240 fotogramas abre el colchón capa por capa hasta el bordado del frailejón.
- **Paleta:** arena `#ECE5D8`, lino `#E0D5C2`, nogal `#2B2119`, tierra `#5F5145`, oliva `#55552F`, ocre `#8A5A12`, frailejón `#D9A93A`, ruana `#8F4426` (contrastes WCAG calculados en `PLAN.md`)
- **Tipografías:** Fraunces (títulos, SOFT 100 e itálica de acento) / Schibsted Grotesk (texto y UI)
- **Decisiones clave:**
  - Fotografía cálida de producto y de oficio (generada con Higgsfield, GPT Image 2.6) en lugar de niebla gris y degradados.
  - Sin ornamento de plantilla: ni cejas numeradas, ni mayúsculas espaciadas, ni tarjetas con borde.
  - 3D real (React Three Fiber, un GLB de 730 KB con Meshopt, entorno cálido y sombra de contacto) en la ficha de cada modelo, con respaldo estático.

## Stack
- Next.js 16 (App Router, SSG) · React 19 · TypeScript · Tailwind CSS 4
- GSAP (ScrollTrigger, SplitText, Flip) · Lenis
- three.js · React Three Fiber · drei (GLB con Meshopt, cuantización y texturas WebP)
- i18n nativo (diccionarios en `messages/`) · Playwright · Lighthouse · Vercel

## Funcionalidades
- Telón de entrada en CSS (≤ 1,3 s, una vez por sesión) y entrada del titular con máscaras por palabra.
- Película con el scroll: 240 fotogramas en un lienzo fijo (carga progresiva, variante vertical en el teléfono), tarjetas de vidrio por material y tres versos que entran por palabras. Con reduced-motion o sin JS, el póster y el texto en flujo.
- Origen: la foto crece hasta la pantalla (Flip). Oficio en etapas fijadas con máscara de abajo arriba e índice que se vuelve onda. Cierre: el frailejón crece ×15 y gira 35° hasta mostrar el showroom.
- Visor 3D por modelo con giro y firmeza; la vista de capas muestra la foto de las cuatro capas. Póster mientras carga.
- Configurador de modelo, tamaño, firmeza y dos lados con precio en COP; el estado vive en la URL y el mensaje de WhatsApp sale en el idioma de la página.
- Formulario de cita con validación, menú-cortina, transiciones entre páginas y navbar que cambia de tema sobre secciones oscuras.
- Degradación progresiva:
  - Sin JavaScript: contenido, precios y WhatsApp visibles.
  - Con `prefers-reduced-motion` y sin WebGL2: fotos y póster estáticos.
  - Con ahorro de datos: la experiencia 3D baja de nivel automáticamente.
- SEO: metadatos y OG por página e idioma, `hreflang`, sitemap, robots, manifest e iconos propios.

## Calidad
- **Pruebas:** 224 pruebas E2E (202 activas) con Playwright en Chromium (escritorio, tablet y móvil) y WebKit. Cubren:
  - scroll completo
  - navegación rápida y cambio de idioma a mitad de una animación
  - reduced-motion, sin JS y sin WebGL
  - accesibilidad con axe y SEO
- **Lighthouse móvil:** rendimiento de 80 a 90 y 100 en accesibilidad, buenas prácticas y SEO.

## Correr en local
```bash
npm install
cp .env.example .env.local   # WhatsApp y URL del sitio (ficticios)
npm run dev
```

Pruebas: `npm run build && npx playwright test` (levanta `next start` en el puerto 3026).

## Capturas
| Móvil | Escritorio |
|---|---|
| ![móvil](./docs/captura-movil.png) | ![escritorio](./docs/captura-desktop.png) |

Créditos de fotos y tipografías en [`docs/creditos.md`](./docs/creditos.md).
