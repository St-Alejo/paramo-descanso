"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";
import { firmezas, getModelo, medidas, modelos, tamanos, type Firmeza, type ModeloSlug } from "@/lib/productos";
import { calcularPrecio, configAQuery, formatoCOP, leerConfig, type Config } from "@/lib/precio";
import { enlaceWhatsApp, plantilla } from "@/lib/whatsapp";
import { CorteColchon } from "@/components/ui/CorteColchon";
import { Precio } from "./Precio";

type Props = {
  lang: Locale;
  /** En la ficha de producto el modelo es fijo. */
  modeloFijo?: ModeloSlug;
  idPrefijo?: string;
  /** Se notifica cada cambio (visor 3D). */
  onCambio?: (c: Config) => void;
};

function Grupo<T extends string>({
  nombre,
  leyenda,
  opciones,
  valor,
  etiqueta,
  onChange,
  testid,
}: {
  nombre: string;
  leyenda: string;
  opciones: readonly T[];
  valor: T;
  etiqueta: (v: T) => string;
  onChange: (v: T) => void;
  testid: string;
}) {
  return (
    <fieldset className="flex flex-col gap-3" data-testid={testid}>
      <legend className="t-etiqueta mb-3 opacity-75">{leyenda}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => (
          <label key={o} className="opcion relative">
            <input
              type="radio"
              name={nombre}
              value={o}
              checked={valor === o}
              onChange={() => onChange(o)}
              className="peer absolute inset-0 cursor-pointer opacity-0"
            />
            <span className="pointer-events-none flex min-h-11 items-center rounded-full border border-current/25 px-4 text-[0.95rem] transition-colors duration-500 ease-[var(--ease-hover)] peer-checked:border-current peer-checked:bg-current/10 peer-checked:font-semibold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ocre">
              {etiqueta(o)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Configurador({ lang, modeloFijo, idPrefijo = "cfg", onCambio }: Props) {
  const t = getDict(lang);
  const c = t.configurador;
  const inicial: Config = useMemo(() => {
    const m = getModelo(modeloFijo ?? "chingaza")!;
    return { modelo: m.slug, tamano: "queen", firmeza: m.firmezaBase, dosLados: false, firmezaB: "firme" };
  }, [modeloFijo]);
  const [cfg, setCfg] = useState<Config>(inicial);
  const tocado = useRef(false);

  // Restaura desde la URL (?m=&t=&f=&d=&fb=) al montar. Va en un efecto a propósito: la página es
  // SSG y el HTML lleva la configuración por defecto; leer la URL en el render rompería la hidratación.
  useEffect(() => {
    const leida = leerConfig(new URLSearchParams(location.search), inicial);
    if (modeloFijo) leida.modelo = modeloFijo;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza con la URL tras hidratar
    setCfg(leida);
  }, [inicial, modeloFijo]);

  // Persiste en la URL sin crear historial.
  useEffect(() => {
    onCambio?.(cfg);
    if (!tocado.current) return;
    const url = new URL(location.href);
    const q = new URLSearchParams(configAQuery(cfg));
    if (modeloFijo) q.delete("m");
    url.search = q.toString();
    history.replaceState(history.state, "", url);
  }, [cfg, modeloFijo, onCambio]);

  const cambiar = (p: Partial<Config>) => {
    tocado.current = true;
    setCfg((prev) => ({ ...prev, ...p }));
  };

  const modelo = getModelo(cfg.modelo)!;
  const precio = calcularPrecio(modelo, cfg.tamano, cfg.dosLados);
  const nombreFirmeza = (f: Firmeza) => t.comun.firmezas[f];
  const textoFirmeza = cfg.dosLados ? `${nombreFirmeza(cfg.firmeza)} / ${nombreFirmeza(cfg.firmezaB)}` : nombreFirmeza(cfg.firmeza);
  const mensaje = plantilla(c.mensaje, {
    modelo: modelo.nombre,
    tamano: t.comun.tamanos[cfg.tamano],
    medidas: medidas[cfg.tamano],
    firmeza: textoFirmeza.toLowerCase(),
    precio: formatoCOP(precio, lang),
  });

  return (
    <div className="configurador grid gap-10 lg:grid-cols-[1.1fr_1fr]" data-testid="configurador" data-firmeza={cfg.firmeza} data-tamano={cfg.tamano} data-dos-lados={cfg.dosLados ? "1" : "0"}>
      <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()} aria-label={c.resumen}>
        {!modeloFijo && (
          <Grupo
            nombre={`${idPrefijo}-modelo`}
            leyenda={c.modelo}
            opciones={modelos.map((m) => m.slug)}
            valor={cfg.modelo}
            etiqueta={(v) => getModelo(v)!.nombre}
            onChange={(v) => cambiar({ modelo: v, firmeza: getModelo(v)!.firmezaBase })}
            testid="grupo-modelo"
          />
        )}
        <Grupo
          nombre={`${idPrefijo}-firmeza`}
          leyenda={cfg.dosLados ? c.ladoA : c.firmeza}
          opciones={firmezas}
          valor={cfg.firmeza}
          etiqueta={nombreFirmeza}
          onChange={(v) => cambiar({ firmeza: v })}
          testid="grupo-firmeza"
        />
        <div className="flex flex-col gap-3">
          <label className="flex min-h-11 cursor-pointer items-center gap-4">
            <span className="relative inline-flex">
              <input
                type="checkbox"
                role="switch"
                checked={cfg.dosLados}
                onChange={(e) => cambiar({ dosLados: e.target.checked })}
                className="peer absolute inset-0 cursor-pointer opacity-0"
                aria-describedby={`${idPrefijo}-dos-ayuda`}
                data-testid="interruptor-dos-lados"
              />
              <span className="pointer-events-none block h-7 w-12 rounded-full border border-current/40 transition-colors duration-500 peer-checked:bg-current/15 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ocre" />
              <span className="pointer-events-none absolute left-1 top-1 size-5 rounded-full bg-current transition-transform duration-500 ease-[var(--ease-calma)] peer-checked:translate-x-5" />
            </span>
            <span className="font-semibold">{c.dosLados}</span>
          </label>
          <p id={`${idPrefijo}-dos-ayuda`} className="text-sm opacity-75">
            {c.dosLadosAyuda}
          </p>
        </div>
        {cfg.dosLados && (
          <Grupo
            nombre={`${idPrefijo}-firmeza-b`}
            leyenda={c.ladoB}
            opciones={firmezas}
            valor={cfg.firmezaB}
            etiqueta={nombreFirmeza}
            onChange={(v) => cambiar({ firmezaB: v })}
            testid="grupo-firmeza-b"
          />
        )}
        <Grupo
          nombre={`${idPrefijo}-tamano`}
          leyenda={c.tamano}
          opciones={tamanos}
          valor={cfg.tamano}
          etiqueta={(v) => `${t.comun.tamanos[v]} · ${medidas[v].replace(" cm", "")}`}
          onChange={(v) => cambiar({ tamano: v })}
          testid="grupo-tamano"
        />
      </form>

      <aside className="flex flex-col gap-6 rounded-[4px] border border-current/15 p-6 md:p-8" aria-live="polite">
        <CorteColchon
          firmeza={cfg.firmeza}
          firmezaB={cfg.firmezaB}
          dosLados={cfg.dosLados}
          lana={modelo.lana}
          className="w-full"
          titulo={c.corte}
        />
        <div>
          <p className="t-etiqueta opacity-75">{c.resumen}</p>
          <p className="t-h3 mt-2" data-testid="resumen">
            {modelo.nombre} · {t.comun.tamanos[cfg.tamano]} · {textoFirmeza}
          </p>
          <p className="mt-1 text-sm opacity-75">{medidas[cfg.tamano]}</p>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-current/15 pt-5">
          <span className="t-etiqueta opacity-75">{c.total}</span>
          <Precio valor={precio} lang={lang} />
        </div>
        <a
          href={enlaceWhatsApp(mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="boton boton-primario"
          data-testid="whatsapp-configurador"
        >
          {t.comun.agendarWhatsApp}
        </a>
        <p className="text-sm opacity-75">{c.nota}</p>
      </aside>
    </div>
  );
}
