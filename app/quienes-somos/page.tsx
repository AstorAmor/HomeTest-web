import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { Bloque, Cabecera, etiqueta, jsonLdPagina } from "@/components/estrategia/Pagina";
import Container from "@/components/ui/Container";
import { REVISOR } from "@/lib/autoria";
import { getLang, localePath } from "@/lib/i18n";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN } from "@/lib/launch";
import { paginas2027, UI_2027 } from "@/lib/paginas2027";
import { imagenOg } from "@/lib/og";
import { tarjetaSocial, tituloSeo } from "@/lib/seo";

// /quienes-somos (encargo web 27/11, W7; textos de Astor del 28/11): por qué existe Kuova, cómo se
// escribe cada texto y la política de fuentes. Sin el nombre del fundador ni bloque de errores. El
// revisor médico sale solo cuando está en lib/autoria.ts ([PENDIENTE: revisor]). Detrás de ESTRATEGIA_2027.

export function generateMetadata(): Metadata {
  if (!ESTRATEGIA_2027) return {};
  const lang = getLang();
  const c = paginas2027(lang).quienes;
  const url = localePath(lang, "/quienes-somos");
  const title = tituloSeo(`${c.titulo_seo} · Kuova Health`);
  return { title, description: c.descripcion, alternates: { canonical: url, ...(ESTRATEGIA_2027_EN ? { languages: { es: "/quienes-somos", en: "/en/quienes-somos" } } : {}) }, ...tarjetaSocial(title, c.descripcion, url, imagenOg(url)?.url) };
}

export default function QuienesSomos() {
  if (!ESTRATEGIA_2027) notFound();
  const lang = getLang();
  const c = paginas2027(lang).quienes;
  const ui = UI_2027[lang];
  const ruta = (x: string) => localePath(lang, x);

  return (
    <div lang={lang} className="bg-bg">
      {jsonLdPagina({ lang, path: ruta("/quienes-somos"), nombre: c.titulo_seo, descripcion: c.descripcion, migas: [{ nombre: ui.quienes, path: ruta("/quienes-somos") }] }).map((d, i) => (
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
            {ui.revision}: <span className="font-semibold text-text">{REVISOR.nombre}</span>, {REVISOR.cargo}.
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
          <Link href={ruta("/privacy")} className="mt-4 inline-flex text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
            {c.empresa.enlace} →
          </Link>
        </Container>
      </section>
    </div>
  );
}
