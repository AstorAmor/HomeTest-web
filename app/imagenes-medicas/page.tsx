import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/landing/Reveal";
import { Bloque, Cabecera, EnlaceFlecha, Espera, PreguntasPagina, jsonLdPagina } from "@/components/estrategia/Pagina";
import { PanelVisor } from "@/components/portada/Paneles";
import Container from "@/components/ui/Container";
import { getContent } from "@/lib/content";
import { getLang, localePath } from "@/lib/i18n";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN } from "@/lib/launch";
import { paginas2027, UI_2027 } from "@/lib/paginas2027";
import { imagenOg } from "@/lib/og";
import { faqJsonLd, tarjetaSocial, tituloSeo } from "@/lib/seo";

// /imagenes-medicas (encargo web 27/11, W5): guardar, ver y compartir radiografías, resonancias y TAC.
// Nada de medir, analizar, interpretar ni IA junto a las imágenes (regla 5 del encargo); lo que hace el
// visor está contrastado con la memoria técnica del visor DICOM (Mirrors/Proyectos/kuova-visor-dicom.md).
// Detrás de ESTRATEGIA_2027 (lib/launch.ts). Textos en content/imagenes.json.

export function generateMetadata(): Metadata {
  if (!ESTRATEGIA_2027) return {};
  const lang = getLang();
  const c = paginas2027(lang).imagenes;
  const url = localePath(lang, "/imagenes-medicas");
  const title = tituloSeo(c.titulo_seo);
  return { title, description: c.descripcion, alternates: { canonical: url, ...(ESTRATEGIA_2027_EN ? { languages: { es: "/imagenes-medicas", en: "/en/imagenes-medicas" } } : {}) }, ...tarjetaSocial(title, c.descripcion, url, imagenOg(url)?.url) };
}

export default function ImagenesMedicas() {
  if (!ESTRATEGIA_2027) notFound();
  const lang = getLang();
  const c = paginas2027(lang).imagenes;
  const ui = UI_2027[lang];
  const portada = getContent(lang).portada;
  const ruta = (x: string) => localePath(lang, x);

  return (
    <div lang={lang} className="bg-bg">
      {jsonLdPagina({ lang, path: ruta("/imagenes-medicas"), nombre: c.titulo_seo, descripcion: c.descripcion, migas: [{ nombre: ui.imagenes, path: ruta("/imagenes-medicas") }] }).map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <JsonLd data={faqJsonLd(c.preguntas.lista)} />

      <Cabecera eyebrow={c.eyebrow} titulo={c.titulo} texto={c.texto}>
        <div className="w-full max-w-md">
          <PanelVisor v={portada.recorrido.visor} />
        </div>
      </Cabecera>

      <section className="bg-bg py-12 sm:py-20">
        <Container>
          <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
            {c.pasos.map((p, i) => (
              <li key={p.titulo} className="bg-surface p-6 sm:p-8">
                <span className="font-display text-4xl text-gold">{i + 1}</span>
                <h2 className="mt-3 font-display text-2xl font-normal text-text">{p.titulo}</h2>
                <p className="mt-2 text-text-muted">{p.texto}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Bloque eyebrow={c.porque.eyebrow} titulo={c.porque.titulo} fondo="bg-bg-soft">
        <ul className="grid gap-6 sm:grid-cols-3">
          {c.porque.puntos.map((p) => (
            <li key={p.titulo} className="border-l-2 border-gold pl-5">
              <p className="font-semibold text-text">{p.titulo}</p>
              <p className="mt-1 text-text-muted">{p.texto}</p>
            </li>
          ))}
        </ul>
      </Bloque>

      <section className="bg-ink py-12 text-on-accent sm:py-16">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl">{c.limite.titulo}</h2>
            <p className="mt-4 text-lg text-on-accent/80 sm:text-xl">{c.limite.texto}</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-bg py-12 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-3xl border border-border bg-surface p-7">
              <h2 className="font-display text-3xl font-normal tracking-tight text-text">{c.historial.titulo}</h2>
              <p className="mt-3 text-text-muted">{c.historial.texto}</p>
              <div className="mt-5">
                <EnlaceFlecha href={ruta("/historial-de-salud")}>{c.historial.enlace}</EnlaceFlecha>
              </div>
            </Reveal>
            <Reveal delay={90} className="rounded-3xl border border-gold/40 bg-bg-soft p-7">
              <h2 className="font-display text-3xl font-normal tracking-tight text-text">{c.guia.titulo}</h2>
              <p className="mt-3 text-text-muted">{c.guia.texto}</p>
              <div className="mt-5">
                <EnlaceFlecha href={ruta(c.guia.href)}>{c.guia.enlace}</EnlaceFlecha>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <PreguntasPagina titulo={c.preguntas.titulo} preguntas={c.preguntas.lista} />
      <Espera copy={c.lista} lang={lang} origen="imagenes" />
    </div>
  );
}
