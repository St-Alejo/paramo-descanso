import { expect, test, type Page } from "@playwright/test";
import sharp from "sharp";
import { sinTelon, vigilarConsola } from "./utils";

async function irA(page: Page, y: number, espera = 1200) {
  await page.evaluate((y) => {
    const w = window as unknown as { __lenis?: { scrollTo(y: number, o: object): void } };
    if (w.__lenis) w.__lenis.scrollTo(y, { immediate: true, force: true });
    else scrollTo(0, y);
  }, Math.round(y));
  await page.waitForTimeout(espera);
}

async function recorrido(page: Page) {
  return page.locator("[data-anatomia-recorrido]").evaluate((el) => ({
    top: el.getBoundingClientRect().top + scrollY,
    alto: (el as HTMLElement).offsetHeight,
  }));
}

/** Desviación típica de luminancia: una escena vacía o negra da casi 0. */
async function variacion(buf: Buffer) {
  const { channels } = await sharp(buf).greyscale().stats();
  return channels[0].stdev;
}

test.beforeEach(async ({ page }) => sinTelon(page));

test("el 3D se descarga al acercarse, no antes", async ({ page }) => {
  const glb: string[] = [];
  const scripts: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/modelos/colchon")) glb.push(r.url());
    if (r.resourceType() === "script") scripts.push(r.url());
  });
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
  await page.waitForTimeout(800);
  await expect(page.getByTestId("anatomia")).toHaveAttribute("data-modo", "3d");
  expect(glb).toHaveLength(0);
  expect(await page.locator("[data-testid='anatomia-lienzo'] canvas").count()).toBe(0);
  const antes = scripts.length;
  const { top } = await recorrido(page);
  await irA(page, top - 200, 300);
  await expect(page.getByTestId("anatomia")).toHaveAttribute("data-listo", "true", { timeout: 20_000 });
  expect(glb.length).toBeGreaterThan(0);
  expect(scripts.length).toBeGreaterThan(antes);
});

test("el progreso sube y baja de forma monótona; tarjetas en orden, nunca dos a la vez, y luego los versos", async ({ page }) => {
  const errores = vigilarConsola(page);
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
  const { top, alto } = await recorrido(page);
  const vh = page.viewportSize()!.height;
  await irA(page, top);
  await expect(page.getByTestId("anatomia")).toHaveAttribute("data-listo", "true", { timeout: 20_000 });
  const leer = () =>
    page.evaluate(() => ({
      p: Number(document.querySelector<HTMLElement>("[data-testid='anatomia']")!.dataset.progreso),
      t: [...document.querySelectorAll<HTMLElement>("[data-tarjeta][data-activa='true']")].map((e) => e.dataset.tarjeta),
      v: [...document.querySelectorAll<HTMLElement>("[data-verso][data-activa='true']")].map((e) => e.dataset.verso),
    }));
  const pasos = Array.from({ length: 21 }, (_, i) => i / 20);
  let previo = -1;
  const tarjetas: string[] = [];
  const versos: string[] = [];
  for (const f of pasos) {
    await irA(page, top + (alto - vh) * f, 150);
    const e = await leer();
    expect(e.p).toBeGreaterThanOrEqual(previo);
    previo = e.p;
    expect(e.t.length).toBeLessThanOrEqual(1);
    expect(e.v.length).toBeLessThanOrEqual(1);
    if (e.t[0] && tarjetas.at(-1) !== e.t[0]) tarjetas.push(e.t[0]);
    if (e.v[0] && versos.at(-1) !== e.v[0]) versos.push(e.v[0]);
    if (e.v.length) expect(e.t).toHaveLength(0);
  }
  expect(previo).toBeCloseTo(1, 2);
  expect(tarjetas).toEqual(["1", "2", "3", "4"]);
  expect(versos).toEqual(["1", "2", "3"]);
  for (const f of [...pasos].reverse()) {
    await irA(page, top + (alto - vh) * f, 120);
    const e = await leer();
    expect(e.p).toBeLessThanOrEqual(previo);
    previo = e.p;
  }
  expect(previo).toBeCloseTo(0, 2);
  expect(errores).toEqual([]);
});

test("la escena no queda vacía ni negra a 0, 0.5 y 1", async ({ page }) => {
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
  const { top, alto } = await recorrido(page);
  const vh = page.viewportSize()!.height;
  await irA(page, top);
  await expect(page.getByTestId("anatomia")).toHaveAttribute("data-listo", "true", { timeout: 20_000 });
  for (const f of [0, 0.5, 1]) {
    await irA(page, top + (alto - vh) * f, 2200);
    const shot = await page.getByTestId("anatomia-lienzo").screenshot();
    expect(await variacion(shot), `escena plana en ${f}`).toBeGreaterThan(12);
  }
});

test("visor de producto: arrastrar rota y «Ver por dentro» alterna la vista explotada", async ({ page }) => {
  await page.goto("/es/colchones/chingaza");
  const visor = page.getByTestId("visor");
  await visor.scrollIntoViewIfNeeded();
  // three se monta tras la primera interacción con la página (aquí, mover el puntero).
  await visor.hover();
  await expect(visor).toHaveAttribute("data-listo", "true", { timeout: 20_000 });
  const caja = (await visor.boundingBox())!;
  const cx = caja.x + caja.width / 2;
  const cy = caja.y + caja.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 200, cy, { steps: 10 });
  await page.mouse.up();
  await expect.poll(() => visor.getAttribute("data-rotacion")).not.toBeNull();
  const boton = page.getByTestId("ver-por-dentro");
  await boton.click();
  await expect(visor).toHaveAttribute("data-explotado", "true");
  await expect(boton).toHaveAttribute("aria-pressed", "true");
  await boton.click();
  await expect(visor).toHaveAttribute("data-explotado", "false");
  // La firmeza del configurador llega al 3D.
  await page.getByRole("radio", { name: "Firme" }).first().check();
  await expect(visor).toHaveAttribute("data-firmeza", "firme");
});

test("los GLB servidos pesan menos de 2 MB", async ({ request }) => {
  for (const ruta of ["/modelos/colchon.glb", "/modelos/colchon-lod.glb"]) {
    const r = await request.get(ruta);
    expect(r.ok()).toBe(true);
    expect((await r.body()).length).toBeLessThan(2 * 1024 * 1024);
  }
});
