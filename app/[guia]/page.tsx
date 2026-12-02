import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ArticleLayout from "@/components/knowledge/ArticleLayout";
import Relacionados from "@/components/knowledge/Relacionados";
import FormularioNewsletter from "@/components/newsletter/FormularioNewsletter";
import { revisadoPor } from "@/lib/autoria";
import { alternatesDe, faqsOf, familiaEn, getArticle, getArticles, hrefLang, hrefOf, plain, tieneIngles } from "@/lib/knowledge";
import { idiomaTextos } from "@/lib/i18n";
import { ESTRATEGIA_2027, NEWSLETTER } from "@/lib/launch";
import { imagenOg } from "@/lib/og";
import { SITE_URL, tituloSeo } from "@/lib/seo";

// Guía larga en la raíz de la web (/longevidad, /salud-preventiva...), con el texto en
// content/guias/<slug>.md. Solo existen las guías que hay en esa carpeta: cualquier otra dirección
// da 404. Las páginas fijas (/privacy, /biomarcadores, /aprende...) tienen prioridad sobre esta.
// En inglés (/en/longevidad, desde el 02/12): content/en/guias/<slug>.md; sin ese archivo (o con
// ESTRATEGIA_2027_EN apagado), /en/... lleva a la guía en español.
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles("guias").map((a) => ({ guia: a.slug }));
}

export function generateMetadata({ params }: { params: { guia: string } }): Metadata {
  const lang = idiomaTextos();
  const a = getArticle(params.guia, "guias", lang);
  if (!a) return {};
  const url = hrefLang("guias", a.slug, lang);
  // Con ESTRATEGIA_2027, su imagen propia (encargo web, W10: lib/og.ts)
  // Las fotos de portada (campo «imagen») son de la estrategia 2027: sin el interruptor, la imagen de siempre
  const general = lang === "en" ? "/images/kuova-og.jpg" : "/images/kuova-og-es.jpg";
  const image = imagenOg(url)?.url ?? `${SITE_URL}${(ESTRATEGIA_2027 && a.meta.imagen) || general}`;
  return {
    title: tituloSeo(a.meta.titulo_seo ?? `${a.titulo} · Kuova Health`),
    description: a.descripcion,
    alternates: alternatesDe(hrefOf("guias", a.slug), lang, tieneIngles("guias", a.slug)),
    robots: a.estado === "borrador" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      siteName: "Kuova Health",
      title: a.titulo,
      description: a.descripcion,
      url,
      locale: lang === "en" ? "en_GB" : "es_ES",
      publishedTime: a.fecha,
      modifiedTime: a.revisado ?? a.fecha,
      images: [{ url: image, width: 1200, height: 630, alt: a.titulo }],
    },
    twitter: { card: "summary_large_image", title: a.titulo, description: a.descripcion, images: [image] },
  };
}

const T = {
  es: { seccion: "Guías", aprende: "Aprende", otras: "Otras guías", fichas: "Fichas de biomarcadores citadas" },
  en: { seccion: "Guides", aprende: "Learn", otras: "Other guides", fichas: "Biomarker pages cited" },
};

export default function GuiaPage({ params }: { params: { guia: string } }) {
  const lang = idiomaTextos();
  const a = getArticle(params.guia, "guias", lang);
  if (!a) {
    // Sin versión inglesa: a la española
    if (lang === "en" && getArticle(params.guia, "guias")) permanentRedirect(hrefOf("guias", params.guia));
    notFound();
  }
  const tx = T[lang];
  const pre = lang === "en" ? "/en" : "";

  const url = `${SITE_URL}${hrefLang("guias", a.slug, lang)}`;
  const faqs = faqsOf(a);
  const otras = getArticles("guias", lang).filter((o) => o.slug !== a.slug && o.estado === "publicado");
  // Fichas de biomarcadores que cita la guía (para los datos estructurados)
  const texto = JSON.stringify(a.blocks);
  const fichas = getArticles("biomarcadores", lang).filter((f) => f.estado === "publicado" && texto.includes(`](${pre}/biomarcadores/${f.slug})`));
  // El tema de la guía es lo que va antes de los dos puntos del título ("Longevidad: ...")
  const tema = a.titulo.split(":")[0].trim();

  return (
    <ArticleLayout
      article={a}
      formulario="guia"
      portada
      section={{ label: tx.seccion, href: `${pre}/aprende` }}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: a.titulo,
          headline: a.titulo,
          description: a.descripcion,
          inLanguage: lang,
          url,
          ...(ESTRATEGIA_2027 && a.meta.imagen ? { image: `${SITE_URL}${a.meta.imagen}` } : {}),
          datePublished: a.fecha,
          dateModified: a.revisado ?? a.fecha,
          lastReviewed: a.revisado ?? a.fecha,
          audience: { "@type": "Patient" },
          about: {
            "@type": "Thing",
            name: tema,
            ...(a.meta.otros_nombres ? { alternateName: a.meta.otros_nombres.split(",").map((s) => s.trim()) } : {}),
            ...(a.meta.sameas ? { sameAs: a.meta.sameas } : {}),
          },
          ...(fichas.length
            ? { mentions: fichas.map((f) => ({ "@type": "MedicalTest", name: f.titulo, url: `${SITE_URL}${hrefLang("biomarcadores", f.slug, lang)}` })) }
            : {}),
          isPartOf: { "@id": `${SITE_URL}/#website` },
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
            { "@type": "ListItem", position: 2, name: tx.aprende, item: `${SITE_URL}${pre}/aprende` },
            { "@type": "ListItem", position: 3, name: a.titulo, item: url },
          ],
        },
      ]}
    >
      {/* Alta en Kuova Letter: aquí llegan los enlaces de la newsletter («Leer en la web») */}
      {NEWSLETTER && <FormularioNewsletter lang={lang} />}
      <Relacionados
        lang={lang}
        titulo={tx.otras}
        items={otras.map((o) => ({ href: hrefLang("guias", o.slug, lang), label: o.titulo }))}
        secundario={{
          titulo: tx.fichas,
          items: fichas.map((f) => ({ href: hrefLang("biomarcadores", f.slug, lang), label: f.titulo, texto: familiaEn(f.categoria, lang) })),
        }}
        // Con ESTRATEGIA_2027 la lista de espera ya va dentro del texto (FormularioArticulo): al final queda
        // un solo formulario, el de la newsletter (encargo web, W8)
        cierre={
          ESTRATEGIA_2027
            ? undefined
            : {
                titulo: "Mide lo que haces. Mira lo que cambia.",
                texto: "Kuova junta tus análisis, tu reloj y tu día a día, y te dice qué está funcionando. Apúntate y te avisamos del lanzamiento en España.",
              }
        }
      />
    </ArticleLayout>
  );
}
