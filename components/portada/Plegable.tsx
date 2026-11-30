"use client";

import { useId, useState, type ReactNode } from "react";

// Detalle plegado en el móvil y desplegado en pantallas anchas (bloque M del 30/11: «no se quita ninguna
// idea: se pliega el detalle»). El contenido va siempre en el HTML, para buscadores y asistentes; en el
// móvil se enseña al pulsar el botón y a partir de lg se ve siempre y el botón desaparece.
export default function Plegable({
  abrir,
  cerrar,
  children,
  className = "",
  claseBoton = "",
}: {
  abrir: string;
  cerrar: string;
  children: ReactNode;
  className?: string;
  claseBoton?: string;
}) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls={id}
        onClick={() => setAbierto(!abierto)}
        className={`inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold underline decoration-current/30 underline-offset-4 lg:hidden ${claseBoton}`}
      >
        {abierto ? cerrar : abrir}
        <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform motion-reduce:transition-none ${abierto ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>
      <div id={id} className={`${abierto ? "" : "hidden"} lg:block`}>
        {children}
      </div>
    </div>
  );
}
