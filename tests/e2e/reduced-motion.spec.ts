import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("reduced-motion: sin telón ni Lenis, sin pins y todo visible", async ({ page }) => {
  await page.goto("/es");
  await expect(page.getByTestId("telon")).toBeHidden();
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await page.waitForTimeout(500);
  const pins = await page.evaluate(() => document.querySelectorAll(".pin-spacer").length);
  expect(pins).toBe(0);
  const ocultos = await page.evaluate(() =>
    [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, main figure")].filter((el) => {
      const cs = getComputedStyle(el);
      return cs.visibility === "hidden" || Number(cs.opacity) < 0.5;
    }).length,
  );
  expect(ocultos).toBe(0);
  // Marquee y sello detenidos
  const anim = await page.evaluate(() => [".marquee-pista", ".sello-gira"].map((s) => getComputedStyle(document.querySelector(s)!).animationName));
  expect(anim).toEqual(["none", "none"]);
});

test("reduced-motion: el menú abre y cierra al instante", async ({ page }) => {
  await page.goto("/es");
  const boton = page.getByTestId("boton-menu");
  await boton.click();
  const menu = page.getByTestId("menu-cortina");
  await page.waitForTimeout(200);
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(220);
  await expect(menu).toBeHidden();
});
