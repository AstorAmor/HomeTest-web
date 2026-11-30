"use client";

// Lo que llega solo del reloj, en tres tarjetas de cristal (paso «Registra» de la portada 2027): el sueño
// como reparto de fases, los pasos con su objetivo y la semana, y el corazón, con el pulso en reposo de cada
// día de la semana y su media (Astor, 01/12: nada que parezca un electrocardiograma).
export interface DatosReloj {
  reloj: string;
  sueno: { titulo: string; total: string; fases: { nombre: string; minutos: number }[] };
  pasos: { titulo: string; valor: string; objetivo: string; dias: string[] };
  corazon: { titulo: string; reposo: string; valor: string; unidad: string; hrv: string; hrv_valor: string };
}

const R = 17;
const LARGO = 2 * Math.PI * R;
const COLOR_FASE = ["#2F8F70", "#D8B978", "rgb(131 214 180 / 0.55)", "rgb(240 239 230 / 0.5)"];
const PROGRESO_PASOS = 0.84;
const SEMANA = [6.2, 8.9, 7.4, 10.1, 5.8, 9.3, 8.4];

// Pulso en reposo de cada día de la semana (lpm); el último, el de hoy (content/portada.json → corazon.valor)
const REPOSO = [57, 55, 56, 58, 55, 53, 54];
const R_MIN = 50;
const R_MAX = 61;
const xDia = (i: number) => 8 + (i * 184) / (REPOSO.length - 1);
const yLpm = (v: number) => 4 + ((R_MAX - v) / (R_MAX - R_MIN)) * 30;
const MEDIA = REPOSO.reduce((s, v) => s + v, 0) / REPOSO.length;

export function TarjetaSueno({ datos, on, activa, className = "", posicion = 0 }: { datos: DatosReloj; on: boolean; activa: boolean; className?: string; posicion?: number }) {
  const minutos = datos.sueno.fases.reduce((s, f) => s + f.minutos, 0) || 1;
  return (
    <div className={`vidrio p-[0.9em] ${className}`} data-pos={posicion}>
      <p className="mb-[0.45em] flex items-center gap-[0.45em] text-[0.56em] font-semibold uppercase tracking-[0.1em] text-text-muted">
        <span className="latido h-[0.6em] w-[0.6em] rounded-full bg-accent" style={{ animationPlayState: activa ? "running" : "paused" }} />
        {datos.reloj}
      </p>
      <div className="flex items-baseline justify-between gap-[0.5em]">
        <p className="text-[0.9em] font-medium">{datos.sueno.titulo}</p>
        <p className="text-[1.05em] font-light tabular-nums">{datos.sueno.total}</p>
      </div>
      <div className="mt-[0.5em] flex h-[0.6em] gap-[0.12em] overflow-hidden rounded-full">
        {datos.sueno.fases.map((f, i) => (
          <span
            key={f.nombre}
            className="h-full origin-left rounded-[0.15em] transition-transform duration-700 ease-out"
            style={{ width: `${(f.minutos / minutos) * 100}%`, backgroundColor: COLOR_FASE[i % COLOR_FASE.length], transform: on ? "scaleX(1)" : "scaleX(0)", transitionDelay: `${i * 90}ms` }}
          />
        ))}
      </div>
      <ul className="mt-[0.45em] flex flex-wrap gap-x-[0.8em] gap-y-[0.15em]">
        {datos.sueno.fases.map((f, i) => (
          <li key={f.nombre} className="flex items-center gap-[0.35em] text-[0.6em] text-text-muted">
            <span className="h-[0.6em] w-[0.6em] rounded-full" style={{ backgroundColor: COLOR_FASE[i % COLOR_FASE.length] }} />
            {f.nombre}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TarjetaPasos({ datos, on, className = "", posicion = 0 }: { datos: DatosReloj; on: boolean; className?: string; posicion?: number }) {
  return (
    <div className={`vidrio p-[0.9em] ${className}`} data-pos={posicion}>
      <div className="flex items-center gap-[0.7em]">
        <svg viewBox="0 0 40 40" className="h-[2.7em] w-[2.7em] shrink-0 -rotate-90" aria-hidden>
          <circle cx="20" cy="20" r={R} fill="none" stroke="rgb(240 239 230 / 0.12)" strokeWidth="3.5" />
          <circle
            cx="20"
            cy="20"
            r={R}
            fill="none"
            stroke="#83D6B4"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={LARGO}
            strokeDashoffset={on ? LARGO * (1 - PROGRESO_PASOS) : LARGO}
            style={{ transition: on ? "stroke-dashoffset 1300ms ease-out 200ms" : "none" }}
          />
        </svg>
        <span>
          <span className="block text-[0.74em] text-text-muted">{datos.pasos.titulo}</span>
          <span className="block text-[1.2em] font-light leading-tight tabular-nums">{datos.pasos.valor}</span>
          <span className="block text-[0.6em] text-text-muted">{datos.pasos.objetivo}</span>
        </span>
      </div>
      {/* La semana, con la línea del objetivo */}
      <div className="relative mt-[0.6em] flex h-[2.4em] items-end gap-[0.25em]">
        <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-text/25" style={{ bottom: `calc(0.75em + ${(10 / 10.5) * 1.5}em)` }} />
        {SEMANA.map((v, i) => (
          <span key={i} className="flex flex-1 flex-col items-center gap-[0.2em]">
            <span
              className="w-full rounded-[0.2em] transition-[height] duration-700 ease-out"
              style={{
                height: on ? `${(v / 10.5) * 1.5}em` : "0.15em",
                backgroundColor: i === SEMANA.length - 1 ? "#83D6B4" : "rgb(131 214 180 / 0.35)",
                transitionDelay: on ? `${i * 70}ms` : "0ms",
              }}
            />
            <span className="text-[0.52em] leading-none text-text-muted">{datos.pasos.dias[i]}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function TarjetaCorazon({ datos, on, activa, className = "", posicion = 0 }: { datos: DatosReloj; on: boolean; activa: boolean; className?: string; posicion?: number }) {
  return (
    <div className={`vidrio p-[0.9em] ${className}`} data-pos={posicion}>
      <div className="flex items-center justify-between">
        <p className="text-[0.74em] text-text-muted">{datos.corazon.titulo}</p>
        <svg viewBox="0 0 24 24" className="corazon-late h-[1.05em] w-[1.05em] text-[#E58A7B]" style={{ animationPlayState: activa ? "running" : "paused" }} fill="currentColor" aria-hidden>
          <path d="M12 20.5s-8-4.7-8-10.6A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.9c0 5.9-8 10.6-8 10.6Z" />
        </svg>
      </div>
      <div className="mt-[0.15em] flex items-end justify-between gap-[0.5em]">
        <span>
          <span className="text-[1.5em] font-light leading-none tabular-nums">{datos.corazon.valor}</span>
          <span className="ml-[0.25em] text-[0.62em] text-text-muted">{datos.corazon.unidad}</span>
          <span className="block text-[0.58em] text-text-muted">{datos.corazon.reposo}</span>
        </span>
        <span className="text-right">
          <span className="block text-[0.86em] font-medium leading-none tabular-nums text-accent">{datos.corazon.hrv_valor}</span>
          <span className="mt-[0.2em] block text-[0.58em] text-text-muted">{datos.corazon.hrv}</span>
        </span>
      </div>
      {/* La semana: un punto por día y la media, discontinua */}
      <svg
        viewBox="0 0 200 38"
        className="mt-[0.55em] h-auto w-full overflow-visible"
        style={{ clipPath: on ? "inset(-20% -5% -20% -5%)" : "inset(-20% 105% -20% -5%)", transition: on ? "clip-path 1400ms ease-out 200ms" : "none" }}
        aria-hidden
      >
        <line x1="0" x2="200" y1={yLpm(MEDIA)} y2={yLpm(MEDIA)} stroke="rgb(240 239 230 / 0.25)" strokeWidth="1" strokeDasharray="3 3" />
        <polyline points={REPOSO.map((v, i) => `${xDia(i)},${yLpm(v)}`).join(" ")} fill="none" stroke="#E58A7B" strokeOpacity="0.55" strokeWidth="1.5" strokeLinejoin="round" />
        {REPOSO.map((v, i) => (
          <circle key={i} cx={xDia(i)} cy={yLpm(v)} r={i === REPOSO.length - 1 ? 3.6 : 2.6} fill="#E58A7B" fillOpacity={i === REPOSO.length - 1 ? 1 : 0.7} />
        ))}
      </svg>
      <div className="mt-[0.2em] flex justify-between">
        {datos.pasos.dias.map((d, i) => (
          <span key={i} className="w-[1.4em] text-center text-[0.52em] leading-none text-text-muted">
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}
