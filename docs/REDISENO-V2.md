# Rediseño v2 – Páramo (dirección de arte fotográfica)

## Por qué
Steven comparó el sitio publicado con safronhome.com y lo ve "horrible". Diagnóstico de la orquestadora (capturas a 1440 px, 2026-12-06):

1. **El hero no vende nada**: es un paisaje gris y apagado (cerca y niebla) sin el producto. Safron abre con un dormitorio de lujo cálido y el colchón como protagonista, con tipografía serif y caligráfica sobre la foto.
2. **Paleta fría y lavada**: grises y verdes apagados donde la marca promete calidez (lana, látex, oficio).
3. **Huecos enormes vacíos**: varias secciones fijadas (pinned) o 3D salen como bloques casi negros de 2 000 a 2 700 px sin contenido en una captura de página completa o con scroll rápido. También hay una imagen que es un degradado azul de relleno.
4. **El colchón 3D procedural** no transmite la calidad de un producto artesanal.

## Dirección nueva
- **Lujo cálido y silencioso**: crema, arena, oliva, ocre y marrón profundo. Fotos con luz dorada. Conserva la serif con acento en cursiva del titular actual, que funciona, a mayor escala sobre la foto.
- **Hero**: `hero-dormitorio.webp` a sangre completa (dormitorio con colchón artesanal y ventana al páramo dorado), con un velo cálido sutil para que el titular sea legible.
- **Firma de la página**: sección fijada en la que el colchón **se desarma en sus 4 capas** con el scroll y cada capa recibe su etiqueta (funda capitoné, fibra de coco, lana boyacense, látex natural), y luego se vuelve a armar. Las 4 capas ya están recortadas y **alineadas en el mismo lienzo**: basta apilarlas en un contenedor con la misma relación de aspecto y animar `y` con GSAP.
- **Configurador 3D**: prueba el nuevo `public/modelos/colchon-hf.glb` (image-to-3D de Higgsfield a partir de la foto del producto; Draco y textura WebP, 660 KB) frente al `colchon.glb` actual. Quédate con el que se vea más real (captura ambos), ajusta escala e iluminación (environment cálido y sombra de contacto). Borra el que no uses.
- Usa las skills `design-taste-frontend` e `impeccable` (crítica y pulido al final).

## Recursos ya generados (Higgsfield, GPT Image 2.6) en `public/img/v2/`
| Archivo | Uso sugerido |
|---|---|
| `hero-dormitorio.webp` (2560) | Hero |
| `capa-1-funda / capa-2-coco / capa-3-lana / capa-4-latex.webp` | Capas con transparencia, alineadas (2000 × 1131), para la secuencia explotada |
| `capas-foto.webp` | Vista explotada completa sobre crema (fallback / reduced-motion) |
| `colchon-recorte.webp`, `colchon-foto.webp` | Producto aislado (colección, tarjetas, fallback sin WebGL) |
| `paramo-dorado.webp` (21:9) | Manifiesto / origen: páramo con frailejones al atardecer (sustituye la niebla gris) |
| `taller-manos.webp`, `lana.webp` | Oficio: manos capitoneando y textura de lana boyacense |
| `showroom.webp` | Showroom en una casa bogotana de ladrillo (cita privada) |
| `ropa-cama.webp` | Ropa de cama y ruana (colección textil) |

Sustituye el degradado azul de relleno y las imágenes grises antiguas. Si falta algo, genera más con Higgsfield (`gpt_image_2_6`, `quality: high`, `resolution: 2k`, unos 2 créditos) con el mismo estilo cálido. Tope: unas 15 imágenes. **Nunca uses Seedance ni ningún modelo de video de Higgsfield.** Para el movimiento usa GSAP/R3F.

## Criterios de aceptación
- Hero a 1440, 768 y 390 px: dormitorio cálido con el producto visible y el titular legible (contraste AA sobre la foto).
- Ninguna sección con un hueco vacío mayor que una pantalla al hacer scroll normal ni en una captura de página completa (el estado inicial sin JS debe verse bien).
- Secuencia de capas: fluida a 60 fps en escritorio; en móvil versión más corta; con reduced-motion, imagen estática `capas-foto.webp` y lista de capas.
- Lighthouse móvil: Performance ≥ 80; Accesibilidad, SEO y Buenas prácticas ≥ 90. E2E de Playwright en verde.
- Borra los assets que ya no se usen.
- Capturas antes/después a 1440 y 390 en `research/capturas/v2/` (ignorado por git) y comparación honesta con safronhome.com en el resumen final.
- Commits en Conventional Commits en español, sin atribución a Claude; `git push` (Vercel despliega desde main); verificación en la URL en vivo.
