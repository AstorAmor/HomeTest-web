"use client";

import { useEffect, useState } from "react";
import { escalon, useFases, useMenosMovimiento } from "@/components/inicio/escenas/animacion";
import { BarraCiclo, COLOR_FASE, Cara, ReglaMini } from "@/components/inicio/escenas/EscenaDiario";
import { TarjetaCorazon, TarjetaPasos, TarjetaSueno, type DatosReloj } from "./TarjetasReloj";

export interface DatosRegistro extends DatosReloj {
  col_solo: string;
  col_tu: string;
  titulo: string;
  hora: string;
  energia: string;
  animo: string;
  digestion: string;
  digestion_valor: string;
  ciclo_fase: string;
  ciclo_valor: string;
  historial: string;
  resonancia: string;
  resonancia_detalle: string;
  resonancia_imagen: string;
  informe: string;
  informe_detalle: string;
  vacuna: string;
  vacuna_detalle: string;
}

// Paso «Registra» de la portada 2027, en dos columnas (Astor, 30/11). A la izquierda, lo que se registra
// solo: sueño, pasos y corazón, desde el reloj. A la derecha, lo que añades tú: el check-in del día y tu
// historial (la resonancia, el informe en PDF, una vacuna). La analítica ya no va aquí: es el paso 01.
// En el móvil, una columna debajo de la otra, y las tres tarjetas del reloj en un mazo (Astor, 01/12: menos
// scroll): una delante y las otras asomando detrás; pasan solas o con un toque (globals.css, .mazo-reloj).
// Datos de ejemplo (content/portada.json).
const FASES_ESCENA = [250, 150, 450, 450, 450] as const;

export default function EscenaRegistro({ datos, activa }: { datos: DatosRegistro; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA, false);
  const fila = "flex items-center justify-between gap-[0.8em] py-[0.42em]";
  const nombre = "text-[0.8em] text-text-muted";
  const rotulo = "mb-[0.5em] inline-flex rounded-full bg-[#0E2A24]/85 px-[0.8em] py-[0.25em] text-[0.58em] font-semibold uppercase tracking-[0.1em] text-[#F0EFE6]";
  const on = fase >= 1;
  const menos = useMenosMovimiento();
  const [frente, setFrente] = useState(0);
  useEffect(() => {
    if (!activa || menos) return;
    const t = setInterval(() => setFrente((f) => (f + 1) % 3), 3200);
    return () => clearInterval(t);
  }, [activa, menos]);
  const pos = (i: number) => (i - frente + 3) % 3;

  return (
    <div className="grid w-[90%] gap-[0.7em] sm:w-[90%] sm:grid-cols-2">
      {/* Lo que se registra solo */}
      <div>
        <p className={rotulo}>{datos.col_solo}</p>
        <div className="mazo-reloj grid gap-[0.55em]" onClick={() => setFrente((f) => (f + 1) % 3)}>
          <TarjetaSueno datos={datos} on={on} activa={activa} posicion={pos(0)} />
          <TarjetaPasos datos={datos} on={on} posicion={pos(1)} />
          <TarjetaCorazon datos={datos} on={on} activa={activa} posicion={pos(2)} />
        </div>
        <div aria-hidden className="mazo-puntos mt-[0.5em] justify-center gap-[0.35em]">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-[0.4em] w-[0.4em] rounded-full transition-colors ${i === frente ? "bg-[#0E2A24]" : "bg-[#0E2A24]/30"}`} />
          ))}
        </div>
      </div>

      {/* Lo que añades tú */}
      <div>
        <p className={rotulo}>{datos.col_tu}</p>
        <div className="flex flex-col gap-[0.55em]">
          <div className="vidrio p-[0.9em]">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.95em] font-medium">{datos.titulo}</p>
              <p className="text-[0.66em] tabular-nums text-text-muted">{datos.hora}</p>
            </div>
            <div className="mt-[0.2em] divide-y divide-text/10">
              <div className={fila}>
                <span className={nombre}>{datos.energia}</span>
                <ReglaMini valor={4} on={fase >= 2} />
              </div>
              <div className={fila}>
                <span className={nombre}>{datos.animo}</span>
                <Cara on={fase >= 3} />
              </div>
              <div className={fila}>
                <span className={nombre}>{datos.digestion}</span>
                <span className="opcion opcion-mini" data-elegida={fase >= 4}>
                  {datos.digestion_valor}
                </span>
              </div>
              <div className="entra pt-[0.45em]" data-on={fase >= 4}>
                <div className="flex items-baseline justify-between gap-[0.6em]">
                  <span className="text-[0.8em] font-medium" style={{ color: COLOR_FASE.folicular }}>
                    {datos.ciclo_fase}
                  </span>
                  <span className="text-[0.66em] tabular-nums text-text-muted">{datos.ciclo_valor}</span>
                </div>
                <BarraCiclo dia={12} duracion={28} on={fase >= 4} />
              </div>
            </div>
          </div>

          <div className="vidrio p-[0.9em]">
            <p className="etiqueta-escena">{datos.historial}</p>
            <ul className="mt-[0.5em] space-y-[0.55em]">
              <li className="entra flex items-center gap-[0.7em]" data-on={fase >= 2} style={escalon(fase >= 2, 0)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={datos.resonancia_imagen} alt="" width={40} height={40} className="h-[2.4em] w-[2.4em] shrink-0 rounded-[0.45em] object-cover ring-1 ring-text/15" />
                <span className="flex-1">
                  <span className="block text-[0.84em] font-medium">{datos.resonancia}</span>
                  <span className="block text-[0.66em] text-text-muted">{datos.resonancia_detalle}</span>
                </span>
              </li>
              <li className="entra flex items-center gap-[0.7em]" data-on={fase >= 3}>
                <span className="relative flex h-[2.4em] w-[2.4em] shrink-0 items-center justify-center rounded-[0.45em] bg-text/[0.06] ring-1 ring-text/15">
                  <svg viewBox="0 0 24 24" className="h-[1.25em] w-[1.25em] text-text-muted" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                    <path d="M7 3h7l4 4v14H7z" />
                    <path d="M14 3v4h4M9.5 12h6M9.5 15h6M9.5 18h4" />
                  </svg>
                  <span className="absolute -bottom-[0.35em] -right-[0.35em] rounded-[0.25em] bg-gold px-[0.3em] text-[0.5em] font-bold leading-[1.5] text-ink">PDF</span>
                </span>
                <span className="flex-1">
                  <span className="block text-[0.84em] font-medium">{datos.informe}</span>
                  <span className="block text-[0.66em] text-text-muted">{datos.informe_detalle}</span>
                </span>
              </li>
              <li className="entra flex items-center gap-[0.7em]" data-on={fase >= 4}>
                <span className="flex h-[2.4em] w-[2.4em] shrink-0 items-center justify-center rounded-[0.45em] bg-text/[0.06] ring-1 ring-text/15">
                  <svg viewBox="0 0 24 24" className="h-[1.25em] w-[1.25em] text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M14.5 4.5l5 5M17 7l-8.500 8.500-3.500 1 1-3.500L14.500 4.500M10 9l5 5M5 19l1.500-1.500" />
                  </svg>
                </span>
                <span className="flex-1">
                  <span className="block text-[0.84em] font-medium">{datos.vacuna}</span>
                  <span className="block text-[0.66em] text-text-muted">{datos.vacuna_detalle}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
