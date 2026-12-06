import type { Metadata } from "next";
import Image from "next/image";
import foto from "@/public/img/editorial-cuarto.jpg";
import { getDict } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";
import { MAPA, WHATSAPP_VISIBLE, enlaceWhatsApp } from "@/lib/whatsapp";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { FormularioCita } from "@/components/showroom/FormularioCita";

export async function generateMetadata({ params }: PageProps<"/[lang]/showroom">): Promise<Metadata> {
  const lang = await leerLang(params);
  const p = getDict(lang).meta.paginas.showroom;
  return metaPagina(lang, "showroom", { titulo: p.t, descripcion: p.d });
}

export default async function ShowroomPagina({ params }: PageProps<"/[lang]/showroom">) {
  const lang = await leerLang(params);
  const t = getDict(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: "Páramo — casa de descanso",
    description: t.meta.descripcion,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cra. 9 #69-42",
      addressLocality: "Bogotá",
      addressRegion: "Quinta Camacho",
      addressCountry: "CO",
    },
    telephone: WHATSAPP_VISIBLE,
    openingHours: "Mo-Sa 10:00-18:00",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CabeceraPagina etiqueta={t.showroom.etiqueta.replace(/^\(\d+\)\s*/, "")} titulo={t.showroom.titulo} texto={t.showroom.texto} />
      <section className="contenedor grid gap-12 pb-24 md:grid-cols-12 md:pb-32">
        <div className="flex flex-col gap-8 md:col-span-5">
          <figure className="relative aspect-[4/5] overflow-hidden rounded-[4px]" data-revelar-clip="">
            <Image src={foto} alt={t.showroom.alt} sizes="(min-width: 768px) 40vw, 100vw" quality={65} placeholder="blur" className="size-full object-cover" />
          </figure>
          <address className="flex flex-col gap-1 not-italic">
            <span className="font-semibold">{t.showroom.direccion}</span>
            <span className="secundario">{t.showroom.horario}</span>
            <a href={MAPA} target="_blank" rel="noopener noreferrer" className="enlace mt-2 self-start">
              {t.comun.comoLlegar} ↗
            </a>
            <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className="enlace self-start">
              WhatsApp {WHATSAPP_VISIBLE}
            </a>
          </address>
        </div>
        <div className="rounded-[4px] bg-lana p-6 md:col-span-6 md:col-start-7 md:p-10">
          <FormularioCita lang={lang} />
        </div>
      </section>
    </>
  );
}
