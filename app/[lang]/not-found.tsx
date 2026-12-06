import Link from "next/link";
import { Emblema } from "@/components/ui/Emblema";

export default function NoEncontrada() {
  return (
    <section className="contenedor flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-32">
      <Emblema className="w-20 text-ocre" />
      <h1 className="t-h2">
        Esta ruta se perdió en la <em>niebla</em>
      </h1>
      <p className="secundario">La página que buscas no existe o cambió de lugar. · This page doesn’t exist.</p>
      <Link href="/es" className="boton boton-primario">
        Volver al inicio
      </Link>
    </section>
  );
}
