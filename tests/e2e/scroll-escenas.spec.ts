import { expect, test, type Page } from "@playwright/test";
import { sinTelon } from "./utils";

/** Salto inmediato con Lenis y espera a que los scrubs se asienten. */
async function irA(page: Page, y: number) {
  await page.evaluate((y) => {
    const w = window as unknown as { __lenis?: { scrollTo(y: number, o: object): void } };
    if (w.__lenis) w.__lenis.scrollTo(y, { immediate: true, force: true });
    else scrollTo(0, y);
  }, Math.round(y));
  await page.waitForTimeout(1600);
}

const arriba = (page: Page, sel: string) =>
  page.locator(sel).first().evaluate((el) => el.getBoundingClientRect().top + scrollY);

test.beforeEach(async ({ page }) => {
  await sinTelon(page);
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
});

test("manifiesto en escritorio: la imagen crece a pantalla completa con la sección fija y vuelve al subir", async ({ page }) => {
  const vw = page.viewportSize()!.width;
  test.skip(vw < 1024, "solo escritorio horizontal");
  const inicio = await arriba(page, "[data-testid='manifiesto']");
  const ancho = () => page.getByTestId("manifiesto-imagen").evaluate((el) => el.getBoundingClientRect().width);
  await irA(page, inicio);
  expect(await ancho()).toBeLessThan(vw * 0.45);
  await irA(page, inicio + 900 * 0.8);
  // Fijada: el contenedor sigue en la parte superior del viewport.
  const top = await page.locator(".manifiesto-pin").evaluate((el) => el.getBoundingClientRect().top);
  expect(Math.abs(top)).toBeLessThan(2);
  await irA(page, inicio + 900 * 1.6);
  expect(await ancho()).toBeGreaterThanOrEqual(vw * 0.98);
  await irA(page, inicio);
  expect(await ancho()).toBeLessThan(vw * 0.45);
});

test("manifiesto en móvil: sin pin, el scroll avanza 1:1", async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 1024, "solo móvil y tableta");
  const inicio = await arriba(page, "[data-testid='manifiesto']");
  await irA(page, inicio);
  const a = await page.getByTestId("manifiesto").evaluate((el) => el.getBoundingClientRect().top);
  await irA(page, inicio + 300);
  const b = await page.getByTestId("manifiesto").evaluate((el) => el.getBoundingClientRect().top);
  expect(Math.abs(a - b - 300)).toBeLessThan(3);
  expect(await page.locator(".pin-spacer [data-testid='manifiesto'], .pin-spacer .manifiesto-pin").count()).toBe(0);
});

test("oficio: las etapas avanzan 1→4 en orden y regresan 4→1, con marcador y texto coherentes", async ({ page }) => {
  const sticky = page.getByTestId("oficio-sticky");
  const recorrido = page.locator("[data-oficio-recorrido]");
  const inicio = await arriba(page, "[data-oficio-recorrido]");
  const alto = await recorrido.evaluate((el) => (el as HTMLElement).offsetHeight);
  const vh = page.viewportSize()!.height;
  const rango = alto - vh;
  const vistas: string[] = [];
  const comprobar = async () => {
    const e = (await sticky.getAttribute("data-etapa"))!;
    vistas.push(e);
    await expect(page.locator(`.oficio-marcador[data-marcador-i='${e}']`)).toHaveAttribute("data-activo", "true");
    const texto = page.locator(`.oficio-etapa[data-etapa-i='${e}'] [data-oficio-texto]`);
    await expect.poll(() => texto.evaluate((el) => Number(getComputedStyle(el).opacity)), { timeout: 3000 }).toBeGreaterThan(0.9);
  };
  for (const f of [0.02, 0.3, 0.6, 0.98]) {
    await irA(page, inicio + rango * f);
    await comprobar();
  }
  expect(vistas).toEqual(["1", "2", "3", "4"]);
  vistas.length = 0;
  for (const f of [0.6, 0.3, 0.02]) {
    await irA(page, inicio + rango * f);
    await comprobar();
  }
  expect(vistas).toEqual(["3", "2", "1"]);
});

test("máscara de frailejón: revela el fondo oscuro y apaga el marquee al final del tramo", async ({ page }) => {
  const tramo = page.locator("[data-mascara-tramo]");
  const inicio = await arriba(page, "[data-mascara-tramo]");
  const vh = page.viewportSize()!.height;
  const opacidad = (sel: string) => page.locator(sel).evaluate((el) => Number(getComputedStyle(el).opacity));
  await irA(page, inicio);
  expect(await opacidad("[data-mascara-solido]")).toBeLessThan(0.05);
  expect(await opacidad("[data-marquee]")).toBeGreaterThan(0.95);
  await irA(page, inicio + vh * 1.3);
  await expect(tramo).toHaveAttribute("data-progreso", "1.000");
  expect(await opacidad("[data-marquee]")).toBeLessThan(0.02);
  expect(await opacidad("[data-mascara-solido]")).toBeGreaterThan(0.98);
  await expect(page.locator("#navbar")).toHaveAttribute("data-tema", "oscuro");
  // La galería oscura sigue sin corte: el tramo cubierto y la galería tienen el mismo color.
  const colores = await page.evaluate(() => [
    getComputedStyle(document.querySelector("[data-mascara-solido]")!).backgroundColor,
    getComputedStyle(document.querySelector("[data-galeria]")!).backgroundColor,
  ]);
  expect(colores[0]).toBe(colores[1]);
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
