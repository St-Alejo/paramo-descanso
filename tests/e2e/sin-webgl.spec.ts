import { expect, test } from "@playwright/test";
import { sinTelon } from "./utils";

test.beforeEach(async ({ page }) => sinTelon(page));

test("con ?estatico=1 no hay canvas ni modelo: render del colchón", async ({ page }) => {
  const glb: string[] = [];
  page.on("request", (r) => r.url().includes("/modelos/") && glb.push(r.url()));
  await page.goto("/es/colchones/chingaza?estatico=1");
  const visor = page.getByTestId("visor");
  await visor.scrollIntoViewIfNeeded();
  await visor.hover();
  await page.waitForTimeout(1500);
  await expect(visor).toHaveAttribute("data-modo", "estatico");
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByTestId("visor-render")).toBeVisible();
  expect(glb).toHaveLength(0);
});

test("sin WebGL aparece el respaldo", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, tipo: string, ...resto: unknown[]) {
      if (/webgl/.test(tipo)) return null;
      return (original as (...a: unknown[]) => unknown).call(this, tipo, ...resto);
    } as typeof original;
  });
  await page.goto("/es/colchones/chingaza");
  const visor = page.getByTestId("visor");
  await visor.scrollIntoViewIfNeeded();
  await visor.hover();
  await page.waitForTimeout(1500);
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByTestId("visor-render")).toBeVisible();
});

test("si el GLB falla (500) aparece el respaldo sin errores no controlados", async ({ page }) => {
  const errores: string[] = [];
  page.on("pageerror", (e) => errores.push(e.message));
  await page.route("**/modelos/*.glb", (r) => r.fulfill({ status: 500, body: "" }));
  await page.goto("/es/colchones/chingaza");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
  const visor = page.getByTestId("visor");
  await visor.scrollIntoViewIfNeeded();
  await visor.hover();
  await expect(visor).toHaveAttribute("data-modo", "estatico", { timeout: 15_000 });
  await expect(page.getByTestId("visor-render")).toBeVisible();
  expect(errores).toEqual([]);
});

test("ficha en modo estático: render del modelo y corte SVG con la firmeza elegida", async ({ page }) => {
  await page.goto("/es/colchones/oceta?estatico=1");
  await expect(page.getByTestId("visor")).toHaveAttribute("data-modo", "estatico");
  await expect(page.getByTestId("visor-render")).toBeVisible();
  // Antes de hidratar, React restablece los radios controlados (WebKit y la red real hidratan más tarde).
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
  await page.getByRole("radio", { name: "Suave" }).first().check();
  await expect(page.getByTestId("configurador")).toHaveAttribute("data-firmeza", "suave");
  await expect(page.locator("[data-testid='configurador'] svg[data-firmeza]").first()).toHaveAttribute("data-firmeza", "suave");
});
