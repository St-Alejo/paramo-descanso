"use client";

import { usePathname } from "next/navigation";
import { locales, traducirRuta, type Locale } from "@/lib/i18n";

/** ES · EN. Conserva la configuración (query) y la posición aproximada de scroll. */
export function SelectorIdioma({
  lang,
  etiqueta,
  className,
}: {
  lang: Locale;
  etiqueta: string;
  className?: string;
}) {
  const pathname = usePathname() ?? `/${lang}`;
  return (
    <nav aria-label={etiqueta} className={className}>
      <ul className="flex items-center gap-1 t-etiqueta">
        {locales.map((l, i) => {
          const actual = l === lang;
          const href = traducirRuta(pathname, l);
          return (
            <li key={l} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">·</span>}
              <a
                href={href}
                hrefLang={l}
                lang={l}
                aria-current={actual ? "true" : undefined}
                data-idioma={l}
                data-sin-cortina=""
                className={`inline-flex min-h-11 min-w-9 items-center justify-center px-1 transition-opacity duration-500 ${
                  actual ? "opacity-100" : "opacity-55 hover:opacity-100"
                }`}
                onClick={(e) => {
                  if (actual) {
                    e.preventDefault();
                    return;
                  }
                  const h = document.documentElement.scrollHeight - innerHeight;
                  try {
                    sessionStorage.setItem("paramo-scroll", String(h > 0 ? scrollY / h : 0));
                  } catch {}
                  e.currentTarget.href = href + location.search + location.hash;
                }}
              >
                {l.toUpperCase()}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
