import { expect, test } from "@playwright/test";
import { sinTelon } from "./utils";

test.beforeEach(async ({ page }) => sinTelon(page));

test("formulario de cita: validación accesible y enlace compuesto", async ({ page, context }) => {
  await page.goto("/es/showroom");
  const form = page.getByTestId("formulario-cita");
  await form.getByTestId("enviar-cita").click();
  const nombre = form.getByLabel("Tu nombre");
  await expect(nombre).toHaveAttribute("aria-invalid", "true");
  await expect(nombre).toBeFocused();
  const errId = await nombre.getAttribute("aria-describedby");
  await expect(page.locator(`#${errId}`)).toContainText("Escribe tu nombre");

  await nombre.fill("Laura");
  const d = new Date();
  d.setDate(d.getDate() + 3);
  await form.getByLabel("Fecha preferida").fill(d.toISOString().slice(0, 10));
  await form.getByLabel("Modelo que quieres probar").selectOption("Sumapaz");
  const popup = context.waitForEvent("page").catch(() => null);
  await form.getByTestId("enviar-cita").click();
  const href = await page.getByTestId("enlace-cita").getAttribute("href");
  const texto = decodeURIComponent(href!.split("text=")[1]);
  expect(texto).toContain("Soy Laura");
  expect(texto).toContain("Sumapaz");
  (await popup)?.close();
});
