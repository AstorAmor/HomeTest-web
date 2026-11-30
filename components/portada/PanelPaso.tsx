import type { Portada } from "@/lib/content";

// El panel de cada paso en el móvil (bloques M5 y M8 del 30/11): uno por paso, dibujado con código y con la
// letra a tamaño de lectura (14 px; etiquetas, 12). Sustituye en el móvil a las escenas animadas de
// components/portada/escenas, que allí quedaban con letra de 6 a 9 px; en pantallas anchas siguen ellas.
// Datos de ejemplo, los mismos que las escenas (content/portada.json → recorrido.pasos[].escena). Nada se
// valora: jade dentro del rango y oro fuera, sin rojo.
type Pasos = Portada["recorrido"]["pasos"];
// Cada escena tiene su propia forma en el JSON: aquí se leen sus campos sin tipar
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Datos = Record<string, any>;

const caja = "rounded-2xl border border-white/15 bg-white/[0.08] p-4 text-[#F0EFE6] backdrop-blur-md";
const nota = "text-xs text-[#F0EFE6]/60";

export default function PanelPaso({ id, pasos }: { id: string; pasos: Pasos }) {
  const escena = (k: string) => pasos.find((p) => p.id === k)?.escena as Datos | undefined;
  const mide = escena("mide");
  const registra = escena("registra");
  const actua = escena("actua");

  if (id === "mide" && mide) {
    const a = mide.analitica;
    return (
      <div aria-hidden className={caja}>
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] font-medium">{a.titulo}</span>
          <span className={nota}>{a.detalle}</span>
        </p>
        <p className="mt-2 flex gap-4 text-sm">
          <span>
            <b className="text-xl font-semibold tabular-nums text-[#83D6B4]">{a.en_rango}</b> {a.en_rango_texto}
          </span>
          <span>
            <b className="text-xl font-semibold tabular-nums text-[#D8B978]">{a.fuera}</b> {a.fuera_texto}
          </span>
        </p>
        <ul className="mt-3 space-y-2.5 border-t border-white/10 pt-3">
          {a.marcadores.map((m: Datos) => {
            const [e0, e1] = m.escala;
            const pct = (v: number) => Math.max(0, Math.min(100, ((v - e0) / (e1 - e0)) * 100));
            const dentro = m.n >= m.min && m.n <= m.max;
            return (
              <li key={m.nombre}>
                <p className="flex items-baseline justify-between gap-3 text-sm">
                  <span>{m.nombre}</span>
                  <span className="tabular-nums">
                    {m.valor} <span className={nota}>{m.unidad}</span>
                  </span>
                </p>
                <div className="relative mt-1.5 h-1.5 rounded-full bg-white/10">
                  <span className="absolute inset-y-0 rounded-full bg-[#83D6B4]/40" style={{ left: `${pct(m.min)}%`, right: `${100 - pct(m.max)}%` }} />
                  <span
                    className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink"
                    style={{ left: `${pct(m.n)}%`, backgroundColor: dentro ? "#83D6B4" : "#D8B978" }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (id === "registra" && registra) {
    const r = registra;
    const fila = (titulo: string, detalle: string) => (
      <li key={titulo} className="flex items-baseline justify-between gap-3 text-sm">
        <span>{titulo}</span>
        <span className="whitespace-nowrap tabular-nums text-[#F0EFE6]/70">{detalle}</span>
      </li>
    );
    return (
      <div aria-hidden className={caja}>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#83D6B4]">{r.col_solo}</p>
        <ul className="mt-2 space-y-2">
          {fila(r.sueno.titulo, r.sueno.total)}
          {fila(r.corazon.reposo, `${r.corazon.valor} ${r.corazon.unidad}`)}
        </ul>
        <p className="mt-4 border-t border-white/10 pt-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#D8B978]">{r.col_tu}</p>
        <ul className="mt-2 space-y-2">
          {fila(r.titulo, r.hora)}
          {fila(r.resonancia, r.resonancia_detalle)}
        </ul>
      </div>
    );
  }

  if (id === "entiende" && mide) {
    // Un marcador frente a su rango y a su histórico: la vitamina D del ejemplo, analítica a analítica
    const h = mide.historico;
    const valores: number[] = h.puntos.map((p: Datos) => p.n);
    const suelo = Math.min(...valores) * 0.75;
    const techo = h.min * 1.25;
    const y = (v: number) => 100 - ((v - suelo) / (techo - suelo)) * 100;
    const x = (i: number) => ((i + 0.5) / valores.length) * 100;
    return (
      <div aria-hidden className={caja}>
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] font-medium">{h.titulo}</span>
          <span className={nota}>{h.unidad}</span>
        </p>
        <div className="relative mt-3 h-24">
          {/* La banda: el rango de referencia, de su mínimo hacia arriba */}
          <div className="absolute inset-x-0 top-0 rounded-md bg-[#83D6B4]/15" style={{ height: `${y(h.min)}%` }} />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <polyline
              points={valores.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
              fill="none"
              stroke="#D8B978"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {valores.map((v, i) => (
            <span
              key={i}
              className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-[#D8B978]"
              style={{ left: `${x(i)}%`, top: `${y(v)}%` }}
            />
          ))}
        </div>
        <ul className="mt-2 grid grid-cols-4 text-center">
          {h.puntos.map((p: Datos) => (
            <li key={p.fecha}>
              <span className="block text-sm tabular-nums">{p.valor}</span>
              <span className={nota}>{p.fecha}</span>
            </li>
          ))}
        </ul>
        <p className={`${nota} mt-3 border-t border-white/10 pt-2.5`}>{h.nota}</p>
      </div>
    );
  }

  if (id === "actua" && actua) {
    const d = actua.dieta;
    const e = actua.entreno;
    return (
      <div aria-hidden className={caja}>
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] font-medium">{d.titulo}</span>
          <span className={nota}>{d.con}</span>
        </p>
        <ul className="mt-3 space-y-2.5">
          {d.comidas.slice(0, 2).map((c: Datos) => (
            <li key={c.nombre} className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.foto} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
              <span className="min-w-0">
                <span className={`${nota} block`}>{c.nombre}</span>
                <span className="block truncate text-sm">{c.plato}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-baseline justify-between gap-3 border-t border-white/10 pt-3">
          <span className="text-[15px] font-medium">{e.titulo}</span>
          <span className={nota}>{e.con}</span>
        </p>
        <p className="mt-1.5 flex items-baseline justify-between gap-3 text-sm">
          <span>{e.ejercicios[0].nombre}</span>
          <span className="tabular-nums text-[#F0EFE6]/70">{e.ejercicios[0].pauta}</span>
        </p>
      </div>
    );
  }
  return null;
}
