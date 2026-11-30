import type { Portada } from "@/lib/content";
import SoloALaVista from "./SoloALaVista";

// El PDF de una analítica y lo que sale de él, en una fila: la hoja en miniatura, con una línea de lectura
// que la recorre (globals.css: .informe-escaneo; se para fuera de la vista y con «reducir movimiento»), el
// nombre del archivo y cuántos marcadores han entrado en el historial. Desde el bloque M7 del 30/11 ya no
// lleva la tabla con los 24 marcadores (unas 200 palabras de cifras, y dos veces en el HTML): queda la
// cifra. Ejemplo con valores inventados.
export default function InformeLaboratorio({ copy }: { copy: Portada["recorrido"]["informes"] }) {
  return (
    <SoloALaVista className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur">
      <div aria-hidden className="relative h-14 w-11 shrink-0 overflow-hidden rounded-md bg-[#FBFAF6] p-1.5">
        <span className="block h-1 w-5 rounded bg-ink/70" />
        {[80, 60, 90, 70, 85].map((w, i) => (
          <span key={i} className="mt-1 block h-[3px] rounded bg-ink/20" style={{ width: `${w}%` }} />
        ))}
        <span className="informe-escaneo absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#83D6B4]/50 to-transparent" />
      </div>
      <p className="min-w-0 flex-1">
        <span className="block truncate text-xs text-on-accent/60">{copy.archivo}</span>
        <span className="mt-0.5 flex items-baseline gap-2 text-sm">
          <span className="font-display text-2xl leading-none text-gold tabular-nums">{copy.cuenta}</span>
          {copy.leidos}
        </span>
        <span className="mt-0.5 block text-xs text-on-accent/60">{copy.nota}</span>
      </p>
    </SoloALaVista>
  );
}
