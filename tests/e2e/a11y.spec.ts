import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { sinTelon } from "./utils";

test.beforeEach(async ({ page }) => sinTelon(page));

for (const ruta of ["/es", "/en", "/es/colchones/chingaza", "/en/showroom", "/es/preguntas", "/en/materials"]) {
  test(`axe sin violaciones serias en ${ruta}`, async ({ page }) => {
    await page.goto(ruta, { waitUntil: "networkidle" });
    // recorre para que todo quede en estado final
    const alto = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alto; y += 600) {
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(1200);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const graves = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(graves.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  });
}

test("skip link lleva al contenido", async ({ page, isMobile, browserName }) => {
  test.skip(isMobile);
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
  const skip = page.getByRole("link", { name: "Saltar al contenido" });
  if (browserName === "webkit") {
    // WebKit (como Safari con la preferencia por defecto) no lleva el foco a enlaces con Tab;
    // se comprueba el destino del skip link enfocándolo directamente.
    await skip.focus();
  } else {
    await page.keyboard.press("Tab");
  }
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contenido")).toBeFocused();
});

test("pestañas de la colección con flechas", async ({ page }) => {
  await page.goto("/es#coleccion");
  const tab = page.getByTestId("tab-chingaza");
  await tab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByTestId("tab-sumapaz")).toBeFocused();
  await expect(page.getByTestId("tab-sumapaz")).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("panel-sumapaz")).toBeVisible();
  await expect(page.getByTestId("panel-chingaza")).toBeHidden();
  await page.keyboard.press("Home");
  await expect(page.getByTestId("tab-oceta")).toHaveAttribute("aria-selected", "true");
});

test("acordeones con teclado", async ({ page }) => {
  await page.goto("/es/preguntas");
  const sum = page.locator("summary").first();
  await sum.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
});
