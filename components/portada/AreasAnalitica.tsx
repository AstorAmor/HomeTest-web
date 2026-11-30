"use client";

import { useEffect, useRef, useState } from "react";
import { useEnPantalla } from "@/components/inicio/escenas/animacion";
import type { Portada } from "@/lib/content";

// Bloque «Tu analítica Kuova» de la portada 2027 (Astor, 30/11: «gráficos y animaciones de las
// analíticas»). Una fila de áreas que cubre la analítica; en cada una, un par de marcadores de ejemplo y
// una barra con el rango de referencia y un punto que se coloca al entrar en pantalla. No lleva cifras ni
// valora nada: enseña qué mira la analítica, no un resultado. Se anima una sola vez.
// Posición de cada punto (0 a 1) y si cae dentro de la banda (0,25 a 0,8)
const PUNTOS = [0.52, 0.44, 0.66, 0.36, 0.58, 0.17];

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
              <p className="text-sm font-semibold text-text">{a.nombre}</p>
              <p className="mt-1 min-h-[2.5em] text-xs leading-snug text-text-muted">{a.marcadores}</p>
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
