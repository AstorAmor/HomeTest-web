import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/landing/Reveal";
import { Bloque, Cabecera, etiqueta, jsonLdPagina } from "@/components/estrategia/Pagina";
import { FichaPaciente, PanelAgenda, PanelDieta, PanelEntreno, PanelVideollamada } from "@/components/estrategia/PanelesPortal";
import Solicitar from "@/components/estrategia/Solicitar";
import IconoPro from "@/components/estrategia/IconoPro";
import Container from "@/components/ui/Container";
import { getLang, localePath } from "@/lib/i18n";
import { profesionalesDe, UI_PRO } from "@/lib/profesionales";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN } from "@/lib/launch";
import { imagenOg } from "@/lib/og";
import { tarjetaSocial, tituloSeo } from "@/lib/seo";

// /profesionales (encargo web 27/11, W6): un bloque por profesión, en este orden: dietista-nutricionista,
// entrenador, médico, psicólogo. Solo funciones en estado A del Anexo C (4.2): nada de videoconsulta,
// cobros, facturas, recetas, IA, precios ni cifras de comisión. Detrás de ESTRATEGIA_2027 (lib/launch.ts).
// Textos en content/profesionales.json. Desde el 28/11, por especialidad (sin género) y con el portal por
// dentro: agenda, videollamada, entrenamiento y menú (components/estrategia/PanelesPortal.tsx).

export function generateMetadata(): Metadata {
  if (!ESTRATEGIA_2027) return {};
  const lang = getLang();
  const c = profesionalesDe(lang);
  const title = tituloSeo(c.titulo_seo);
  return { title, description: c.descripcion, alternates: { canonical: localePath(lang, "/profesionales"), ...(ESTRATEGIA_2027_EN ? { languages: { es: "/profesionales", en: "/en/profesionales" } } : {}) }, ...tarjetaSocial(title, c.descripcion, localePath(lang, "/profesionales"), imagenOg(localePath(lang, "/profesionales"))?.url) };
}

export default function Profesionales() {
  if (!ESTRATEGIA_2027) notFound();
  const lang = getLang();
  const c = profesionalesDe(lang);
  const ui = UI_PRO[lang];
  const ruta = (x: string) => localePath(lang, x);

  return (
    <div lang={lang} className="bg-bg">
      {jsonLdPagina({ lang, path: ruta("/profesionales"), nombre: c.titulo_seo, descripcion: c.descripcion, migas: [{ nombre: ui.profesionales, path: ruta("/profesionales") }] }).map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <Cabecera
        eyebrow={c.eyebrow}
        titulo={c.titulo}
        texto={c.texto}
        accion={
          <a href="#solicitar" className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-light">
            {c.cta}
          </a>
        }
      >
        <FichaPaciente />
      </Cabecera>

      <Bloque titulo={c.roles_titulo}>
        <ul className="grid gap-5 md:grid-cols-2">
          {c.roles.map((r, i) => (
            <Reveal key={r.id} delay={i * 60}>
              <li className="h-full">
                <Link
                  href={ruta(`/profesionales/${r.id}`)}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-7 transition-colors hover:border-gold/60"
                >
                  <h3 className="flex items-center gap-4 font-display text-3xl font-normal tracking-tight text-text">
                    <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/5 text-accent">
                      <IconoPro id={r.id} className="h-6 w-6" />
                    </span>
                    {r.especialidad}
                  </h3>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {r.beneficios.map((b) => (
                      <li key={b} className="flex gap-3 text-text-muted">
                        <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 text-sm font-semibold text-accent">
                    {ui.mas_sobre(r.especialidad)} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </Bloque>

      <section className="bg-bg-soft py-12 sm:py-20">
        <Container>
          <Reveal className="max-w-2xl">
            <p className={etiqueta}>{c.portal.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-text sm:text-5xl">{c.portal.titulo}</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal>
              <PanelAgenda />
            </Reveal>
            <Reveal delay={80}>
              <PanelVideollamada />
            </Reveal>
            <Reveal delay={160}>
              <PanelEntreno />
            </Reveal>
            <Reveal delay={240}>
              <PanelDieta />
            </Reveal>
          </div>
          <p className="mt-4 text-xs text-text-muted">{c.portal.nota}</p>
        </Container>
      </section>

      <section className="bg-ink py-12 text-on-accent sm:py-20">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{c.unico.eyebrow}</p>
            <h2 className="mt-4 text-balance font-display text-3xl font-normal tracking-tight sm:text-5xl">{c.unico.titulo}</h2>
            <p className="mt-5 text-lg text-on-accent/80">{c.unico.texto}</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-bg py-12 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className={etiqueta}>{c.que_no_es.eyebrow}</p>
              <ul className="mt-6 space-y-6">
                {c.que_no_es.puntos.map((p) => (
                  <li key={p.titulo} className="border-l-2 border-gold pl-5">
                    <p className="font-semibold text-text">{p.titulo}</p>
                    <p className="mt-1 text-text-muted">{p.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={etiqueta}>{c.datos.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-text">{c.datos.titulo}</h2>
              <ul className="mt-6 space-y-5">
                {c.datos.puntos.map((p) => (
                  <li key={p.titulo}>
                    <p className="font-semibold text-text">{p.titulo}</p>
                    <p className="mt-1 text-text-muted">{p.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <Solicitar origen="profesionales" />
    </div>
  );
}
