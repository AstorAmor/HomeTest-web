"use client";

import { useEffect, useRef, useState } from "react";
import { useEnPantalla, useMenosMovimiento } from "@/components/inicio/escenas/animacion";

// El visor de la portada, en movimiento (Astor, 29/11): recorre los 20 cortes de una resonancia real de
// rodilla, adelante y atrás, como al pasar el dedo por el visor de la app. Los cortes van en una sola
// imagen (rejilla de 5 × 4, public/images/portada/visor-rodilla-cortes.webp) que se carga al acercarse;
// hasta entonces, y con «reducir movimiento», se ve el corte central (`poster`). Solo se mueve a la vista.
// Imágenes: Nevit Dilmen, Wikimedia Commons, CC BY-SA 3.0 (canal T1 de «Knee MRI, T1T2PD 01-20»).
const COLUMNAS = 5;
const FILAS = 4;
const CORTES = COLUMNAS * FILAS;
const MS_POR_CORTE = 340; // más lenta desde el 30/11 (Astor)

export default function CortesVisor({ hoja, poster, alt, etiqueta }: { hoja: string; poster: string; alt: string; etiqueta: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref, 0.3);
  const menos = useMenosMovimiento();
  const [cargada, setCargada] = useState(false);
  const [paso, setPaso] = useState(9);

  // La hoja de cortes solo se pide cuando el visor entra en pantalla
  useEffect(() => {
    if (!visible || cargada || menos) return;
    const img = new window.Image();
    img.onload = () => setCargada(true);
    img.src = hoja;
  }, [visible, cargada, menos, hoja]);

  useEffect(() => {
    if (!visible || !cargada || menos) return;
    const t = setInterval(() => setPaso((p) => (p + 1) % (CORTES * 2 - 2)), MS_POR_CORTE);
    return () => clearInterval(t);
  }, [visible, cargada, menos]);

  // Ida y vuelta: 0 … 19 … 0
  const corte = paso < CORTES ? paso : CORTES * 2 - 2 - paso;
  const animado = cargada && !menos;

  return (
    <div ref={ref} role="img" aria-label={alt} className="absolute inset-0 bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${animado ? "opacity-0" : ""}`} />
      {animado && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${hoja})`,
            backgroundSize: `${COLUMNAS * 100}% ${FILAS * 100}%`,
            backgroundPosition: `${((corte % COLUMNAS) / (COLUMNAS - 1)) * 100}% ${(Math.floor(corte / COLUMNAS) / (FILAS - 1)) * 100}%`,
          }}
        />
      )}
      <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[11px] tabular-nums text-white/85">
        {etiqueta} {(animado ? corte : 9) + 1} / {CORTES}
      </span>
      {/* La barra de cortes, a la derecha: marca por dónde va */}
      <span className="absolute bottom-6 right-2.5 top-8 w-0.5 rounded-full bg-white/15">
        <span className="absolute left-1/2 h-3 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#83D6B4]" style={{ top: `${((animado ? corte : 9) / (CORTES - 1)) * 100}%` }} />
      </span>
    </div>
  );
}
