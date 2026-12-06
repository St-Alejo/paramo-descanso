"use client";

import { formatoCOP } from "@/lib/precio";
import type { Locale } from "@/lib/i18n";

export function Precio({ valor, lang }: { valor: number; lang: Locale }) {
  return (
    <span className="t-cifra text-[clamp(1.75rem,3vw,2.5rem)]" data-testid="precio" data-valor={valor}>
      {formatoCOP(valor, lang)}
    </span>
  );
}
