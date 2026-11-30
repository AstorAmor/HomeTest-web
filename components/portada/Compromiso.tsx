"use client";

import { useId, useState } from "react";

// Un compromiso de privacidad de la portada (bloque M7 del 30/11): en el móvil se ve el titular y el texto
// se despliega al pulsarlo; a partir de lg el texto está siempre a la vista. El texto va siempre en el HTML.
export default function Compromiso({ numero, titulo, texto }: { numero: string; titulo: string; texto: string }) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();
  return (
    <li className="border-b border-text/15 lg:border-0">
      <h3>
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls={id}
          onClick={() => setAbierto(!abierto)}
          className="flex min-h-[52px] w-full items-center gap-4 py-2 text-left lg:pointer-events-none lg:min-h-0 lg:items-baseline lg:gap-5 lg:py-0"
        >
          <span className="w-9 shrink-0 font-display text-2xl text-gold tabular-nums lg:w-auto lg:text-3xl">{numero}</span>
          <span className="flex-1 text-[17px] font-semibold text-text lg:text-lg">{titulo}</span>
          <svg viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 text-accent-light transition-transform motion-reduce:transition-none lg:hidden ${abierto ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 8l5 5 5-5" />
          </svg>
        </button>
      </h3>
      <p id={id} className={`${abierto ? "" : "hidden"} pb-4 pl-[3.25rem] text-text-muted lg:mt-1 lg:block lg:pb-0 lg:pl-[3.4rem]`}>
        {texto}
      </p>
    </li>
  );
}
