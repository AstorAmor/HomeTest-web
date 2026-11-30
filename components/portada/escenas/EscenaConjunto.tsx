"use client";

import { useFases } from "@/components/inicio/escenas/animacion";

export interface DatosConjunto {
  ejemplo: string;
  titulo: string;
  periodo: string;
  hitos: string[];
  carriles: { nombre: string; fuente: string; valor: string }[];
  frase: string;
  consulta: { profesional: string; tipo: string; foto: string; explicacion_titulo: string; explicacion: string };
}

// Paso «Entiende» de la portada 2027: los datos vistos en conjunto, con su frase de coincidencia, nunca de
// causa: Kuova enseña qué cambia a la vez; qué implica lo dice tu profesional, que aparece debajo, en
// videoconsulta (Astor, 30/11). Desde la cuarta tanda del 30/11 («no añadas correlaciones que no existen;
// pon también cosas malas»): unas semanas de más estrés y, a la vez, menos sueño profundo, una VFC más baja
// y menos energía, relaciones bien documentadas. Las líneas llevan el ruido de una medida diaria.
const FASES_ESCENA = [250, 150, 450, 450, 450, 500, 1] as const;

const W = 220;
const H = 26;
const DIAS = 42;

// Una serie diaria de 0 a 1: la tendencia (sube o baja a partir de la semana 3) más un ruido fijo
function serie(semilla: number, desde: number, hasta: number) {
  let x = semilla;
  return Array.from({ length: DIAS }, (_, d) => {
    x = (x * 9301 + 49297) % 233280;
    const ruido = (x / 233280 - 0.5) * 0.24;
    const t = d < 14 ? 0 : (d - 14) / (DIAS - 15);
    return Math.max(0.04, Math.min(0.96, desde + (hasta - desde) * t + ruido));
  });
}
// Estrés sube; sueño profundo, VFC y energía bajan
const SERIES = [serie(11, 0.3, 0.78), serie(23, 0.68, 0.3), serie(37, 0.7, 0.34), serie(51, 0.66, 0.26)];
const COLOR = ["#D8B978", "#83D6B4", "#5FB4C9", "#F0EFE6"];

const punto = (s: number[], i: number) => [4 + (i / (s.length - 1)) * (W - 8), H - 3 - s[i] * (H - 6)] as const;
const trazo = (s: number[]) => s.map((_, i) => `${i ? "L" : "M"}${punto(s, i).map((n) => n.toFixed(1)).join(" ")}`).join(" ");

export default function EscenaConjunto({ datos, activa }: { datos: DatosConjunto; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA, false);

  return (
    <div className="flex w-[88%] flex-col gap-[0.5em] sm:w-[64%] sm:text-[0.9em]">
    <div className="vidrio p-[1.1em]">
      <div className="flex items-baseline justify-between gap-[0.8em]">
        <p className="text-[1.1em] font-medium">{datos.titulo}</p>
        <p className="text-[0.68em] text-text-muted">
          {datos.periodo} · {datos.ejemplo}
        </p>
      </div>

      <div className="mt-[0.7em] space-y-[0.55em]">
        {datos.carriles.map((c, i) => {
          const on = fase >= i + 2;
          const datosSerie = SERIES[i % SERIES.length];
          return (
            <div key={c.nombre} className="entra" data-on={on}>
              <div className="flex items-baseline justify-between gap-[0.6em]">
                <span className="flex items-baseline gap-[0.5em]">
                  <span className="h-[0.55em] w-[0.55em] shrink-0 translate-y-[-0.05em] rounded-full" style={{ backgroundColor: COLOR[i] }} />
                  <span className="text-[0.86em] font-medium">{c.nombre}</span>
                  <span className="text-[0.62em] text-text-muted">{c.fuente}</span>
                </span>
                <span className="text-[0.78em] tabular-nums text-text-muted">{c.valor}</span>
              </div>
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="mt-[0.2em] h-auto w-full overflow-visible"
                style={{
                  clipPath: on ? "inset(-20% 0 -20% 0)" : "inset(-20% 100% -20% 0)",
                  transition: on ? "clip-path 1200ms ease-out 150ms" : "clip-path 0s 650ms",
                }}
                aria-hidden
              >
                {/* La franja de las semanas en las que cambian */}
                <rect x={punto(datosSerie, 14)[0]} y="0" width={W - punto(datosSerie, 14)[0]} height={H} rx="2" fill="rgb(240 239 230 / 0.045)" />
                <path d={trazo(datosSerie)} fill="none" stroke={COLOR[i % COLOR.length]} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={punto(datosSerie, DIAS - 1)[0]} cy={punto(datosSerie, DIAS - 1)[1]} r="2.4" fill={COLOR[i % COLOR.length]} />
              </svg>
            </div>
          );
        })}
      </div>

      <div className="mt-[0.3em] flex justify-between px-[0.2em] text-[0.6em] uppercase tracking-[0.08em] text-text-muted">
        {datos.hitos.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>

      <div className="entra mt-[0.8em] border-t border-text/10 pt-[0.7em]" data-on={fase >= 6}>
        <p className="text-[0.88em] font-medium leading-snug">{datos.frase}</p>
      </div>
    </div>

      {/* Un profesional te lo explica: la videoconsulta y el valor del que habláis */}
      <div className="vidrio entra ml-[10%] flex items-center gap-[0.8em] p-[0.8em]" data-on={fase >= 6}>
        <span className="relative h-[4.6em] w-[6em] shrink-0 overflow-hidden rounded-[0.6em] ring-1 ring-text/15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={datos.consulta.foto} alt="" loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute bottom-[0.25em] left-[0.25em] flex items-center gap-[0.3em] rounded-full bg-black/55 px-[0.45em] py-[0.1em] text-[0.5em]">
            <span className="latido h-[0.55em] w-[0.55em] rounded-full bg-accent" style={{ animationPlayState: activa ? "running" : "paused" }} />
            {datos.consulta.tipo}
          </span>
        </span>
        <span className="min-w-0">
          <span className="block text-[0.86em] font-medium">{datos.consulta.profesional}</span>
          <span className="mt-[0.2em] block text-[0.62em] font-semibold uppercase tracking-[0.08em] text-gold">{datos.consulta.explicacion_titulo}</span>
          <span className="block text-[0.72em] leading-snug text-text-muted">{datos.consulta.explicacion}</span>
        </span>
      </div>
    </div>
  );
}
