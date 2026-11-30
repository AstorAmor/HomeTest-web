"use client";

import { escalon, useFases } from "@/components/inicio/escenas/animacion";

export interface DatosMide {
  analitica: {
    titulo: string;
    detalle: string;
    en_rango: number;
    fuera: number;
    en_rango_texto: string;
    fuera_texto: string;
    rango: string;
    // min y max: el rango de referencia del laboratorio; escala: lo que abarca la barra
    marcadores: { nombre: string; valor: string; unidad: string; n: number; min: number; max: number; escala: [number, number]; estado: string }[];
  };
  sueno: { titulo: string; total: string; fases: { nombre: string; minutos: number }[] };
  pasos: { titulo: string; valor: string; objetivo: string };
  reloj: string;
  corazon: { titulo: string; reposo: string; valor: string; unidad: string; hrv: string; hrv_valor: string };
}

// Paso 01 de la portada 2027 (Astor, 30/11): la analítica es la protagonista. A la izquierda, una tarjeta
// alta con el círculo de la app (valores en rango y fuera de rango) y tres marcadores de ejemplo, cada uno
// sobre el rango de referencia del laboratorio. A la derecha, lo que llega solo del reloj: el sueño como
// reparto de fases, los pasos con su objetivo y el corazón (pulso en reposo y HRV).
// Nada se valora: solo «en rango» o «fuera de rango», en jade y oro, sin rojo. El círculo no lleva cifra:
// la web no anuncia el número de biomarcadores mientras el panel no esté cerrado con el laboratorio.
// En el móvil, la analítica ocupa el ancho y lo del reloj va debajo.
const FASES_ESCENA = [250, 700, 300, 300, 300, 300, 1] as const;

const R = 17;
const LARGO = 2 * Math.PI * R;
const COLOR_FASE = ["#2F8F70", "#D8B978", "rgb(131 214 180 / 0.55)", "rgb(240 239 230 / 0.5)"];
const PROGRESO_PASOS = 0.84;

export default function EscenaMide({ datos, activa }: { datos: DatosMide; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA, false);
  const a = datos.analitica;
  const total = a.en_rango + a.fuera;
  const minutos = datos.sueno.fases.reduce((s, f) => s + f.minutos, 0) || 1;

  return (
    <div className="grid w-[90%] grid-cols-2 gap-[0.6em] sm:w-[80%] sm:grid-cols-[1.25fr_1fr] sm:grid-rows-3">
      {/* La analítica */}
      <div className="vidrio col-span-2 p-[1.1em] sm:col-span-1 sm:row-span-3">
        <div className="flex items-center gap-[0.8em]">
          <span className="relative flex h-[3.4em] w-[3.4em] shrink-0 items-center justify-center">
            <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
              <circle cx="20" cy="20" r={R} fill="none" stroke="#D8B978" strokeWidth="3.5" />
              <circle
                cx="20"
                cy="20"
                r={R}
                fill="none"
                stroke="#83D6B4"
                strokeWidth="3.5"
                strokeDasharray={LARGO}
                strokeDashoffset={fase >= 1 ? LARGO * (1 - a.en_rango / total) : LARGO}
                style={{ transition: fase >= 1 ? "stroke-dashoffset 1100ms ease-out" : "none" }}
              />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block text-[1.02em] font-medium leading-tight">{a.titulo}</span>
            <span className="block text-[0.66em] text-text-muted">{a.detalle}</span>
            <span className="mt-[0.2em] flex flex-wrap gap-x-[0.8em] text-[0.68em] text-text-muted">
              <span className="flex items-center gap-[0.35em]">
                <span className="h-[0.6em] w-[0.6em] rounded-full bg-accent" /> {a.en_rango_texto}
              </span>
              <span className="flex items-center gap-[0.35em]">
                <span className="h-[0.6em] w-[0.6em] rounded-full bg-gold" /> {a.fuera_texto}
              </span>
            </span>
          </span>
        </div>

        <ul className="mt-[0.8em] space-y-[0.75em] border-t border-text/10 pt-[0.75em]">
          {a.marcadores.map((m, i) => {
            const [e0, e1] = m.escala;
            const pos = (v: number) => `${Math.max(0, Math.min(100, ((v - e0) / (e1 - e0)) * 100))}%`;
            const dentro = m.n >= m.min && m.n <= m.max;
            const on = fase >= i + 2;
            return (
              <li key={m.nombre} className="entra" data-on={on} style={escalon(on, 0)}>
                <div className="flex items-baseline justify-between gap-[0.6em]">
                  <span className="text-[0.84em] font-medium">{m.nombre}</span>
                  <span className="whitespace-nowrap text-[0.84em] tabular-nums">
                    {m.valor} <span className="text-[0.78em] text-text-muted">{m.unidad}</span>
                  </span>
                </div>
                {/* La barra: en jade, el rango de referencia del laboratorio; el punto, tu resultado */}
                <div className="relative mt-[0.45em] h-[0.4em] rounded-full bg-text/10">
                  <span className="absolute inset-y-0 rounded-full bg-accent/45" style={{ left: pos(m.min), right: `calc(100% - ${pos(m.max)})` }} />
                  <span
                    className="absolute top-1/2 h-[0.95em] w-[0.95em] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.14em] border-[#0E2A24] transition-[left] duration-700 ease-out"
                    style={{ left: on ? pos(m.n) : pos(m.min), backgroundColor: dentro ? "#83D6B4" : "#D8B978" }}
                  />
                </div>
                <p className="mt-[0.35em] text-[0.62em]" style={{ color: dentro ? "#83D6B4" : "#D8B978" }}>
                  {m.estado}
                </p>
              </li>
            );
          })}
        </ul>
        <p className="mt-[0.7em] flex items-center gap-[0.5em] text-[0.6em] text-text-muted">
          <span className="h-[0.6em] w-[1.4em] rounded-full bg-accent/45" />
          {a.rango}
        </p>
      </div>

      {/* Sueño: reparto de fases */}
      <div className="vidrio col-span-2 p-[0.9em] sm:col-span-1">
        <p className="mb-[0.45em] flex items-center gap-[0.45em] text-[0.56em] font-semibold uppercase tracking-[0.1em] text-text-muted">
          <span className="latido h-[0.6em] w-[0.6em] rounded-full bg-accent" style={{ animationPlayState: activa ? "running" : "paused" }} />
          {datos.reloj}
        </p>
        <div className="flex items-baseline justify-between gap-[0.5em]">
          <p className="text-[0.9em] font-medium">{datos.sueno.titulo}</p>
          <p className="text-[1.05em] font-light tabular-nums">{datos.sueno.total}</p>
        </div>
        <div className="mt-[0.5em] flex h-[0.6em] gap-[0.12em] overflow-hidden rounded-full">
          {datos.sueno.fases.map((f, i) => (
            <span
              key={f.nombre}
              className="h-full origin-left rounded-[0.15em] transition-transform duration-700 ease-out"
              style={{ width: `${(f.minutos / minutos) * 100}%`, backgroundColor: COLOR_FASE[i % COLOR_FASE.length], transform: fase >= 1 ? "scaleX(1)" : "scaleX(0)", transitionDelay: `${i * 90}ms` }}
            />
          ))}
        </div>
        <ul className="mt-[0.45em] flex flex-wrap gap-x-[0.8em] gap-y-[0.15em]">
          {datos.sueno.fases.map((f, i) => (
            <li key={f.nombre} className="flex items-center gap-[0.35em] text-[0.6em] text-text-muted">
              <span className="h-[0.6em] w-[0.6em] rounded-full" style={{ backgroundColor: COLOR_FASE[i % COLOR_FASE.length] }} />
              {f.nombre}
            </li>
          ))}
        </ul>
      </div>

      {/* Pasos, con su objetivo */}
      <div className="vidrio flex items-center gap-[0.7em] p-[0.9em]">
        <svg viewBox="0 0 40 40" className="h-[2.9em] w-[2.9em] shrink-0 -rotate-90" aria-hidden>
          <circle cx="20" cy="20" r={R} fill="none" stroke="rgb(240 239 230 / 0.12)" strokeWidth="3.5" />
          <circle
            cx="20"
            cy="20"
            r={R}
            fill="none"
            stroke="#83D6B4"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={LARGO}
            strokeDashoffset={fase >= 1 ? LARGO * (1 - PROGRESO_PASOS) : LARGO}
            style={{ transition: fase >= 1 ? "stroke-dashoffset 1300ms ease-out 200ms" : "none" }}
          />
        </svg>
        <span>
          <span className="block text-[0.74em] text-text-muted">{datos.pasos.titulo}</span>
          <span className="block text-[1.2em] font-light leading-tight tabular-nums">{datos.pasos.valor}</span>
          <span className="block text-[0.6em] text-text-muted">{datos.pasos.objetivo}</span>
        </span>
      </div>

      {/* Corazón: pulso en reposo y HRV */}
      <div className="vidrio p-[0.9em]">
        <div className="flex items-center justify-between">
          <p className="text-[0.74em] text-text-muted">{datos.corazon.titulo}</p>
          <svg viewBox="0 0 24 24" className="corazon-late h-[1.05em] w-[1.05em] text-[#E58A7B]" style={{ animationPlayState: activa ? "running" : "paused" }} fill="currentColor" aria-hidden>
            <path d="M12 20.5s-8-4.7-8-10.6A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.9c0 5.900-8 10.600-8 10.600Z" />
          </svg>
        </div>
        <div className="mt-[0.15em] flex items-end justify-between gap-[0.5em]">
          <span>
            <span className="text-[1.5em] font-light leading-none tabular-nums">{datos.corazon.valor}</span>
            <span className="ml-[0.25em] text-[0.62em] text-text-muted">{datos.corazon.unidad}</span>
            <span className="block text-[0.58em] text-text-muted">{datos.corazon.reposo}</span>
          </span>
          <span className="text-right">
            <span className="block text-[0.86em] font-medium leading-none tabular-nums text-accent">{datos.corazon.hrv_valor}</span>
            <span className="mt-[0.2em] block text-[0.58em] text-text-muted">{datos.corazon.hrv}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
