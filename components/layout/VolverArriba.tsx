"use client";

export function VolverArriba({ etiqueta }: { etiqueta: string }) {
  return (
    <button
      type="button"
      data-testid="volver-arriba"
      className="t-etiqueta enlace inline-flex min-h-11 items-center gap-2"
      onClick={() => {
        const lenis = (window as unknown as { __lenis?: { scrollTo(y: number, o?: object): void } }).__lenis;
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        document.getElementById("contenido")?.focus({ preventScroll: true });
      }}
    >
      {etiqueta}
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
      </svg>
    </button>
  );
}
