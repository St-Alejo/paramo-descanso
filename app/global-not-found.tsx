import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Schibsted_Grotesk } from "next/font/google";
import { Emblema } from "@/components/ui/Emblema";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT", "WONK"], variable: "--font-fraunces" });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });

export const metadata: Metadata = {
  title: "Página no encontrada · Páramo",
  description: "Esta ruta se perdió en la niebla.",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${fraunces.variable} ${schibsted.variable}`}>
      <body>
        <main className="contenedor flex min-h-svh flex-col items-start justify-center gap-6" data-testid="pagina-404">
          <Emblema className="w-20 text-ocre" />
          <h1 className="t-h2">
            Esta ruta se perdió en la <em>niebla</em>
          </h1>
          <p className="secundario">
            La página que buscas no existe o cambió de lugar. <span lang="en">This page doesn’t exist.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/es" className="boton boton-primario">
              Volver al inicio
            </Link>
            <Link href="/en" lang="en" className="boton boton-borde">
              Back home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
