/**
 * Tema del navbar según la sección que tiene debajo. Vive fuera del chunk de movimiento: el navbar
 * acierta desde la hidratación aunque GSAP llegue tarde (o no llegue, con reduced-motion).
 * Se mide en cada cuadro con scroll; `paramo:tema` fuerza una medida (p. ej. tras un refresh de pins).
 */
export function temaNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return () => {};
  let pendiente = false;
  const medir = () => {
    pendiente = false;
    const y = (nav.offsetHeight || 72) / 2;
    const oscuro = [...document.querySelectorAll("[data-tema-seccion='oscuro']")].some((el) => {
      const r = el.getBoundingClientRect();
      return r.height > 0 && r.top <= y && r.bottom > y;
    });
    const tema = oscuro ? "oscuro" : "claro";
    if (nav.dataset.tema !== tema) nav.dataset.tema = tema;
  };
  const programar = () => {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(medir);
    }
  };
  medir();
  window.addEventListener("scroll", programar, { passive: true });
  window.addEventListener("resize", programar);
  window.addEventListener("paramo:tema", programar);
  return () => {
    window.removeEventListener("scroll", programar);
    window.removeEventListener("resize", programar);
    window.removeEventListener("paramo:tema", programar);
  };
}
