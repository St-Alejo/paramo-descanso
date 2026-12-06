import { expect, test, type Page } from "@playwright/test";
import { sinTelon } from "./utils";

/** Salto inmediato con Lenis y espera a que los scrubs se asienten. */
async function irA(page: Page, y: number, espera = 1400) {
  await page.evaluate((y) => {
    const w = window as unknown as { __lenis?: { scrollTo(y: number, o: object): void } };
    if (w.__lenis) w.__lenis.scrollTo(y, { immediate: true, force: true });
    else scrollTo(0, y);
  }, Math.round(y));
  await page.waitForTimeout(espera);
}

/** Lleva el scroll a una fracción del recorrido fijado de una sección. */
async function irAFraccion(page: Page, sel: string, f: number, espera = 1400) {
  const y = await page.locator(sel).evaluate((el, f) => el.getBoundingClientRect().top + scrollY + ((el as HTMLElement).offsetHeight - innerHeight) * f, f);
  await irA(page, y, espera);
}

test.beforeEach(async ({ page }) => {
  await sinTelon(page);
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
});

test("película: la toma avanza con el scroll, fijada, con tarjetas y versos sincronizados", async ({ page }) => {
  const seccion = page.getByTestId("pelicula");
  await expect(seccion).toHaveAttribute("data-modo", "pelicula");
  const sel = "[data-pelicula-recorrido]";
  await irAFraccion(page, sel, 0.01);
  // Los fotogramas cargan al acercarse; el primero sustituye al póster.
  await expect.poll(() => seccion.getAttribute("data-fotograma"), { timeout: 15000 }).not.toBeNull();
  await expect(page.getByTestId("pelicula-poster")).toBeHidden();
  let previo = -1;
  const tarjetasVistas = new Set<string>();
  for (let k = 1; k <= 12; k++) {
    await irAFraccion(page, sel, k / 12 - 0.01, 700);
    const top = await page.locator("[data-pelicula-escena]").evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(top)).toBeLessThan(2);
    const f = Number(await seccion.getAttribute("data-fotograma"));
    expect(f).toBeGreaterThanOrEqual(previo);
    previo = f;
    for (const t of await page.locator("[data-tarjeta]").all())
      if (Number(await t.evaluate((el) => getComputedStyle(el).opacity)) > 0.9) tarjetasVistas.add((await t.getAttribute("data-tarjeta"))!);
  }
  expect(previo).toBeGreaterThan(0);
  expect([...tarjetasVistas].sort()).toEqual(["0", "1", "2"]);
  // Al final, el último verso está entero sobre la toma.
  const ultimo = page.locator("[data-verso='2']");
  await expect.poll(() => ultimo.locator(".palabra").evaluateAll((ps) => ps.every((p) => Number(getComputedStyle(p).opacity) > 0.9))).toBe(true);
});

test("origen: en pantallas anchas la foto crece hasta ocupar la pantalla", async ({ page }) => {
  const vp = page.viewportSize()!;
  test.skip(vp.width < 1024, "en vertical la foto ya va a todo lo ancho");
  await expect(page.getByTestId("origen")).toHaveAttribute("data-modo", "crece");
  const foto = page.locator("[data-origen-foto]");
  await irAFraccion(page, "[data-origen-recorrido]", 0);
  const antes = await foto.boundingBox();
  expect(antes!.width).toBeLessThan(vp.width * 0.5);
  await irAFraccion(page, "[data-origen-recorrido]", 0.98, 1800);
  const despues = await foto.boundingBox();
  expect(despues!.width).toBeGreaterThan(vp.width - 4);
  expect(despues!.height).toBeGreaterThan(vp.height - 4);
});

test("oficio: etapas fijadas, el fondo se revela de abajo arriba y la marca activa se vuelve onda", async ({ page }) => {
  const seccion = page.getByTestId("oficio");
  await expect(seccion).toHaveAttribute("data-modo", "etapas");
  const vistas: string[] = [];
  for (let k = 0; k <= 10; k++) {
    await irAFraccion(page, "[data-oficio-recorrido]", k / 10, 500);
    const e = (await seccion.getAttribute("data-etapa"))!;
    if (vistas.at(-1) !== e) vistas.push(e);
  }
  expect(vistas).toEqual(["0", "1", "2", "3"]);
  await page.waitForTimeout(900);
  const ds = await page.locator("[data-onda]").evaluateAll((ps) => ps.map((p) => p.getAttribute("d")));
  expect(ds[3]).not.toEqual(ds[0]);
  // Texto de la etapa activa a la vista; el de las demás, no.
  await expect(page.locator(".oficio-panel[data-activa='true'] .oficio-verbo")).toHaveText("Reposo");
  const m = await page.locator(".oficio-panel").nth(3).evaluate((el) => getComputedStyle(el).getPropertyValue("--m").trim());
  expect(parseFloat(m)).toBeGreaterThan(90);
});

test("cierre: el frailejón crece ×15 y deja ver el showroom con su tarjeta", async ({ page }) => {
  const seccion = page.getByTestId("showroom");
  await expect(seccion).toHaveAttribute("data-modo", "cierre");
  await irAFraccion(page, "[data-showroom-recorrido]", 0.1);
  expect(Number(await seccion.getAttribute("data-escala"))).toBeLessThan(2);
  await expect(page.locator("[data-showroom-contenido]")).toBeHidden();
  await irAFraccion(page, "[data-showroom-recorrido]", 1, 2000);
  expect(Number(await seccion.getAttribute("data-escala"))).toBeGreaterThanOrEqual(14.9);
  await expect(page.getByRole("link", { name: "Cómo llegar" }).last()).toBeVisible();
});

test("sin huecos: ningún tramo de la portada pasa de una pantalla sin contenido visible", async ({ page }) => {
  const vh = page.viewportSize()!.height;
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  let vacio = 0;
  for (let y = 0; y < total - vh / 2; y += vh / 4) {
    await irA(page, y, 220);
    // ¿Hay texto o imagen visible en la franja central de la pantalla?
    const hay = await page.evaluate(() => {
      const els = document.querySelectorAll("h1,h2,h3,p,li,img,button,a,summary,svg");
      return [...els].some((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return r.width > 0 && r.height > 0 && r.bottom > innerHeight * 0.1 && r.top < innerHeight * 0.9 && cs.visibility !== "hidden" && Number(cs.opacity) > 0.1 && !el.closest("#navbar,header");
      });
    });
    vacio = hay ? 0 : vacio + vh / 4;
    expect(vacio, `pantalla vacía cerca de y=${Math.round(y)}`).toBeLessThan(vh);
  }
});

test("sin desbordamiento horizontal en ningún punto del recorrido", async ({ page }) => {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = page.viewportSize()!.height;
  for (let y = 0; y < total; y += vh * 0.9) {
    await page.evaluate((y) => {
      const w = window as unknown as { __lenis?: { scrollTo(y: number, o: object): void } };
      w.__lenis?.scrollTo(y, { immediate: true, force: true });
    }, y);
    await page.waitForTimeout(250);
    const exceso = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(exceso, `desborde en y=${Math.round(y)}`).toBeLessThanOrEqual(0);
  }
});
