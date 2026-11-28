import c from "@/content/profesionales.json";

// El portal del profesional, por dentro (/profesionales, comentarios de Astor del 28/11): agenda,
// videollamada, entrenamiento y menú semanal, dibujados con código y datos de ejemplo, con el cristal oscuro
// de la app (.vidrio). La videollamada se enseña por decisión de Astor (28/11), aunque el encargo web la
// daba por bloqueada (Anexo C, apartado 4.2). Nada de cobros, facturas ni recetas.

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

export function PanelVideollamada() {
  const v = p.videollamada;
  return (
    <Tarjeta titulo={v.titulo} extra={v.estado}>
      {/* La imagen del paciente: un degradado con sus iniciales, sin fotos de personas */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-text/10 bg-[radial-gradient(circle_at_50%_40%,rgb(48_92_80),rgb(12_32_28)_75%)]">
        <div className="absolute left-1/2 top-[44%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent/20 text-lg font-semibold text-accent ring-1 ring-accent/40">
          {v.iniciales}
        </div>
        <p className="absolute bottom-2 left-2.5 rounded-full bg-black/35 px-2 py-0.5 text-[11px]">{v.paciente}</p>
        <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/35 px-2 py-0.5 text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {v.duracion}
        </span>
        {/* Tu propia imagen, pequeña, en la esquina */}
        <div className="absolute bottom-2 right-2 flex h-[34%] w-[26%] items-center justify-center rounded-lg border border-text/20 bg-[rgb(22_46_40)] text-[11px] text-text-muted">
          {v.tu}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-2.5">
        {[
          <path key="m" d="M12 4a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-5 0v-5A2.5 2.5 0 0 1 12 4Zm-6 7.5a6 6 0 0 0 12 0M12 17.5V20" />,
          <path key="c" d="M4 8h10v8H4zM14 11l6-3v8l-6-3" />,
          <path key="p" d="M4 6h16v10H8l-4 3z" />,
        ].map((d, i) => (
          <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full border border-text/15">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {d}
            </svg>
          </span>
        ))}
        <span className="flex h-9 w-12 items-center justify-center rounded-full bg-[#C8574B] text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 14.5c4.7-4 12.3-4 17 0l-2 2.2-3-1.4v-2.2a11 11 0 0 0-7 0v2.2l-3 1.4z" />
          </svg>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-text/10 px-3 py-2">
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.5c3 3.6 5 6.6 5 9.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-9.2Z" />
        </svg>
        <span className="min-w-0">
          <span className="block text-[11px] text-text-muted">{v.compartido_titulo}</span>
          <span className="block truncate font-medium">{v.compartido}</span>
        </span>
      </div>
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
