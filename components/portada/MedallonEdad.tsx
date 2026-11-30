"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Contador, useEnPantalla, useMenosMovimiento } from "@/components/inicio/escenas/animacion";
import type { Portada } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

// «Tu edad KUOVA» en la portada 2027 (Astor, 30/11: «debería ser más llamativo»). El medallón de la app,
// en grande y en su versión verde: las capas de la marca girando muy despacio dentro del círculo, un aro
// dorado que se dibuja entero, un halo de luz y el número, que baja de la edad cronológica a la edad
// KUOVA. Se anima una sola vez, la primera que entra en pantalla, y la cuenta empieza cuando el medallón
// ya se ve. Con «reducir movimiento» sale ya terminado. Las cifras son un ejemplo
// (content/portada.json → mas_lejos); para lectores de pantalla y buscadores va el valor final.
const R = 96;
const LARGO = 2 * Math.PI * R;

export default function MedallonEdad({ m, lang }: { m: Portada["mas_lejos"]; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref, 0.45);
  const menos = useMenosMovimiento();
  const [vista, setVista] = useState(false); // ya ha entrado alguna vez
  const [contando, setContando] = useState(false);

  useEffect(() => {
    if (visible) setVista(true);
  }, [visible]);
  useEffect(() => {
    if (!vista) return;
    const t = setTimeout(() => setContando(true), menos ? 0 : 900);
    return () => clearTimeout(t);
  }, [vista, menos]);

  const idioma = lang === "es" ? "es-ES" : "en-GB";
  const final = m.edad_kuova.toLocaleString(idioma, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const on = vista || menos;

  return (
    <div ref={ref} className="flex w-full max-w-sm flex-col items-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted">
        {m.panel_titulo} <span className="font-medium normal-case tracking-normal">· {m.panel_ejemplo}</span>
      </p>
      <div className={`relative mt-5 aspect-square w-[min(74vw,330px)] transition-[transform,opacity] duration-1000 ease-out motion-reduce:transition-none ${on ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
        {/* Halo dorado detrás */}
        <div aria-hidden className="absolute -inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(201_163_107/0.4),rgb(201_163_107/0.12)_60%,transparent)] blur-2xl" />
        <div className="absolute inset-0 overflow-hidden rounded-full shadow-[0_34px_70px_-28px_rgb(14_42_36/0.7)]">
          <Image
            src="/images/inicio/capas-verde.jpg"
            alt=""
            fill
            sizes="330px"
            className="giro-lento scale-150 object-cover"
            style={{ animationPlayState: visible ? "running" : "paused" }}
          />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(14_42_36/0.05),rgb(8_24_21/0.5))]" />
        </div>
        {/* El aro dorado se dibuja entero mientras baja el número */}
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
          <circle cx="100" cy="100" r={R} fill="none" stroke="rgb(216 185 120 / 0.22)" strokeWidth="1.2" />
          <circle
            cx="100"
            cy="100"
            r={R}
            fill="none"
            stroke="#D8B978"
            strokeWidth="2.6"
            strokeDasharray={LARGO}
            strokeDashoffset={contando ? 0 : LARGO}
            style={{ transition: contando && !menos ? "stroke-dashoffset 2800ms cubic-bezier(0.2,0.7,0.2,1)" : "none" }}
          />
          <circle cx="100" cy="100" r="88" fill="none" stroke="rgb(240 239 230 / 0.16)" strokeWidth="0.6" strokeDasharray="1 4" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#F0EFE6]">
          <span className="sr-only">{final}</span>
          <span aria-hidden className="text-[clamp(3.6rem,18vw,5.6rem)] font-light leading-none tabular-nums tracking-tight [text-shadow:0_2px_24px_rgb(0_0_0/0.35)]">
            <Contador desde={m.edad_real} hasta={m.edad_kuova} activo={contando} duracion={2800} decimales={1} idioma={idioma} />
          </span>
          <span
            className={`mt-2 rounded-full border border-[#D8B978]/50 px-3 py-1 text-xs text-[#D8B978] transition-opacity duration-700 motion-reduce:transition-none ${
              contando ? "opacity-100 delay-[2600ms] motion-reduce:delay-0" : "opacity-0"
            }`}
          >
            {m.panel_real}
          </span>
        </div>
      </div>
      <p className="mt-5 max-w-[17rem] text-balance text-center text-xs text-text-muted">{m.panel_nota}</p>
    </div>
  );
}
