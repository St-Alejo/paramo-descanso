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
- **Estilo:** lujo calmado. El recorrido baja por el colchón como quien baja del páramo a la sabana: niebla → lana → látex → madera.
- **Paleta:** turba `#1B211D`, niebla `#F2EFE7`, lana `#E5DFD0`, musgo `#3D4D3A`, ocre `#8A5A12`, frailejón `#D9A93A`, ruana `#8F4426` (contrastes WCAG calculados en `PLAN.md`)
- **Tipografías:** Fraunces (títulos, SOFT 100 e itálica de acento) / Schibsted Grotesk (texto y UI)
- **Decisiones clave:**
  - El frailejón como emblema: roseta en línea fina que hace de sello giratorio, telón de entrada y marcador.
  - Curvas de nivel topográficas y grano sutil en lugar de dorados y mármol.
  - 3D real (React Three Fiber, un GLB de menos de 2 MB modelado en Blender) en vez de una secuencia de fotogramas pre-renderizados: responde al configurador y tiene respaldo estático.

## Stack
- Next.js 16 (App Router, SSG) · React 19 · TypeScript · Tailwind CSS 4
- GSAP (ScrollTrigger, SplitText, Flip) · Lenis
- three.js · React Three Fiber · drei (GLB con Meshopt, cuantización y texturas WebP)
- i18n nativo (diccionarios en `messages/`) · Playwright · Lighthouse · Vercel

## Funcionalidades
- Telón de entrada en CSS (≤ 1,3 s, una vez por sesión) y entrada del titular con máscaras por palabra.
- Escenas ancladas al scroll: manifiesto, oficio en cuatro tiempos y anatomía 3D del colchón (vista explotada de las capas).
- Visor 3D por modelo con giro, firmeza y vista explotada, con póster mientras carga.
- Configurador de modelo, tamaño, firmeza y dos lados con precio en COP; el estado vive en la URL y el mensaje de WhatsApp sale en el idioma de la página.
- Formulario de cita con validación, menú-cortina, transiciones entre páginas y navbar que cambia de tema sobre secciones oscuras.
- Degradación progresiva:
  - Sin JavaScript: contenido, precios y WhatsApp visibles.
  - Con `prefers-reduced-motion` y sin WebGL2: renders y SVG estáticos.
  - Con ahorro de datos: la experiencia 3D baja de nivel automáticamente.
- SEO: metadatos y OG por página e idioma, `hreflang`, sitemap, robots, manifest e iconos propios.

## Calidad
- **Pruebas:** 204 pruebas E2E con Playwright en Chromium (escritorio, tablet y móvil) y WebKit. Cubren:
  - scroll completo
  - navegación rápida y cambio de idioma a mitad de una animación
  - reduced-motion, sin JS y sin WebGL
  - accesibilidad con axe y SEO
- **Lighthouse móvil:** rendimiento de 84 a 95 y 100 en accesibilidad, buenas prácticas y SEO.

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
