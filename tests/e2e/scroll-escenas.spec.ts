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

const arriba = (page: Page, sel: string) =>
  page.locator(sel).first().evaluate((el) => el.getBoundingClientRect().top + scrollY);

/** Desplazamiento vertical actual de una capa (px) respecto a su sitio en la imagen separada. */
const desplazamiento = (page: Page, i: number) =>
  page.locator(`[data-capa='${i}']`).evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42);

test.beforeEach(async ({ page }) => {
  await sinTelon(page);
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
});

test("capas: el colchón armado se desarma, nombra las cuatro capas en orden y se vuelve a armar", async ({ page }) => {
  const seccion = page.getByTestId("capas");
  await expect(seccion).toHaveAttribute("data-modo", "anclado");
  const inicio = await arriba(page, "[data-capas-recorrido]");
  const alto = await page.locator("[data-capas-recorrido]").evaluate((el) => (el as HTMLElement).offsetHeight);
  const vh = page.viewportSize()!.height;
  const rango = alto - vh;
  // Tramo corto: menos de una pantalla extra en escritorio y aún menos en el teléfono.
  expect(rango).toBeLessThan(vh * (page.viewportSize()!.width >= 1024 ? 1 : 0.7));

  await irA(page, inicio);
  const armadaFunda = await desplazamiento(page, 0);
  expect(armadaFunda).toBeGreaterThan(20);

  const vistas: string[] = [];
  let previo = -1;
  for (let k = 0; k <= 20; k++) {
    await irA(page, inicio + rango * (k / 20), 260);
    // Fijado: el escenario sigue arriba mientras dura el tramo.
    if (k > 0 && k < 20) {
      const top = await page.locator("[data-capas-escenario]").evaluate((el) => el.getBoundingClientRect().top);
      expect(Math.abs(top)).toBeLessThan(2);
    }
    const p = Number(await seccion.getAttribute("data-progreso"));
    expect(p).toBeGreaterThanOrEqual(previo);
    previo = p;
    const activas = await page.locator("[data-capa-item][data-activa='true']").evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.capaItem!));
    expect(activas.length).toBeLessThanOrEqual(1);
    if (activas[0] && vistas.at(-1) !== activas[0]) vistas.push(activas[0]);
  }
  expect(vistas).toEqual(["0", "1", "2", "3"]);

  // A mitad del tramo las capas están separadas (en su sitio de la imagen).
  await irA(page, inicio + rango * 0.5);
  expect(Math.abs(await desplazamiento(page, 0))).toBeLessThan(2);
  // Al final vuelven a estar armadas.
  await irA(page, inicio + rango);
  expect(Math.abs((await desplazamiento(page, 0)) - armadaFunda)).toBeLessThan(3);
});

test("oficio: cuatro paneles a pantalla completa en flujo, sin pin, con su foto cargada", async ({ page }) => {
  const paneles = page.locator(".oficio-panel");
  await expect(paneles).toHaveCount(4);
  const vh = page.viewportSize()!.height;
  const inicio = await arriba(page, ".oficio-panel");
  await irA(page, inicio);
  const a = await paneles.first().evaluate((el) => el.getBoundingClientRect().top);
  await irA(page, inicio + 300);
  const b = await paneles.first().evaluate((el) => el.getBoundingClientRect().top);
  expect(Math.abs(a - b - 300)).toBeLessThan(3);
  for (let i = 0; i < 4; i++) {
    const panel = paneles.nth(i);
    await panel.scrollIntoViewIfNeeded();
    const h = await panel.evaluate((el) => el.getBoundingClientRect().height);
    expect(h).toBeGreaterThanOrEqual(Math.min(vh, 576) - 2);
    await expect.poll(() => panel.locator("img").evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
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
