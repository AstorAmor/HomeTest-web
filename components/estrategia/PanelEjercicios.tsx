"use client";

import { useEffect, useRef, useState } from "react";
import { useEnPantalla, useMenosMovimiento } from "@/components/inicio/escenas/animacion";
import c from "@/content/profesionales.json";
import { Tarjeta } from "./PanelesPortal";

// Biblioteca de ejercicios del portal del entrenador (/profesionales/entrenador, Astor, 30/11: «más
// ejercicios, vinculados al avatar con los músculos señalados»). A la izquierda, la lista; a la derecha, el
// cuerpo por delante y por detrás con los músculos del ejercicio elegido: el principal, en jade; el
// secundario, en oro. A la vista va pasando solo de un ejercicio a otro; también se elige con un clic.
// Con «reducir movimiento» se queda en el primero. Dibujo propio, sin fotos de terceros.

const e = c.portal_roles.entrenador.ejercicios;
type Musculo = keyof typeof e.musculos;

// Las piezas del cuerpo, en un lienzo de 100 × 200 por figura. Cada músculo, una o dos formas simétricas.
type Forma = { cx: number; cy: number; rx: number; ry: number; rot?: number };
const par = (cx: number, cy: number, rx: number, ry: number, rot = 0): Forma[] => [
  { cx, cy, rx, ry, rot },
  { cx: 100 - cx, cy, rx, ry, rot: -rot },
];

const DELANTE: Partial<Record<Musculo, Forma[]>> = {
  hombros: par(31, 39, 7, 6.5),
  pecho: par(42.5, 47, 8.5, 7),
  biceps: par(25.5, 58, 4.3, 9, 10),
  antebrazos: par(21.5, 79, 3.6, 10.5, 8),
  abdominales: [
    { cx: 50, cy: 62, rx: 6, ry: 4.8 },
    { cx: 50, cy: 72, rx: 6, ry: 4.8 },
    { cx: 50, cy: 82, rx: 6, ry: 4.8 },
  ],
  oblicuos: par(39, 73, 3.6, 11),
  cuadriceps: par(42.5, 125, 7.2, 21, -3),
  gemelos: par(42.5, 168, 4.6, 14, -2),
};

const DETRAS: Partial<Record<Musculo, Forma[]>> = {
  trapecio: [{ cx: 50, cy: 35, rx: 13, ry: 6 }],
  hombros: par(31, 39, 7, 6.5),
  dorsales: par(41, 58, 8, 13, -8),
  triceps: par(25.5, 57, 4.3, 9, 10),
  antebrazos: par(21.5, 79, 3.6, 10.5, 8),
  lumbar: [{ cx: 50, cy: 82, rx: 6, ry: 7 }],
  gluteos: par(43, 103, 7.8, 8),
  isquios: par(42.5, 132, 7, 19, -3),
  gemelos: par(42.5, 167, 5.2, 13, -2),
};

function Figura({ formas, principal, secundario, etiqueta }: { formas: Partial<Record<Musculo, Forma[]>>; principal: string[]; secundario: string[]; etiqueta: string }) {
  const color = (m: string) => (principal.includes(m) ? "#83D6B4" : secundario.includes(m) ? "#D8B978" : "rgb(240 239 230 / 0.1)");
  return (
    <figure className="flex flex-col items-center">
      <svg viewBox="0 0 100 200" className="h-48 w-auto sm:h-56" aria-hidden>
        {/* La silueta: cabeza, cuello, manos y pies; el resto lo dibujan los músculos */}
        <g fill="rgb(240 239 230 / 0.07)" stroke="rgb(240 239 230 / 0.22)" strokeWidth="0.6">
          <circle cx="50" cy="17" r="9" />
          <rect x="45.5" y="25" width="9" height="7" rx="3" />
          <path d="M28 33 Q50 27 72 33 L68 92 Q50 98 32 92 Z" />
          <path d="M33 94 Q50 99 67 94 L64 186 L54 186 L50 112 L46 186 L36 186 Z" />
          <ellipse cx="19.5" cy="95" rx="3.4" ry="5" />
          <ellipse cx="80.5" cy="95" rx="3.4" ry="5" />
        </g>
        {(Object.entries(formas) as [Musculo, Forma[]][]).map(([m, fs]) =>
          fs.map((f, i) => (
            <ellipse
              key={m + i}
              cx={f.cx}
              cy={f.cy}
              rx={f.rx}
              ry={f.ry}
              transform={f.rot ? `rotate(${f.rot} ${f.cx} ${f.cy})` : undefined}
              fill={color(m)}
              stroke="rgb(14 42 36 / 0.9)"
              strokeWidth="0.8"
              style={{ transition: "fill 450ms ease" }}
            />
          )),
        )}
      </svg>
      <figcaption className="mt-1 text-[11px] uppercase tracking-[0.1em] text-text-muted">{etiqueta}</figcaption>
    </figure>
  );
}

export default function PanelEjercicios() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref, 0.3);
  const menos = useMenosMovimiento();
  const [sel, setSel] = useState(0);
  const [tocado, setTocado] = useState(false);

  useEffect(() => {
    if (!visible || menos || tocado) return;
    const t = setInterval(() => setSel((i) => (i + 1) % e.lista.length), 2600);
    return () => clearInterval(t);
  }, [visible, menos, tocado]);

  const ej = e.lista[sel];
  const nombre = (m: string) => e.musculos[m as Musculo] ?? m;

  return (
    <div ref={ref} className="h-full">
      <Tarjeta titulo={e.titulo} extra={e.extra}>
        <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="flex items-center gap-2 rounded-full border border-text/15 px-3 py-1.5 text-xs text-text-muted">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4 4" />
              </svg>
              {e.buscar}
            </p>
            <ul className="mt-3 space-y-1.5">
              {e.lista.map((x, i) => (
                <li key={x.nombre}>
                  <button
                    type="button"
                    onClick={() => {
                      setSel(i);
                      setTocado(true);
                    }}
                    aria-pressed={i === sel}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition-colors ${
                      i === sel ? "border-accent/60 bg-accent/10" : "border-text/10 hover:border-text/25"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{x.nombre}</span>
                      <span className="block truncate text-xs text-text-muted">{x.principal.map(nombre).join(" · ")}</span>
                    </span>
                    <span className="shrink-0 text-[11px] text-text-muted">{x.material}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex justify-center gap-1">
              <Figura formas={DELANTE} principal={ej.principal} secundario={ej.secundario} etiqueta={e.delante} />
              <Figura formas={DETRAS} principal={ej.principal} secundario={ej.secundario} etiqueta={e.detras} />
            </div>
            <div className="mt-3 space-y-1 text-xs" aria-live="polite">
              <p className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#83D6B4]" />
                <span>
                  <span className="text-text-muted">{e.principal}:</span> {ej.principal.map(nombre).join(", ")}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#D8B978]" />
                <span>
                  <span className="text-text-muted">{e.secundario}:</span> {ej.secundario.map(nombre).join(", ")}
                </span>
              </p>
            </div>
          </div>
        </div>
      </Tarjeta>
    </div>
  );
}
