import { expect, type Page } from "@playwright/test";

export const rutasES = ["/es", "/es/colchones", "/es/colchones/oceta", "/es/colchones/chingaza", "/es/colchones/sumapaz", "/es/materiales", "/es/taller", "/es/showroom", "/es/preguntas", "/es/garantia", "/es/privacidad"];
export const rutasEN = ["/en", "/en/mattresses", "/en/mattresses/oceta", "/en/mattresses/chingaza", "/en/mattresses/sumapaz", "/en/materials", "/en/workshop", "/en/showroom", "/en/faq", "/en/warranty", "/en/privacy"];

/** Marca la sesión como ya visitada para saltar el telón de entrada. */
export async function sinTelon(page: Page) {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem("paramo-telon", "1");
    } catch {}
  });
}

/** Recoge errores de consola y de página. */
export function vigilarConsola(page: Page) {
  const errores: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || (m.type() === "warning" && /hydrat/i.test(m.text()))) errores.push(m.text());
  });
  page.on("pageerror", (e) => errores.push(e.message));
  return errores;
}

/** Desplaza con la rueda en pasos y espera a que el scroll se estabilice. */
export async function scrollSuave(page: Page, destino: number, paso = 360) {
  for (let i = 0; i < 400; i++) {
    const y = await page.evaluate(() => scrollY);
    const falta = destino - y;
    if (Math.abs(falta) < paso / 2) break;
    await page.mouse.wheel(0, Math.sign(falta) * Math.min(paso, Math.abs(falta)));
    await page.waitForTimeout(40);
  }
  await esperarScrollQuieto(page);
}

export async function esperarScrollQuieto(page: Page) {
  let anterior = -1;
  for (let i = 0; i < 60; i++) {
    const y = await page.evaluate(() => Math.round(scrollY));
    if (y === anterior) return y;
    anterior = y;
    await page.waitForTimeout(120);
  }
  return anterior;
}

export async function sinDesbordeX(page: Page) {
  const d = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(d, "desbordamiento horizontal").toBeLessThanOrEqual(0);
}
