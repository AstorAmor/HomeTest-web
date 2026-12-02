import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/seo/JsonLd";
import { idiomaTextos } from "@/lib/i18n";
import { alternatesDe, FAMILIAS, familiaEn, getArticles, hrefLang } from "@/lib/knowledge";
import { ESTRATEGIA_2027_EN } from "@/lib/launch";
import { SITE_URL, tarjetaSocial, tituloSeo } from "@/lib/seo";

// Índice de /biomarcadores: las fichas de content/biomarcadores/*.md, agrupadas por familia
// (el campo "categoria" de cada ficha, en el orden de FAMILIAS en lib/knowledge.ts) y, dentro de
// cada familia, en su orden ("orden"). En inglés (/en/biomarcadores, desde el 02/12), las de content/en.

const T = {
  es: {
    title: "Biomarcadores: qué mide cada análisis y cómo se interpreta · Kuova Health",
    description:
      "Qué significa cada valor de tu análisis de sangre (hemograma, hierro, colesterol, glucosa, tiroides…): sus rangos según las guías y qué los cambia.",
    eyebrow: "Biomarcadores",
    titulo: "Qué dice cada análisis",
    texto:
      "Qué mide cada marcador, cómo se interpreta según las guías y organismos oficiales, qué lo hace subir o bajar y cómo prepararte para el análisis. Con las fuentes citadas en cada ficha.",
    aviso:
      "Contenido informativo basado en guías clínicas y organismos oficiales. Los valores de referencia cambian según el laboratorio y la técnica: usa siempre los de tu informe. No sustituye la valoración de un profesional sanitario.",
  },
  en: {
    title: "Biomarkers: what each blood test measures and how to read it · Kuova Health",
    description:
      "What each value on your blood test means (full blood count, iron, cholesterol, glucose, thyroid…): its ranges according to guidelines and what changes it.",
    eyebrow: "Biomarkers",
    titulo: "What each test tells you",
    texto:
      "What each marker measures, how to read it according to guidelines and official bodies, what makes it go up or down and how to prepare for the test. With the sources cited on every page.",
    aviso:
      "For information only, based on clinical guidelines and official bodies. Reference values vary with the laboratory and the method: always use the ones on your report. It does not replace an assessment by a healthcare professional.",
  },
};

export function generateMetadata(): Metadata {
  const lang = idiomaTextos();
  const tx = T[lang];
  const title = tituloSeo(tx.title);
  const alternates = alternatesDe("/biomarcadores", lang, ESTRATEGIA_2027_EN);
  return { title, description: tx.description, alternates, ...tarjetaSocial(title, tx.description, alternates.canonical, undefined, lang) };
}

export default function BiomarcadoresIndex() {
  const lang = idiomaTextos();
  const tx = T[lang];
  const pre = lang === "en" ? "/en" : "";
  const fichas = getArticles("biomarcadores", lang);
  const lugar = (f: string) => (FAMILIAS.includes(f) ? FAMILIAS.indexOf(f) : FAMILIAS.length);
  const familias = Array.from(new Set(fichas.map((f) => f.categoria ?? "Otros"))).sort((a, b) => lugar(a) - lugar(b));

  return (
    <div lang={lang} className="bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: tx.eyebrow,
          inLanguage: lang,
          url: `${SITE_URL}${pre}/biomarcadores`,
          hasPart: fichas.map((a) => ({ "@type": "MedicalWebPage", name: a.titulo, url: `${SITE_URL}${hrefLang("biomarcadores", a.slug, lang)}` })),
        }}
      />
      <header className="border-b border-border bg-bg-soft">
        <Container>
          <div className="max-w-2xl pb-12 pt-28 sm:pb-16 sm:pt-36">
            <p className="font-logo text-sm font-semibold uppercase tracking-[0.14em] text-accent-light">{tx.eyebrow}</p>
            <h1 className="mt-4 text-balance font-display text-4xl font-medium tracking-tight text-text sm:text-6xl">{tx.titulo}</h1>
            <p className="mt-5 text-balance text-lg text-text-muted">{tx.texto}</p>
          </div>
        </Container>
      </header>
      <Container>
        <div className="space-y-12 py-14 sm:py-20">
          {familias.map((familia) => (
            <section key={familia} aria-labelledby={`familia-${familia}`}>
              <h2 id={`familia-${familia}`} className="font-display text-2xl font-medium text-text">
                {familiaEn(familia, lang)}
              </h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {fichas
                  .filter((f) => (f.categoria ?? "Otros") === familia)
                  .map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={hrefLang("biomarcadores", a.slug, lang)}
                        className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30"
                      >
                        <span className="font-display text-xl leading-snug text-text group-hover:text-accent">{a.titulo}</span>
                        <span className="mt-2 text-sm text-text-muted">{a.subtitulo}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="pb-20 text-sm text-text-muted">{tx.aviso}</p>
      </Container>
    </div>
  );
}
