import { expect, test } from "@playwright/test";
import { esperarScrollQuieto, scrollSuave, sinTelon, vigilarConsola } from "./utils";

test("telón: aparece en la primera visita, se va en ≤ 1.5 s y no vuelve en la sesión", async ({ page }) => {
  await page.goto("/es", { waitUntil: "commit" });
  const telon = page.getByTestId("telon");
  // Se pinta desde el HTML inicial (no espera a JS) y se retira solo.
  await expect(page.locator("html")).toHaveClass(/telon/);
  await expect(telon).toBeHidden({ timeout: 4000 });
  const duracion = Number(await page.locator("html").getAttribute("data-telon"));
  expect(duracion).toBeGreaterThan(0);
  expect(duracion).toBeLessThan(1500);
  // H1 completamente visible tras el telón
  await page.waitForTimeout(1800);
  const h1 = await page.locator("h1").evaluate((el) => getComputedStyle(el).visibility);
  expect(h1).toBe("visible");
  const palabras = await page.locator("h1 .mascara-palabra > span").evaluateAll((els) =>
    els.map((e) => new DOMMatrix(getComputedStyle(e).transform).m42),
  );
  expect(palabras.length).toBeGreaterThan(2);
  for (const y of palabras) expect(Math.abs(y)).toBeLessThan(1);
  await page.reload();
  await expect(telon).toBeHidden();
  expect(await page.locator("html").getAttribute("class")).not.toContain("telon");
});

test.describe("con la sesión ya iniciada", () => {
  test.beforeEach(async ({ page }) => sinTelon(page));

  test("los reveals aparecen al llegar y no se vuelven a esconder", async ({ page }) => {
    await page.goto("/es");
    await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
    const bloque = page.getByTestId("showroom").locator("[data-reveal]").first();
    const opacidad = () => bloque.evaluate((el) => Number(getComputedStyle(el).opacity));
    expect(await opacidad()).toBeLessThan(0.05);
    const y = await bloque.evaluate((el) => el.getBoundingClientRect().top + scrollY - innerHeight * 0.5);
    await scrollSuave(page, y, 700);
    await expect.poll(opacidad, { timeout: 4000 }).toBeGreaterThan(0.95);
    await scrollSuave(page, Math.max(0, y - innerHeightAprox(page) * 2), 700);
    await page.waitForTimeout(800);
    expect(await opacidad()).toBeGreaterThan(0.95);
  });

  test("el navbar cambia de tema en secciones oscuras", async ({ page }) => {
    await page.goto("/es");
    const nav = page.locator("#navbar");
    await expect(nav).toHaveAttribute("data-tema", "oscuro"); // sobre la portada
    // Los tramos fijados alargan la página al montarse: se mide después.
    await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
    const yVoces = await page.getByTestId("voces").evaluate((el) => el.getBoundingClientRect().top + scrollY + 200);
    await scrollSuave(page, yVoces, 900);
    await expect(nav).toHaveAttribute("data-tema", "claro");
    const yOficio = await page.locator(".oficio-panel").nth(1).evaluate((el) => el.getBoundingClientRect().top + scrollY + el.clientHeight / 2 - innerHeight / 2);
    await scrollSuave(page, yOficio, 900);
    await expect(nav).toHaveAttribute("data-tema", "oscuro");
  });

  test("volver arriba lleva a scrollY ≈ 0 con desplazamiento animado", async ({ page }) => {
    await page.goto("/es/taller");
    // En la red real el chunk de movimiento llega más tarde: el botón usa Lenis cuando ya existe.
    await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
    await page.getByTestId("volver-arriba").scrollIntoViewIfNeeded();
    await esperarScrollQuieto(page);
    const inicio = await page.evaluate(() => {
      const w = window as unknown as { __muestras: number[] };
      w.__muestras = [];
      addEventListener("scroll", () => w.__muestras.push(scrollY), { passive: true });
      return scrollY;
    });
    await page.getByTestId("volver-arriba").click();
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBeLessThan(2);
    // Animado: hubo varias posiciones intermedias, no un salto.
    const muestras = await page.evaluate(() => (window as unknown as { __muestras: number[] }).__muestras);
    const intermedias = muestras.filter((y) => y > 5 && y < inicio - 5);
    expect(intermedias.length).toBeGreaterThan(3);
  });

  test("navegación rápida y cambio de idioma a mitad de una animación sin errores", async ({ page }) => {
    const errores = vigilarConsola(page);
    await page.goto("/es");
    const nav = page.locator("#pie");
    await nav.getByRole("link", { name: "Colección" }).click();
    await page.waitForTimeout(150);
    await nav.getByRole("link", { name: "El taller" }).click({ force: true });
    await expect(page).toHaveURL(/\/es\/taller$/, { timeout: 6000 });
    await expect(page.getByTestId("cortina-pagina")).toHaveAttribute("data-estado", "libre", { timeout: 5000 });
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(200);
    await page.locator("#pie").getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(/\/en\/workshop$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.goBack();
    await expect(page).toHaveURL(/\/es\/taller$/);
    await page.waitForTimeout(800);
    expect(errores).toEqual([]);
  });

  test("al volver a una página no quedan ScrollTriggers huérfanos", async ({ page }) => {
    await page.goto("/es");
    await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
    await page.waitForTimeout(500);
    const contar = () => page.evaluate(() => (window as unknown as { __st?: () => number }).__st?.() ?? -1);
    const antes = await contar();
    expect(antes).toBeGreaterThan(0);
    await page.locator("#pie").getByRole("link", { name: "Preguntas" }).click();
    await expect(page).toHaveURL(/preguntas$/);
    await expect(page.getByTestId("cortina-pagina")).toHaveAttribute("data-estado", "libre", { timeout: 5000 });
    await page.locator("#pie").getByRole("link", { name: "Inicio" }).click();
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.getByTestId("cortina-pagina")).toHaveAttribute("data-estado", "libre", { timeout: 5000 });
    // Los reveals se registran por tramos cediendo el hilo: se cuenta cuando la ruta terminó de montarlos.
    // (el indicador puede seguir en «listas» un instante con la ruta anterior: se sondea el conteo)
    await expect.poll(contar, { timeout: 8000 }).toBe(antes);
    await page.waitForTimeout(800);
    expect(await contar()).toBe(antes);
  });
});

function innerHeightAprox(page: import("@playwright/test").Page) {
  return page.viewportSize()?.height ?? 800;
}
