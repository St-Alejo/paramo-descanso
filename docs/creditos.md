# Créditos y licencias de assets

## Imágenes generadas (Higgsfield · GPT Image 2.6)

Generadas para este proyecto con Higgsfield (modelo GPT Image 2.6) a partir de indicaciones propias; ninguna parte de
otra marca. Se recomprimieron a WebP.

| Archivo | Uso |
|---|---|
| `public/img/v2/hero-dormitorio.webp` | Portada; imagen Open Graph |
| `public/img/v2/paramo-dorado.webp` | Origen; pie de página |
| `public/seq/colchon/` (240 fotogramas `l/` 1280×720 y `p/` 540×960, `poster.webp`, `poster-p.webp`) | Película de la portada: el colchón se abre capa por capa hasta el bordado (secuencia generada y extraída a WebP con ffmpeg) |
| `public/img/v2/capas-foto.webp` | Materiales; «Ver por dentro» en el visor |
| `public/img/v2/colchon-recorte.webp` | Colección |
| `public/img/v2/oficio-esquila.webp`, `lana.webp`, `taller-manos.webp`, `oficio-reposo.webp` | Oficio; El taller |
| `public/img/v2/ropa-cama.webp` | Voces |
| `public/img/v2/showroom.webp` | Showroom |

## Modelo 3D

| Archivo | Cómo se hizo |
|---|---|
| `public/modelos/colchon.glb` | Generado con Higgsfield (3D) y pasado a Meshopt con glTF-Transform (`scripts/optimizar-modelos.sh`). En el visor se lleva a proporciones de Queen. |
| `public/img/render-colchon.jpg` | Render del mismo GLB con three.js (póster del visor y respaldo sin WebGL). |

## Propios

| Archivo | Cómo se hizo |
|---|---|
| Emblema, curvas de nivel, mapa, corte del configurador | SVG dibujados en código para este proyecto. |
| `public/img/grano.png` | Ruido generado por código. |

## Tipografías

- [Fraunces](https://fonts.google.com/specimen/Fraunces) y [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), SIL Open Font License 1.1, servidas con `next/font`. Fraunces se sirve recortada (Latin-1, peso 300–420, SOFT fijo en 100) con `scripts/subset-fuentes.mjs`; la licencia va en `app/fuentes/OFL-Fraunces.txt`.

## Marca

Páramo es una marca ficticia creada para el portafolio. Nombres de modelos, precios, dirección y WhatsApp (`+57 300 000 0000`) son de demostración.
