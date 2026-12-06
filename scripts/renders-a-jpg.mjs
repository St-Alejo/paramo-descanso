// Convierte los renders PNG de Blender (assets/renders) a JPG optimizado en public/img.
import sharp from "sharp";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const origen = "assets/renders";
for (const f of readdirSync(origen).filter((f) => f.endsWith(".png"))) {
  const destino = join("public/img", f.replace(/\.png$/, ".jpg"));
  const info = await sharp(join(origen, f))
    .resize({ width: 1600, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true, chromaSubsampling: "4:2:0" })
    .toFile(destino);
  console.log(destino, `${Math.round(info.size / 1024)} KB`);
}
