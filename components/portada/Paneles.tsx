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

type Paneles = Portada["recorrido"]["paneles"];

// Mide: el reloj de anoche y el análisis, uno junto al otro
export function PanelMide({ p }: { p: Paneles }) {
  return (
    <div className="vidrio p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-muted">{p.mide_reloj}</p>
      <div className="mt-3 flex items-center gap-4">
        <svg viewBox="0 0 60 60" className="h-16 w-16 shrink-0" aria-hidden>
          <circle cx="30" cy="30" r="25" fill="none" stroke="rgb(240 239 230 / 0.1)" strokeWidth="3" />
          <circle cx="30" cy="30" r="25" fill="none" stroke="#83D6B4" strokeWidth="3" strokeLinecap="round" strokeDasharray="157" strokeDashoffset="34" transform="rotate(-90 30 30)" />
        </svg>
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-xs text-text-muted">{p.mide_sueno}</dt>
            <dd className="font-medium tabular-nums">{p.mide_sueno_valor}</dd>
          </div>
          <div>
            <dt className="text-xs text-text-muted">{p.mide_pulso}</dt>
            <dd className="font-medium tabular-nums">{p.mide_pulso_valor}</dd>
          </div>
        </dl>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-text/10 px-3 py-2.5">
        <span className="flex items-center gap-2 text-sm">
          <IconoDoc tipo="analitica" className="h-4 w-4 text-gold" />
          {p.mide_lab}
        </span>
        <span className="text-xs font-medium text-accent">{p.mide_lab_valor}</span>
      </div>
    </div>
  );
}

// Registra: la zona para subir y los documentos que ya están dentro
export function PanelRegistra({ p }: { p: Paneles }) {
  return (
    <div className="vidrio p-5">
      <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-text/25 px-3 py-3 text-sm text-text-muted">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
          <path d="M12 16V5m0 0-4 4m4-4 4 4M5 19h14" />
        </svg>
        {p.registra_subir}
      </div>
      <ul className="mt-3 divide-y divide-text/10">
        {p.registra_docs.map((d) => (
          <li key={d.titulo} className="flex items-center justify-between gap-3 py-2.5">
            <span className="flex items-center gap-2.5 text-sm">
              <IconoDoc tipo={d.tipo} className="h-4 w-4 text-accent" />
              {d.titulo}
            </span>
            <span className="text-[11px] uppercase tracking-[0.08em] text-text-muted">{d.detalle}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Entiende: un marcador en tres análisis, con la banda del rango del laboratorio
export function PanelEntiende({ p }: { p: Paneles }) {
  const W = 260, H = 96, MAX = 80;
  const y = (v: number) => H - 8 - (v / MAX) * (H - 16);
  const xs = p.entiende_valores.map((_, i) => 20 + (i * (W - 40)) / Math.max(1, p.entiende_valores.length - 1));
  const d = p.entiende_valores.map((v, i) => `${i ? "L" : "M"}${xs[i]} ${y(v)}`).join(" ");
  const ultimo = p.entiende_valores[p.entiende_valores.length - 1];
  return (
    <div className="vidrio max-w-md p-5">
      <div className="flex items-baseline justify-between">
        <p className="font-medium">{p.entiende_marcador}</p>
        <p className="text-2xl font-light tabular-nums">
          {ultimo}
          <span className="ml-1 text-xs text-text-muted">{p.entiende_unidad}</span>
        </p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full" aria-hidden>
        <rect x="0" y={y(80)} width={W} height={y(30) - y(80)} rx="6" fill="#83D6B4" opacity="0.12" />
        <text x={W - 6} y={y(80) + 12} textAnchor="end" fontSize="9" fill="#96A69E">
          {p.entiende_rango}
        </text>
        <path d={d} fill="none" stroke="#F0EFE6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        {p.entiende_valores.map((v, i) => (
          <circle key={i} cx={xs[i]} cy={y(v)} r="4" fill={i === p.entiende_valores.length - 1 ? "#83D6B4" : "#F7F3E6"} stroke="#0F2722" strokeWidth="2" />
        ))}
      </svg>
      <div className="mt-1 flex justify-between px-2 text-[11px] text-text-muted">
        {p.entiende_hitos.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
    </div>
  );
}

// Actúa: qué ve cada profesional (interruptores) y el plan que vuelve
export function PanelActua({ p }: { p: Paneles }) {
  return (
    <div className="vidrio p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-muted">{p.actua_titulo}</p>
      <ul className="mt-3 space-y-2.5">
        {p.actua_profesionales.map((x) => (
          <li key={x.nombre} className="flex items-center justify-between gap-3">
            <span>
              <span className="block text-sm font-medium">{x.nombre}</span>
              <span className="block text-xs text-text-muted">{x.ve}</span>
            </span>
            <span aria-hidden className={`relative h-5 w-9 shrink-0 rounded-full ${x.activo ? "bg-accent/80" : "bg-text/15"}`}>
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-[#F7F3E6] transition-all ${x.activo ? "left-[1.1rem]" : "left-0.5"}`} />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-2 rounded-xl border border-gold/40 px-3 py-2.5 text-sm text-gold">
        <IconoDoc tipo="informe" className="h-4 w-4" />
        {p.actua_plan}
      </p>
    </div>
  );
}

// Visor de imágenes médicas con una imagen de ejemplo dibujada con código (un corte sagital de rodilla
// estilizado, sin datos de ninguna persona) y la marca Kuova. Solo enseña lo que el visor hace
// para el paciente: ver, pasar cortes, brillo y contraste y compartir. Ninguna herramienta de medida.
// Cuando Astor aporte una imagen de ejemplo real con licencia libre, puede sustituir al dibujo.
export function PanelVisor({ v }: { v: Portada["recorrido"]["visor"] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#050b0a] shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="font-logo text-sm tracking-[0.22em] text-[#F0EFE6]">KUOVA</span>
        <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/55">{v.nota}</span>
      </div>
      <svg viewBox="0 0 320 240" className="block h-auto w-full" role="img" aria-label={v.nota}>
        <defs>
          <radialGradient id="hueso" cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="#cfcfcf" />
            <stop offset="0.7" stopColor="#8d8d8d" />
            <stop offset="1" stopColor="#3a3a3a" />
          </radialGradient>
          <radialGradient id="blando" cx="50%" cy="50%" r="55%">
            <stop offset="0" stopColor="#5a5a5a" />
            <stop offset="1" stopColor="#0b0b0b" />
          </radialGradient>
          <filter id="grano">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.18 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <rect width="320" height="240" fill="#000" />
        <ellipse cx="160" cy="120" rx="118" ry="128" fill="url(#blando)" />
        {/* Fémur */}
        <path d="M112 -10 L208 -10 L214 70 C222 96 214 112 186 116 L134 116 C106 112 98 96 106 70 Z" fill="url(#hueso)" />
        {/* Tibia */}
        <path d="M118 132 L202 132 C214 140 210 156 200 168 L196 250 L124 250 L120 168 C110 156 106 140 118 132 Z" fill="url(#hueso)" />
        {/* Cartílago y menisco */}
        <path d="M106 118 C130 126 190 126 214 118" stroke="#e6e6e6" strokeWidth="2.2" fill="none" opacity="0.8" />
        <path d="M112 128 C136 122 184 122 208 128" stroke="#9a9a9a" strokeWidth="3" fill="none" opacity="0.7" />
        {/* Rótula */}
        <ellipse cx="236" cy="86" rx="14" ry="26" fill="url(#hueso)" />
        <rect width="320" height="240" filter="url(#grano)" />
        <text x="10" y="18" fontSize="9" fill="#9fb0a8" fontFamily="ui-sans-serif, system-ui">
          {v.corte} 12 / 24
        </text>
      </svg>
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
