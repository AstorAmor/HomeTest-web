// La tarjeta de cristal oscuro de los paneles del portal (sin datos: la usan también los de cliente)
export function Tarjeta({ titulo, extra, children }: { titulo: string; extra: string; children: React.ReactNode }) {
  return (
    <div className="vidrio flex h-full flex-col p-5 text-[14px]">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-base font-semibold">{titulo}</p>
        <p className="text-xs text-text-muted">{extra}</p>
      </div>
      <div className="mt-4 flex-1">{children}</div>
    </div>
  );
}
