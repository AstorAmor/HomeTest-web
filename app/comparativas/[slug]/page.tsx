import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ArticleLayout from "@/components/knowledge/ArticleLayout";
import Relacionados from "@/components/knowledge/Relacionados";
import { idiomaTextos } from "@/lib/i18n";
import { alternatesDe, faqsOf, getArticle, getArticles, hrefLang, hrefOf, plain, tieneIngles } from "@/lib/knowledge";
import { imagenOg } from "@/lib/og";
import { SITE_URL, tituloSeo } from "@/lib/seo";

// Una comparativa: Kuova frente a otra app o marca (texto en content/comparativas/<slug>.md; en inglés,
// desde el 02/12, content/en/comparativas/<slug>.md en /en/comparativas/...). Se enlazan desde el pie
// de página, no desde el menú.

export function generateStaticParams() {
  return getArticles("comparativas").map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const lang = idiomaTextos();
  const a = getArticle(params.slug, "comparativas", lang);
  if (!a) return {};
  const url = hrefLang("comparativas", a.slug, lang);
  // Con ESTRATEGIA_2027, su imagen propia (encargo web, W10: lib/og.ts)
  const image = imagenOg(url)?.url ?? `${SITE_URL}/images/${lang === "en" ? "kuova-og.jpg" : "kuova-og-es.jpg"}`;
  return {
    title: tituloSeo(a.meta.titulo_seo ?? `${a.titulo} · Kuova Health`),
    description: a.descripcion,
    alternates: alternatesDe(hrefOf("comparativas", a.slug), lang, tieneIngles("comparativas", a.slug)),
    robots: a.estado === "borrador" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      siteName: "Kuova Health",
      title: a.titulo,
      description: a.descripcion,
      url,
      locale: lang === "en" ? "en_GB" : "es_ES",
      images: [{ url: image, width: 1200, height: 630, alt: a.titulo }],
    },
    twitter: { card: "summary_large_image", title: a.titulo, description: a.descripcion, images: [image] },
  };
}

// Guías que tienen que ver con lo que mide un wearable (pasos, VO2 máx, sueño, ciclo)
const GUIAS_WEARABLES = ["longevidad", "ejercicio", "ciclo-menstrual", "edad-biologica"];

const T = {
  es: {
    seccion: "Comparativas",
    otras: "Otras comparativas",
    guias: "Para sacar más partido a tu reloj o tu anillo",
    cierre: { titulo: "Tus datos de siempre, con tus análisis al lado", texto: "Kuova se lanza en España. Apúntate y te avisamos en cuanto puedas empezar." },
  },
  en: {
    seccion: "Comparisons",
    otras: "Other comparisons",
    guias: "To get more out of your watch or ring",
    cierre: { titulo: "Your everyday data, with your blood tests alongside", texto: "Kuova is launching in Spain. Sign up and we will let you know as soon as you can start." },
  },
};

export default function ComparativaPage({ params }: { params: { slug: string } }) {
  const lang = idiomaTextos();
  const a = getArticle(params.slug, "comparativas", lang);
  if (!a) {
    if (lang === "en" && getArticle(params.slug, "comparativas")) permanentRedirect(hrefOf("comparativas", params.slug));
    notFound();
  }
  const tx = T[lang];
  const pre = lang === "en" ? "/en" : "";
  const url = `${SITE_URL}${hrefLang("comparativas", a.slug, lang)}`;
  const faqs = faqsOf(a);
  const otras = getArticles("comparativas", lang).filter((o) => o.slug !== a.slug && o.estado === "publicado");

  return (
    <ArticleLayout
      article={a}
      section={{ label: tx.seccion, href: `${pre}/comparativas` }}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: a.titulo,
          description: a.descripcion,
          inLanguage: lang,
          url,
          datePublished: a.fecha,
          dateModified: a.revisado ?? a.fecha,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          citation: a.refs.map((r) => plain(r.text)),
        },
        ...(faqs.length
          ? [
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.pregunta, acceptedAnswer: { "@type": "Answer", text: f.respuesta } })),
              },
            ]
          : []),
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Kuova Health", item: `${SITE_URL}${pre}` },
            { "@type": "ListItem", position: 2, name: tx.seccion, item: `${SITE_URL}${pre}/comparativas` },
            { "@type": "ListItem", position: 3, name: a.titulo, item: url },
          ],
        },
      ]}
    >
      <Relacionados
        lang={lang}
        titulo={tx.otras}
        items={otras.map((o) => ({ href: hrefLang("comparativas", o.slug, lang), label: o.titulo }))}
        secundario={{
          titulo: tx.guias,
          items: GUIAS_WEARABLES.flatMap((slug) => {
            const g = getArticle(slug, "guias", lang);
            return g && g.estado === "publicado" ? [{ href: hrefLang("guias", g.slug, lang), label: g.titulo }] : [];
          }),
        }}
        cierre={tx.cierre}
      />
    </ArticleLayout>
  );
}
