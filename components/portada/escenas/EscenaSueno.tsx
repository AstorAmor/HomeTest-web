"use client";

import { escalon, useFases } from "@/components/inicio/escenas/animacion";

export interface DatosSueno {
  estado: string;
  titulo: string;
  total: string;
  fases: { nombre: string; duracion: string }[];
  pasos: string;
  pasos_valor: string;
  pasos_objetivo: string;
  dias: string[];
  pulso: string;
  pulso_reposo: string;
  pulso_valor: string;
  pulso_unidad: string;
  hrv: string;
  hrv_valor: string;
  pulso_dia: string;
}

// Paso «Mide» de la portada 2027, en tres tarjetas (comentarios de Astor del 29/11): el sueño por fases
// (profundo, ligero, REM y despierto, de abajo arriba como en las apps de sueño); los pasos, con su anillo
// de objetivo y la semana; y el pulso, más grande: en reposo, HRV, un corazón que late y la curva del día
// (una curva de pulsaciones, no un electrocardiograma: la app no hace esa prueba).
// Colores de la app, apagados: jade, oro y marfil.
const FASES_ESCENA = [700, 1800, 1100, 1100, 3600] as const;

// Nivel de cada fase (0 arriba) y su color
const NIVEL: Record<string, number> = { despierto: 0, rem: 1, ligero: 2, profundo: 3 };
const COLOR: Record<string, string> = {
  despierto: "rgb(240 239 230 / 0.55)",
  rem: "#D8B978",
  ligero: "rgb(131 214 180 / 0.55)",
  profundo: "#2F8F70",
};
const ORDEN = ["profundo", "rem", "ligero", "despierto"];

// La noche de ejemplo, en minutos (suma 444 = 7 h 24 min)
const NOCHE: [string, number][] = [
  ["ligero", 18], ["profundo", 46], ["ligero", 26], ["rem", 18], ["ligero", 34], ["profundo", 34],
  ["ligero", 22], ["rem", 24], ["despierto", 6], ["ligero", 40], ["profundo", 22], ["ligero", 30],
  ["rem", 28], ["ligero", 36], ["despierto", 9], ["ligero", 25], ["rem", 26],
];
const TOTAL = NOCHE.reduce((s, [, m]) => s + m, 0);

// Pasos de la semana, en miles (el último, hoy)
const SEMANA = [6.2, 8.9, 7.4, 10.1, 5.8, 9.3, 8.4];

const W = 300;
const FILA = 15;

// Objetivo de pasos: 8412 de 10 000
const PROGRESO = 0.84;
const R = 17;
const LARGO = 2 * Math.PI * R;

// Pulso de las últimas 24 h (lpm): bajo de noche, picos al moverse
const DIA = [58, 55, 53, 52, 54, 53, 55, 62, 74, 70, 68, 72, 88, 76, 70, 69, 73, 71, 104, 118, 92, 74, 66, 60];
const PW = 200;
const PH = 46;
const CURVA = DIA.map((v, i) => `${i ? "L" : "M"}${((i / (DIA.length - 1)) * PW).toFixed(1)} ${(PH - 3 - ((v - 48) / 74) * (PH - 6)).toFixed(1)}`).join(" ");

export default function EscenaSueno({ datos, activa }: { datos: DatosSueno; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA);
  let x = 0;
  const tramos = NOCHE.map(([f, m]) => {
    const t = { f, x: (x / TOTAL) * W, w: (m / TOTAL) * W };
    x += m;
    return t;
  });

  return (
    <div className="flex w-[88%] flex-col gap-[0.6em] sm:w-[66%]">
      <div className="vidrio entra p-[1.1em]" data-on={fase >= 1}>
      <span className="inline-flex items-center gap-[0.5em] text-[0.68em] font-semibold uppercase tracking-[0.1em] text-text-muted">
        <span className="latido h-[0.5em] w-[0.5em] rounded-full bg-accent" />
        {datos.estado}
      </span>
      <div className="mt-[0.7em] flex items-baseline justify-between gap-[0.8em]">
        <p className="text-[1.05em] font-medium">{datos.titulo}</p>
        <p className="text-[1.5em] font-light leading-none tabular-nums">{datos.total}</p>
      </div>

      {/* Hipnograma: cada tramo, una barra a la altura de su fase; se descubre de izquierda a derecha */}
      <svg
        viewBox={`0 0 ${W} ${FILA * 4}`}
        className="mt-[0.8em] h-auto w-full ease-out"
        style={{
          clipPath: fase >= 1 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          transition: fase >= 1 ? "clip-path 1600ms ease-out" : "clip-path 0s 650ms",
        }}
        aria-hidden
      >
        {[0, 1, 2, 3].map((n) => (
          <line key={n} x1="0" x2={W} y1={n * FILA + FILA / 2} y2={n * FILA + FILA / 2} stroke="rgb(240 239 230 / 0.08)" />
        ))}
        {tramos.map((t, i) => (
          <rect key={i} x={t.x} y={NIVEL[t.f] * FILA + 2} width={Math.max(1.5, t.w - 0.8)} height={FILA - 4} rx="2.5" fill={COLOR[t.f]} />
        ))}
      </svg>

      <ul className="mt-[0.7em] grid grid-cols-2 gap-x-[1em] gap-y-[0.3em]">
        {ORDEN.map((clave, i) => {
          const f = datos.fases[i];
          return (
            <li key={clave} className="entra flex items-center justify-between gap-[0.5em] text-[0.76em]" data-on={fase >= 2} style={escalon(fase >= 2, i, 120)}>
              <span className="flex items-center gap-[0.45em] text-text-muted">
                <span className="h-[0.6em] w-[0.6em] rounded-full" style={{ backgroundColor: COLOR[clave] }} />
                {f.nombre}
              </span>
              <span className="font-medium tabular-nums">{f.duracion}</span>
            </li>
          );
        })}
      </ul>

      </div>

      <div className="grid grid-cols-[1fr_1.3fr] gap-[0.6em]">
        {/* Pasos: anillo de objetivo y la semana */}
        <div className="vidrio entra p-[1em]" data-on={fase >= 3}>
          <p className="text-[0.95em] font-medium">{datos.pasos}</p>
          <div className="mt-[0.5em] flex items-center gap-[0.7em]">
            <svg viewBox="0 0 40 40" className="h-[3.2em] w-[3.2em] shrink-0 -rotate-90" aria-hidden>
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
                strokeDashoffset={fase >= 3 ? LARGO * (1 - PROGRESO) : LARGO}
                style={{ transition: fase >= 3 ? "stroke-dashoffset 1300ms ease-out 200ms" : "stroke-dashoffset 0s 650ms" }}
              />
            </svg>
            <span>
              <span className="block text-[1.3em] font-light leading-none tabular-nums">{datos.pasos_valor}</span>
              <span className="mt-[0.3em] block text-[0.68em] text-text-muted">{datos.pasos_objetivo}</span>
            </span>
          </div>
          <div className="mt-[0.7em] flex h-[1.9em] items-end gap-[0.22em]">
            {SEMANA.map((v, i) => (
              <span key={i} className="flex flex-1 flex-col items-center gap-[0.2em]">
                <span
                  className="w-full rounded-[0.2em] transition-[height] duration-700 ease-out"
                  style={{
                    height: fase >= 3 ? `${(v / 10.5) * 1.2}em` : "0.15em",
                    backgroundColor: i === SEMANA.length - 1 ? "#83D6B4" : "rgb(131 214 180 / 0.35)",
                    transitionDelay: fase >= 3 ? `${i * 70}ms` : "650ms",
                  }}
                />
                <span className="text-[0.52em] leading-none text-text-muted">{datos.dias[i]}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Pulso: en reposo en grande, HRV, un corazón que late y la curva del día */}
        <div className="vidrio entra flex flex-col p-[1em]" data-on={fase >= 4}>
          <div className="flex items-center justify-between">
            <p className="text-[0.95em] font-medium">{datos.pulso}</p>
            <svg viewBox="0 0 24 24" className="corazon-late h-[1.25em] w-[1.25em] text-[#E58A7B]" style={{ animationPlayState: activa ? "running" : "paused" }} fill="currentColor" aria-hidden>
              <path d="M12 20.5s-8-4.700-8-10.600A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.900c0 5.900-8 10.600-8 10.600Z" />
            </svg>
          </div>
          <div className="mt-[0.35em] flex items-end justify-between gap-[0.6em]">
            <span>
              <span className="text-[2.1em] font-light leading-none tabular-nums">{datos.pulso_valor}</span>
              <span className="ml-[0.3em] text-[0.72em] text-text-muted">{datos.pulso_unidad}</span>
              <span className="block text-[0.66em] text-text-muted">{datos.pulso_reposo}</span>
            </span>
            <span className="text-right">
              <span className="block text-[1.05em] font-medium leading-none tabular-nums text-accent">{datos.hrv_valor}</span>
              <span className="mt-[0.25em] block text-[0.66em] text-text-muted">{datos.hrv}</span>
            </span>
          </div>
          <svg
            viewBox={`0 0 ${PW} ${PH}`}
            className="mt-[0.5em] h-auto w-full overflow-visible"
            style={{
              clipPath: fase >= 4 ? "inset(-10% 0 -10% 0)" : "inset(-10% 100% -10% 0)",
              transition: fase >= 4 ? "clip-path 1700ms ease-out 250ms" : "clip-path 0s 650ms",
            }}
            aria-hidden
          >
            <path d={`${CURVA} L${PW} ${PH} L0 ${PH} Z`} fill="rgb(229 138 123 / 0.12)" />
            <path d={CURVA} fill="none" stroke="#E58A7B" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <p className="mt-[0.3em] text-[0.6em] text-text-muted">{datos.pulso_dia}</p>
        </div>
      </div>
    </div>
  );
}
