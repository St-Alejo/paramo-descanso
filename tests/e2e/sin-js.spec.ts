import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("sin JavaScript el contenido, los precios y WhatsApp están visibles", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("#telon")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();
  for (const id of ["origen", "capas", "oficio", "coleccion", "seccion-configurador", "voces", "showroom", "faq"]) {
    await expect(page.getByTestId(id)).toBeAttached();
  }
  await expect(page.getByText("Capitoné", { exact: true }).first()).toBeVisible();
  // Sin JS las capas se ven separadas y con sus nombres.
  for (const n of ["Funda capitoné", "Fibra de coco", "Lana boyacense", "Látex natural"]) await expect(page.getByText(n, { exact: true })).toBeVisible();
  // Sin JS se ven los tres paneles de la colección
  for (const m of ["oceta", "chingaza", "sumapaz"]) await expect(page.getByTestId(`panel-${m}`)).toBeVisible();
  await expect(page.getByTestId("precio")).toHaveText("$ 6.400.000");
  await expect(page.getByTestId("whatsapp-configurador")).toHaveAttribute("href", /wa\.me/);
  await expect(page.getByTestId("whatsapp-pie")).toHaveAttribute("href", /wa\.me/);
  const ocultos = await page.evaluate(() =>
    [...document.querySelectorAll("main h2, main p")].filter((el) => getComputedStyle(el).opacity === "0" || getComputedStyle(el).visibility === "hidden").length,
  );
  expect(ocultos).toBe(0);
});
