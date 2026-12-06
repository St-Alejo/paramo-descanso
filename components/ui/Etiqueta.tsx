export function Etiqueta({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`t-etiqueta flex items-center gap-3 ${className ?? ""}`} data-reveal="">
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  );
}
