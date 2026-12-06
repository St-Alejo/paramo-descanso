"""
Colchón Páramo por capas: geometría y texturas generadas por código.

Uso (Blender 5.x en segundo plano, desde la raíz del proyecto):
  blender -b --factory-startup -P scripts/blender/colchon.py -- glb      → public/modelos/colchon-raw.glb (+ -lod)
  blender -b --factory-startup -P scripts/blender/colchon.py -- renders  → assets/renders/*.png

Capas (de abajo arriba), origen en el centro de cada una para explotar en Y:
  base (pino: marco + 12 listones), yute, latex, lana, funda (capitoné con 24 botones).
Medidas Queen 160 × 190 cm. Unidades: metros.
"""

import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Vector

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ["glb"]
MODO = ARGS[0]

W, D = 1.60, 1.90
MODELOS = {  # latex (m), lana (m)
    "oceta": (0.14, 0.030),
    "chingaza": (0.16, 0.040),
    "sumapaz": (0.18, 0.070),
}

COL = {
    "niebla": (0.886, 0.863, 0.800),
    "lana": (0.84, 0.77, 0.63),
    "latex": (0.93, 0.86, 0.62),
    "yute": (0.55, 0.42, 0.25),
    "pino": (0.74, 0.61, 0.45),
    "funda": (0.93, 0.91, 0.86),
    "boton": (0.24, 0.30, 0.23),
}


# ------------------------------------------------------------------ utilidades
def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def srgb_a_lineal(c):
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)


def ruido_periodico(n, escala, semilla, octavas=4):
    """Ruido fractal que repite sin costuras (espectro aleatorio + FFT inversa)."""
    rng = np.random.default_rng(semilla)
    total = np.zeros((n, n))
    amp = 1.0
    for o in range(octavas):
        f = escala * (2 ** o)
        espectro = np.zeros((n, n), complex)
        k = int(max(2, f))
        espectro[:k, :k] = rng.normal(size=(k, k)) + 1j * rng.normal(size=(k, k))
        capa = np.real(np.fft.ifft2(espectro))
        capa = (capa - capa.min()) / (np.ptp(capa) + 1e-9)
        total += capa * amp
        amp *= 0.5
    return (total - total.min()) / (np.ptp(total) + 1e-9)


def normal_desde_altura(h, fuerza):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * fuerza
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * fuerza
    nz = np.ones_like(h)
    largo = np.sqrt(dx * dx + dy * dy + nz * nz)
    return np.dstack([(-dx / largo) * 0.5 + 0.5, (-dy / largo) * 0.5 + 0.5, (nz / largo) * 0.5 + 0.5])


def imagen(nombre, rgb, no_color=False):
    n = rgb.shape[0]
    img = bpy.data.images.new(nombre, n, n, alpha=False)
    pix = np.ones((n, n, 4), np.float32)
    pix[..., :3] = rgb
    if not no_color:
        # Los valores se calculan en lineal; el archivo se guarda en sRGB.
        lin = pix[..., :3]
        pix[..., :3] = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * np.power(lin, 1 / 2.4) - 0.055)
    img.pixels.foreach_set(pix.ravel())
    # Guardar en disco: empaquetar una imagen generada conserva el búfer por defecto, no estos píxeles.
    carpeta = os.path.join(RAIZ, "assets", "modelos", "tex")
    os.makedirs(carpeta, exist_ok=True)
    ruta = os.path.join(carpeta, f"{nombre}-{n}.png")
    img.filepath_raw = ruta
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)
    img = bpy.data.images.load(ruta, check_existing=True)
    if no_color:
        img.colorspace_settings.name = "Non-Color"
    return img


def texturas(n=512):
    t = {}
    yy, xx = np.mgrid[0:n, 0:n] / n
    # Látex: perforaciones en retícula desplazada (10 × 10 por mosaico de 25 cm).
    celdas = 10
    gx = (xx * celdas) % 1.0
    gy = (yy * celdas) % 1.0
    fila = np.floor(yy * celdas) % 2
    gx = (gx + fila * 0.5) % 1.0
    d = np.sqrt((gx - 0.5) ** 2 + (gy - 0.5) ** 2)
    hueco = np.clip((0.16 - d) / 0.03, 0, 1)
    poros = ruido_periodico(n, 24, 3, 2)
    alt = 1 - hueco * 0.9 - poros * 0.08
    t["latex_n"] = imagen("latex_normal", normal_desde_altura(alt, 6), True)
    base = np.array(srgb_a_lineal(COL["latex"]))
    sombra = (1 - hueco * 0.45)[..., None] * (0.96 + poros[..., None] * 0.04)
    t["latex_c"] = imagen("latex_color", base * sombra)
    # Lana: vellón irregular.
    r = ruido_periodico(n, 6, 7, 5)
    fibras = ruido_periodico(n, 40, 11, 2)
    t["lana_n"] = imagen("lana_normal", normal_desde_altura(r * 0.7 + fibras * 0.3, 9), True)
    base = np.array(srgb_a_lineal(COL["lana"]))
    t["lana_c"] = imagen("lana_color", base * (0.88 + 0.12 * r)[..., None])
    # Yute: tejido de tafetán.
    k = 24
    u = np.sin(xx * k * 2 * math.pi)
    v = np.sin(yy * k * 2 * math.pi)
    tej = np.where(u * v > 0, np.abs(u), np.abs(v)) + ruido_periodico(n, 30, 5, 2) * 0.3
    t["yute_n"] = imagen("yute_normal", normal_desde_altura(tej, 4), True)
    base = np.array(srgb_a_lineal(COL["yute"]))
    t["yute_c"] = imagen("yute_color", base * (0.8 + 0.2 * tej / tej.max())[..., None])
    # Algodón de la funda: sarga fina.
    sarga = np.sin((xx * 80 + yy * 80) * 2 * math.pi) * 0.5 + 0.5
    t["funda_n"] = imagen("funda_normal", normal_desde_altura(sarga + ruido_periodico(n, 50, 9, 1) * 0.4, 1.5), True)
    # Pino: vetas.
    vetas = np.sin((yy * 9 + ruido_periodico(n, 3, 21, 3) * 1.4) * 2 * math.pi) * 0.5 + 0.5
    base = np.array(srgb_a_lineal(COL["pino"]))
    t["pino_c"] = imagen("pino_color", base * (0.82 + 0.18 * vetas)[..., None])
    t["pino_n"] = imagen("pino_normal", normal_desde_altura(vetas, 1.2), True)
    return t


def material(nombre, color, rugosidad, tex_color=None, tex_normal=None, fuerza=1.0, brillo=0.0):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    m.use_backface_culling = True
    nodos = m.node_tree.nodes
    bsdf = next(n for n in nodos if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (*srgb_a_lineal(color), 1)
    bsdf.inputs["Roughness"].default_value = rugosidad
    if "Sheen Weight" in bsdf.inputs and brillo:
        bsdf.inputs["Sheen Weight"].default_value = brillo
    enl = m.node_tree.links
    if tex_color:
        tc = nodos.new("ShaderNodeTexImage")
        tc.image = tex_color
        enl.new(tc.outputs["Color"], bsdf.inputs["Base Color"])
    if tex_normal:
        tn = nodos.new("ShaderNodeTexImage")
        tn.image = tex_normal
        nm = nodos.new("ShaderNodeNormalMap")
        nm.inputs["Strength"].default_value = fuerza
        enl.new(tn.outputs["Color"], nm.inputs["Color"])
        enl.new(nm.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def uv_caja(bm, escala):
    """Proyección cúbica por cara: u, v en metros × escala (los mosaicos repiten)."""
    capa = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        eje = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops:
            co = l.vert.co
            if eje == 2:
                uv = (co.x, co.y)
            elif eje == 1:
                uv = (co.x, co.z)
            else:
                uv = (co.y, co.z)
            l[capa].uv = (uv[0] * escala, uv[1] * escala)


def objeto(nombre, bm, mats):
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(nombre, me)
    bpy.context.scene.collection.objects.link(ob)
    for m in mats:
        me.materials.append(m)
    for p in me.polygons:
        p.use_smooth = True
    return ob


def losa_acolchada(w, d, h, nx, ny, altura_sup, bulto=0.0):
    """Rejilla superior desplazada + paredes con un anillo medio abombado + fondo plano."""
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=nx, y_segments=ny, size=0.5)
    for v in bm.verts:
        v.co.x *= w
        v.co.y *= d
        v.co.z = h / 2 + altura_sup(v.co.x, v.co.y)
    borde = [e for e in bm.edges if e.is_boundary]
    r = bmesh.ops.extrude_edge_only(bm, edges=borde)
    medio = [e for e in r["geom"] if isinstance(e, bmesh.types.BMVert)]
    for v in medio:
        v.co.z = 0.0
        v.co.x *= 1 + bulto / w
        v.co.y *= 1 + bulto / d
    borde2 = [e for e in r["geom"] if isinstance(e, bmesh.types.BMEdge) and e.is_boundary]
    r2 = bmesh.ops.extrude_edge_only(bm, edges=borde2)
    bajos = [e for e in r2["geom"] if isinstance(e, bmesh.types.BMVert)]
    for v in bajos:
        v.co.z = -h / 2
        v.co.x /= 1 + bulto / w
        v.co.y /= 1 + bulto / d
    bordes_fondo = [e for e in r2["geom"] if isinstance(e, bmesh.types.BMEdge) and e.is_boundary]
    bmesh.ops.edgeloop_fill(bm, edges=bordes_fondo)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def caja(w, d, h, bisel=0.0, segs=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= w
        v.co.y *= d
        v.co.z *= h
    if bisel:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bisel, segments=segs, affect="EDGES", profile=0.5)
    return bm


def suavizado(x, a, b):
    t = min(1.0, max(0.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


# ------------------------------------------------------------------ capas
BOTONES = [((i + 0.5) / 4 * W - W / 2, (j + 0.5) / 6 * D - D / 2) for i in range(4) for j in range(6)]


def capa_funda(t, lod):
    h = 0.05
    nx, ny = (64, 76) if not lod else (24, 28)

    def sup(x, y):
        borde = min(W / 2 - abs(x), D / 2 - abs(y))
        caida = suavizado(borde, 0.0, 0.07)
        d2 = min((x - bx) ** 2 + (y - by) ** 2 for bx, by in BOTONES)
        hoyo = math.exp(-d2 / 0.006)
        # Pliegues: el relleno se tensa en línea recta entre botones vecinos.
        return (0.022 * caida - 0.03 * hoyo * caida) - 0.012

    bm = losa_acolchada(W, D, h, nx, ny, sup, bulto=0.012)
    uv_caja(bm, 3.0)
    mats = [material("funda", COL["funda"], 0.85, None, None if lod else t["funda_n"], 0.4, 0.6),
            material("boton", COL["boton"], 0.6)]
    if not lod:
        for bx, by in BOTONES:
            z = h / 2 + sup(bx, by) + 0.002
            r = bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=0.014, radius2=0.012, depth=0.006)
            for v in r["verts"]:
                v.co += Vector((bx, by, z))
            for f in {f for v in r["verts"] for f in v.link_faces}:
                f.material_index = 1
    return objeto("funda", bm, mats)


def capa_lana(t, lod, grosor):
    r = ruido_periodico(64, 4, 13, 3)

    def sup(x, y):
        borde = min(W / 2 - abs(x), D / 2 - abs(y))
        i = int((x / W + 0.5) * 63) % 64
        j = int((y / D + 0.5) * 63) % 64
        return (r[j, i] - 0.5) * 0.008 + 0.004 * suavizado(borde, 0, 0.05) - 0.004

    nx, ny = (40, 48) if not lod else (16, 18)
    bm = losa_acolchada(W, D, grosor, nx, ny, sup, bulto=0.01)
    uv_caja(bm, 2.0)
    return objeto("lana", bm, [material("lana", COL["lana"], 0.95, None if lod else t["lana_c"], None if lod else t["lana_n"], 1.0, 1.0)])


def capa_latex(t, lod, grosor):
    bm = caja(W, D, grosor, 0.0 if lod else 0.012, 3)
    uv_caja(bm, 4.0)
    return objeto("latex", bm, [material("latex", COL["latex"], 0.7, t["latex_c"], None if lod else t["latex_n"], 0.8)])


def capa_yute(t, lod):
    bm = caja(W - 0.01, D - 0.01, 0.006)
    uv_caja(bm, 3.0)
    return objeto("yute", bm, [material("yute", COL["yute"], 0.9, t["yute_c"], None if lod else t["yute_n"], 0.8)])


def capa_base(t, lod):
    alto = 0.08
    bm = bmesh.new()
    piezas = [
        (W, 0.06, alto, 0, D / 2 - 0.03), (W, 0.06, alto, 0, -D / 2 + 0.03),
        (0.06, D - 0.12, alto, W / 2 - 0.03, 0), (0.06, D - 0.12, alto, -W / 2 + 0.03, 0),
    ]
    for k in range(12):
        y = -D / 2 + 0.12 + k * (D - 0.24) / 11
        piezas.append((W - 0.12, 0.07, 0.018, 0, y))
    for w, d, h, x, y in piezas:
        sub = caja(w, d, h)
        zc = alto / 2 - h / 2 if h < alto else 0
        for v in sub.verts:
            v.co += Vector((x, y, zc))
        me = bpy.data.meshes.new("tmp")
        sub.to_mesh(me)
        sub.free()
        bm.from_mesh(me)
        bpy.data.meshes.remove(me)
    uv_caja(bm, 1.5)
    return objeto("base", bm, [material("pino", COL["pino"], 0.6, t["pino_c"], None if lod else t["pino_n"], 0.5)])


def construir(modelo="chingaza", lod=False, separacion=0.0):
    t = texturas(256 if lod else 512)
    latex, lana = MODELOS[modelo]
    capas = [
        ("base", capa_base(t, lod), 0.08),
        ("yute", capa_yute(t, lod), 0.006),
        ("latex", capa_latex(t, lod, latex), latex),
        ("lana", capa_lana(t, lod, lana), lana),
        ("funda", capa_funda(t, lod), 0.05),
    ]
    z = 0.0
    for i, (_, ob, h) in enumerate(capas):
        ob.location.z = z + h / 2 + i * separacion
        z += h
    return [ob for _, ob, _ in capas]


def tris():
    total = 0
    for ob in bpy.context.scene.objects:
        if ob.type == "MESH":
            total += sum(len(p.vertices) - 2 for p in ob.data.polygons)
    return total


# ------------------------------------------------------------------ export
def exportar(ruta):
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=ruta,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_image_format="AUTO",
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_extras=False,
    )


# ------------------------------------------------------------------ renders
def escena_render(ancho, alto, muestras=96):
    esc = bpy.context.scene
    esc.render.engine = "CYCLES"
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for tipo in ("OPTIX", "CUDA"):
            try:
                prefs.compute_device_type = tipo
                prefs.get_devices()
                if any(d.type == tipo for d in prefs.devices):
                    for d in prefs.devices:
                        d.use = d.type == tipo
                    esc.cycles.device = "GPU"
                    break
            except TypeError:
                continue
    except KeyError:
        pass
    esc.cycles.samples = muestras
    esc.cycles.use_denoising = True
    esc.render.resolution_x = ancho
    esc.render.resolution_y = alto
    esc.render.resolution_percentage = 100
    esc.render.image_settings.file_format = "PNG"
    esc.view_settings.view_transform = "AgX"
    esc.view_settings.look = "AgX - Medium Low Contrast" if "AgX - Medium Low Contrast" in [
        i.identifier for i in bpy.types.ColorManagedViewSettings.bl_rna.properties["look"].enum_items] else "None"
    mundo = bpy.data.worlds.new("mundo")
    mundo.use_nodes = True
    fondo = next(n for n in mundo.node_tree.nodes if n.type == "BACKGROUND")
    fondo.inputs["Color"].default_value = (*srgb_a_lineal(COL["niebla"]), 1)
    fondo.inputs["Strength"].default_value = 0.55
    esc.world = mundo
    return esc


def piso(color=COL["niebla"], tam=30):
    bpy.ops.mesh.primitive_plane_add(size=tam)
    p = bpy.context.active_object
    p.name = "piso"
    p.data.materials.append(material("piso", color, 0.95))
    return p


def luz_area(nombre, loc, energia, tam, mirar=(0, 0, 0.15), color=(1.0, 0.97, 0.92)):
    li = bpy.data.lights.new(nombre, "AREA")
    li.energy = energia
    li.size = tam
    li.color = color
    ob = bpy.data.objects.new(nombre, li)
    bpy.context.scene.collection.objects.link(ob)
    ob.location = loc
    dirv = Vector(mirar) - Vector(loc)
    ob.rotation_euler = dirv.to_track_quat("-Z", "Y").to_euler()
    return ob


def camara(loc, mirar, lente=50):
    cam = bpy.data.cameras.new("cam")
    cam.lens = lente
    ob = bpy.data.objects.new("cam", cam)
    bpy.context.scene.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (Vector(mirar) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = ob
    return ob


def render(ruta):
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    bpy.context.scene.render.filepath = ruta
    bpy.ops.render.render(write_still=True)
    print("render", ruta)


def renders(cuales):
    sal = os.path.join(RAIZ, "assets", "renders")
    if "modelos" in cuales:
        for slug in MODELOS:
            limpiar()
            escena_render(1600, 1200)
            construir(slug)
            piso()
            luz_area("clave", (-2.6, -2.2, 3.0), 650, 2.5)
            luz_area("relleno", (3.0, -1.0, 1.6), 160, 3.0)
            luz_area("contra", (1.5, 3.0, 2.5), 260, 2.0)
            camara((3.1, -3.4, 1.9), (0, 0.05, 0.12), 55)
            render(os.path.join(sal, f"render-{slug}.png"))
    if "explotado" in cuales:
        limpiar()
        escena_render(1600, 1200)
        construir("chingaza", separacion=0.16)
        piso()
        luz_area("clave", (-2.6, -2.2, 3.4), 750, 2.5, (0, 0, 0.5))
        luz_area("relleno", (3.0, -1.0, 1.8), 180, 3.0, (0, 0, 0.5))
        luz_area("contra", (1.5, 3.0, 2.8), 300, 2.0, (0, 0, 0.5))
        camara((3.2, -3.6, 2.3), (0, 0.05, 0.45), 50)
        render(os.path.join(sal, "render-explotado.png"))
    if "capitone" in cuales:
        limpiar()
        escena_render(1800, 1200, 128)
        construir("chingaza")
        piso()
        # Luz rasante para marcar el acolchado.
        luz_area("rasante", (-2.5, 0.4, 0.75), 420, 1.2, (0, 0.2, 0.33))
        luz_area("relleno", (2.0, -1.0, 2.5), 70, 3.0, (0, 0.2, 0.33))
        camara((0.35, -0.55, 1.15), (0.1, 0.12, 0.33), 45)
        render(os.path.join(sal, "oficio-capitone.png"))


# ------------------------------------------------------------------ principal
if MODO == "glb":
    limpiar()
    construir("chingaza")
    print("tris alto:", tris())
    exportar(os.path.join(RAIZ, "assets", "modelos", "colchon-raw.glb"))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(RAIZ, "assets", "modelos", "colchon.blend"), compress=True)
    limpiar()
    construir("chingaza", lod=True)
    print("tris lod:", tris())
    exportar(os.path.join(RAIZ, "assets", "modelos", "colchon-lod-raw.glb"))
elif MODO == "renders":
    renders(ARGS[1:] or ["modelos", "explotado", "capitone"])
