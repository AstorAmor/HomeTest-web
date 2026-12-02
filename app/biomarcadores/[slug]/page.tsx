import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/knowledge/ArticleLayout";
import GraficoRango from "@/components/knowledge/GraficoRango";
import Relacionados from "@/components/knowledge/Relacionados";
import { ESTRATEGIA_2027 } from "@/lib/launch";
import { revisadoPor } from "@/lib/autoria";
import { faqsOf, getArticle, getArticles, guiasQueEnlazan, hrefOf, plain } from "@/lib/knowledge";
import { imagenOg } from "@/lib/og";
import { SITE_URL, tituloSeo } from "@/lib/seo";

// Ficha de un biomarcador (texto en content/biomarcadores/<slug>.md): qué es, cómo se interpreta,
// qué lo cambia y cómo prepararse, con las cifras de guías y organismos oficiales citadas.
// No se dice que lo haya revisado un médico (no se puede afirmar todavía, ver el brief de marca).

export function generateStaticParams() {
  return getArticles("biomarcadores").map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug, "biomarcadores");
  if (!a) return {};
  const url = `/biomarcadores/${a.slug}`;
  // Con ESTRATEGIA_2027, su imagen propia (encargo web, W10: lib/og.ts)
  const image = imagenOg(url)?.url ?? `${SITE_URL}/images/kuova-og-es.jpg`;
  return {
    title: tituloSeo(a.meta.titulo_seo ?? `${a.titulo}: qué es y valores normales · Kuova Health`),
    description: a.descripcion,
    alternates: { canonical: url },
    robots: a.estado === "borrador" ? { index: false, follow: false } : undefined,
    openGraph: { type: "article", siteName: "Kuova Health", title: a.titulo, description: a.descripcion, url, locale: "es_ES", images: [{ url: image, width: 1200, height: 630, alt: a.titulo }] },
    twitter: { card: "summary_large_image", title: a.titulo, description: a.descripcion, images: [image] },
  };
}

export default function BiomarcadorPage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug, "biomarcadores");
  if (!a) notFound();
  const url = `${SITE_URL}/biomarcadores/${a.slug}`;
  const faqs = faqsOf(a);
  const todos = getArticles("biomarcadores").filter((o) => o.slug !== a.slug && o.estado === "publicado");
  // Primero los de la misma familia, luego el resto
  const otros = [...todos.filter((o) => o.categoria === a.categoria), ...todos.filter((o) => o.categoria !== a.categoria)].slice(0, 6);
  // Encargo web, W11: con ESTRATEGIA_2027, el H1 es el título que ve Google (sin « · Kuova Health»)
  const titular = ESTRATEGIA_2027 && a.meta.titulo_seo ? a.meta.titulo_seo.replace(/ · Kuova Health$/, "") : a.titulo;

  return (
    <ArticleLayout
      article={a}
      formulario="ficha"
      titulo={titular}
      cabecera={ESTRATEGIA_2027 ? <GraficoRango regla={a.regla} /> : undefined}
      section={{ label: "Biomarcadores", href: "/biomarcadores" }}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: a.titulo,
          headline: titular,
          description: a.descripcion,
          inLanguage: "es",
          url,
          mainEntityOfPage: url,
          image: imagenOg(`/biomarcadores/${a.slug}`)?.url ?? `${SITE_URL}/images/kuova-og-es.jpg`,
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
            { "@type": "ListItem", position: 1, name: "Kuova Health", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Biomarcadores", item: `${SITE_URL}/biomarcadores` },
            { "@type": "ListItem", position: 3, name: a.titulo, item: url },
          ],
        },
      ]}
    >
      <Relacionados
        titulo="Otros biomarcadores"
        items={otros.map((o) => ({ href: `/biomarcadores/${o.slug}`, label: o.titulo, texto: o.categoria }))}
        secundario={{
          titulo: "Guías que hablan de este marcador",
          items: guiasQueEnlazan(`/biomarcadores/${a.slug}`).map((g) => ({ href: hrefOf("guias", g.slug), label: g.titulo })),
        }}
        cierre={{
          titulo: "Mide, entiende y vuelve a medir",
          texto: "Con Kuova tus análisis quedan junto a tu historial, explicados con claridad. Apúntate y te avisamos del lanzamiento en España.",
        }}
      />
    </ArticleLayout>
  );
}
