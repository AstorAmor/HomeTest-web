import Image from "next/image";
import Reveal from "@/components/landing/Reveal";
import Container from "@/components/ui/Container";
import c from "@/content/profesionales.json";
import { FichaPaciente, PanelAgenda, PanelEntreno, PanelDieta, PanelVideollamada, Tarjeta } from "./PanelesPortal";
import PanelEjercicios from "./PanelEjercicios";

// El portal por dentro en cada página de especialidad (/profesionales/<rol>, Astor, 30/11): reutiliza los
// paneles de /profesionales y suma lo propio de cada una. Entrenamiento: biblioteca de ejercicios con el
// mapa de músculos, programa de la semana y videollamada informal desde el gimnasio. Nutrición: menú de la
// semana con fotos, macros y videollamada informal. Medicina: videoconsulta y analíticas. Psicología:
// agenda y ficha. Datos de ejemplo en content/profesionales.json → portal_roles.

const r = c.portal_roles;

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

function PanelMenuSemana() {
  const s = r["dietista-nutricionista"].semana;
  return (
    <Tarjeta titulo={s.titulo} extra={s.extra}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {s.dias.map((d) => (
          <li key={d.dia}>
            <Image src={d.foto} alt="" width={240} height={180} className="aspect-[4/3] w-full rounded-xl object-cover ring-1 ring-text/15" />
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">{d.dia}</p>
            <p className="text-[13px] leading-snug">{d.plato}</p>
            <p className="text-[11px] tabular-nums text-text-muted">{d.kcal}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 border-t border-text/10 pt-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">{s.tentempies_titulo}</p>
        <ul className="mt-2 flex flex-wrap gap-3">
          {s.tentempies.map((t) => (
            <li key={t.plato} className="flex items-center gap-2">
              <Image src={t.foto} alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-cover ring-1 ring-text/15" />
              <span className="text-[13px]">{t.plato}</span>
            </li>
          ))}
        </ul>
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

export default function PortalRol({ rol }: { rol: string }) {
  let paneles: JSX.Element[] = [];
  if (rol === "entrenador") {
    const e = r.entrenador;
    paneles = [<PanelEjercicios key="ej" />, <PanelVideollamada key="v" v={e.videollamada} />, <PanelPrograma key="p" />, <PanelEntreno key="e" />, <PanelAgenda key="a" a={e.agenda} />];
  } else if (rol === "dietista-nutricionista") {
    const n = r["dietista-nutricionista"];
    paneles = [<PanelMenuSemana key="s" />, <PanelVideollamada key="v" v={n.videollamada} />, <PanelMacros key="m" />, <PanelDieta key="d" />, <PanelAgenda key="a" a={n.agenda} />];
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
        {/* El primer panel (el propio de la especialidad) ocupa todo el ancho; el resto, de dos en dos */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {paneles.map((pn, i) => (
            <Reveal key={i} delay={Math.min(i, 3) * 80} className={i === 0 && paneles.length % 2 === 1 ? "md:col-span-2" : ""}>
              {pn}
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-text-muted">{r.nota}</p>
      </Container>
    </section>
  );
}
