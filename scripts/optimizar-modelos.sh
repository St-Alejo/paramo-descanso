#!/usr/bin/env sh
# Genera public/modelos/*.glb desde assets/modelos/*-raw.glb (Meshopt + cuantización + WebP).
set -e
cd "$(dirname "$0")/.."
OPC="--compress meshopt --texture-compress webp --simplify false --flatten false --join false --instance false"
npx gltf-transform optimize assets/modelos/colchon-raw.glb public/modelos/colchon.glb $OPC --texture-size 512
npx gltf-transform optimize assets/modelos/colchon-lod-raw.glb public/modelos/colchon-lod.glb $OPC --texture-size 256
