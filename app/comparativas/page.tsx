import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/seo/JsonLd";
import { idiomaTextos } from "@/lib/i18n";
import { alternatesDe, getArticles, hrefLang, leadOf } from "@/lib/knowledge";
import { ESTRATEGIA_2027_EN } from "@/lib/launch";
import { SITE_URL, tarjetaSocial, tituloSeo } from "@/lib/seo";

// Índice de /comparativas: Kuova frente a las apps de salud y wearables más usadas en España.
// En inglés (/en/comparativas, desde el 02/12), las de content/en/comparativas.

const T = {
  es: {
    title: "Kuova frente a Apple Salud, Oura, Garmin y más · Kuova Health",
    description:
      "En qué se diferencia Kuova de las apps de tu reloj o tu anillo y cómo se complementan: Apple Salud, Google Health, Oura, Garmin, Huawei Health y WHOOP.",
    eyebrow: "Comparativas",
    titulo: "Kuova y las apps que ya usas",
    texto:
      "Tu reloj o tu anillo miden cómo duermes, cuánto te mueves y cómo late tu corazón. Kuova añade lo que no ven: tus análisis de sangre, cómo te sientes y un plan. Aquí tienes en qué se diferencian y cómo se complementan.",
    aviso:
      "Información pública de cada marca, consultada en las fechas que indica cada página. Las marcas citadas pertenecen a sus titulares; Kuova no está afiliada a ellas.",
  },
  en: {
    title: "Kuova compared with Apple Health, Oura, Garmin and more · Kuova Health",
    description:
      "How Kuova differs from the apps on your watch or ring and how they work together: Apple Health, Google Health, Oura, Garmin, Huawei Health and WHOOP.",
    eyebrow: "Comparisons",
    titulo: "Kuova and the apps you already use",
    texto:
      "Your watch or ring measures how you sleep, how much you move and how your heart beats. Kuova adds what they do not see: your blood tests, how you feel and a plan. Here is how they differ and how they work together.",
    aviso:
      "Public information from each brand, checked on the dates shown on each page. The brands mentioned belong to their owners; Kuova is not affiliated with them.",
  },
};

export function generateMetadata(): Metadata {
  const lang = idiomaTextos();
  const tx = T[lang];
  const title = tituloSeo(tx.title);
  const alternates = alternatesDe("/comparativas", lang, ESTRATEGIA_2027_EN);
  return { title, description: tx.description, alternates, ...tarjetaSocial(title, tx.description, alternates.canonical, undefined, lang) };
}

export default function ComparativasIndex() {
  const lang = idiomaTextos();
  const tx = T[lang];
  const items = getArticles("comparativas", lang);

  return (
    <div lang={lang} className="bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: tx.eyebrow,
          inLanguage: lang,
          url: `${SITE_URL}${lang === "en" ? "/en" : ""}/comparativas`,
          hasPart: items.map((a) => ({ "@type": "WebPage", name: a.titulo, url: `${SITE_URL}${hrefLang("comparativas", a.slug, lang)}` })),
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
        <ul className="grid gap-5 py-14 sm:grid-cols-2 sm:py-20">
          {items.map((a) => (
            <li key={a.slug}>
              <Link
                href={hrefLang("comparativas", a.slug, lang)}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/30"
              >
                <span className="font-display text-2xl leading-snug text-text group-hover:text-accent">{a.titulo}</span>
                <span className="mt-2 line-clamp-3 text-text-muted">{leadOf(a)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="pb-20 text-sm text-text-muted">{tx.aviso}</p>
      </Container>
    </div>
  );
}
