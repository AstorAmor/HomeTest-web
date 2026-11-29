"use client";

import { useMemo } from "react";
import { escalon, useFases } from "@/components/inicio/escenas/animacion";

export interface DatosPlanPro {
  dieta: { titulo: string; con: string; dia: string; kcal: string; comidas: { nombre: string; plato: string; foto: string }[]; macros: { nombre: string; valor: string }[] };
  entreno: { titulo: string; con: string; series: string; ejercicios: { nombre: string; pauta: string; series: number }[] };
}

// Paso «Actúa» de la portada 2027 (29/11): el plan que preparan tus profesionales, en dos tarjetas. El menú
// del día con sus fotos y sus macros, con tu nutricionista, y la sesión de fuerza, con tu preparador, cuyas series se van marcando.
// Kuova no pauta: el plan es de tus profesionales, hecho con los datos que les compartes.
export default function EscenaPlanPro({ datos, activa }: { datos: DatosPlanPro; activa: boolean }) {
  const totalSeries = datos.entreno.ejercicios.reduce((s, e) => s + e.series, 0);
  const fases = useMemo(() => [700, 1700, 900, ...Array<number>(totalSeries).fill(380), 3600], [totalSeries]);
  const { fase } = useFases(activa, fases);
  const hechas = Math.max(0, Math.min(totalSeries, fase - 3));
  let cuenta = 0;

  return (
    <div className="flex w-[86%] flex-col gap-[0.6em] sm:w-[60%]">
      <div className="vidrio entra w-[88%] p-[1em]" data-on={fase >= 1}>
        <div className="flex items-baseline justify-between gap-[0.6em]">
          <p className="text-[1.02em] font-medium">{datos.dieta.titulo}</p>
          <p className="text-[0.66em] text-text-muted">{datos.dieta.con}</p>
        </div>
        <p className="mt-[0.35em] flex items-center justify-between gap-[0.6em]">
          <span className="inline-flex rounded-full border border-accent/40 px-[0.7em] py-[0.15em] text-[0.64em] font-semibold text-accent">{datos.dieta.dia}</span>
          <span className="text-[0.7em] tabular-nums text-text-muted">{datos.dieta.kcal}</span>
        </p>
        {/* Cada comida con su foto (las de las recetas de la app) */}
        <ul className="mt-[0.5em] space-y-[0.45em]">
          {datos.dieta.comidas.map((c, i) => (
            <li key={c.nombre} className="entra flex items-center gap-[0.65em]" data-on={fase >= 1} style={escalon(fase >= 1, i, 260, 350)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.foto} alt="" loading="lazy" className="h-[2.7em] w-[2.7em] shrink-0 rounded-[0.5em] object-cover ring-1 ring-text/15" />
              <span>
                <span className="block text-[0.58em] font-semibold uppercase tracking-[0.1em] text-text-muted">{c.nombre}</span>
                <span className="block text-[0.82em] leading-snug">{c.plato}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="entra mt-[0.6em] grid grid-cols-3 gap-[0.5em] border-t border-text/10 pt-[0.5em]" data-on={fase >= 1} style={escalon(fase >= 1, 3, 260, 350)}>
          {datos.dieta.macros.map((m) => (
            <div key={m.nombre}>
              <p className="text-[0.58em] text-text-muted">{m.nombre}</p>
              <p className="text-[0.84em] font-semibold tabular-nums">{m.valor}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="vidrio entra ml-[12%] p-[1em]" data-on={fase >= 2}>
        <div className="flex items-baseline justify-between gap-[0.6em]">
          <p className="text-[1.02em] font-medium">{datos.entreno.titulo}</p>
          <p className="text-[0.66em] text-text-muted">{datos.entreno.con}</p>
        </div>
        <ul className="mt-[0.5em] divide-y divide-text/10">
          {datos.entreno.ejercicios.map((e) => {
            const desde = cuenta;
            cuenta += e.series;
            return (
              <li key={e.nombre} className="flex items-center justify-between gap-[0.6em] py-[0.42em]">
                <span>
                  <span className="block text-[0.86em] font-medium">{e.nombre}</span>
                  <span className="block text-[0.66em] tabular-nums text-text-muted">{e.pauta}</span>
                </span>
                {/* Una marca por serie: se rellenan en jade según se completan */}
                <span className="flex gap-[0.28em]">
                  {Array.from({ length: e.series }, (_, k) => (
                    <span
                      key={k}
                      className="h-[0.8em] w-[0.8em] rounded-full border transition-colors duration-300"
                      style={{
                        borderColor: desde + k < hechas ? "#83D6B4" : "rgb(240 239 230 / 0.28)",
                        backgroundColor: desde + k < hechas ? "#83D6B4" : "transparent",
                      }}
                    />
                  ))}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-[0.4em] text-right text-[0.66em] tabular-nums text-text-muted">
          {hechas}/{totalSeries} {datos.entreno.series}
        </p>
      </div>
    </div>
  );
}
