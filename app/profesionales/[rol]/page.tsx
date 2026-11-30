import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/landing/Reveal";
import { Cabecera, EnlaceFlecha, PreguntasPagina, jsonLdPagina } from "@/components/estrategia/Pagina";
import Solicitar from "@/components/estrategia/Solicitar";
import PortalRol from "@/components/estrategia/PanelesRol";
import Container from "@/components/ui/Container";
import es from "@/content/profesionales.json";
import { getLang, localePath } from "@/lib/i18n";
import { profesionalesDe, UI_PRO } from "@/lib/profesionales";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN } from "@/lib/launch";
import { imagenOg } from "@/lib/og";
import { faqJsonLd, tarjetaSocial, tituloSeo } from "@/lib/seo";

// /profesionales/<rol> (encargo web 27/11, W6): dietista-nutricionista, entrenador, médico y psicólogo.
// Mismas reglas que /profesionales: solo funciones en estado A del Anexo C. Textos en
// content/profesionales.json → "paginas". Detrás de ESTRATEGIA_2027 (lib/launch.ts). Desde el 30/11, con el
// portal por dentro de cada especialidad (components/estrategia/PanelesRol.tsx).

// Los ids de las especialidades son los mismos en los dos idiomas
type Rol = keyof typeof es.paginas;
const ROLES = es.roles.map((r) => r.id) as Rol[];

export const dynamicParams = false;
export function generateStaticParams() {
  return ROLES.map((rol) => ({ rol }));
}

function datos(rol: string) {
  if (!ESTRATEGIA_2027 || !ROLES.includes(rol as Rol)) return null;
  const c = profesionalesDe(getLang());
  return { c, p: c.paginas[rol as Rol], r: c.roles.find((x) => x.id === rol)! };
}

export function generateMetadata({ params }: { params: { rol: string } }): Metadata {
  const d = datos(params.rol);
  if (!d) return {};
  const title = tituloSeo(d.p.titulo_seo);
  const url = localePath(getLang(), `/profesionales/${params.rol}`);
  return { title, description: d.p.descripcion, alternates: { canonical: url, ...(ESTRATEGIA_2027_EN ? { languages: { es: `/profesionales/${params.rol}`, en: `/en/profesionales/${params.rol}` } } : {}) }, ...tarjetaSocial(title, d.p.descripcion, url, imagenOg(url)?.url) };
}

export default function PaginaRol({ params }: { params: { rol: string } }) {
  const d = datos(params.rol);
  if (!d) notFound();
  const { c, p, r } = d;
  const lang = getLang();
  const ui = UI_PRO[lang];
  const ruta = (x: string) => localePath(lang, x);
  const path = ruta(`/profesionales/${r.id}`);
  const otros = c.roles.filter((x) => x.id !== r.id);

  return (
    <div lang={lang} className="bg-bg">
      {jsonLdPagina({
        lang,
        path,
        nombre: p.titulo_seo,
        descripcion: p.descripcion,
        migas: [
          { nombre: ui.profesionales, path: ruta("/profesionales") },
          { nombre: r.corto, path },
        ],
      }).map((x, i) => (
        <JsonLd key={i} data={x} />
      ))}
      <JsonLd data={faqJsonLd(p.preguntas)} />

      <Cabecera eyebrow={ui.kuova_para(r.corto)} titulo={p.titulo} texto={p.texto}>
        <a href="#solicitar" className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-light">
          {c.cta}
        </a>
      </Cabecera>

      <section className="bg-bg py-12 sm:py-20">
        <Container>
          <div className={`grid gap-px overflow-hidden rounded-3xl border border-border bg-border ${p.bloques.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {p.bloques.map((b, i) => (
              <Reveal key={b.titulo} delay={i * 60} className="bg-surface p-6 sm:p-8">
                <h2 className="font-display text-2xl font-normal text-text">{b.titulo}</h2>
                <p className="mt-2 text-text-muted">{b.texto}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PortalRol rol={r.id} />

      <section className="bg-ink py-12 text-on-accent sm:py-16">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance font-display text-3xl font-normal tracking-tight sm:text-4xl">{c.unico.titulo}</h2>
            {/* El último punto de «Las reglas» (el criterio clínico es del profesional); antes era un índice fijo y falló al quitar un punto */}
            <p className="mt-4 text-on-accent/80">{c.que_no_es.puntos[c.que_no_es.puntos.length - 1].texto}</p>
          </Reveal>
        </Container>
      </section>

      <PreguntasPagina titulo={ui.preguntas} preguntas={p.preguntas} />
      <Solicitar origen={`profesionales-${r.id}`} profesion={r.id} />

      <section className="border-t border-border bg-bg-soft py-10">
        <Container>
          <p className="text-sm text-text-muted">{ui.tambien_para}</p>
          <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {otros.map((o) => (
              <EnlaceFlecha key={o.id} href={ruta(`/profesionales/${o.id}`)}>
                {o.corto}
              </EnlaceFlecha>
            ))}
            <Link href={ruta("/profesionales")} className="text-sm text-text-muted underline underline-offset-4">
              {ui.todos}
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
