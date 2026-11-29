"use client";

import { useRef, type ReactNode } from "react";
import { useEnPantalla } from "@/components/inicio/escenas/animacion";

// Envoltorio para adornos animados con CSS (la órbita): marca si están a la vista con data-a-la-vista,
// y app/globals.css pausa todas sus animaciones cuando no lo están. Así no gastan batería fuera de pantalla.
export default function SoloALaVista({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref, 0.05);
  return (
    <div ref={ref} className={className} data-a-la-vista={visible}>
      {children}
    </div>
  );
}
