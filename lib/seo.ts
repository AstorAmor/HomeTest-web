import type { Metadata } from "next";
import { getContent, type FaqItem, type SiteCopy } from "@/lib/content";
import { getLang, localePath, type Lang } from "@/lib/i18n";
import { PRELAUNCH } from "@/lib/launch";

// Dirección pública de la web (variable NEXT_PUBLIC_SITE_URL en Vercel); sin ella, kuovahealth.com.
// Todo lo demás (canonical, sitemap, hreflang) la sigue.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kuovahealth.com").replace(/\/$/, "");

type SeoKey = keyof SiteCopy["seo"];

// Google corta los títulos hacia los 60 caracteres y ya enseña el nombre del sitio (Kuova Health)
// encima de cada resultado. Si el título con « — Kuova Health» o « · Kuova Health» no cabe, va sin
// la marca, para que se lea entero lo que la persona busca. Sirve para guías, fichas y comparativas
// (titulo_seo en el frontmatter puede seguir llevando la marca: se quita aquí cuando sobra).
export const TITULO_MAX = 60;
export function tituloSeo(titulo: string): string {
  if (titulo.length <= TITULO_MAX) return titulo;
  return titulo.replace(/\s+[—·|-]\s+Kuova Health\s*$/, "");
}

// Metadatos de cada página: título, descripción, canonical, versiones por idioma (hreflang)
// y tarjetas para compartir en redes (Open Graph / Twitter).
// La imagen se genera con scripts/make-og.py; si cambia, cambia también su nombre (OG_IMAGE): WhatsApp
// y compañía guardan la vista previa por dirección y seguirían enseñando la antigua.
// Una por idioma (Astor, 02/12: al compartir en español salía «Know more. Live better.»)
const OG_IMAGES: Record<"es" | "en", string> = { es: `${SITE_URL}/images/kuova-og-es.jpg`, en: `${SITE_URL}/images/kuova-og.jpg` };
const OG_ALT = { es: "Kuova Health · Conócete mejor. Vive mejor.", en: "Kuova Health · Know more. Live better." } as const;

// Tarjeta para compartir de una página en español sin versión inglesa (índices de /aprende,
// /biomarcadores, /comparativas, páginas nuevas): su propio título, descripción y dirección, no los
// de la portada (que es lo que heredan del layout si no la definen).
export function tarjetaSocial(title: string, description: string, url: string, image?: string, lang: Lang = "es"): Pick<Metadata, "openGraph" | "twitter"> {
  const general = !image;
  image ??= OG_IMAGES[lang];
  return {
    openGraph: {
      type: "website",
      siteName: "Kuova Health",
      title,
      description,
      url,
      locale: lang === "en" ? "en_GB" : "es_ES",
      images: [{ url: image, width: 1200, height: 630, alt: general ? OG_ALT[lang] : title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function pageMetadata(key: SeoKey, path: string): Metadata {
  const lang = getLang();
  const { seo, marca } = getContent(lang).siteCopy;
  const { title, description } = seo[key];
  // En pre-lanzamiento no hay direcciones /en: una sola URL por página
  const url = PRELAUNCH ? path : localePath(lang, path);
  return {
    title,
    description,
    alternates: PRELAUNCH
      ? { canonical: url }
      : { canonical: url, languages: { es: path, en: localePath("en", path), "x-default": path } },
    openGraph: {
      type: "website",
      siteName: marca.nombre,
      title,
      description,
      url,
      locale: lang === "en" ? "en_GB" : "es_ES",
      alternateLocale: lang === "en" ? "es_ES" : "en_GB",
      images: [{ url: OG_IMAGES[lang], width: 1200, height: 630, alt: OG_ALT[lang], type: "image/jpeg" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGES[lang]] },
  };
}

// --- Datos estructurados (schema.org, JSON-LD) para Google y buscadores con IA ---

// Temas de los que sabe la empresa (para que buscadores y asistentes de IA la asocien con ellos)
const KNOWS_ABOUT = {
  es: ["Salud preventiva", "Longevidad", "Edad biológica", "Biomarcadores", "Análisis de sangre", "Wearables", "Ciclo menstrual", "Alimentación", "Ejercicio físico", "Sueño"],
  en: ["Preventive health", "Longevity", "Biological age", "Biomarkers", "Blood tests", "Wearables", "Menstrual cycle", "Nutrition", "Exercise", "Sleep"],
};

export function organizationJsonLd(lang: Lang) {
  const { marca, pagina_contacto, footer } = getContent(lang).siteCopy;
  // Solo los perfiles en redes que ya existen (los de "#" aún no están creados)
  const sameAs = footer.redes.map((r) => r.href).filter((h) => h.startsWith("http"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: marca.nombre,
        url: SITE_URL,
        description: marca.descripcion_corta,
        slogan: lang === "en" ? "Know more. Live better." : "Conócete mejor. Vive mejor.",
        logo: `${SITE_URL}/icon.svg`,
        knowsAbout: KNOWS_ABOUT[lang],
        ...(sameAs.length ? { sameAs } : {}),
        areaServed: { "@type": "Country", name: "Spain" },
        address: { "@type": "PostalAddress", addressLocality: "Madrid", addressCountry: "ES" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: pagina_contacto.email_contacto,
          availableLanguage: ["es", "en"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: marca.nombre,
        inLanguage: ["es", "en"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

// Servicio que se ofrece (portada).
export function serviceJsonLd(lang: Lang) {
  const { siteCopy } = getContent(lang);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: lang === "en" ? "Kuova Health · Personal health record" : "Kuova Health · Historial personal de salud",
    description: siteCopy.home.en_breve.parrafo,
    serviceType: lang === "en" ? "Personal health record with lab testing" : "Historial personal de salud con análisis de laboratorio",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Spain" },
    url: `${SITE_URL}${localePath(lang, "/")}`,
  };
}

// Texto sin Markdown ([enlace](/ruta) → enlace, **negrita** → negrita) para los datos estructurados
const sinMarkdown = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");

export function faqJsonLd(preguntas: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: sinMarkdown(p.respuesta) },
    })),
  };
}
