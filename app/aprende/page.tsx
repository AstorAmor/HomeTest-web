import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/seo/JsonLd";
import FormularioNewsletter from "@/components/newsletter/FormularioNewsletter";
import copyEs from "@/content/aprende.json";
import copyEn from "@/content/en/aprende.json";
import { idiomaTextos } from "@/lib/i18n";
import { alternatesDe, getArticles, hrefLang, leadOf } from "@/lib/knowledge";
import MotivoRango from "@/components/knowledge/MotivoRango";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN, NEWSLETTER } from "@/lib/launch";
import { SITE_URL, tarjetaSocial, tituloSeo } from "@/lib/seo";

// /aprende: el índice de todo lo que se puede leer en la web (guías, fichas de biomarcadores y
// comparativas), el alta en la newsletter Kuova Letter y los temas que se aprenden dentro de la app.
// Textos en content/aprende.json (en inglés, /en/aprende desde el 02/12: content/en/aprende.json).

const T = {
  es: {
    title: "Aprende: guías de salud preventiva, longevidad y análisis · Kuova Health",
    description:
      "Guías con fuentes sobre salud preventiva, longevidad, edad biológica, análisis de sangre, ciclo, alimentación y ejercicio, y fichas de cada biomarcador.",
    newsletter: "Qué es Kuova Letter y qué temas trae",
    aviso:
      "Contenido informativo basado en guías clínicas, organismos oficiales y estudios publicados, con las fuentes citadas en cada página. No sustituye la valoración de un profesional sanitario.",
  },
  en: {
    title: "Learn: guides on preventive health, longevity and blood tests · Kuova Health",
    description:
      "Guides with sources on preventive health, longevity, biological age, blood tests, the menstrual cycle, diet and exercise, and a page for each biomarker.",
    newsletter: "About Kuova Letter and its topics (in Spanish)",
    aviso:
      "For information only, based on clinical guidelines, official bodies and published studies, with the sources cited on each page. It does not replace an assessment by a healthcare professional.",
  },
};

export function generateMetadata(): Metadata {
  const lang = idiomaTextos();
  const title = tituloSeo(T[lang].title);
  const alternates = alternatesDe("/aprende", lang, ESTRATEGIA_2027_EN);
  return { title, description: T[lang].description, alternates, ...tarjetaSocial(title, T[lang].description, alternates.canonical, undefined, lang) };
}

const tarjeta = "group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/30";
const chip = "inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm text-text transition-colors hover:border-accent/30 hover:text-accent";

export default function Aprende() {
  const lang = idiomaTextos();
  const copy = lang === "en" ? copyEn : copyEs;
  const tx = T[lang];
  const pre = lang === "en" ? "/en" : "";
  const publicado = <T extends { estado: string }>(a: T) => a.estado === "publicado";
  const guias = getArticles("guias", lang).filter(publicado);
  const fichas = getArticles("biomarcadores", lang).filter(publicado);
  const comparativas = getArticles("comparativas", lang).filter(publicado);

  return (
    <div lang={lang} className="bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: copy.eyebrow,
          description: copy.texto,
          inLanguage: lang,
          url: `${SITE_URL}${pre}/aprende`,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          hasPart: [
            ...guias.map((a) => ({ "@type": "MedicalWebPage", name: a.titulo, url: `${SITE_URL}${hrefLang("guias", a.slug, lang)}` })),
            ...fichas.map((a) => ({ "@type": "MedicalWebPage", name: a.titulo, url: `${SITE_URL}${hrefLang("biomarcadores", a.slug, lang)}` })),
            ...comparativas.map((a) => ({ "@type": "WebPage", name: a.titulo, url: `${SITE_URL}${hrefLang("comparativas", a.slug, lang)}` })),
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Kuova Health", item: `${SITE_URL}${pre}` },
            { "@type": "ListItem", position: 2, name: copy.eyebrow, item: `${SITE_URL}${pre}/aprende` },
          ],
        }}
      />
      <header className="border-b border-border bg-bg-soft">
        <Container>
          <div className="max-w-2xl pb-12 pt-28 sm:pb-16 sm:pt-36">
            <p className="font-logo text-sm font-semibold uppercase tracking-[0.14em] text-accent-light">{copy.eyebrow}</p>
            <h1 className="mt-4 text-balance font-display text-4xl font-medium tracking-tight text-text sm:text-6xl">{copy.titulo}</h1>
            <p className="mt-5 text-balance text-lg text-text-muted">{copy.texto}</p>
          </div>
        </Container>
      </header>
      <Container>
        <div className="space-y-16 py-14 sm:space-y-20 sm:py-20">
          <section aria-labelledby="guias">
            <h2 id="guias" className="font-display text-3xl font-medium text-text">
              {copy.guias_titulo}
            </h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {guias.map((a) => (
                <li key={a.slug}>
                  <Link href={hrefLang("guias", a.slug, lang)} className={ESTRATEGIA_2027 ? `${tarjeta} overflow-hidden !p-0` : tarjeta}>
                    {/* Estrategia 2027 (encargo web, W9): imagen 16:9 arriba y el texto debajo, nunca encima */}
                    {ESTRATEGIA_2027 && (
                      <span className="block aspect-[16/9] overflow-hidden border-b border-border bg-bg-soft">
                        {a.meta.imagen ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={a.meta.imagen} alt="" width={640} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                        ) : (
                          <MotivoRango id={a.slug} className="h-full w-full" />
                        )}
                      </span>
                    )}
                    <span className={ESTRATEGIA_2027 ? "flex flex-1 flex-col p-6" : "contents"}>
                    <span className="font-display text-xl leading-snug text-text group-hover:text-accent">{a.titulo}</span>
                    <span className="mt-2 line-clamp-3 text-sm text-text-muted">{leadOf(a)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {NEWSLETTER && (
            <div className="max-w-3xl">
              <FormularioNewsletter className="" lang={lang} />
              <Link href="/newsletter" className="mt-3 inline-block text-sm font-medium text-accent-light underline underline-offset-2 hover:text-accent">
                {tx.newsletter}
              </Link>
            </div>
          )}

          <section aria-labelledby="fichas">
            <h2 id="fichas" className="font-display text-3xl font-medium text-text">
              {copy.biomarcadores_titulo}
            </h2>
            <p className="mt-3 max-w-2xl text-text-muted">{copy.biomarcadores_texto}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {fichas.map((a) => (
                <li key={a.slug}>
                  <Link href={hrefLang("biomarcadores", a.slug, lang)} className={chip}>
                    {a.titulo}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`${pre}/biomarcadores`} className="mt-5 inline-block text-sm font-medium text-accent-light underline underline-offset-2 hover:text-accent">
              {copy.biomarcadores_cta}
            </Link>
          </section>

          <section aria-labelledby="comparativas">
            <h2 id="comparativas" className="font-display text-3xl font-medium text-text">
              {copy.comparativas_titulo}
            </h2>
            <p className="mt-3 max-w-2xl text-text-muted">{copy.comparativas_texto}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {comparativas.map((a) => (
                <li key={a.slug}>
                  <Link href={hrefLang("comparativas", a.slug, lang)} className={chip}>
                    {a.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="en-la-app">
            <h2 id="en-la-app" className="font-display text-3xl font-medium text-text">
              {copy.app_titulo}
            </h2>
            <p className="mt-3 max-w-2xl text-text-muted">{copy.app_texto}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.temas_app.map((t) => (
                <li key={t.titulo} className="flex h-full flex-col rounded-2xl border border-border bg-bg-soft p-5">
                  <span className="font-medium text-text">{t.titulo}</span>
                  <span className="mt-1.5 text-sm text-text-muted">{t.texto}</span>
                  {t.href && (
                    <Link href={`${pre}${t.href}`} className="mt-3 text-sm font-medium text-accent-light underline underline-offset-2 hover:text-accent">
                      {copy.app_enlace}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <p className="pb-20 text-sm text-text-muted">
          {tx.aviso}
        </p>
      </Container>
    </div>
  );
}
