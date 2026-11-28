"use client";

import { Contador, useFases } from "@/components/inicio/escenas/animacion";

export interface DatosValores {
  ejemplo: string;
  marcador: string;
  unidad: string;
  valores: number[];
  hitos: string[];
  rango_lab: string;
  rango_saludable: string;
  estado: string;
  relacion_titulo: string;
  relaciones: { texto: string; fuente: string }[];
}

// Paso «Entiende» de la portada 2027: un valor con su histórico (tres análisis), sobre dos bandas: el
// rango de referencia del laboratorio (claro) y el rango saludable de las guías (jade, más estrecho).
// Debajo, con qué de tu día a día se cruza. Datos de ejemplo, sin semáforo.
const FASES_ESCENA = [700, 1500, 1500, 1500, 900, 900, 3600] as const;

const W = 300;
const H = 140;
const MAX = 90;
const LAB: [number, number] = [15, 90];
const SALUDABLE: [number, number] = [40, 75];
const XS = [24, 150, 276];
const y = (v: number) => H - 8 - (Math.min(v, MAX) / MAX) * (H - 16);

export default function EscenaValores({ datos, activa }: { datos: DatosValores; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA);
  const k = Math.max(0, Math.min(datos.valores.length - 1, fase - 1));
  const ys = datos.valores.map(y);
  const tramos = XS.slice(1).map((x, i) => {
    const x0 = XS[i];
    const m = (x - x0) / 2;
    return `M${x0} ${ys[i]} C ${x0 + m} ${ys[i]}, ${x - m} ${ys[i + 1]}, ${x} ${ys[i + 1]}`;
  });

  return (
    <div className="flex w-[82%] flex-col gap-[0.6em] sm:w-[62%]">
      <div className="vidrio entra p-[1.15em]" data-on={fase >= 1}>
        <div className="flex items-start justify-between gap-[0.8em]">
          <div>
            <p className="text-[1.15em] font-medium">{datos.marcador}</p>
            <span className="mt-[0.3em] inline-block rounded-full border border-text/15 px-[0.65em] py-[0.2em] text-[0.62em] font-semibold uppercase tracking-[0.1em] text-text-muted">
              {datos.ejemplo}
            </span>
          </div>
          <p className="text-[2em] font-light leading-none tabular-nums">
            <Contador key={k} desde={k > 0 ? datos.valores[k - 1] : 0} hasta={datos.valores[k]} activo={fase >= 1} duracion={1300} />
            <span className="ml-[0.3em] text-[0.4em] font-normal text-text-muted">{datos.unidad}</span>
          </p>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="mt-[0.6em] h-auto w-full overflow-visible" aria-hidden>
          <rect x="0" y={y(LAB[1])} width={W} height={y(LAB[0]) - y(LAB[1])} rx="6" fill="rgb(240 239 230)" opacity="0.1" />
          <rect x="0" y={y(SALUDABLE[1])} width={W} height={y(SALUDABLE[0]) - y(SALUDABLE[1])} rx="6" fill="#83D6B4" opacity="0.3" />
          {tramos.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#F0EFE6" strokeWidth="1.8" strokeLinecap="round" pathLength={1} className="trazo trazo-lento" data-on={fase >= i + 2} />
          ))}
          {XS.map((x, i) => {
            const on = fase >= i + 1;
            return (
              <g key={x} className="transition-opacity duration-500" style={{ opacity: on ? 1 : 0, transitionDelay: on && i > 0 ? "1200ms" : "0ms" }}>
                <circle cx={x} cy={ys[i]} r="4.5" fill={i === XS.length - 1 ? "#83D6B4" : "#F7F3E6"} stroke="#0F2722" strokeWidth="2" />
              </g>
            );
          })}
        </svg>
        <div className="mt-[0.2em] flex justify-between px-[0.2em] text-[0.62em] text-text-muted">
          {datos.hitos.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>

        <div className="mt-[0.6em] flex flex-wrap gap-x-[1em] gap-y-[0.25em] text-[0.66em] text-text-muted">
          <span className="flex items-center gap-[0.4em]">
            <span className="h-[0.7em] w-[1.1em] rounded-[0.2em] bg-text/20" />
            {datos.rango_lab}
          </span>
          <span className="flex items-center gap-[0.4em]">
            <span className="h-[0.7em] w-[1.1em] rounded-[0.2em] bg-accent/60" />
            {datos.rango_saludable}
          </span>
        </div>
        <p className="entra mt-[0.6em] text-[0.82em] font-medium text-accent" data-on={fase >= 4}>
          {datos.estado}
        </p>
      </div>

      <div className="vidrio entra ml-[12%] p-[1em]" data-on={fase >= 5}>
        <p className="etiqueta-escena">{datos.relacion_titulo}</p>
        <ul className="mt-[0.5em] space-y-[0.45em]">
          {datos.relaciones.map((r, i) => (
            <li key={r.texto} className="entra flex items-center justify-between gap-[0.6em]" data-on={fase >= 5 + i}>
              <span className="text-[0.86em] font-medium">{r.texto}</span>
              <span className="shrink-0 rounded-full border border-text/15 px-[0.6em] py-[0.15em] text-[0.64em] font-medium text-text-muted">{r.fuente}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
