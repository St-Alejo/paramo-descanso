/**
 * Datos del modelo 3D sin dependencias de three: se pueden importar desde componentes
 * del bundle inicial sin arrastrar el chunk 3D.
 */
export const URL_MODELO = { alto: "/modelos/colchon.glb", medio: "/modelos/colchon.glb" } as const;

const cache = new Map<string, Promise<string>>();

/**
 * Descarga el GLB una vez y devuelve una URL blob. Así un fallo de red se maneja aquí
 * (rechazo controlado → respaldo estático) en vez de escapar desde el cargador de la escena.
 */
export function cargarModelo(url: string): Promise<string> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url).then(async (r) => {
      if (!r.ok) throw new Error(`GLB ${r.status}`);
      return URL.createObjectURL(await r.blob());
    });
    p.catch(() => cache.delete(url));
    cache.set(url, p);
  }
  return p;
}
