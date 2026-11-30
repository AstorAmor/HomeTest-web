import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/landing/Reveal";
import { Bloque, Cabecera, EnlaceFlecha, Espera, PreguntasPagina, etiqueta, jsonLdPagina } from "@/components/estrategia/Pagina";
import { IconoDoc, PanelHistorial } from "@/components/portada/Paneles";
import Container from "@/components/ui/Container";
import { getContent } from "@/lib/content";
import { getLang, localePath } from "@/lib/i18n";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN } from "@/lib/launch";
import { paginas2027, UI_2027 } from "@/lib/paginas2027";
import { imagenOg } from "@/lib/og";
import { faqJsonLd, tarjetaSocial, tituloSeo } from "@/lib/seo";

// /historial-de-salud (encargo web 27/11, W4): qué cabe en el historial, cómo se sube, la diferencia
// con la carpeta de salud de la comunidad, cómo se comparte y qué cuesta, sin precios ni tope.
// Detrás de ESTRATEGIA_2027 (lib/launch.ts): con el interruptor apagado, 404. Textos en content/historial.json.

export function generateMetadata(): Metadata {
  if (!ESTRATEGIA_2027) return {};
  const lang = getLang();
  const c = paginas2027(lang).historial;
  const url = localePath(lang, "/historial-de-salud");
  const title = tituloSeo(c.titulo_seo);
  return { title, description: c.descripcion, alternates: { canonical: url, ...(ESTRATEGIA_2027_EN ? { languages: { es: "/historial-de-salud", en: "/en/historial-de-salud" } } : {}) }, ...tarjetaSocial(title, c.descripcion, url, imagenOg(url)?.url) };
}

export default function HistorialDeSalud() {
  if (!ESTRATEGIA_2027) notFound();
  const lang = getLang();
  const c = paginas2027(lang).historial;
  const ui = UI_2027[lang];
  const portada = getContent(lang).portada;
  const ruta = (x: string) => localePath(lang, x);

  return (
    <div lang={lang} className="bg-bg">
      {jsonLdPagina({ lang, path: ruta("/historial-de-salud"), nombre: c.titulo_seo, descripcion: c.descripcion, migas: [{ nombre: ui.historial, path: ruta("/historial-de-salud") }] }).map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <JsonLd data={faqJsonLd(c.preguntas.lista)} />

      <Cabecera eyebrow={c.eyebrow} titulo={c.titulo} texto={c.texto}>
        <PanelHistorial copy={portada.hero.panel} />
      </Cabecera>

      <Bloque eyebrow={c.que_cabe.eyebrow} titulo={c.que_cabe.titulo}>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.que_cabe.lista.map((x) => (
            <li key={x.titulo} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent-light">
                <IconoDoc tipo={x.tipo} />
              </span>
              <span>
                <span className="block font-semibold text-text">{x.titulo}</span>
                <span className="mt-0.5 block text-text-muted">{x.texto}</span>
              </span>
            </li>
          ))}
        </ul>
      </Bloque>

      <section className="bg-ink py-12 text-on-accent sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{c.subir.eyebrow}</p>
              <h2 className="mt-3 font-display text-4xl font-normal tracking-tight sm:text-5xl">{c.subir.titulo}</h2>
            </Reveal>
            <ol className="space-y-5">
              {c.subir.puntos.map((pt, i) => (
                <li key={pt} className="flex items-baseline gap-4 border-b border-white/10 pb-5 last:border-0">
                  <span className="font-display text-2xl text-gold">{i + 1}</span>
                  <p className="text-on-accent/80 sm:text-lg">{pt}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <Bloque eyebrow={c.publico.eyebrow} titulo={c.publico.titulo} fondo="bg-bg-soft">
        <p className="max-w-3xl text-lg text-text-muted">{c.publico.texto}</p>
        <div className="mt-8 grid overflow-hidden rounded-3xl border border-border sm:grid-cols-3">
          {c.publico.columnas.map((col, i) => (
            <div key={col.titulo} className={`p-6 ${i === 2 ? "bg-accent text-on-accent" : "bg-surface"} ${i ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}>
              <p className={`font-display text-2xl ${i === 2 ? "text-gold" : "text-accent"}`}>{col.titulo}</p>
              <p className={`mt-2 ${i === 2 ? "text-on-accent/80" : "text-text-muted"}`}>{col.texto}</p>
            </div>
          ))}
        </div>
      </Bloque>

      <section className="bg-bg py-12 sm:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <p className={etiqueta}>{c.compartir.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-text sm:text-4xl">{c.compartir.titulo}</h2>
              <p className="mt-4 text-lg text-text-muted">{c.compartir.texto}</p>
              <div className="mt-5">
                <EnlaceFlecha href={ruta("/profesionales")}>{c.compartir.enlace}</EnlaceFlecha>
              </div>
            </Reveal>
            <Reveal delay={90} className="rounded-3xl border border-gold/40 bg-bg-soft p-7">
              <p className={etiqueta}>{c.precio.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-text sm:text-4xl">{c.precio.titulo}</h2>
              <p className="mt-4 text-text-muted">{c.precio.texto}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <PreguntasPagina titulo={c.preguntas.titulo} preguntas={c.preguntas.lista} />
      <Espera copy={c.lista} lang={lang} origen="historial" />
    </div>
  );
}
