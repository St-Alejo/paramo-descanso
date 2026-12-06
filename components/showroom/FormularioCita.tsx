"use client";

import { useId, useMemo, useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";
import { modelos } from "@/lib/productos";
import { enlaceWhatsApp, plantilla } from "@/lib/whatsapp";

function manana() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** Compone el mensaje de WhatsApp en el dispositivo. No envía nada a ningún servidor. */
export function FormularioCita({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const f = t.showroom.form;
  const id = useId();
  const minimo = useMemo(() => manana(), []);
  const [errores, setErrores] = useState<{ nombre?: string; fecha?: string }>({});
  const [enlace, setEnlace] = useState<string | null>(null);

  return (
    <form
      noValidate
      data-testid="formulario-cita"
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        const nombre = String(datos.get("nombre") ?? "").trim();
        const fecha = String(datos.get("fecha") ?? "");
        const nuevos: typeof errores = {};
        if (!nombre) nuevos.nombre = f.errorNombre;
        if (!fecha || fecha < minimo) nuevos.fecha = f.errorFecha;
        setErrores(nuevos);
        if (Object.keys(nuevos).length) {
          const primero = e.currentTarget.querySelector<HTMLElement>(nuevos.nombre ? "[name=nombre]" : "[name=fecha]");
          primero?.focus();
          setEnlace(null);
          return;
        }
        const fechaTexto = new Intl.DateTimeFormat(lang === "es" ? "es-CO" : "en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        }).format(new Date(`${fecha}T12:00:00Z`));
        const modelo = String(datos.get("modelo"));
        const url = enlaceWhatsApp(
          plantilla(f.mensaje, {
            nombre,
            fecha: fechaTexto,
            franja: String(datos.get("franja")),
            modelo: modelo === "todos" ? f.todos.toLowerCase() : modelo,
          }),
        );
        setEnlace(url);
        window.open(url, "_blank", "noopener,noreferrer");
      }}
    >
      <h2 className="t-h3">{f.titulo}</h2>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-nombre`} className="t-etiqueta">
          {f.nombre}
        </label>
        <input
          id={`${id}-nombre`}
          name="nombre"
          autoComplete="given-name"
          required
          aria-invalid={errores.nombre ? true : undefined}
          aria-describedby={errores.nombre ? `${id}-nombre-error` : undefined}
          className="min-h-12 rounded-[4px] border border-turba/30 bg-niebla px-4 text-base aria-[invalid=true]:border-ruana"
        />
        {errores.nombre && (
          <p id={`${id}-nombre-error`} className="text-sm font-semibold text-ruana">
            {errores.nombre}
          </p>
        )}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-fecha`} className="t-etiqueta">
            {f.fecha}
          </label>
          <input
            id={`${id}-fecha`}
            name="fecha"
            type="date"
            min={minimo}
            required
            aria-invalid={errores.fecha ? true : undefined}
            aria-describedby={errores.fecha ? `${id}-fecha-error` : undefined}
            className="min-h-12 rounded-[4px] border border-turba/30 bg-niebla px-4 text-base aria-[invalid=true]:border-ruana"
          />
          {errores.fecha && (
            <p id={`${id}-fecha-error`} className="text-sm font-semibold text-ruana">
              {errores.fecha}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-franja`} className="t-etiqueta">
            {f.franja}
          </label>
          <select id={`${id}-franja`} name="franja" className="min-h-12 rounded-[4px] border border-turba/30 bg-niebla px-4 text-base">
            {f.franjas.map((fr) => (
              <option key={fr}>{fr}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-modelo`} className="t-etiqueta">
          {f.modelo}
        </label>
        <select id={`${id}-modelo`} name="modelo" defaultValue="todos" className="min-h-12 rounded-[4px] border border-turba/30 bg-niebla px-4 text-base">
          <option value="todos">{f.todos}</option>
          {modelos.map((m) => (
            <option key={m.slug} value={m.nombre}>
              {m.nombre}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="boton boton-primario self-start" data-testid="enviar-cita">
        {f.enviar}
      </button>
      <div aria-live="polite">
        {enlace && (
          <p className="flex flex-col gap-2 text-sm" data-testid="cita-lista">
            {f.listo}
            <a href={enlace} target="_blank" rel="noopener noreferrer" className="enlace self-start font-semibold text-musgo" data-testid="enlace-cita">
              wa.me ↗
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
