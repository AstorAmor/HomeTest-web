import type { Lang } from "@/lib/locale";
import { fmt, posicion, type Regla } from "@/lib/regla";

// Gráfico del rango en la cabecera de cada ficha (encargo web 27/11, W9: las fichas van sin foto).
// Con regla de cifras (bloque «regla:» de la cabecera), sus tramos con sus cortes, de la misma guía
// que la regla. Sin ella, el esquema general: por debajo, dentro y por encima del rango del
// laboratorio, sin cifras. Se pinta en el servidor; sin color de semáforo.

const TONOS = ["bg-warm/45", "bg-gold/55", "bg-accent-light/40", "bg-accent-light/70"];

export default function GraficoRango({ regla: r, lang = "es" }: { regla?: Regla; lang?: Lang }) {
  if (!r) {
    const en = lang === "en";
    const partes = [
      { texto: en ? "Below" : "Por debajo", ancho: 26, tono: "bg-gold/45" },
      { texto: en ? "Your laboratory's reference range" : "Rango de referencia de tu laboratorio", ancho: 48, tono: "bg-warm/45" },
      { texto: en ? "Above" : "Por encima", ancho: 26, tono: "bg-gold/45" },
    ];
    return (
      <figure aria-hidden className="mt-8 max-w-xl">
        <div className="flex h-3 overflow-hidden rounded-full">
          {partes.map((p) => (
            <span key={p.texto} className={`${p.tono} border-r-2 border-bg-soft last:border-0`} style={{ width: `${p.ancho}%` }} />
          ))}
        </div>
        <div className="mt-2 flex text-xs text-text-muted">
          {partes.map((p, i) => (
            <span key={p.texto} className={i === 1 ? "text-center" : i === 2 ? "text-right" : ""} style={{ width: `${p.ancho}%` }}>
              {p.texto}
            </span>
          ))}
        </div>
      </figure>
    );
  }

  const cortes = r.tramos.map((t) => (t.desde === null ? 0 : posicion(r, t.desde)));
  const anchos = cortes.map((c, i) => (cortes[i + 1] ?? 100) - c);
  // Las cifras de corte muy juntas se pisan en el móvil: se omite la que queda a menos de un 8 % de la
  // anterior (la tabla de la regla, más abajo, las da todas)
  let ultima = -100;
  const visibles = cortes.map((c, i) => {
    if (i === 0 || c - ultima < 8) return false;
    ultima = c;
    return true;
  });
  return (
    <figure className="mt-8 max-w-xl">
      <figcaption className="text-xs text-accent-light">
        <span className="font-semibold uppercase tracking-[0.14em]">{r.nombre}</span> · {r.unidad}
      </figcaption>
      <div className="relative mt-3">
        <div className="flex h-3 overflow-hidden rounded-full">
          {r.tramos.map((t, i) => (
            <span
              key={t.etiqueta}
              title={t.etiqueta}
              className={`${TONOS[Math.min(3, Math.abs(i - r.normal))]} border-r-2 border-bg-soft last:border-0`}
              style={{ width: `${anchos[i]}%` }}
            />
          ))}
        </div>
        {/* Las cifras de los cortes, encima de cada frontera */}
        <div className="relative mt-1.5 h-4 text-[11px] tabular-nums text-text-muted">
          {r.tramos.map((t, i) =>
            visibles[i] && t.desde !== null ? (
              <span key={t.etiqueta} className="absolute -translate-x-1/2" style={{ left: `${cortes[i]}%` }}>
                {fmt(t.desde, r.decimales, r.lang)}
              </span>
            ) : null,
          )}
        </div>
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted">
        {r.tramos.map((t, i) => (
          <li key={t.etiqueta} className="flex items-center gap-1.5">
            <span aria-hidden className={`h-2 w-2 rounded-full ${TONOS[Math.min(3, Math.abs(i - r.normal))]}`} />
            {t.etiqueta}
          </li>
        ))}
      </ul>
    </figure>
  );
}
