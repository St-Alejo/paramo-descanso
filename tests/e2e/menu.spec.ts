import { expect, test } from "@playwright/test";
import { sinTelon } from "./utils";

test.beforeEach(async ({ page }) => sinTelon(page));

test("el menú abre, atrapa el foco, Esc cierra y devuelve el foco", async ({ page }) => {
  await page.goto("/es");
  const boton = page.getByTestId("boton-menu");
  await boton.click();
  await expect(boton).toHaveAttribute("aria-expanded", "true");
  const menu = page.getByTestId("menu-cortina");
  await expect(menu).toHaveAttribute("data-estado", "abierto");
  await expect(page.locator("main")).toHaveJSProperty("inert", true);
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  // El foco circula dentro (botón + enlaces del menú)
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    const dentro = await page.evaluate(
      () => !!document.activeElement?.closest("#menu-cortina") || document.activeElement?.getAttribute("data-testid") === "boton-menu",
    );
    expect(dentro).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(boton).toHaveAttribute("aria-expanded", "false");
  await expect(boton).toBeFocused();
  await expect(page.locator("main")).toHaveJSProperty("inert", false);
});

test("un enlace del menú navega, cierra el menú y la página empieza arriba", async ({ page }) => {
  await page.goto("/es");
  await page.mouse.wheel(0, 1500);
  await page.waitForTimeout(600);
  await page.getByTestId("boton-menu").click();
  await page.getByTestId("menu-cortina").getByRole("link", { name: "Materiales" }).click();
  await expect(page).toHaveURL(/\/es\/materiales$/);
  await expect(page.getByTestId("boton-menu")).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByTestId("cortina-pagina")).toHaveAttribute("data-estado", "libre", { timeout: 5000 });
  expect(await page.evaluate(() => scrollY)).toBeLessThan(5);
});

test("en móvil, idioma y 'Agendar cita' están en el menú con objetivos ≥ 44 px", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/es");
  await page.getByTestId("boton-menu").click();
  const menu = page.getByTestId("menu-cortina");
  await expect(menu).toHaveAttribute("data-estado", "abierto");
  await page.waitForTimeout(2300);
  for (const loc of [menu.getByRole("link", { name: "EN", exact: true }), menu.getByRole("link", { name: "Agendar cita" }), page.getByTestId("boton-menu")]) {
    const caja = await loc.boundingBox();
    expect(caja!.height).toBeGreaterThanOrEqual(44);
  }
  // Girar a horizontal no rompe el layout
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(300);
  const d = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(d).toBeLessThanOrEqual(0);
  await expect(menu.getByRole("link", { name: "Inicio" })).toBeVisible();
});
