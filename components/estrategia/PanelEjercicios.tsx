"use client";

import { useEffect, useRef, useState } from "react";
import { useEnPantalla, useMenosMovimiento } from "@/components/inicio/escenas/animacion";
import type { Profesionales } from "@/lib/profesionales";
import { Tarjeta } from "./Tarjeta";

// Biblioteca de ejercicios del portal del entrenador (/profesionales/entrenador). Desde la cuarta tanda del
// 30/11 (Astor: «tenemos avatares en la app, ultra realistas… usa estos»; «la biblioteca ocupa mucho»), con
// el mapa de músculos de la app: la figura de frente y de espaldas (public/images/musculos, copiadas de
// hometest-app assets/images/muscles, imagen del fundador) y, encima, la capa de cada músculo del ejercicio
// elegido: el principal en rojo y el secundario en violeta, como en la app. A la vista pasa sola de un
// ejercicio a otro; también se elige con un clic. Con «reducir movimiento» se queda en el primero.

type Ejercicios = Profesionales["portal_roles"]["entrenador"]["ejercicios"];
type Musculo = keyof Ejercicios["musculos"];

// Cada músculo, en qué capas de la figura se ve (de frente o de espaldas)
const CAPAS: Record<Musculo, string[]> = {
  pecho: ["front-chest"],
  hombros: ["front-shoulders", "back-shoulders"],
  triceps: ["back-triceps"],
  biceps: ["front-biceps"],
  antebrazos: ["front-forearms", "back-forearms"],
  abdominales: ["front-abs"],
  oblicuos: ["front-obliques"],
  cuadriceps: ["front-quadriceps"],
  gemelos: [],
  trapecio: ["back-traps"],
  dorsales: ["back-lats"],
  lumbar: ["back-lowerback"],
  gluteos: ["back-glutes"],
  isquios: ["back-hamstrings"],
};

const capas = (ms: string[], nivel: "p" | "s") => ms.flatMap((m) => (CAPAS[m as Musculo] ?? []).map((cp) => `${cp}-${nivel}`));

function Figura({ lado, encima }: { lado: "front" | "back"; encima: string[] }) {
  return (
    <div className="relative aspect-[320/790] h-52 sm:h-60">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/musculos/${lado}.webp`} alt="" className="absolute inset-0 h-full w-full" loading="lazy" />
      {encima
        .filter((cp) => cp.startsWith(lado))
        .map((cp) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={cp} src={`/images/musculos/${cp}.webp`} alt="" className="musculo-capa absolute inset-0 h-full w-full" loading="lazy" />
        ))}
    </div>
  );
}

export default function PanelEjercicios({ e }: { e: Ejercicios }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref, 0.3);
  const menos = useMenosMovimiento();
  const [sel, setSel] = useState(0);
  const [tocado, setTocado] = useState(false);

  useEffect(() => {
    if (!visible || menos || tocado) return;
    const t = setInterval(() => setSel((i) => (i + 1) % e.lista.length), 2600);
    return () => clearInterval(t);
  }, [visible, menos, tocado, e.lista.length]);

  const ej = e.lista[sel];
  const nombre = (m: string) => e.musculos[m as Musculo] ?? m;
  const encima = [...capas(ej.secundario, "s"), ...capas(ej.principal, "p")];

  return (
    <div ref={ref} className="h-full">
      <Tarjeta titulo={e.titulo} extra={e.extra}>
        <div className="grid items-start gap-4 sm:grid-cols-[1fr_auto]">
          <ul className="space-y-1">
            {e.lista.map((x, i) => (
              <li key={x.nombre}>
                <button
                  type="button"
                  onClick={() => {
                    setSel(i);
                    setTocado(true);
                  }}
                  aria-pressed={i === sel}
                  className={`flex w-full items-baseline justify-between gap-3 rounded-lg border px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                    i === sel ? "border-accent/60 bg-accent/10" : "border-transparent hover:border-text/20"
                  }`}
                >
                  <span className="truncate font-medium">{x.nombre}</span>
                  <span className="shrink-0 text-[11px] text-text-muted">{x.material}</span>
                </button>
              </li>
            ))}
          </ul>
          <div>
            {/* key: al cambiar de ejercicio, las capas entran de nuevo con su fundido */}
            <div key={sel} className="flex justify-center gap-2">
              <Figura lado="front" encima={encima} />
              <Figura lado="back" encima={encima} />
            </div>
            <div className="mt-2 h-[6.4em] w-[13.5rem] space-y-0.5 text-[11.5px] sm:w-[15rem]" aria-live="polite">
              <p className="flex items-start gap-2">
                <span className="mt-[0.3em] h-2 w-2 shrink-0 rounded-full bg-[#E0533F]" />
                <span className="text-text-muted">{e.principal}:</span> {ej.principal.map(nombre).join(", ")}
              </p>
              <p className="flex items-start gap-2">
                <span className="mt-[0.3em] h-2 w-2 shrink-0 rounded-full bg-[#8A6CF0]" />
                <span className="text-text-muted">{e.secundario}:</span> {ej.secundario.map(nombre).join(", ")}
              </p>
            </div>
          </div>
        </div>
      </Tarjeta>
    </div>
  );
}
