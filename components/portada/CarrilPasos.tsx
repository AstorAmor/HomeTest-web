"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

// Los cuatro pasos en el móvil (bloque M5 del 30/11, a la manera de Lucis): un paso a la vista y los demás
// a un deslizamiento lateral, con «01 / 04» y dos botones. Es un carril con scroll nativo y ajuste a cada
// tarjeta (scroll-snap): se pasa con el dedo, con los botones o con las flechas del teclado cuando el carril
// tiene el foco, y el paso activo se anuncia a los lectores de pantalla (aria-live). A partir de lg el carril
// deja de serlo (lg:block) y las tarjetas se apilan como antes (.paso-apilado en globals.css).
export default function CarrilPasos({
  etiquetas,
  textos,
  children,
}: {
  etiquetas: string[];
  textos: { nombre: string; paso: string; de: string; anterior: string; siguiente: string };
  children: ReactNode;
}) {
  const carril = useRef<HTMLOListElement>(null);
  const [actual, setActual] = useState(0);
  const n = etiquetas.length;

  useEffect(() => {
    const el = carril.current;
    if (!el) return;
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      const pasos = Array.from(el.children) as HTMLElement[];
      // El paso activo es el que tiene el centro más cerca del centro del carril
      const centro = el.scrollLeft + el.clientWidth / 2;
      const lejos = (p: HTMLElement) => Math.abs(p.offsetLeft + p.offsetWidth / 2 - centro);
      let mejor = 0;
      pasos.forEach((p, i) => {
        if (lejos(p) < lejos(pasos[mejor])) mejor = i;
      });
      setActual(mejor);
    };
    const alMover = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir);
    };
    el.addEventListener("scroll", alMover, { passive: true });
    return () => {
      el.removeEventListener("scroll", alMover);
      if (pendiente) cancelAnimationFrame(pendiente);
    };
  }, []);

  const ir = (i: number) => {
    const el = carril.current;
    const paso = el?.children[Math.max(0, Math.min(n - 1, i))] as HTMLElement | undefined;
    if (!el || !paso) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: paso.offsetLeft - (el.clientWidth - paso.offsetWidth) / 2, behavior: suave ? "smooth" : "auto" });
  };
  const teclas = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") ir(actual + 1);
    else if (e.key === "ArrowLeft") ir(actual - 1);
    else return;
    e.preventDefault();
  };

  const flecha = "flex h-11 w-11 items-center justify-center rounded-full border border-accent/25 text-accent transition-colors hover:bg-accent/5 disabled:opacity-30";
  return (
    <div role="group" aria-roledescription="carousel" aria-label={textos.nombre}>
      <ol
        ref={carril}
        tabIndex={0}
        onKeyDown={teclas}
        className="carril-pasos relative -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent/50 lg:mx-0 lg:block lg:overflow-visible lg:px-0"
      >
        {children}
      </ol>
      <div className="mt-4 flex items-center justify-between lg:hidden">
        <button type="button" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label={textos.anterior} className={flecha}>
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 5l-5 5 5 5" />
          </svg>
        </button>
        <p aria-live="polite" aria-atomic="true" className="text-sm text-text">
          <span className="sr-only">
            {textos.paso} {actual + 1} {textos.de} {n}:{" "}
          </span>
          <span aria-hidden className="font-display text-lg tabular-nums text-accent">
            {String(actual + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <span className="ml-3 font-medium">{etiquetas[actual]}</span>
        </p>
        <button type="button" onClick={() => ir(actual + 1)} disabled={actual === n - 1} aria-label={textos.siguiente} className={flecha}>
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M8 5l5 5-5 5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
