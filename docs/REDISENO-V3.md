# Rediseño v3 – Páramo: secuencias cinematográficas con el scroll

## Por qué
Steven revisó la v2 y sigue viéndola amateur frente a safronhome.com: *"mira las animaciones increíbles que tienen… al hacer scroll van pasando cosas, como los resortes pasan"*.
La diferencia de fondo (está en `research/RESEARCH.md`, §4.5): **Safron dedica el 46 % del scroll de la home a una secuencia de 400 fotogramas prerenderizados** en un `<canvas>` fijo. La cámara viaja del colchón entero a los resortes, al látex, a la vista explotada y al bordado, mientras entran tarjetas de vidrio esmerilado y versos gigantes. Nosotros animamos imágenes fijas; ellos reproducen una película con el scroll.

## Ya generado por la orquestadora
- `public/seq/colchon/l/0001.webp …` (horizontal, 16:9) y `public/seq/colchon/p/0001.webp …` (vertical, 9:16, para móvil): una sola toma continua de 20 s (Kling 4.0 con fotogramas clave). La toma hace este recorrido:
  1. el colchón entero en estudio crema;
  2. las 4 capas se separan en vista explotada;
  3. la cámara entra entre las capas hasta un macro de la lana;
  4. baja al látex perforado;
  5. sube al botón capitoné con el emblema bordado del frailejón.

  El número exacto de fotogramas y su peso están en `public/seq/colchon/manifest.json`.
- `public/seq/colchon/poster.webp`: el primer fotograma, para LCP, sin JS y con reduced-motion.

## Qué construir
1. **Componente `ScrollSequence` reutilizable**, que replique el motor de Safron documentado en RESEARCH §4.5, con código propio:
   - Contenedor de unas 8–10 pantallas de alto con un interior `position: sticky` de 100 vh y un canvas a pantalla completa (ajuste *cover*, DPR `min(devicePixelRatio, 2)`).
   - Un timeline de GSAP con `scrub: 1.05` sobre el contenedor que mapea el progreso al índice de fotograma con `ease: none`, más pausas de lectura: tramos en los que el fotograma se detiene mientras entra una tarjeta, como hace Safron.
   - Solo repinta si cambió el índice. Usa doble búfer o `drawImage` directo de `ImageBitmap`/`HTMLImageElement` ya decodificados.
   - **Carga progresiva**: el póster va en un `<img>` con prioridad. Cuando la sección entra a 1,5 pantallas, se cargan primero 1 de cada 8 fotogramas, luego 1 de cada 4 y luego todos. Mientras falte un fotograma, se pinta el más cercano ya cargado. Usa `manifest.json` para el total y la ruta, y en vertical (< 768 px o retrato) usa `p/`.
   - Reduced-motion o fallo de carga: póster estático y contenido en flujo normal.
2. **Narrativa sobre la secuencia**, como Safron: **3 tarjetas de material** de vidrio esmerilado (`backdrop-filter`), una por capa (lana boyacense, fibra de coco, látex natural), sincronizadas con el fotograma en que se ve esa capa, y **3 versos gigantes** en serif que entran por palabras al final, sobre el macro del bordado.
3. **Las demás coreografías de Safron que aún faltan** (RESEARCH §4.2–4.6; replica el movimiento, no el código):
   - Imagen que **crece hasta ocupar la pantalla** (Flip + pin) después del texto de presentación.
   - **Proceso en etapas** fijado en pantalla: fondos que se revelan con una máscara que barre de abajo arriba, índice lateral cuya línea se transforma en onda y texto que cambia por etapas.
   - Transición de cierre: una forma (la roseta o el frailejón) que **escala ×15 y rota 35°** hasta "comerse" la pantalla y revelar la galería o el showroom.
   - Reveals de texto con `blur(20px) → 0`, curva `cubic-bezier(0.6, 0.08, 0.02, 0.99)` y Lenis lento (factor ≈ 0,6).
   - Las fotos de `public/img/v2/` se reutilizan en estas secciones.
4. Mantén lo que funciona de la v2 y quita lo que compita con la secuencia (por ejemplo, la animación de capas recortadas si queda redundante).

## Reglas
- No uses Seedance. Si hace falta otra secuencia, **pídela a la orquestadora** (genera video con Kling por créditos); no generes video tú.
- Rendimiento: el póster tiene prioridad y los fotogramas no bloquean el LCP. Lighthouse móvil ≥ 80 / 90 / 90 / 90. E2E: la secuencia avanza al hacer scroll (índice > 0), no hay errores de consola, reduced-motion muestra el póster y el sitio funciona sin WebGL.
- Al terminar, graba **un GIF o video corto del scroll** de la home (Playwright o Claude in Chrome) a 1440 px, guárdalo en `research/capturas/v3/` y compáralo con Safron.
- Conventional Commits en español, sin atribución a Claude; push a main (Vercel despliega).
