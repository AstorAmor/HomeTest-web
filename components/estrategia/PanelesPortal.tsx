import c from "@/content/profesionales.json";

// El portal del profesional, por dentro (/profesionales, comentarios de Astor del 28/11): agenda,
// entrenamiento y menú semanal, dibujados con código y datos de ejemplo, con el cristal oscuro de la app
// (.vidrio). Sin videollamada ni nada que el encargo web dé por bloqueado (Anexo C, apartado 4.2).

const p = c.portal;

function Tarjeta({ titulo, extra, children }: { titulo: string; extra: string; children: React.ReactNode }) {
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

export function PanelAgenda() {
  const a = p.agenda;
  return (
    <Tarjeta titulo={a.titulo} extra={a.dia}>
      <ul className="space-y-2">
        {a.citas.map((cita, i) => (
          <li key={cita.hora} className="flex items-center gap-3 rounded-xl border border-text/10 px-3 py-2.5">
            <span className="w-11 shrink-0 text-xs font-semibold tabular-nums text-accent">{cita.hora}</span>
            <span className={`h-8 w-0.5 shrink-0 rounded-full ${i === 0 ? "bg-accent" : "bg-text/20"}`} />
            <span className="min-w-0">
              <span className="block truncate font-medium">{cita.paciente}</span>
              <span className="block truncate text-xs text-text-muted">{cita.tipo}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold/40 px-3 py-1 text-xs text-gold">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        {a.solicitud}
      </p>
    </Tarjeta>
  );
}

export function PanelEntreno() {
  const e = p.entreno;
  return (
    <Tarjeta titulo={e.titulo} extra={e.sesion}>
      <table className="w-full text-left text-[13px]">
        <thead>
          <tr className="text-[11px] uppercase tracking-[0.08em] text-text-muted">
            {e.cabecera.map((h, i) => (
              <th key={h} className={`pb-2 font-semibold ${i ? "pl-3 text-right" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-text/10">
          {e.filas.map((f) => (
            <tr key={f[0]}>
              {f.map((v, i) => (
                <td key={i} className={`py-2 ${i ? "whitespace-nowrap pl-3 text-right tabular-nums text-text-muted" : "font-medium"}`}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Tarjeta>
  );
}

export function PanelDieta() {
  const d = p.dieta;
  return (
    <Tarjeta titulo={d.titulo} extra={d.dia}>
      <ul className="space-y-2.5">
        {d.comidas.map((m) => (
          <li key={m.nombre}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">{m.nombre}</p>
            <p className="mt-0.5">{m.plato}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-text/10 pt-3">
        {d.macros.map((m) => (
          <div key={m.nombre}>
            <p className="text-[11px] text-text-muted">{m.nombre}</p>
            <p className="font-semibold tabular-nums">{m.valor}</p>
          </div>
        ))}
      </div>
    </Tarjeta>
  );
}
