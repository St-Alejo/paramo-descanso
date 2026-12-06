import Image from "next/image";
import Link from "next/link";
import hero from "@/public/img/hero-paramo.jpg";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { PalabrasEnMascara, plano } from "@/components/ui/Acento";
import { Sello } from "@/components/ui/Sello";

export function Hero({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section
      id="hero"
      data-tema-seccion="oscuro"
      data-testid="hero"
      className="hero oscuro relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div className="absolute inset-0" data-hero-imagen="">
        <Image
          src={hero}
          alt={t.hero.alt}
          priority
          fetchPriority="high"
          quality={70}
          sizes="100vw"
          placeholder="blur"
          className="size-full object-cover object-[50%_60%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,33,29,0.55)_0%,rgba(27,33,29,0.35)_38%,rgba(27,33,29,0.72)_100%)]"
        />
      </div>

      <div className="contenedor relative z-10 mt-auto grid gap-10 pb-12 pt-36 md:grid-cols-[1fr_auto] md:items-end md:pb-16">
        <div data-hero-texto="">
          <p className="t-etiqueta mb-6 text-bruma" data-hero-in="" style={{ "--i": 0 } as React.CSSProperties}>
            {t.hero.etiqueta}
          </p>
          <h1 className="t-display max-w-[11ch]" data-hero-titulo="" aria-label={plano(t.hero.titulo)}>
            <PalabrasEnMascara texto={t.hero.titulo} />
          </h1>
          <p className="t-lead mt-7 max-w-[42ch] text-niebla/85" data-hero-in="" style={{ "--i": 1 } as React.CSSProperties}>
            {t.hero.texto}
          </p>
          <div className="mt-9 flex flex-wrap gap-3" data-hero-in="" style={{ "--i": 2 } as React.CSSProperties}>
            <Link href={ruta(lang, "showroom")} className="boton boton-claro" data-testid="cta-hero">
              {t.hero.cta}
            </Link>
            <Link href={`${ruta(lang, "inicio")}#coleccion`} className="boton boton-borde">
              {t.hero.cta2}
            </Link>
          </div>
        </div>
        <div className="flex items-end justify-between gap-8 md:flex-col md:items-end" data-hero-in="" style={{ "--i": 3 } as React.CSSProperties}>
          <Sello texto={t.hero.sello} className="w-24 text-frailejon md:w-32" />
          <span className="t-etiqueta flex items-center gap-3 text-bruma">
            {t.comun.desliza}
            <span aria-hidden="true" className="relative block h-10 w-px overflow-hidden bg-niebla/20">
              <span className="linea-desliza absolute inset-0 bg-niebla" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
