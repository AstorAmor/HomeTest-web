import Link from "next/link";
import type { ReactNode } from "react";
import ArticleBody from "./ArticleBody";
import MotivoRango from "./MotivoRango";
import JsonLd from "@/components/seo/JsonLd";
import Container from "@/components/ui/Container";
import { REVISOR } from "@/lib/autoria";
import { familiaEn, type Article } from "@/lib/knowledge";
import { localePath } from "@/lib/locale";
import { ESTRATEGIA_2027 } from "@/lib/launch";

// Página de un texto largo (artículo, comparativa o ficha de biomarcador): cabecera con la sección,
// título, subtítulo y fechas; el cuerpo con sus referencias; y, debajo, lo que la página añada
// (enlaces relacionados, lista de espera...).

export const longDate = (iso?: string, lang: "es" | "en" = "es") =>
  iso ? new Date(`${iso}T12:00:00`).toLocaleDateString(lang === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" }) : "";

// Los textos fijos de la cabecera, en el idioma del texto (article.lang)
const T = {
  es: { borrador: "Borrador · pendiente de revisión · no se publica", ruta: "Ruta", por: "Por", revision: "Revisión médica", revisado: (f: string) => `Revisado el ${f} con sus fuentes`, lectura: (l: string) => `${l} de lectura` },
  en: { borrador: "Draft · pending review · not published", ruta: "Breadcrumb", por: "By", revision: "Medical review", revisado: (f: string) => `Checked against its sources on ${f}`, lectura: (l: string) => `${l} read` },
};

export default function ArticleLayout({
  article: a,
  section,
  jsonLd = [],
  formulario,
  portada,
  cabecera,
  titulo,
  children,
}: {
  article: Article;
  section: { label: string; href: string };
  // Datos estructurados (schema.org) de la página
  jsonLd?: object[];
  // Lista de espera dentro del texto (solo guías y fichas, con ESTRATEGIA_2027): ArticleBody
  formulario?: "ficha" | "guia";
  // Guías con ESTRATEGIA_2027 (encargo web, W9): cabecera con la imagen de fondo (o el motivo del
  // rango mientras no la tengan) y una capa oscura que asegura el contraste del título
  portada?: boolean;
  // Algo más bajo el título (las fichas: su gráfico del rango)
  cabecera?: ReactNode;
  // El H1, si no es el título del texto (las fichas, con ESTRATEGIA_2027: su título SEO)
  titulo?: string;
  children?: ReactNode;
}) {
  const foto = Boolean(portada && ESTRATEGIA_2027);
  const tx = T[a.lang];
  const c = foto
    ? { ruta: "text-on-accent/75", seccion: "text-gold hover:text-on-accent", titulo: "text-on-accent", sub: "text-on-accent/85", firma: "text-on-accent/75", enlace: "text-on-accent decoration-on-accent/40" }
    : { ruta: "text-text-muted", seccion: "text-accent-light hover:text-accent", titulo: "text-text", sub: "text-text-muted", firma: "text-text-muted", enlace: "text-text decoration-border" };
  return (
    <article lang={a.lang} className="bg-bg">
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <header className={foto ? "relative isolate overflow-hidden bg-ink" : "border-b border-border bg-bg-soft"}>
        {foto && (
          <div className="absolute inset-0 -z-10">
            {a.meta.imagen ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.meta.imagen} alt="" width={1600} height={900} fetchPriority="high" className="h-full w-full object-cover" />
            ) : (
              <MotivoRango id={a.slug} className="h-full w-full" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/50" />
          </div>
        )}
        <Container>
          <div className="mx-auto max-w-[44rem] pb-12 pt-28 sm:pb-16 sm:pt-36">
            {a.estado === "borrador" && (
              <p className="mb-6 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-medium text-accent-light">
                {tx.borrador}
              </p>
            )}
            <nav aria-label={tx.ruta} className={`text-sm ${c.ruta}`}>
              <Link href={section.href} className={`font-logo font-semibold uppercase tracking-[0.14em] ${c.seccion}`}>
                {section.label}
              </Link>
              {a.categoria && <span className="ml-2">· {familiaEn(a.categoria, a.lang)}</span>}
            </nav>
            <h1 className={`mt-4 text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-[3.4rem] ${c.titulo}`}>
              {titulo ?? a.titulo}
            </h1>
            {a.subtitulo && <p className={`mt-5 text-balance text-lg leading-relaxed sm:text-xl ${c.sub}`}>{a.subtitulo}</p>}
            <p className={`mt-6 text-sm ${c.firma}`}>
              {ESTRATEGIA_2027 && (
                // Firma (encargo web, W7): la organización, nunca el fundador; el revisor, solo si está confirmado (lib/autoria.ts)
                <>
                  {tx.por}{" "}
                  <Link href={localePath(a.lang, "/quienes-somos")} className={`font-medium underline underline-offset-4 hover:decoration-gold ${c.enlace}`}>
                    Kuova Health
                  </Link>
                  {REVISOR && <> · {tx.revision}: {REVISOR.nombre}, {REVISOR.cargo}</>} ·{" "}
                </>
              )}
              {a.revisado ? tx.revisado(longDate(a.revisado, a.lang)) : longDate(a.fecha, a.lang)}
              {a.lectura && <> · {tx.lectura(a.lectura)}</>}
            </p>
            {cabecera}
          </div>
        </Container>
      </header>
      <Container>
        <div className="mx-auto max-w-[44rem] pb-16 pt-6 sm:pb-20">
          {/* Las fotos «portada.webp» son de la estrategia 2027: con el interruptor apagado no se enseñan */}
          {a.meta.imagen && !foto && (ESTRATEGIA_2027 || !a.meta.imagen.endsWith("/portada.webp")) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={a.meta.imagen} alt={a.meta.imagen_alt ?? ""} className="mb-4 mt-4 aspect-[16/9] w-full rounded-2xl object-cover sm:mt-8" />
          )}
          <ArticleBody article={a} formulario={formulario} />
        </div>
        {children && <div className="mx-auto max-w-[44rem] pb-24 sm:pb-32">{children}</div>}
      </Container>
    </article>
  );
}
