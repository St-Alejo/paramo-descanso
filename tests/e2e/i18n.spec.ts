import { expect, test } from "@playwright/test";
import { sinTelon } from "./utils";

test.beforeEach(async ({ page }) => sinTelon(page));

test("ES→EN en el inicio traduce título y lang", async ({ page, isMobile }) => {
  await page.goto("/es");
  await expect(page.locator("h1")).toHaveAccessibleName(/Dormir como duerme la montaña/);
  const selector = isMobile ? page.locator("#pie") : page.locator("header#navbar");
  await selector.getByRole("link", { name: "EN", exact: true }).first().click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toHaveAccessibleName(/Sleep the way the mountain sleeps/);
});

test("desde el detalle cambia a la ruta traducida y conserva la configuración", async ({ page }) => {
  await page.goto("/es/colchones/chingaza?t=king&f=firme&d=0");
  await expect(page.getByTestId("precio")).toHaveText("$ 8.300.000");
  await page.locator("#pie").getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/mattresses\/chingaza\?t=king&f=firme&d=0$/);
  await expect(page.getByTestId("precio")).toHaveText("COP 8,300,000");
  await expect(page.getByTestId("resumen")).toContainText("King");
  await expect(page.getByTestId("resumen")).toContainText("Firm");
});

test("el selector marca el idioma actual y es operable con teclado", async ({ page, isMobile }) => {
  test.skip(isMobile, "en móvil el selector vive en el menú y el pie");
  await page.goto("/es");
  const nav = page.locator("header#navbar");
  await expect(nav.getByRole("link", { name: "ES", exact: true })).toHaveAttribute("aria-current", "true");
  await nav.getByRole("link", { name: "EN", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/en$/);
});

test("precios: formato COP por idioma", async ({ page }) => {
  await page.goto("/es/colchones");
  await expect(page.getByRole("cell", { name: "$ 6.400.000" })).toBeVisible();
  await page.goto("/en/mattresses");
  await expect(page.getByRole("cell", { name: "COP 6,400,000" })).toBeVisible();
});
