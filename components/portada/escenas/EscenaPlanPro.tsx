"use client";

import { useMemo } from "react";
import { escalon, useFases } from "@/components/inicio/escenas/animacion";

export interface DatosPlanPro {
  dieta: { titulo: string; con: string; dia: string; comidas: { nombre: string; plato: string }[] };
  entreno: { titulo: string; con: string; series: string; ejercicios: { nombre: string; pauta: string; series: number }[] };
}

// Paso «Actúa» de la portada 2027 (29/11): el plan que preparan tus profesionales, en dos tarjetas. El menú
// del día, con tu nutricionista, y la sesión de fuerza, con tu preparador, cuyas series se van marcando.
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
        <p className="mt-[0.35em] inline-flex rounded-full border border-accent/40 px-[0.7em] py-[0.15em] text-[0.64em] font-semibold text-accent">{datos.dieta.dia}</p>
        <ul className="mt-[0.5em] space-y-[0.45em]">
          {datos.dieta.comidas.map((c, i) => (
            <li key={c.nombre} className="entra" data-on={fase >= 1} style={escalon(fase >= 1, i, 260, 350)}>
              <p className="text-[0.58em] font-semibold uppercase tracking-[0.1em] text-text-muted">{c.nombre}</p>
              <p className="text-[0.84em] leading-snug">{c.plato}</p>
            </li>
          ))}
        </ul>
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
