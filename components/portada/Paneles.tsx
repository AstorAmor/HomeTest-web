import { Wordmark } from "../ui/Logo";
import Image from "next/image";
import type { Portada } from "@/lib/content";

// Paneles de la portada nueva: ilustraciones de la app hechas con código, con datos de ejemplo.
// Sugieren cómo se ve Kuova sin copiar pantallas concretas (la app aún cambia: Astor, 27/11).
// Todos usan el cristal oscuro de la app (.vidrio en app/globals.css).

type Tipo = "analitica" | "imagen" | "informe" | "reloj";

const ICONO: Record<Tipo, JSX.Element> = {
  // Gota: análisis
  analitica: <path d="M12 3.5c3 3.6 5 6.6 5 9.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-9.2Z" />,
  // Cuadro con cortes: imagen médica
  imagen: <path d="M5 4.5h14v15H5zM8.5 9.5h7M8.5 12h7M8.5 14.5h7" />,
  // Hoja: informe
  informe: <path d="M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 12h6M9.5 15h6" />,
  // Reloj
  reloj: <path d="M9 3.5h6l.6 3.4A6 6 0 0 1 15.6 17L15 20.5H9L8.4 17a6 6 0 0 1 0-10.1ZM12 9.5v2.7l1.6 1" />,
};

export function IconoDoc({ tipo, className = "h-5 w-5" }: { tipo: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONO[(tipo as Tipo) in ICONO ? (tipo as Tipo) : "informe"]}
    </svg>
  );
}

function Ejemplo({ texto }: { texto: string }) {
  return (
    <span className="rounded-full border border-text/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-text-muted">{texto}</span>
  );
}

// Hero: «Tu historial», cuatro entradas y con quién está compartido
export function PanelHistorial({ copy }: { copy: Portada["hero"]["panel"] }) {
  return (
    <div className="vidrio aparece-arriba w-full max-w-[22rem] !rounded-3xl p-5 [animation-delay:600ms]">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{copy.titulo}</p>
        <Ejemplo texto={copy.nota} />
      </div>
      <ul className="mt-4 space-y-3">
        {copy.filas.map((f) => (
          <li key={f.titulo} className="flex items-center gap-3 [&:nth-child(n+4)]:hidden sm:[&:nth-child(n+4)]:flex">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-text/10 bg-text/[0.04] text-accent">
              <IconoDoc tipo={f.tipo} className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{f.titulo}</span>
              <span className="block truncate text-xs text-text-muted">{f.detalle}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-2 border-t border-text/10 pt-3 text-xs text-text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {copy.compartido}
      </p>
    </div>
  );
}

// Visor de imágenes médicas: una resonancia real de rodilla con licencia abierta y la marca Kuova. Solo
// enseña lo que el visor hace para el paciente: ver, pasar cortes, brillo y contraste y compartir.
// Ninguna herramienta de medida.
export function PanelVisor({ v }: { v: Portada["recorrido"]["visor"] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#050b0a] shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <Wordmark className="h-3.5 w-auto text-[#F0EFE6]" />
      </div>
      {/* Resonancia real de una rodilla, con licencia abierta (Wikimedia Commons, CC BY-SA 4.0: hay que
          citar al autor, de ahí el crédito de abajo). Recortada a 4:3 y en grises; sin herramientas de medida. */}
      <div className="relative aspect-[4/3] bg-black">
        <Image src={v.imagen} alt={v.imagen_alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
        <span className="absolute left-3 top-2 text-[11px] text-[#9fb0a8]">{v.corte} 12 / 24</span>
        <a
          href={v.credito_url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-1.5 right-2 text-[9px] text-white/45 hover:text-white/75"
        >
          {v.credito}
        </a>
      </div>
      <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3 text-xs text-white/70">
        <span className="rounded-full border border-white/15 px-3 py-1">‹ ›</span>
        <span className="rounded-full border border-white/15 px-3 py-1">{v.brillo}</span>
        <span className="ml-auto rounded-full border border-[#83D6B4]/50 px-3 py-1 text-[#83D6B4]">{v.compartir}</span>
      </div>
    </div>
  );
}

// Tu edad KUOVA, en pequeño (bloque «Y si quieres ir más lejos»)
export function PanelEdad({ m }: { m: Portada["mas_lejos"] }) {
  return (
    <div className="vidrio w-full max-w-sm p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{m.panel_titulo}</p>
        <Ejemplo texto={m.panel_ejemplo} />
      </div>
      <p className="mt-4 text-6xl font-light tabular-nums">{m.panel_valor}</p>
      <p className="mt-1 text-sm text-text-muted">{m.panel_real}</p>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-text/10">
        <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-accent/60 to-accent" />
      </div>
      <p className="mt-4 text-xs text-text-muted">{m.panel_nota}</p>
    </div>
  );
}
