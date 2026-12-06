import { expect, test } from "@playwright/test";
import { sinTelon } from "./utils";

test.beforeEach(async ({ page }) => sinTelon(page));

// Antes de hidratar, React restablece los radios controlados (WebKit y la red real hidratan más tarde).
const hidratada = (page: import("@playwright/test").Page) =>
  page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");

const casos = [
  { modelo: "Ocetá", tamano: "Sencillo", dos: false, precio: "$ 3.480.000" },
  { modelo: "Chingaza", tamano: "Queen", dos: false, precio: "$ 6.400.000" },
  { modelo: "Sumapaz", tamano: "King", dos: true, precio: "$ 11.950.000" },
  { modelo: "Chingaza", tamano: "Doble", dos: true, precio: "$ 6.000.000" },
];

for (const c of casos) {
  test(`precio ${c.modelo} ${c.tamano}${c.dos ? " dos lados" : ""}`, async ({ page }) => {
    await page.goto("/es/colchones");
    await page.goto("/es#configurador");
    await hidratada(page);
    const cfg = page.getByTestId("seccion-configurador");
    await expect(cfg).toBeInViewport();
    // Deja terminar el revelado lateral de los grupos para no hacer clic sobre un blanco en movimiento.
    await page.waitForTimeout(1200);
    await cfg.getByRole("radio", { name: c.modelo, exact: true }).check();
    await cfg.getByRole("radio", { name: new RegExp(`^${c.tamano}`) }).check();
    if (c.dos) await cfg.getByTestId("interruptor-dos-lados").check();
    await expect(cfg.getByTestId("precio")).toHaveText(c.precio);
  });
}

test("el enlace de WhatsApp lleva modelo, tamaño, firmeza y precio", async ({ page }) => {
  await page.goto("/es/colchones/sumapaz");
  await hidratada(page);
  await page.getByRole("radio", { name: "Firme", exact: true }).check();
  await page.getByRole("radio", { name: /^King/ }).check();
  const href = await page.getByTestId("whatsapp-configurador").getAttribute("href");
  expect(href).toMatch(/^https:\/\/wa\.me\/573000000000\?text=/);
  const texto = decodeURIComponent(href!.split("text=")[1]);
  expect(texto).toContain("Sumapaz");
  expect(texto).toContain("King");
  expect(texto).toContain("200 × 200 cm");
  expect(texto).toContain("firme");
  expect(texto).toContain("$ 11.600.000");
});

test("la configuración persiste en la URL y se restaura al recargar", async ({ page }) => {
  await page.goto("/es/colchones/oceta");
  await hidratada(page);
  await page.getByRole("radio", { name: "Suave", exact: true }).check();
  await page.getByRole("radio", { name: /^Doble/ }).check();
  await page.getByTestId("interruptor-dos-lados").check();
  await expect(page).toHaveURL(/t=doble/);
  await expect(page).toHaveURL(/f=suave/);
  await expect(page).toHaveURL(/d=1/);
  await page.reload();
  await hidratada(page);
  await expect(page.getByTestId("precio")).toHaveText("$ 4.950.000");
  await expect(page.getByTestId("interruptor-dos-lados")).toBeChecked();
});

test("el mensaje de WhatsApp sale en inglés en /en", async ({ page }) => {
  await page.goto("/en/mattresses/chingaza");
  const href = await page.getByTestId("whatsapp-configurador").getAttribute("href");
  const texto = decodeURIComponent(href!.split("text=")[1]);
  expect(texto).toContain("Hello Páramo");
  expect(texto).toContain("COP 6,400,000");
});
