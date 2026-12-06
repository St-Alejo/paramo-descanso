import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("sin JavaScript el contenido, los precios y WhatsApp están visibles", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("#telon")).toHaveCount(0);
  await expect(page.locator("h1")).toBeVisible();
  for (const id of ["manifiesto", "oficio", "voces", "editorial", "anatomia", "coleccion", "seccion-configurador", "showroom", "faq"]) {
    await expect(page.getByTestId(id)).toBeAttached();
  }
  await expect(page.getByText("Capitoné", { exact: true }).first()).toBeVisible();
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
