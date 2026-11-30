import Image from "next/image";
import c from "@/content/profesionales.json";

// El portal del profesional, por dentro (/profesionales, comentarios de Astor del 28/11): agenda,
// videollamada, entrenamiento y menú semanal, dibujados con código y datos de ejemplo, con el cristal oscuro
// de la app (.vidrio). La videollamada se enseña por decisión de Astor (28/11), aunque el encargo web la
// daba por bloqueada (Anexo C, apartado 4.2). Nada de cobros, facturas ni recetas.

const p = c.portal;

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

// Agenda y videollamada aceptan los datos de cada especialidad (content/profesionales.json → portal_roles)
export function PanelAgenda({ a = p.agenda }: { a?: typeof p.agenda }) {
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

export function PanelVideollamada({ v = p.videollamada }: { v?: typeof p.videollamada }) {
  return (
    <Tarjeta titulo={v.titulo} extra={v.estado}>
      {/* La paciente y, en pequeño, el profesional: fotos generadas (no son personas reales), de gente
          corriente, con luz de casa y de consulta */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-text/10 bg-[rgb(12_32_28)]">
        <Image src={v.foto} alt={v.foto_alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
        <p className="absolute bottom-2 left-2.5 rounded-full bg-black/35 px-2 py-0.5 text-[11px]">{v.paciente}</p>
        <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/35 px-2 py-0.5 text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {v.duracion}
        </span>
        {/* Tu propia imagen, pequeña, en la esquina */}
        <div className="absolute bottom-2 right-2 h-[38%] w-[24%] overflow-hidden rounded-lg border border-white/40 bg-[rgb(22_46_40)] shadow-lg">
          <Image src={v.foto_tu} alt="" fill sizes="140px" className="object-cover" />
          <span className="absolute bottom-1 left-1 rounded-full bg-black/45 px-1.5 text-[10px]">{v.tu}</span>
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
    <Tarjeta titulo={d.titulo} extra={`${d.dia} · ${d.kcal}`}>
      {/* Cada comida con su foto (las de las recetas de la app) */}
      <ul className="space-y-3">
        {d.comidas.map((m) => (
          <li key={m.nombre} className="flex items-center gap-3">
            <Image src={m.foto} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-text/15" />
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">{m.nombre}</span>
              <span className="mt-0.5 block">{m.plato}</span>
            </span>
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

// Cabecera de /profesionales (29/11; con la evolución desde el 30/11, porque el profesional ve cómo cambia
// cada dato): lo que un paciente de ejemplo comparte con su profesional. Cinco datos a la vista y uno en gris, «no compartido»: enseña los datos y, a la vez, que decide el paciente.
const ICONO_FICHA: Record<string, JSX.Element> = {
  analitica: <path d="M12 3.5c3 3.6 5 6.6 5 9.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-9.2Z" />,
  sueno: <path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5Z" />,
  pasos: <path d="M8 3.5c1.8 0 2.6 2 2.4 4.3-.2 2-1 3-2.4 3s-2.3-1.1-2.4-3C5.4 5.5 6.2 3.5 8 3.5ZM16 9.5c1.8 0 2.6 2 2.4 4.3-.2 2-1 3-2.4 3s-2.3-1.1-2.4-3c-.2-2.3.6-4.3 2.4-4.3ZM6.6 13.5h2.8M14.6 19.5h2.8" />,
  entreno: <path d="M6.5 8v8M17.5 8v8M3.5 10v4M20.5 10v4M6.5 12h11" />,
  imagen: <path d="M4 4h16v16H4zM9 8v8M12 7v10M15 8v8" />,
  animo: <path d="M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM8.8 14.2q3.2 2.6 6.4 0" />,
};

function IconoFicha({ tipo, apagado }: { tipo: string; apagado?: boolean }) {
  return (
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${apagado ? "border border-dashed border-text/25 text-text-muted" : "bg-accent/15 text-accent"}`}>
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {ICONO_FICHA[tipo]}
      </svg>
    </span>
  );
}

// La evolución de cada dato, en pequeño: puntos unidos (analíticas, pocas medidas), línea (lo que se mide
// cada día) o barras (por semana). Sin serie (una imagen), la marca de «compartido».
function Evolucion({ serie, forma }: { serie?: number[]; forma?: string }) {
  if (!serie || serie.length < 2) {
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4.5 10.5l3.5 3.5 7.5-8" />
      </svg>
    );
  }
  const W = 72;
  const H = 28;
  const max = Math.max(...serie);
  const min = forma === "barras" ? 0 : Math.min(...serie);
  const y = (v: number) => H - 3 - ((v - min) / (max - min || 1)) * (H - 6);
  const x = (i: number) => 3 + (i / (serie.length - 1)) * (W - 6);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-7 w-[72px] shrink-0 text-accent" aria-hidden>
      {forma === "barras" ? (
        serie.map((v, i) => {
          const ancho = (W - 6) / serie.length - 3;
          return <rect key={i} x={3 + i * ((W - 6) / serie.length)} y={y(v)} width={ancho} height={H - 3 - y(v)} rx="1.5" fill="currentColor" opacity={i === serie.length - 1 ? 1 : 0.45} />;
        })
      ) : (
        <>
          <path d={serie.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={forma === "puntos" ? "1 4" : undefined} />
          {(forma === "puntos" ? serie.map((_, i) => i) : [serie.length - 1]).map((i) => (
            <circle key={i} cx={x(i)} cy={y(serie[i])} r="2.4" fill="currentColor" />
          ))}
        </>
      )}
    </svg>
  );
}

export function FichaPaciente() {
  const f = c.ficha;
  return (
    <figure className="w-full max-w-sm">
      <div className="vidrio p-5 text-[14px]">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-xs font-semibold text-accent ring-1 ring-accent/40">LM</span>
            <span>
              <span className="block font-semibold">{f.paciente}</span>
              <span className="block text-xs text-text-muted">{f.comparte}</span>
            </span>
          </p>
          <span className="text-right text-[11px] text-text-muted">
            <span className="block uppercase tracking-[0.1em]">{f.nota}</span>
            <span className="block">{f.periodo}</span>
          </span>
        </div>
        <ul className="mt-4 divide-y divide-text/10">
          {f.filas.map((fila) => (
            <li key={fila.titulo} className="flex items-center gap-3 py-2.5">
              <IconoFicha tipo={fila.tipo} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{fila.titulo}</span>
                <span className="block truncate text-xs text-text-muted">{fila.detalle}</span>
              </span>
              <Evolucion serie={"serie" in fila ? fila.serie : undefined} forma={"forma" in fila ? fila.forma : undefined} />
            </li>
          ))}
          <li className="flex items-center gap-3 py-2.5 opacity-60">
            <IconoFicha tipo="animo" apagado />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{f.oculto.titulo}</span>
              <span className="block truncate text-xs text-text-muted">{f.oculto.detalle}</span>
            </span>
          </li>
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-xs text-text-muted">{f.pie}</figcaption>
    </figure>
  );
}
