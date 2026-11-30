"use client";

import { useState } from "react";
import type { Portada } from "@/lib/content";

// «¿Cuál es tu motivo?» (bloque M6 del 30/11, a la manera de Lucis): cinco motivos en primera persona, uno
// por línea. Al pulsar uno, debajo sale una línea con lo que Kuova enseña para ese motivo y el botón de la
// lista de espera. Son motivos que elige quien lee, no afirmaciones sobre su salud: no se nombra ninguna
// enfermedad ni se promete detectar o prevenir nada (brief §11). Las cinco respuestas van en el HTML.
// Detrás de PORTADA_MOTIVOS (lib/launch.ts) hasta que Astor apruebe los textos.
export default function Motivos({ copy }: { copy: Portada["motivos"] }) {
  const [abierto, setAbierto] = useState<string | null>(copy.lista[0]?.id ?? null);

  return (
    <ul className="border-t border-text/20">
      {copy.lista.map((m) => {
        const on = abierto === m.id;
        return (
          <li key={m.id} className="border-b border-text/20">
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`motivo-${m.id}`}
              onClick={() => setAbierto(on ? null : m.id)}
              className="flex min-h-[52px] w-full items-center justify-between gap-4 py-2 text-left"
            >
              <span className={`font-display text-xl sm:text-2xl ${on ? "text-accent" : "text-text"}`}>«{m.motivo}»</span>
              <span aria-hidden className={`shrink-0 text-xl text-accent-light transition-transform motion-reduce:transition-none ${on ? "rotate-45" : ""}`}>
                +
              </span>
            </button>
            <div id={`motivo-${m.id}`} hidden={!on} className="pb-4">
              <p className="max-w-xl text-base text-text-muted">{m.texto}</p>
              <a href="#lista-de-espera" className="mt-1 inline-flex min-h-[44px] items-center text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                {copy.cta} →
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
