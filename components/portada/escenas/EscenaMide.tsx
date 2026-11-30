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
  historico: { titulo: string; subtitulo: string; unidad: string; min: number; puntos: { fecha: string; valor: string; n: number }[]; nota: string };
}

// Paso 01 de la portada 2027 (Astor, 30/11): solo la analítica. A la izquierda, el círculo de la app
// (valores en rango y fuera de rango, sin cifra: la web no anuncia el número de biomarcadores mientras el
// panel no esté cerrado con el laboratorio) y tres marcadores de ejemplo sobre el rango de referencia.
// A la derecha, uno de ellos desplegado: su histórico, analítica a analítica, con la banda del rango.
// Nada se valora: solo «en rango», «por debajo» o «por encima», en jade y oro, sin rojo.
// En el móvil, una tarjeta debajo de la otra.
const FASES_ESCENA = [250, 600, 300, 300, 400, 1] as const;

const R = 17;
const LARGO = 2 * Math.PI * R;
const HW = 200;
const HH = 130;

export default function EscenaMide({ datos, activa }: { datos: DatosMide; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA, false);
  const a = datos.analitica;
  const h = datos.historico;
  const total = a.en_rango + a.fuera || 1;

  // Histórico: el eje va de algo por debajo del valor más bajo a algo por encima del mínimo del rango,
  // para que se vea cuánto falta; la banda empieza en ese mínimo
  const valores = h.puntos.map((p) => p.n);
  const suelo = Math.min(...valores) * 0.7;
  const tope = Math.max(...valores, h.min) * 1.22;
  const x = (i: number) => 16 + (i / Math.max(1, h.puntos.length - 1)) * (HW - 32);
  const y = (v: number) => HH - 18 - ((v - suelo) / (tope - suelo)) * (HH - 34);
  const linea = h.puntos.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.n).toFixed(1)}`).join(" ");
  const histo = fase >= 4;

  return (
    <div className="grid w-[90%] gap-[0.6em] sm:w-[90%] sm:grid-cols-[1.08fr_1fr] sm:text-[1.12em]">
      {/* La analítica */}
      <div className="vidrio p-[1.1em]">
        <div className="flex items-center gap-[0.8em]">
          <svg viewBox="0 0 40 40" className="h-[3.2em] w-[3.2em] shrink-0 -rotate-90" aria-hidden>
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
          <span className="min-w-0">
            <span className="block text-[1.02em] font-medium leading-tight">{a.titulo}</span>
            <span className="block text-[0.66em] text-text-muted">{a.detalle}</span>
            <span className="mt-[0.2em] flex flex-wrap gap-x-[0.8em] text-[0.66em] text-text-muted">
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

      {/* Un marcador desplegado: su histórico */}
      <div className="vidrio flex flex-col p-[1.1em]">
        <div className="flex items-baseline justify-between gap-[0.6em]">
          <p className="text-[1.02em] font-medium">{h.titulo}</p>
          <p className="text-[0.66em] text-text-muted">{h.unidad}</p>
        </div>
        <p className="text-[0.66em] text-text-muted">{h.subtitulo}</p>
        <svg viewBox={`0 0 ${HW} ${HH}`} className="mt-[0.6em] h-auto w-full flex-1 overflow-visible" aria-hidden>
          {/* La banda del rango de referencia, de su mínimo hacia arriba */}
          <rect x="0" y="0" width={HW} height={y(h.min)} rx="4" fill="rgb(131 214 180 / 0.14)" />
          <line x1="0" x2={HW} y1={y(h.min)} y2={y(h.min)} stroke="rgb(131 214 180 / 0.5)" strokeWidth="0.8" strokeDasharray="3 3" />
          <path
            d={linea}
            fill="none"
            stroke="#F0EFE6"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={histo ? 0 : 1}
            style={{ transition: histo ? "stroke-dashoffset 1400ms ease-out" : "none" }}
          />
          {h.puntos.map((p, i) => {
            const dentro = p.n >= h.min;
            return (
              <g key={p.fecha} style={{ opacity: histo ? 1 : 0, transition: histo ? `opacity 400ms ease ${300 + i * 320}ms` : "none" }}>
                <circle cx={x(i)} cy={y(p.n)} r="3.6" fill={dentro ? "#83D6B4" : "#D8B978"} stroke="#0E2A24" strokeWidth="1.2" />
                <text x={x(i)} y={y(p.n) - 8} textAnchor="middle" fontSize="8.5" fill="#F0EFE6" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {p.valor}
                </text>
                <text x={x(i)} y={HH - 3} textAnchor="middle" fontSize="7" fill="rgb(150 166 158)">
                  {p.fecha}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-[0.5em] text-[0.66em] leading-snug text-text-muted">{h.nota}</p>
      </div>
    </div>
  );
}
