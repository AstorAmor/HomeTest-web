import type { Portada } from "@/lib/content";
import SoloALaVista from "./SoloALaVista";

// Ilustración del bloque «Informes de laboratorio» de la portada 2027 (Astor, 30/11). A la izquierda, la
// primera hoja del PDF de una analítica, con una línea de lectura que la recorre; a la derecha, sus
// marcadores entrando en el historial, cada uno con su valor y su barra sobre el rango de ese laboratorio,
// en una lista que sube sin parar. Solo CSS (globals.css: .informe-escaneo, .informe-lista); se para fuera
// de la vista (SoloALaVista) y con «reducir movimiento». Valores inventados; nada se valora: jade dentro del
// rango, oro fuera.
export default function InformeLaboratorio({ copy }: { copy: Portada["recorrido"]["informes"] }) {
  const ms = copy.marcadores;
  const fila = (m: (typeof ms)[number], clave: string) => (
    <li key={clave} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
      <div className="flex items-baseline justify-between gap-3 text-[13px]">
        <span className="truncate font-medium">{m.nombre}</span>
        <span className="whitespace-nowrap tabular-nums">
          {m.valor} <span className="text-[11px] text-on-accent/55">{m.unidad}</span>
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <div className="relative h-1 flex-1 rounded-full bg-white/10">
          <span className="absolute inset-y-0 left-[22%] right-[18%] rounded-full bg-[#83D6B4]/40" />
          <span
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink"
            style={{ left: `${m.pos * 100}%`, backgroundColor: m.dentro ? "#83D6B4" : "#D8B978" }}
          />
        </div>
        <span className="w-16 text-right text-[10px] tabular-nums text-on-accent/50">{m.rango}</span>
      </div>
    </li>
  );

  return (
    <SoloALaVista className="grid gap-4 sm:grid-cols-[0.85fr_1fr]">
      {/* La hoja del PDF */}
      <div aria-hidden className="relative mx-auto w-full max-w-[17rem] overflow-hidden rounded-xl bg-[#FBFAF6] p-4 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)] sm:max-w-none">
        <div className="flex items-start justify-between gap-2 border-b border-ink/10 pb-2.5">
          <div>
            <div className="h-2 w-16 rounded bg-ink/70" />
            <div className="mt-1.5 h-1.5 w-24 rounded bg-ink/15" />
          </div>
          <span className="rounded bg-[#C8574B] px-1.5 py-0.5 text-[9px] font-bold text-white">PDF</span>
        </div>
        <p className="mt-2.5 text-[11px] font-semibold">{copy.informe}</p>
        <p className="text-[9px] text-ink/50">{copy.archivo}</p>
        <ul className="mt-3 space-y-[7px]">
          {ms.slice(0, 18).map((m, i) => (
            <li key={m.nombre} className="grid grid-cols-[1fr_auto_auto] items-center gap-2">
              <span className="h-[5px] rounded bg-ink/20" style={{ width: `${55 + ((i * 37) % 40)}%` }} />
              <span className="h-[5px] w-6 rounded bg-ink/45" />
              <span className="h-[5px] w-9 rounded bg-ink/15" />
            </li>
          ))}
        </ul>
        {/* La línea de lectura */}
        <span className="informe-escaneo absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-[#83D6B4]/35 to-transparent" />
      </div>

      {/* Los marcadores, ya en el historial */}
      <div className="min-w-0">
        <p className="flex items-baseline gap-2 text-sm">
          <span className="font-display text-3xl text-gold tabular-nums">{ms.length}</span>
          <span className="text-on-accent/70">{copy.leidos}</span>
        </p>
        <div className="relative mt-3 h-[19rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)]">
          {/* Dos copias seguidas: al subir media lista, vuelve a empezar sin salto */}
          <ul className="informe-lista space-y-2">
            {ms.map((m) => fila(m, "a" + m.nombre))}
            {ms.map((m) => fila(m, "b" + m.nombre))}
          </ul>
        </div>
        <p className="mt-2 text-[11px] text-on-accent/50">{copy.nota}</p>
      </div>
    </SoloALaVista>
  );
}
