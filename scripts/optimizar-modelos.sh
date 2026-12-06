#!/usr/bin/env sh
# Genera public/modelos/colchon.glb desde el modelo de Higgsfield (Draco + textura WebP 2048):
# pasa la malla a Meshopt para no depender del decodificador Draco en el navegador.
# El original (assets/modelos/colchon-hf.glb) no se versiona.
set -e
cd "$(dirname "$0")/.."
npx -y @gltf-transform/cli@4 meshopt assets/modelos/colchon-hf.glb public/modelos/colchon.glb
