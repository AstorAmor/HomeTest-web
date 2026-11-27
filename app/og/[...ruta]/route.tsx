import { ImageResponse } from "next/og";
import { datosOg } from "@/lib/og";

// /og/<dirección de la página>: su imagen para compartir, 1200 × 630 (lib/og.ts). Se dibuja la primera
// vez que se pide y queda en caché (no al construir: next/og 14 falla al construir en Windows por la ruta
// de su letra; en Vercel, que es Linux, funciona). La letra del título es Playfair Display, la de la marca; si Google Fonts no
// responde al construir, sale con la letra por defecto.

export const dynamic = "force-static";

async function playfair(texto: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500&text=${encodeURIComponent(texto)}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET(_: Request, { params }: { params: { ruta: string[] } }) {
  const d = datosOg(params.ruta);
  if (!d) return new Response("No encontrada", { status: 404 });
  const letra = await playfair(d.titulo);
  const largo = d.titulo.length;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FAF8F3", padding: "64px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="14" fill="#0E2A24" />
            <g transform="translate(12.8 13) scale(0.1478)" fill="#C9A36B">
              <path d="M0 0H38V127L197 0H260L103.67 115.49L250 257H194L72.58 138.45L38 164V202C37 230 20 250 0 257Z" />
            </g>
          </svg>
          <span style={{ fontSize: 26, letterSpacing: 8, color: "#0E2A24" }}>KUOVA HEALTH</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#7A5C30" }}>{d.categoria}</span>
          <span
            style={{
              marginTop: 20,
              fontSize: largo > 70 ? 56 : largo > 45 ? 66 : 80,
              lineHeight: 1.1,
              color: "#2A2A2A",
              fontFamily: letra ? "Playfair" : undefined,
              maxWidth: 1000,
            }}
          >
            {d.titulo}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 72, height: 4, background: "#C9A36B", borderRadius: 2 }} />
          <span style={{ fontSize: 24, color: "#66635D" }}>kuovahealth.com</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, ...(letra ? { fonts: [{ name: "Playfair", data: letra, weight: 500 as const, style: "normal" as const }] } : {}) },
  );
}
