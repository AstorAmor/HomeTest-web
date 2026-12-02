import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ArticleLayout from "@/components/knowledge/ArticleLayout";
import GraficoRango from "@/components/knowledge/GraficoRango";
import Relacionados from "@/components/knowledge/Relacionados";
import { ESTRATEGIA_2027 } from "@/lib/launch";
import { revisadoPor } from "@/lib/autoria";
import { idiomaTextos } from "@/lib/i18n";
import { alternatesDe, faqsOf, familiaEn, getArticle, getArticles, guiasQueEnlazan, hrefLang, hrefOf, plain, tieneIngles } from "@/lib/knowledge";
import { imagenOg } from "@/lib/og";
import { SITE_URL, tituloSeo } from "@/lib/seo";

// Ficha de un biomarcador (texto en content/biomarcadores/<slug>.md): qué es, cómo se interpreta,
// qué lo cambia y cómo prepararse, con las cifras de guías y organismos oficiales citadas.
// No se dice que lo haya revisado un médico (no se puede afirmar todavía, ver el brief de marca).
// En inglés (/en/biomarcadores/..., desde el 02/12): content/en/biomarcadores/<slug>.md.

export function generateStaticParams() {
  return getArticles("biomarcadores").map((a) => ({ slug: a.slug }));
}

const general = (lang: "es" | "en") => `${SITE_URL}/images/${lang === "en" ? "kuova-og.jpg" : "kuova-og-es.jpg"}`;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const lang = idiomaTextos();
  const a = getArticle(params.slug, "biomarcadores", lang);
  if (!a) return {};
  const url = hrefLang("biomarcadores", a.slug, lang);
  // Con ESTRATEGIA_2027, su imagen propia (encargo web, W10: lib/og.ts)
  const image = imagenOg(url)?.url ?? general(lang);
  const porDefecto = lang === "en" ? `${a.titulo}: what it is and normal ranges · Kuova Health` : `${a.titulo}: qué es y valores normales · Kuova Health`;
  return {
    title: tituloSeo(a.meta.titulo_seo ?? porDefecto),
    description: a.descripcion,
    alternates: alternatesDe(hrefOf("biomarcadores", a.slug), lang, tieneIngles("biomarcadores", a.slug)),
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

const T = {
  es: {
    seccion: "Biomarcadores",
    otros: "Otros biomarcadores",
    guias: "Guías que hablan de este marcador",
    cierre: {
      titulo: "Mide, entiende y vuelve a medir",
      texto: "Con Kuova tus análisis quedan junto a tu historial, explicados con claridad. Apúntate y te avisamos del lanzamiento en España.",
    },
  },
  en: {
    seccion: "Biomarkers",
    otros: "Other biomarkers",
    guias: "Guides that discuss this marker",
    cierre: {
      titulo: "Measure, understand and measure again",
      texto: "With Kuova your blood tests sit in your health record, explained clearly. Sign up and we will let you know when we launch in Spain.",
    },
  },
};

export default function BiomarcadorPage({ params }: { params: { slug: string } }) {
  const lang = idiomaTextos();
  const a = getArticle(params.slug, "biomarcadores", lang);
  if (!a) {
    if (lang === "en" && getArticle(params.slug, "biomarcadores")) permanentRedirect(hrefOf("biomarcadores", params.slug));
    notFound();
  }
  const tx = T[lang];
  const pre = lang === "en" ? "/en" : "";
  const url = `${SITE_URL}${hrefLang("biomarcadores", a.slug, lang)}`;
  const faqs = faqsOf(a);
  const todos = getArticles("biomarcadores", lang).filter((o) => o.slug !== a.slug && o.estado === "publicado");
  // Primero los de la misma familia, luego el resto
  const otros = [...todos.filter((o) => o.categoria === a.categoria), ...todos.filter((o) => o.categoria !== a.categoria)].slice(0, 6);
  // Encargo web, W11: con ESTRATEGIA_2027, el H1 es el título que ve Google (sin « · Kuova Health»)
  const titular = ESTRATEGIA_2027 && a.meta.titulo_seo ? a.meta.titulo_seo.replace(/ · Kuova Health$/, "") : a.titulo;

  return (
    <ArticleLayout
      article={a}
      formulario="ficha"
      titulo={titular}
      cabecera={ESTRATEGIA_2027 ? <GraficoRango regla={a.regla} lang={lang} /> : undefined}
      section={{ label: tx.seccion, href: `${pre}/biomarcadores` }}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: a.titulo,
          headline: titular,
          description: a.descripcion,
          inLanguage: lang,
          url,
          mainEntityOfPage: url,
          image: imagenOg(hrefLang("biomarcadores", a.slug, lang))?.url ?? general(lang),
          isPartOf: { "@id": `${SITE_URL}/#website` },
          datePublished: a.fecha,
          dateModified: a.revisado ?? a.fecha,
          lastReviewed: a.revisado ?? a.fecha,
          audience: { "@type": "Patient" },
          about: {
            "@type": "MedicalTest",
            name: a.titulo,
            ...(a.meta.otros_nombres ? { alternateName: a.meta.otros_nombres.split(",").map((s) => s.trim()) } : {}),
          },
          author: { "@id": `${SITE_URL}/#organization` },
          ...revisadoPor(),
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
            { "@type": "ListItem", position: 2, name: tx.seccion, item: `${SITE_URL}${pre}/biomarcadores` },
            { "@type": "ListItem", position: 3, name: a.titulo, item: url },
          ],
        },
      ]}
    >
      <Relacionados
        lang={lang}
        titulo={tx.otros}
        items={otros.map((o) => ({ href: hrefLang("biomarcadores", o.slug, lang), label: o.titulo, texto: familiaEn(o.categoria, lang) }))}
        secundario={{
          titulo: tx.guias,
          items: guiasQueEnlazan(hrefLang("biomarcadores", a.slug, lang), lang).map((g) => ({ href: hrefLang("guias", g.slug, lang), label: g.titulo })),
        }}
        cierre={tx.cierre}
      />
    </ArticleLayout>
  );
}
