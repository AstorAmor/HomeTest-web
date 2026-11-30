"use client";

import { useFases } from "@/components/inicio/escenas/animacion";

export interface DatosConjunto {
  ejemplo: string;
  titulo: string;
  periodo: string;
  hitos: string[];
  carriles: { nombre: string; fuente: string; valor: string }[];
  rango: string;
  frase: string;
  consulta: { profesional: string; tipo: string; foto: string; explicacion_titulo: string; explicacion: string };
}

// Paso «Entiende» de la portada 2027 (29/11): los datos vistos en conjunto. Tres carriles sobre los mismos
// meses (un marcador de las analíticas, el sueño profundo del reloj y la energía del check-in) y una frase
// de coincidencia, nunca de causa: Kuova enseña qué cambia a la vez; qué implica lo dice tu profesional,
// que aparece debajo, en videoconsulta, explicando un valor (Astor, 30/11).
const FASES_ESCENA = [250, 150, 500, 500, 600, 1] as const;

const W = 220;
const H = 34;

// Cada carril, de 0 a 1 a lo largo de los meses. El marcador tiene tres puntos (tres analíticas);
// los otros dos, una línea continua (se miden cada día).
const SERIES: number[][] = [
  [0.12, 0.42, 0.8],
  [0.3, 0.26, 0.34, 0.4, 0.38, 0.5, 0.56, 0.62, 0.6, 0.72, 0.76],
  [0.34, 0.3, 0.4, 0.36, 0.48, 0.52, 0.5, 0.64, 0.68, 0.66, 0.78],
];
const COLOR = ["#D8B978", "#83D6B4", "#F0EFE6"];

const punto = (serie: number[], i: number) => [6 + (i / (serie.length - 1)) * (W - 12), H - 4 - serie[i] * (H - 8)] as const;
const trazo = (serie: number[]) => serie.map((_, i) => `${i ? "L" : "M"}${punto(serie, i).map((n) => n.toFixed(1)).join(" ")}`).join(" ");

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
          const serie = SERIES[i % SERIES.length];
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
                {/* En el marcador, la banda del rango del laboratorio */}
                {i === 0 && <rect x="0" y={H - 4 - 0.95 * (H - 8)} width={W} height={0.6 * (H - 8)} rx="3" fill="rgb(131 214 180 / 0.13)" />}
                <path d={trazo(serie)} fill="none" stroke={COLOR[i % COLOR.length]} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={i === 0 ? "1 5" : undefined} opacity={i === 2 ? 0.75 : 1} />
                {(i === 0 ? serie.map((_, k) => k) : [serie.length - 1]).map((k) => {
                  const [x, y] = punto(serie, k);
                  return <circle key={k} cx={x} cy={y} r={i === 0 ? 3 : 2.6} fill={COLOR[i]} />;
                })}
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

      <div className="entra mt-[0.8em] border-t border-text/10 pt-[0.7em]" data-on={fase >= 5}>
        <p className="flex items-center gap-[0.5em] text-[0.62em] text-text-muted">
          <span className="h-[0.7em] w-[1.4em] rounded-[0.2em] bg-accent/20" />
          {datos.rango}
        </p>
        <p className="mt-[0.5em] text-[0.88em] font-medium leading-snug">{datos.frase}</p>
      </div>
    </div>

      {/* Un profesional te lo explica: la videoconsulta y el valor del que habláis */}
      <div className="vidrio entra ml-[10%] flex items-center gap-[0.8em] p-[0.8em]" data-on={fase >= 5}>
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
