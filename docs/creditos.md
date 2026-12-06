# Créditos y licencias de assets

## Fotografías (Unsplash)

Todas bajo la [Licencia de Unsplash](https://unsplash.com/license): uso comercial y no comercial gratuito, sin atribución obligatoria. Se reencuadraron y recomprimieron.

| Archivo | Uso | Fuente |
|---|---|---|
| `public/img/hero-paramo.jpg` | Portada | https://unsplash.com/photos/L94my7nRJJw |
| `public/img/manifiesto-frailejones.jpg` | Manifiesto | https://unsplash.com/photos/a5M_C7Hav_g |
| `public/img/oficio-esquila.jpg` | Oficio ① Esquila | https://unsplash.com/photos/rU-EcbBbTQE |
| `public/img/oficio-cardado.jpg` | Oficio ② Cardado, El taller | https://unsplash.com/photos/VfbSx6tRb6s |
| `public/img/oficio-reposo.jpg` | Oficio ④ Reposo | https://unsplash.com/photos/eLi-GNPh0MQ |
| `public/img/editorial-frailejon.jpg` | Editorial | https://unsplash.com/photos/bAr1L_FnwE4 |
| `public/img/editorial-cuarto.jpg` | Editorial, Showroom | https://unsplash.com/photos/HHWwqWV6d5k |
| `public/img/editorial-niebla.jpg` | Editorial | https://unsplash.com/photos/QZDxiXnwqeM |

## Propios

| Archivo | Cómo se hizo |
|---|---|
| `public/modelos/colchon.glb`, `colchon-lod.glb` | Modelado por código en Blender 5.2 (`scripts/blender/colchon.py`): geometría y texturas procedurales (numpy). Optimizado con glTF-Transform (Meshopt, cuantización, WebP). |
| `public/img/render-*.jpg`, `oficio-capitone.jpg` | Renders Cycles de la misma escena (`colchon.py -- renders`), convertidos con `scripts/renders-a-jpg.mjs`. |
| `public/img/roseta.svg`, emblema, sello, curvas de nivel, mapa | SVG dibujados en código para este proyecto. |
| `public/img/grano.png` | Ruido generado por código. |

## Tipografías

- [Fraunces](https://fonts.google.com/specimen/Fraunces) y [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), SIL Open Font License 1.1, servidas con `next/font`. Fraunces se sirve recortada (Latin-1, peso 300–420, SOFT fijo en 100) con `scripts/subset-fuentes.mjs`; la licencia va en `app/fuentes/OFL-Fraunces.txt`.

## Marca

Páramo es una marca ficticia creada para el portafolio. Nombres de modelos, precios, dirección y WhatsApp (`+57 300 000 0000`) son de demostración.
