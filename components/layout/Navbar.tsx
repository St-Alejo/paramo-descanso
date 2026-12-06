"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { itemsMenu } from "@/lib/navegacion";
import { Emblema, Logo } from "@/components/ui/Emblema";
import { SelectorIdioma } from "./SelectorIdioma";
import { temaNavbar } from "@/lib/temaNavbar";

export function Navbar({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const [abierto, setAbierto] = useState(false);
  const [usado, setUsado] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const cerrar = useCallback((devolverFoco = true) => {
    setAbierto(false);
    if (devolverFoco) requestAnimationFrame(() => boton.current?.focus());
  }, []);

  // Cierra el menú al cambiar de ruta (ajuste durante el render, sin efecto).
  const [rutaPrevia, setRutaPrevia] = useState(pathname);
  if (rutaPrevia !== pathname) {
    setRutaPrevia(pathname);
    setAbierto(false);
  }

  // Tema claro/oscuro según la sección de debajo, desde la hidratación y en cada ruta.
  useEffect(() => temaNavbar(), [pathname]);

  // Fondo inerte, scroll bloqueado, Esc y trampa de foco.
  useEffect(() => {
    const html = document.documentElement;
    const fondo = document.querySelectorAll<HTMLElement>("[data-fondo-menu]");
    html.dataset.menu = abierto ? "abierto" : "cerrado";
    fondo.forEach((el) => (el.inert = abierto));
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (abierto) {
      lenis?.stop();
      html.style.overflow = "hidden";
      requestAnimationFrame(() =>
        panel.current?.querySelector<HTMLElement>("a,button")?.focus(),
      );
    } else {
      lenis?.start();
      html.style.overflow = "";
    }
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        cerrar();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      // Trampa de foco: el botón del menú y los elementos del panel, en ciclo.
      const focos = [boton.current, ...panel.current.querySelectorAll<HTMLElement>("a[href],button")].filter(
        (el): el is HTMLElement => !!el && el.offsetParent !== null,
      );
      if (!focos.length) return;
      e.preventDefault();
      const i = focos.indexOf(document.activeElement as HTMLElement);
      const siguiente = i === -1 ? 0 : (i + (e.shiftKey ? -1 : 1) + focos.length) % focos.length;
      focos[siguiente].focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [abierto, cerrar]);

  const hrefActual = pathname ?? "";

  return (
    <>
      <header
        id="navbar"
        data-tema="claro"
        data-menu={abierto ? "abierto" : "cerrado"}
        className="navbar fixed inset-x-0 top-0 z-50 text-turba transition-colors duration-700 ease-[var(--ease-hover)] data-[tema=oscuro]:text-niebla data-[menu=abierto]:text-niebla"
      >
        <div className="contenedor grid h-[var(--nav-h)] grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="flex items-center">
            <button
              ref={boton}
              type="button"
              className="t-etiqueta -ml-2 inline-flex min-h-11 items-center gap-3 px-2"
              aria-expanded={abierto}
              aria-controls="menu-cortina"
              aria-label={abierto ? t.nav.cerrarMenu : t.nav.abrirMenu}
              data-testid="boton-menu"
              onClick={() => {
                setUsado(true);
                if (abierto) cerrar();
                else setAbierto(true);
              }}
            >
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-hover)] ${abierto ? "translate-y-1.5 rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-hover)] ${abierto ? "-translate-y-1.5 -rotate-45" : "scale-x-[0.66] origin-left"}`}
                />
              </span>
              <span className="hidden sm:inline">{abierto ? t.nav.cerrar : t.nav.menu}</span>
            </button>
          </div>
          <Link href={ruta(lang, "inicio")} aria-label={t.meta.sitio} className="justify-self-center">
            <Logo />
          </Link>
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <SelectorIdioma lang={lang} etiqueta={t.nav.idioma} className="hidden md:block" />
            <Link
              href={ruta(lang, "showroom")}
              className="boton boton-borde hidden min-h-10 px-4 py-2 text-[0.82rem] sm:inline-flex"
            >
              {t.nav.agendar}
            </Link>
          </div>
        </div>
      </header>

      <div
        id="menu-cortina"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.principal}
        data-estado={abierto ? "abierto" : usado ? "cerrado" : "inicial"}
        data-testid="menu-cortina"
        inert={!abierto}
        className="menu-cortina oscuro grano fixed inset-0 z-40 flex flex-col overflow-y-auto bg-musgo pt-[var(--nav-h)]"
      >
        <div className="contenedor grid flex-1 gap-10 py-8 md:grid-cols-[1.4fr_1fr] md:py-14">
          <nav aria-label={t.nav.principal}>
            <ol className="flex flex-col">
              {itemsMenu.map((it, i) => {
                const href = ruta(lang, it.key);
                const actual = hrefActual === href;
                return (
                  <li key={it.key} className="menu-item border-b border-niebla/15" style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={href}
                      aria-current={actual ? "page" : undefined}
                      onClick={() => cerrar(false)}
                      className="group flex items-baseline gap-5 py-3 md:py-4"
                    >
                      <span className="t-etiqueta w-8 text-bruma">{String(i + 1).padStart(2, "0")}</span>
                      <span className="t-h2 transition-transform duration-700 ease-[var(--ease-hover)] group-hover:translate-x-3 group-aria-[current=page]:italic">
                        {it.etiqueta(t)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="menu-ilustracion flex flex-col justify-between gap-8">
            <Emblema className="hidden w-full max-w-[22rem] self-center text-frailejon/80 md:block" trazo={0.6} />
            <div className="flex flex-col gap-5">
              <SelectorIdioma lang={lang} etiqueta={t.nav.idioma} />
              <Link
                href={ruta(lang, "showroom")}
                onClick={() => cerrar(false)}
                className="boton boton-claro self-start"
              >
                {t.nav.agendar}
              </Link>
              <p className="secundario text-sm">{t.showroom.direccion}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
