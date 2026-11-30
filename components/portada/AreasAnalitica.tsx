"use client";

import { useEffect, useRef, useState } from "react";
import { useEnPantalla } from "@/components/inicio/escenas/animacion";
import type { Portada } from "@/lib/content";

// Bloque «Tu analítica Kuova» de la portada 2027 (Astor, 30/11: «gráficos y animaciones de las
// analíticas»). Una fila de áreas que cubre la analítica; en cada una, un par de marcadores de ejemplo y
// una barra con el rango de referencia y un punto que se coloca al entrar en pantalla. No lleva cifras ni
// valora nada: enseña qué mira la analítica, no un resultado. Se anima una sola vez.
// Posición de cada punto (0 a 1) y si cae dentro de la banda (0,25 a 0,8)
const PUNTOS = [0.52, 0.44, 0.66, 0.36, 0.17, 0.58];

// Un icono a línea por área (Astor, 30/11), como los de la app. Ferritina va en «Nutrientes», como la
// agrupa Function Health.
const ICONO: Record<string, JSX.Element> = {
  corazon: <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" />,
  // Metabolismo: una llama
  metabolismo: <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.9 2.4-5 .3 1.6 1 2.5 2 3 .3-3.2.6-5.4.6-8Z" />,
  // Hígado y riñón: la forma de un riñón
  rinon: <path d="M15.5 4c-3.5 0-6.5 3.3-6.5 8s3 8 6.5 8c2.2 0 3.5-1.6 3.5-3.5 0-1.6-1.3-2.4-2.4-3-1-.6-1-2.4 0-3 1.1-.6 2.4-1.4 2.4-3C19 5.6 17.7 4 15.5 4ZM9.3 12H5" />,
  // Tiroides y hormonas: la mariposa de la tiroides
  hormonas: (
    <>
      <path d="M12 8v8" />
      <path d="M12 9c-1.2-2.6-3.5-4-5.5-3.5C4.200 6.100 4 9 4.800 11.500 5.600 14 6.500 17.500 9 18c1.800.3 3-1 3-3" />
      <path d="M12 9c1.200-2.600 3.500-4 5.500-3.500C19.800 6.100 20 9 19.200 11.500 18.400 14 17.500 17.500 15 18c-1.800.3-3-1-3-3" />
    </>
  ),
  // Nutrientes: una hoja
  nutrientes: (
    <>
      <path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" />
      <path d="M5 19c3-4 6-7 10-9" />
    </>
  ),
  sangre: <path d="M12 3.5c3 3.6 5 6.6 5 9.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-9.2Z" />,
};

export default function AreasAnalitica({ areas, nota }: { areas: Portada["mas_lejos"]["areas"]; nota: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref, 0.3);
  const [vista, setVista] = useState(false);
  useEffect(() => {
    if (visible) setVista(true);
  }, [visible]);

  return (
    <div ref={ref}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {areas.map((a, i) => {
          const p = PUNTOS[i % PUNTOS.length];
          const dentro = p >= 0.25 && p <= 0.8;
          return (
            <li
              key={a.nombre}
              className={`rounded-2xl border border-white/70 bg-white/70 p-4 shadow-[0_18px_40px_-28px_rgb(14_42_36/0.5)] backdrop-blur transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                vista ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
              }`}
              style={{ transitionDelay: vista ? `${i * 90}ms` : "0ms" }}
            >
              <p className="flex items-center gap-2.5 text-sm font-semibold text-text">
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-[#2F8F70]">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {ICONO[a.icono]}
                  </svg>
                </span>
                {a.nombre}
              </p>
              <p className="mt-2 min-h-[2.5em] text-sm leading-snug text-text-muted lg:text-[13px]">{a.marcadores}</p>
              <div className="relative mt-3 h-1.5 rounded-full bg-accent/10" aria-hidden>
                <span className="absolute inset-y-0 left-[25%] right-[20%] rounded-full bg-[#2F8F70]/45" />
                <span
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white transition-[left] duration-1000 ease-out motion-reduce:transition-none"
                  style={{ left: vista ? `${p * 100}%` : "25%", backgroundColor: dentro ? "#2F8F70" : "#C9A36B", transitionDelay: `${250 + i * 90}ms` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-text-muted">{nota}</p>
    </div>
  );
}
