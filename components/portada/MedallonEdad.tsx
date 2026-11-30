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
// Desde la cuarta tanda del 30/11 (Astor: «como en la app»), antes de la cuenta se marcan uno a uno los 9
// marcadores que la desbloquean (los de PhenoAge, hometest-app src/logic/kuovaAge.ts): cada uno enciende
// un tramo del aro y su casilla debajo; con los 9, «desbloqueada» y empieza la cuenta.
const R = 96;
const LARGO = 2 * Math.PI * R;
const MS_MARCADOR = 260;

export default function MedallonEdad({ m, lang }: { m: Portada["mas_lejos"]; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref, 0.45);
  const menos = useMenosMovimiento();
  const [vista, setVista] = useState(false); // ya ha entrado alguna vez
  const [contando, setContando] = useState(false);
  const marcadores = m.edad_marcadores;
  const total = marcadores.length;
  const [hechos, setHechos] = useState(0);

  useEffect(() => {
    if (visible) setVista(true);
  }, [visible]);
  // Los marcadores, uno a uno; con todos, la cuenta
  useEffect(() => {
    if (!vista) return;
    if (menos) {
      setHechos(total);
      setContando(true);
      return;
    }
    const ts: ReturnType<typeof setTimeout>[] = [];
    for (let k = 1; k <= total; k++) ts.push(setTimeout(() => setHechos(k), 600 + k * MS_MARCADOR));
    ts.push(setTimeout(() => setContando(true), 600 + total * MS_MARCADOR + 700));
    return () => ts.forEach(clearTimeout);
  }, [vista, menos, total]);
  const tramo = LARGO / total;

  const idioma = lang === "es" ? "es-ES" : "en-GB";
  const final = m.edad_kuova.toLocaleString(idioma, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const on = vista || menos;

  return (
    <div ref={ref} className="flex w-full max-w-sm flex-col items-center">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
        {m.panel_titulo} <span className="font-medium normal-case tracking-normal">· {m.panel_ejemplo}</span>
      </p>
      <div className={`relative mt-4 aspect-square w-[min(56vw,330px)] md:w-[min(34vw,330px)] lg:mt-5 transition-[transform,opacity] duration-1000 ease-out motion-reduce:transition-none ${on ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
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
          {marcadores.map((_, k) => (
            <circle
              key={k}
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke="#D8B978"
              strokeWidth={contando ? 2.6 : 3.4}
              strokeDasharray={`${tramo - (contando ? 0 : 5)} ${LARGO}`}
              strokeDashoffset={-k * tramo}
              style={{ opacity: k < hechos ? 1 : 0, transition: menos ? "none" : "opacity 350ms ease, stroke-width 600ms ease, stroke-dasharray 600ms ease" }}
            />
          ))}
          <circle cx="100" cy="100" r="88" fill="none" stroke="rgb(240 239 230 / 0.16)" strokeWidth="0.6" strokeDasharray="1 4" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#F0EFE6]">
          <span className="sr-only">{final}</span>
          {/* Mientras se marcan los marcadores, cuántos van; luego, la edad */}
          {contando ? (
            <span aria-hidden className="text-[clamp(3.6rem,18vw,5.6rem)] font-light leading-none tabular-nums tracking-tight [text-shadow:0_2px_24px_rgb(0_0_0/0.35)]">
              <Contador desde={m.edad_real} hasta={m.edad_kuova} activo={contando} duracion={2800} decimales={1} idioma={idioma} />
            </span>
          ) : (
            <span aria-hidden className="flex flex-col items-center">
              <span className="text-[clamp(2.6rem,13vw,3.8rem)] font-light leading-none tabular-nums">
                {hechos}
                <span className="text-[0.45em] text-[#F0EFE6]/60">
                  {" "}
                  {m.edad_de} {total}
                </span>
              </span>
            </span>
          )}
          <span
            className={`mt-2 rounded-full border border-[#D8B978]/50 px-3 py-1 text-xs text-[#D8B978] transition-opacity duration-700 motion-reduce:transition-none ${
              contando ? "opacity-100 delay-[2600ms] motion-reduce:delay-0" : "opacity-0"
            }`}
          >
            {m.panel_real}
          </span>
        </div>
      </div>
      {/* Los 9 marcadores, en casillas que se marcan: solo en pantallas anchas (en el móvil van plegados, en Portada2027) */}
      <p className="mt-6 hidden text-xs font-semibold uppercase tracking-[0.12em] text-text-muted lg:block">{m.edad_marcadores_titulo}</p>
      <ul className="mt-2.5 hidden max-w-[24rem] flex-wrap justify-center gap-1.5 lg:flex">
        {marcadores.map((nombre, k) => {
          const ok = k < hechos;
          return (
            <li
              key={nombre}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors duration-300 motion-reduce:transition-none ${
                ok ? "border-[#2F8F70]/40 bg-[#2F8F70]/10 text-text" : "border-text/10 bg-white/50 text-text-muted"
              }`}
            >
              <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full transition-colors duration-300 ${ok ? "bg-[#2F8F70] text-white" : "border border-text/25"}`}>
                {ok && (
                  <svg viewBox="0 0 20 20" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 10.5l3 3 7-7" />
                  </svg>
                )}
              </span>
              {nombre}
            </li>
          );
        })}
      </ul>
      <p
        className={`mt-3 hidden text-xs font-semibold text-[#2F8F70] lg:block transition-opacity duration-500 motion-reduce:transition-none ${hechos >= total ? "opacity-100" : "opacity-0"}`}
        aria-hidden
      >
        {m.edad_desbloqueada}
      </p>
      <p className="mt-3 max-w-[17rem] text-balance text-center text-xs text-text-muted">{m.panel_nota}</p>
    </div>
  );
}
