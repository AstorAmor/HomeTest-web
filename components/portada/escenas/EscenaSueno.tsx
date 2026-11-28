"use client";

import { escalon, useFases } from "@/components/inicio/escenas/animacion";

export interface DatosSueno {
  estado: string;
  titulo: string;
  total: string;
  fases: { nombre: string; duracion: string }[];
  pasos: string;
  pasos_valor: string;
  dias: string[];
  pulso: string;
  pulso_valor: string;
}

// Paso «Mide» de la portada 2027: el reloj sincroniza y se dibuja la noche por fases (profundo, ligero,
// REM y despierto, de abajo arriba como en las apps de sueño), con su reparto; debajo, los pasos de la
// semana y el pulso en reposo. Colores de la app, apagados: jade, oro y marfil.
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

export default function EscenaSueno({ datos, activa }: { datos: DatosSueno; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA);
  let x = 0;
  const tramos = NOCHE.map(([f, m]) => {
    const t = { f, x: (x / TOTAL) * W, w: (m / TOTAL) * W };
    x += m;
    return t;
  });

  return (
    <div className="vidrio entra w-[80%] p-[1.2em] sm:w-[62%]" data-on={fase >= 1}>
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

      <div className="mt-[0.9em] grid grid-cols-[1.4fr_1fr] gap-[0.9em] border-t border-text/10 pt-[0.8em]">
        <div className="entra" data-on={fase >= 3}>
          <div className="flex items-baseline justify-between gap-[0.4em]">
            <span className="text-[0.76em] text-text-muted">{datos.pasos}</span>
            <span className="text-[0.95em] font-medium tabular-nums">{datos.pasos_valor}</span>
          </div>
          <div className="mt-[0.45em] flex h-[2.4em] items-end gap-[0.25em]">
            {SEMANA.map((v, i) => (
              <span key={i} className="flex flex-1 flex-col items-center gap-[0.2em]">
                <span
                  className="w-full rounded-[0.2em] transition-[height] duration-700 ease-out"
                  style={{
                    height: fase >= 3 ? `${(v / 10.5) * 1.6}em` : "0.15em",
                    backgroundColor: i === SEMANA.length - 1 ? "#83D6B4" : "rgb(131 214 180 / 0.35)",
                    transitionDelay: fase >= 3 ? `${i * 70}ms` : "650ms",
                  }}
                />
                <span className="text-[0.55em] leading-none text-text-muted">{datos.dias[i]}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="entra flex flex-col justify-between" data-on={fase >= 4}>
          <span className="text-[0.76em] text-text-muted">{datos.pulso}</span>
          <span className="text-[1.35em] font-light tabular-nums">{datos.pulso_valor}</span>
        </div>
      </div>
    </div>
  );
}
