/** Acordeón con <details name> nativo: exclusivo, accesible y funcional sin JS. */
export function Acordeon({ items, nombre }: { items: ReadonlyArray<{ q: string; a: string }>; nombre: string }) {
  return (
    <div className="border-t border-turba/15" data-fade-grupo="">
      {items.map((it) => (
        <details key={it.q} name={nombre} className="acordeon border-b border-turba/15" data-fade-item="">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-left">
            <span className="font-display text-[1.3rem] leading-snug md:text-[1.5rem]" style={{ fontVariationSettings: '"opsz" 36, "SOFT" 100' }}>
              {it.q}
            </span>
            <svg aria-hidden="true" viewBox="0 0 20 20" className="icono-mas size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M10 3v14M3 10h14" />
            </svg>
          </summary>
          <div className="min-h-0">
            <p className="secundario max-w-[60ch] pb-6">{it.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
