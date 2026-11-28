import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { Bloque, Cabecera, etiqueta, jsonLdPagina } from "@/components/estrategia/Pagina";
import Container from "@/components/ui/Container";
import c from "@/content/quienes-somos.json";
import { REVISOR } from "@/lib/autoria";
import { ESTRATEGIA_2027 } from "@/lib/launch";
import { imagenOg } from "@/lib/og";
import { tarjetaSocial, tituloSeo } from "@/lib/seo";

// /quienes-somos (encargo web 27/11, W7; textos de Astor del 28/11): por qué existe Kuova, cómo se
// escribe cada texto y la política de fuentes. Sin el nombre del fundador ni bloque de errores. El
// revisor médico sale solo cuando está en lib/autoria.ts ([PENDIENTE: revisor]). Detrás de ESTRATEGIA_2027.

export function generateMetadata(): Metadata {
  if (!ESTRATEGIA_2027) return {};
  const title = tituloSeo(`${c.titulo_seo} · Kuova Health`);
  return { title, description: c.descripcion, alternates: { canonical: "/quienes-somos" }, ...tarjetaSocial(title, c.descripcion, "/quienes-somos", imagenOg("/quienes-somos")?.url) };
}

export default function QuienesSomos() {
  if (!ESTRATEGIA_2027) notFound();

  return (
    <div lang="es" className="bg-bg">
      {jsonLdPagina({ path: "/quienes-somos", nombre: c.titulo_seo, descripcion: c.descripcion, migas: [{ nombre: "Quiénes somos", path: "/quienes-somos" }] }).map((d, i) => (
        <JsonLd key={i} data={{ ...d, ...(d["@type"] === "WebPage" ? { "@type": "AboutPage" } : {}) }} />
      ))}

      <Cabecera eyebrow={c.eyebrow} titulo={c.titulo} texto={c.texto} />

      <Bloque eyebrow={c.porque.eyebrow} titulo={c.porque.titulo}>
        <div className="max-w-3xl space-y-5 text-lg text-text-muted">
          {c.porque.parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Bloque>

      <Bloque eyebrow={c.como.eyebrow} titulo={c.como.titulo} fondo="bg-bg-soft">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
          {c.como.puntos.map((p) => (
            <li key={p.titulo} className="bg-surface p-6 sm:p-8">
              <h3 className="font-display text-2xl font-normal text-text">{p.titulo}</h3>
              <p className="mt-2 text-text-muted">{p.texto}</p>
            </li>
          ))}
        </ul>
        {REVISOR && (
          <p className="mt-6 text-text-muted">
            Revisión médica: <span className="font-semibold text-text">{REVISOR.nombre}</span>, {REVISOR.cargo}.
          </p>
        )}
      </Bloque>

      <Bloque eyebrow={c.fuentes.eyebrow} titulo={c.fuentes.titulo}>
        {c.fuentes.texto && <p className="mb-5 text-lg text-text-muted">{c.fuentes.texto}</p>}
        {/* Sin números: las fuentes no van por orden de preferencia (Astor, 28/11) */}
        <ul className="max-w-3xl space-y-3">
          {c.fuentes.lista.map((x) => (
            <li key={x} className="flex gap-4">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span className="text-text">{x}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl border-l-2 border-gold pl-5 text-text-muted">{c.fuentes.nota}</p>
      </Bloque>

      <section className="bg-bg py-12 sm:py-16">
        <Container>
          <p className={etiqueta}>{c.empresa.eyebrow}</p>
          <p className="mt-3 max-w-3xl text-lg text-text-muted">{c.empresa.texto}</p>
          <Link href="/privacy" className="mt-4 inline-flex text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
            {c.empresa.enlace} →
          </Link>
        </Container>
      </section>
    </div>
  );
}
