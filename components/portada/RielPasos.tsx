"use client";

import { useEffect, useState } from "react";

// Los pasos ya vistos, acumulándose arriba (Astor, 30/11: «al hacer scroll se vayan guardando los pasos
// previos»). En pantallas anchas y altas lo hacen las propias tarjetas al apilarse (.paso-apilado); en el
// móvil y en ventanas bajas, donde no caben apiladas, lo hace este riel: una franja fija bajo la cabecera
// mientras se recorren los pasos, con un número tachado por cada paso ya visto y el título del actual.
// Cada número lleva a su paso. Se oculta con CSS donde las tarjetas se apilan (globals.css, .riel-pasos).
export default function RielPasos({ pasos }: { pasos: { id: string; titulo: string }[] }) {
  const [actual, setActual] = useState(-1);

  useEffect(() => {
    const els = pasos.map((p) => document.getElementById(p.id)).filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    const medir = () => {
      // El paso actual es el último cuya parte de arriba ya ha pasado la mitad alta de la pantalla
      const linea = window.innerHeight * 0.45;
      let i = -1;
      els.forEach((el, k) => {
        if (el.getBoundingClientRect().top < linea) i = k;
      });
      const ultimo = els[els.length - 1].getBoundingClientRect();
      if (ultimo.bottom < 120) i = -1;
      setActual(i);
    };
    let pendiente = 0;
    const alMover = () => {
      if (!pendiente)
        pendiente = requestAnimationFrame(() => {
          pendiente = 0;
          medir();
        });
    };
    medir();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    return () => {
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
      if (pendiente) cancelAnimationFrame(pendiente);
    };
  }, [pasos]);

  return (
    <nav
      aria-label="Pasos"
      className={`riel-pasos sticky top-[4.6rem] z-20 -mx-1 h-0 transition-[opacity,transform] duration-300 sm:top-[5.25rem] ${
        actual >= 0 ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <ol className="flex items-center gap-1.5 rounded-full border border-white/10 bg-ink/90 p-1.5 text-[#F0EFE6] shadow-[0_14px_30px_-18px_rgb(14_42_36/0.8)] backdrop-blur">
        {pasos.map((p, i) => {
          if (i > actual) return null;
          const visto = i < actual;
          return (
            <li key={p.id} className={i === actual ? "min-w-0 flex-1" : "shrink-0"}>
              <a
                href={`#${p.id}`}
                aria-current={i === actual ? "step" : undefined}
                className={`flex items-center gap-2 rounded-full py-1 pl-1 pr-1 text-[13px] ${i === actual ? "bg-white/10 pr-3" : ""}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums ${
                    visto ? "bg-[#83D6B4] text-ink" : "border border-[#D8B978]/70 text-[#D8B978]"
                  }`}
                >
                  {visto ? (
                    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 10.5l3 3 7-7" />
                    </svg>
                  ) : (
                    String(i + 1).padStart(2, "0")
                  )}
                  <span className="sr-only">{p.titulo}</span>
                </span>
                {i === actual && <span className="min-w-0 truncate font-medium">{p.titulo}</span>}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
