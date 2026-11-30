import Image from "next/image";
import Reveal from "@/components/landing/Reveal";
import Container from "@/components/ui/Container";
import { prof as c, perezoso } from "@/lib/profesionales-servidor";
import { FichaPaciente, PanelAgenda, PanelVideollamada, Tarjeta } from "./PanelesPortal";
import PanelEjercicios from "./PanelEjercicios";

// El portal por dentro en cada página de especialidad (/profesionales/<rol>, Astor, 30/11): reutiliza los
// paneles de /profesionales y suma lo propio de cada una. Entrenamiento: biblioteca de ejercicios con el
// mapa de músculos, programa de la semana y videollamada informal desde el gimnasio. Nutrición: menú de la
// semana con fotos, macros y videollamada informal. Medicina: videoconsulta y analíticas. Psicología:
// agenda y ficha. Datos de ejemplo en content/profesionales.json → portal_roles.

const r = perezoso(() => c.portal_roles);

function PanelPrograma() {
  const pl = r.entrenador.plan;
  return (
    <Tarjeta titulo={pl.titulo} extra={pl.extra}>
      <p className="mb-3 text-xs text-text-muted">{pl.cliente}</p>
      <ul className="space-y-1.5">
        {pl.dias.map((d, i) => (
          <li key={i} className={`flex items-center gap-3 rounded-xl px-3 py-2 ${d.hecho === null ? "opacity-50" : "border border-text/10"}`}>
            <span className="w-4 shrink-0 text-xs font-semibold text-accent">{d.dia}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{d.sesion}</span>
              {d.detalle && <span className="block truncate text-xs text-text-muted">{d.detalle}</span>}
            </span>
            {d.hecho !== null && (
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${d.hecho ? "bg-accent text-on-accent" : "border border-text/25"}`}>
                {d.hecho && (
                  <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 10.5l3 3 7-7" />
                  </svg>
                )}
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-4 border-t border-text/10 pt-3">
        <div className="flex items-baseline justify-between text-xs">
          <span className="text-text-muted">{pl.cumplido}</span>
          <span className="font-semibold tabular-nums">{pl.cumplido_valor}</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-text/10">
          <div className="h-full rounded-full bg-accent" style={{ width: `${pl.cumplido_n * 100}%` }} />
        </div>
      </div>
    </Tarjeta>
  );
}

// Un botón o una píldora del portal, dibujados (no hacen nada)
function Pildora({ children, activa = false }: { children: React.ReactNode; activa?: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] ${activa ? "border-accent/60 bg-accent/10 text-accent" : "border-text/15 text-text-muted"}`}>{children}</span>;
}
function Asistente({ titulo, detalle }: { titulo: string; detalle: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gold/35 bg-gold/[0.06] p-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z" />
          <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block font-medium">{titulo}</span>
        <span className="mt-0.5 block text-xs leading-snug text-text-muted">{detalle}</span>
      </span>
    </div>
  );
}

// Entrenamiento: el programa, como en el editor del portal (ProWorkoutScreen y ProSetTable de la app):
// el borrador a partir del objetivo, cada serie con reps, kg y descanso, la progresión y la indicación
function PanelDefinicion() {
  const d = r.entrenador.definicion;
  return (
    <Tarjeta titulo={d.titulo} extra={d.extra}>
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Asistente titulo={d.asistente} detalle={d.asistente_detalle} />
          <div className="mt-3 flex flex-wrap gap-1.5">
            {d.ajustes.map((a) => (
              <Pildora key={a}>{a}</Pildora>
            ))}
          </div>
          <p className="mt-5 text-[11px] uppercase tracking-[0.08em] text-text-muted">{d.nota_titulo}</p>
          <p className="mt-1 rounded-lg border border-text/10 px-3 py-2 text-[13px]">{d.ejercicios[0].nota}</p>
          <p className="mt-4 inline-flex rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-on-accent">{d.enviar}</p>
        </div>
        <div className="space-y-3">
          {d.ejercicios.map((ej, k) => (
            <div key={ej.nombre} className={`rounded-xl border border-text/10 p-3 ${k ? "opacity-60" : ""}`}>
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium">{ej.nombre}</p>
                <span className="text-text-muted" aria-hidden>
                  ⋮
                </span>
              </div>
              <table className="mt-2 w-full text-left text-[13px]">
                <thead>
                  <tr className="text-[10.5px] uppercase tracking-[0.08em] text-text-muted">
                    {d.cabecera.map((h, i) => (
                      <th key={h} className={`pb-1 font-semibold ${i ? "text-right" : ""}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ej.series.map((f) => (
                    <tr key={f[0]} className="border-t border-text/10">
                      {f.map((v, i) => (
                        <td key={i} className={`py-1.5 tabular-nums ${i ? "text-right" : "text-text-muted"}`}>
                          {i === 1 || i === 2 ? <span className="rounded-md bg-text/[0.07] px-2 py-0.5">{v}</span> : v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {k === 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Pildora>+ {d.anadir}</Pildora>
                  {d.progresion.map((x, i) => (
                    <Pildora key={x} activa={i === 0}>
                      {x}
                    </Pildora>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Tarjeta>
  );
}

// Lo pautado frente a lo hecho, serie a serie (WorkoutReviewPanel de la app): marcas de hecho al estilo de
// las apps de gimnasio, la serie que supera o se queda corta, el orden distinto y lo que añade el cliente
const ESTADO: Record<string, { color: string; signo: string }> = {
  igual: { color: "#83D6B4", signo: "✓" },
  mas: { color: "#83D6B4", signo: "↑" },
  menos: { color: "#D8B978", signo: "↓" },
  extra: { color: "#8A6CF0", signo: "+" },
};
function PanelRevision() {
  const v = r.entrenador.revision;
  return (
    <Tarjeta titulo={v.titulo} extra={v.extra}>
      <p className="-mt-1 mb-3 text-xs text-text-muted">{v.resumen}</p>
      <div className="space-y-3">
        {v.ejercicios.map((ej) => (
          <div key={ej.nombre}>
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-medium">{ej.nombre}</p>
              {ej.marca && <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[10.5px] text-gold">{ej.marca}</span>}
            </div>
            <div className="mt-1.5 grid grid-cols-[1.4rem_1fr_1fr_1.6rem] gap-x-2 gap-y-1 text-[12.5px] tabular-nums">
              <span />
              <span className="text-[10.5px] uppercase tracking-[0.08em] text-text-muted">{v.pautado}</span>
              <span className="text-[10.5px] uppercase tracking-[0.08em] text-text-muted">{v.hecho}</span>
              <span />
              {ej.series.map(([pa, he, es], i) => (
                <div key={i} className="contents">
                  <span className="text-text-muted">{i + 1}</span>
                  <span className="text-text-muted">{pa}</span>
                  <span>{he}</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-bold text-ink" style={{ backgroundColor: ESTADO[es].color }}>
                    {ESTADO[es].signo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Tarjeta>
  );
}

// El informe en PDF que el cliente exporta desde su app (workoutExport de la app)
function PanelPdf() {
  const d = r.entrenador.pdf;
  return (
    <Tarjeta titulo={d.titulo} extra={d.extra}>
      <p className="text-[13px] text-text-muted">{d.texto}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {d.periodos.map((x, i) => (
          <Pildora key={x} activa={i === 2}>
            {x}
          </Pildora>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-[#FBFAF6] p-4 text-ink">
        <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-2">
          <span className="text-[11px] font-semibold tracking-[0.2em]">KUOVA</span>
          <span className="rounded bg-[#C8574B] px-1.5 py-0.5 text-[9px] font-bold text-white">PDF</span>
        </div>
        <p className="mt-2 text-[10px] text-ink/55">{d.archivo}</p>
        <table className="mt-2 w-full text-left text-[11.5px]">
          <thead>
            <tr className="text-[9.5px] uppercase tracking-[0.08em] text-ink/50">
              {d.cabecera.map((h, i) => (
                <th key={h} className={`pb-1 font-semibold ${i ? "text-right" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.filas.map((f) => (
              <tr key={f[0]} className="border-t border-ink/10">
                {f.map((x, i) => (
                  <td key={i} className={`py-1 ${i ? "text-right tabular-nums" : "font-medium"}`}>
                    {x}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Tarjeta>
  );
}

// Nutrición: el planificador del menú, como en el portal (ProDietScreen y dietPlanner de la app): el
// borrador a partir de la analítica y los objetivos, los ajustes (alergias, dieta, presupuesto, tiempo),
// la semana con sus platos, el resumen con el coste, la nota y el envío
function PanelPlanificador() {
  const d = r["dietista-nutricionista"].planificador;
  return (
    <Tarjeta titulo={d.titulo} extra={d.extra}>
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Asistente titulo={d.asistente} detalle={d.asistente_detalle} />
          <p className="mt-4 text-[11px] uppercase tracking-[0.08em] text-text-muted">{d.fuera_titulo}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {d.fuera.map((x) => (
              <span key={x} className="rounded-full border border-gold/45 px-2.5 py-1 text-[11.5px] text-gold">
                {x}
              </span>
            ))}
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-2">
            {d.ajustes.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-text/10 px-3 py-2">
                <dt className="text-[10.5px] uppercase tracking-[0.08em] text-text-muted">{k}</dt>
                <dd className="mt-0.5 text-[13px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          {/* La semana: una columna por día y una fila por comida */}
          <div className="grid grid-cols-[auto_repeat(7,1fr)] gap-x-1.5 gap-y-1.5">
            <span />
            {d.dias.map((x, i) => (
              <span key={i} className="text-center text-[11px] font-semibold text-text-muted">
                {x}
              </span>
            ))}
            {d.comidas.map((comida, f) => (
              <div key={comida} className="contents">
                <span className="self-center pr-1 text-[10.5px] text-text-muted">{comida}</span>
                {d.fotos.map((dia, i) => (
                  <Image key={i} src={`/images/portal/${dia[f]}.webp`} alt="" width={64} height={64} className="aspect-square w-full rounded-lg object-cover ring-1 ring-text/15" />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2 border-t border-text/10 pt-3">
            {d.resumen.map(([k, v]) => (
              <div key={k}>
                <p className="text-[10.5px] text-text-muted">{k}</p>
                <p className="font-semibold tabular-nums">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] uppercase tracking-[0.08em] text-text-muted">{d.nota_titulo}</p>
          <p className="mt-1 rounded-lg border border-text/10 px-3 py-2 text-[13px]">{d.nota}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-on-accent">{d.enviar}</span>
            <span className="text-xs text-text-muted">{d.envio}</span>
          </div>
        </div>
      </div>
    </Tarjeta>
  );
}

// Macros: el reparto de la media diaria en un anillo y la proteína de cada día frente al objetivo que pone
// el profesional (línea discontinua)
function PanelMacros() {
  const m = r["dietista-nutricionista"].macros;
  const COLORES = ["#83D6B4", "#D8B978", "#F0EFE6"];
  const R = 15.9;
  const L = 2 * Math.PI * R;
  let acum = 0;
  // El eje empieza en 60 g para que se vea la diferencia entre días
  const SUELO = 60;
  const max = Math.max(...m.dias.map((d) => Number(d[1])), m.objetivo_n) * 1.08;
  const alto = (v: number) => `${((v - SUELO) / (max - SUELO)) * 100}%`;
  return (
    <Tarjeta titulo={m.titulo} extra={m.extra}>
      <div className="flex items-center gap-5">
        <div className="relative h-28 w-28 shrink-0">
          <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="20" cy="20" r={R} fill="none" stroke="rgb(240 239 230 / 0.1)" strokeWidth="4.5" />
            {m.reparto.map((x, i) => {
              const largo = (x.pct / 100) * L;
              const el = <circle key={x.nombre} cx="20" cy="20" r={R} fill="none" stroke={COLORES[i]} strokeWidth="4.5" strokeDasharray={`${largo - 0.8} ${L}`} strokeDashoffset={-acum} />;
              acum += largo;
              return el;
            })}
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-semibold tabular-nums">{m.kcal}</span>
            <span className="text-[10px] text-text-muted">{m.kcal_unidad}</span>
          </span>
        </div>
        <ul className="flex-1 space-y-2">
          {m.reparto.map((x, i) => (
            <li key={x.nombre} className="flex items-center gap-2 text-[13px]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: COLORES[i] }} />
              <span className="flex-1">{x.nombre}</span>
              <span className="tabular-nums">{x.gramos}</span>
              <span className="w-9 text-right text-xs tabular-nums text-text-muted">{x.pct} %</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 border-t border-text/10 pt-3">
        <div className="flex items-baseline justify-between text-xs">
          <span className="font-semibold uppercase tracking-[0.08em] text-text-muted">{m.dias_titulo}</span>
          <span className="text-text-muted">{m.objetivo}</span>
        </div>
        <div className="relative mt-3 flex h-24 items-end gap-2">
          <span className="absolute inset-x-0 z-10 border-t-2 border-dashed border-gold" style={{ bottom: `calc(${alto(m.objetivo_n)} * 0.82 + 1rem)` }} />
          {m.dias.map(([d, v]) => (
            <div key={String(d) + v} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <div className="w-full rounded-t-md bg-accent/60" style={{ height: `calc(${alto(Number(v))} * 0.82)` }} />
              <span className="text-[10px] text-text-muted">{d}</span>
            </div>
          ))}
        </div>
      </div>
    </Tarjeta>
  );
}

// Analíticas del paciente para el médico: cada marcador sobre el rango del laboratorio, con el valor
// anterior en hueco. Nada se valora: solo «en rango» o «por debajo», en jade y oro.
function PanelAnaliticas() {
  const a = r.medico.analiticas;
  return (
    <Tarjeta titulo={a.titulo} extra={a.extra}>
      <ul className="space-y-3.5">
        {a.marcadores.map((x) => {
          const [e0, e1] = x.escala;
          const pos = (v: number) => `${Math.max(0, Math.min(100, ((v - e0) / (e1 - e0)) * 100))}%`;
          const dentro = x.n >= x.min && x.n <= x.max;
          return (
            <li key={x.nombre}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-medium">{x.nombre}</span>
                <span className="whitespace-nowrap tabular-nums">
                  <span className="mr-2 text-xs text-text-muted">
                    {a.anterior} {x.antes}
                  </span>
                  {x.valor} <span className="text-xs text-text-muted">{x.unidad}</span>
                </span>
              </div>
              <div className="relative mt-2 h-1.5 rounded-full bg-text/10">
                <span className="absolute inset-y-0 rounded-full bg-accent/40" style={{ left: pos(x.min), right: `calc(100% - ${pos(x.max)})` }} />
                <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-text/50" style={{ left: pos(x.m) }} />
                <span className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#0E2A24]" style={{ left: pos(x.n), backgroundColor: dentro ? "#83D6B4" : "#D8B978" }} />
              </div>
              <p className="mt-1 text-[11px]" style={{ color: dentro ? "#83D6B4" : "#D8B978" }}>
                {x.estado}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex items-center gap-2 border-t border-text/10 pt-3 text-[11px] text-text-muted">
        <span className="h-1.5 w-5 rounded-full bg-accent/40" />
        {a.rango}
      </p>
    </Tarjeta>
  );
}

// Los paneles que van a todo el ancho: la herramienta propia de cada especialidad
const ANCHOS = ["def", "plan"];

export default function PortalRol({ rol }: { rol: string }) {
  let paneles: JSX.Element[] = [];
  // Los de ANCHOS van a todo el ancho; el resto, de dos en dos
  if (rol === "entrenador") {
    const e = r.entrenador;
    paneles = [<PanelDefinicion key="def" />, <PanelRevision key="rev" />, <PanelVideollamada key="v" v={e.videollamada} />, <PanelEjercicios key="ej" e={e.ejercicios} />, <PanelPdf key="pdf" />, <PanelPrograma key="p" />, <PanelAgenda key="a" a={e.agenda} />];
  } else if (rol === "dietista-nutricionista") {
    const n = r["dietista-nutricionista"];
    // Primero los macros y la videollamada (Astor, 30/11); luego la herramienta del menú, a todo el ancho
    paneles = [<PanelMacros key="m" />, <PanelVideollamada key="v" v={n.videollamada} />, <PanelPlanificador key="plan" />, <PanelAgenda key="a" a={n.agenda} />];
  } else if (rol === "medico") {
    const m = r.medico;
    paneles = [<PanelVideollamada key="v" v={m.videollamada} />, <PanelAnaliticas key="an" />, <PanelAgenda key="a" a={m.agenda} />, <div key="f" className="[&_figure]:max-w-none"><FichaPaciente /></div>];
  } else if (rol === "psicologo") {
    paneles = [<PanelAgenda key="a" a={r.psicologo.agenda} />, <div key="f" className="[&_figure]:max-w-none"><FichaPaciente /></div>];
  }
  if (!paneles.length) return null;

  return (
    <section className="bg-bg-soft py-12 sm:py-20">
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-normal tracking-tight text-text sm:text-5xl">{r.titulo}</h2>
        </Reveal>
        {/* La herramienta propia, a todo el ancho; el resto, de dos en dos */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {paneles.map((pn, i) => (
            <Reveal key={i} delay={Math.min(i, 3) * 80} className={ANCHOS.includes(String(pn.key)) ? "md:col-span-2" : ""}>
              {pn}
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-text-muted">{r.nota}</p>
      </Container>
    </section>
  );
}
