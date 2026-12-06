export function Etiqueta({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`t-etiqueta ${className ?? ""}`} data-reveal="">
      {children}
    </p>
  );
}
