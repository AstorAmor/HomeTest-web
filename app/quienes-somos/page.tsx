import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/landing/Reveal";
import { Bloque, Cabecera, etiqueta, jsonLdPagina } from "@/components/estrategia/Pagina";
import Container from "@/components/ui/Container";
import c from "@/content/quienes-somos.json";
import { REVISOR } from "@/lib/autoria";
import { ESTRATEGIA_2027 } from "@/lib/launch";
import { imagenOg } from "@/lib/og";
import { tarjetaSocial, tituloSeo } from "@/lib/seo";

// /quienes-somos (encargo web 27/11, W7): por qué existe Kuova, cómo se escribe y se revisa cada
// texto, política de fuentes y cómo avisar de un error. Sin el nombre del fundador. El revisor
// médico sale solo cuando está en lib/autoria.ts ([PENDIENTE: revisor]). Detrás de ESTRATEGIA_2027.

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
        <div className="grid max-w-4xl gap-5 text-lg text-text-muted md:grid-cols-2">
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
        <p className="text-lg text-text-muted">{c.fuentes.texto}</p>
        <ol className="mt-5 max-w-3xl space-y-3">
          {c.fuentes.lista.map((x, i) => (
            <li key={x} className="flex gap-4">
              <span className="font-display text-2xl leading-none text-gold">{i + 1}</span>
              <span className="text-text">{x}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl border-l-2 border-gold pl-5 text-text-muted">{c.fuentes.nota}</p>
      </Bloque>

      <section className="bg-ink py-12 text-on-accent sm:py-20">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{c.error.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl font-normal tracking-tight sm:text-5xl">{c.error.titulo}</h2>
            <p className="mt-5 text-lg text-on-accent/80">{c.error.texto}</p>
            <a href={`mailto:${c.error.email}`} className="mt-7 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-[#d6b47f]">
              {c.error.email}
            </a>
          </Reveal>
        </Container>
      </section>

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
