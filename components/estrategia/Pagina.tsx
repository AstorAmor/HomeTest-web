import type { ReactNode } from "react";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../landing/Reveal";
import FaqAccordion from "../home/FaqAccordion";
import { ListaEspera } from "../inicio/Secciones";
import type { FaqItem, Inicio } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

// Piezas comunes de las páginas de la estrategia 2027 (/historial-de-salud, /imagenes-medicas,
// /profesionales, /quienes-somos): cabecera, bloques, preguntas con su JSON-LD y lista de espera.
// En los dos idiomas desde el 30/11 (profesionales) y el 01/12 (el resto).

export const etiqueta = "text-xs font-semibold uppercase tracking-[0.18em] text-accent-light";

// `accion` va bajo el texto (el botón de la página); `children`, a la derecha (debajo en el móvil).
export function Cabecera({ eyebrow, titulo, texto, accion, children }: { eyebrow: string; titulo: string; texto: string; accion?: ReactNode; children?: ReactNode }) {
  return (
    <header className="border-b border-border bg-bg-soft">
      <Container>
        <div className="grid items-center gap-10 pb-12 pt-28 sm:pb-16 sm:pt-36 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className={etiqueta}>{eyebrow}</p>
            <h1 className="mt-4 text-balance font-display text-4xl font-normal leading-[1.08] tracking-tight text-text sm:text-6xl">{titulo}</h1>
            <p className="mt-5 max-w-xl text-pretty text-lg text-text-muted">{texto}</p>
            {accion && <div className="mt-8 flex">{accion}</div>}
          </div>
          {children && <div className="flex lg:justify-end">{children}</div>}
        </div>
      </Container>
    </header>
  );
}

export function Bloque({ id, eyebrow, titulo, children, fondo = "bg-bg" }: { id?: string; eyebrow?: string; titulo: string; children: ReactNode; fondo?: string }) {
  return (
    <section id={id} className={`${fondo} scroll-mt-20 py-12 sm:py-20`}>
      <Container>
        <Reveal>
          {eyebrow && <p className={etiqueta}>{eyebrow}</p>}
          <h2 className="mt-3 max-w-3xl text-balance font-display text-3xl font-normal tracking-tight text-text sm:text-4xl">{titulo}</h2>
        </Reveal>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}

export function PreguntasPagina({ titulo, preguntas }: { titulo: string; preguntas: FaqItem[] }) {
  return (
    <section className="bg-bg py-12 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="font-display text-3xl font-normal tracking-tight text-text sm:text-4xl">{titulo}</h2>
          <FaqAccordion preguntas={preguntas} />
        </div>
      </Container>
    </section>
  );
}

export function Espera({ copy, lang = "es", origen }: { copy: Inicio["lista"]; lang?: "es" | "en"; origen: string }) {
  return <ListaEspera copy={copy} lang={lang} origen={origen} />;
}

export function EnlaceFlecha({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
      {children} →
    </Link>
  );
}

// WebPage + migas de pan, para Google y los asistentes
export function jsonLdPagina({ lang = "es", path, nombre, descripcion, migas }: { lang?: "es" | "en"; path: string; nombre: string; descripcion: string; migas: { nombre: string; path: string }[] }) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: nombre,
      description: descripcion,
      inLanguage: lang,
      url: `${SITE_URL}${path}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ nombre: "Kuova Health", path: "/" }, ...migas].map((m, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: m.nombre,
        item: `${SITE_URL}${m.path === "/" ? "" : m.path}`,
      })),
    },
  ];
}
