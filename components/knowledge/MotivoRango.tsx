// Motivo del rango (encargo web 27/11, W9): barras de rango con su tramo central y un punto dorado,
// dibujadas con código. Es el fondo de color de las guías mientras no tengan su foto (campo `imagen`,
// que aporta Astor con «04 Guion de imágenes»). Cada guía, una variante fija según su dirección.
// Decorativo: no lleva cifras ni dice nada de nadie.

const VERDES = ["#0E2A24", "#1C4037", "#2E5A4D"];

function semilla(texto: string) {
  let h = 2166136261;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export default function MotivoRango({ id, className = "" }: { id: string; className?: string }) {
  const r = semilla(id);
  const oscuro = r() < 0.5;
  const fondo = oscuro ? VERDES[Math.floor(r() * 2)] : "#EDE5D9";
  const barra = oscuro ? "rgba(250,248,243,0.10)" : "rgba(14,42,36,0.08)";
  const tramo = oscuro ? "rgba(250,248,243,0.22)" : "rgba(14,42,36,0.16)";
  const filas = 4 + Math.floor(r() * 2);
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden className={className} style={{ background: fondo }}>
      {Array.from({ length: filas }, (_, i) => {
        const y = 16 + (i * (90 - 32)) / (filas - 1);
        const x0 = 10 + r() * 22;
        const x1 = 128 + r() * 22;
        const a = x0 + (x1 - x0) * (0.22 + r() * 0.2);
        const b = a + (x1 - x0) * (0.28 + r() * 0.18);
        const punto = a + (b - a) * (0.15 + r() * 0.7) + (r() < 0.25 ? (b - a) * 0.75 : 0);
        return (
          <g key={i}>
            <rect x={x0} y={y - 2.2} width={x1 - x0} height={4.4} rx={2.2} fill={barra} />
            <rect x={a} y={y - 2.2} width={b - a} height={4.4} rx={2.2} fill={tramo} />
            <circle cx={Math.min(punto, x1 - 3)} cy={y} r={3.1} fill="#C9A36B" />
          </g>
        );
      })}
    </svg>
  );
}
