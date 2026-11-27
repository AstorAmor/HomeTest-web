import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../landing/Reveal";
import HeroVideo from "../inicio/HeroVideo";
import { ListaEspera, Preguntas } from "../inicio/Secciones";
import { PanelActua, PanelEdad, PanelEntiende, PanelHistorial, PanelMide, PanelRegistra, PanelVisor } from "./Paneles";
import type { Portada } from "@/lib/content";
import { localePath, type Lang } from "@/lib/i18n";

// Portada de la estrategia 2027 (encargo web de la revisión integral del 27/11/2026, tarea W3).
// Orden: promesa · el problema (Hoy / Con Kuova) · Mide · Registra · Entiende · Actúa (con el visor de
// imágenes) · un bloque por profesional · análisis de laboratorio · franja para profesionales ·
// cuatro compromisos · quién hay detrás · 7 preguntas · lista de espera, firmada con el lema.
// Cada bloque tiene una forma distinta. Textos en content/portada.json (y content/en/portada.json).
// Solo se pinta con ESTRATEGIA_2027 (lib/launch.ts); la portada anterior (components/inicio/*) sigue
// intacta para kuovahealth.com hasta que Astor apruebe esta.

const boton = "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-colors";
const etiqueta = "text-xs font-semibold uppercase tracking-[0.18em]";

export default function Portada2027({ copy, lang }: { copy: Portada; lang: Lang }) {
  return (
    <>
      <Hero copy={copy.hero} lang={lang} />
      <Problema copy={copy.problema} />
      <Recorrido copy={copy.recorrido} />
      <Profesionales copy={copy.profesionales} />
      <MasLejos copy={copy.mas_lejos} />
      <FranjaPro copy={copy.franja_pro} />
      <Compromisos copy={copy.compromisos} />
      <Quien copy={copy.quien} />
      <Preguntas copy={copy.preguntas} />
      <ListaEspera copy={copy.lista} lang={lang} />
    </>
  );
}

// 1. La promesa, con el vídeo de la portada de fondo y el historial de ejemplo a la derecha.
// El velo crema es más denso en el móvil (de arriba abajo) para que el subtítulo se lea sobre el vídeo.
function Hero({ copy, lang }: { copy: Portada["hero"]; lang: Lang }) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-bg-soft">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image src={copy.imagen} alt={copy.imagen_alt} fill priority sizes="100vw" className="object-cover object-[64%_60%] sm:object-[60%_60%]" />
        {copy.video && <HeroVideo src={copy.video} planos={copy.video_planos} />}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/75 to-bg/20 sm:bg-gradient-to-r sm:from-bg/85 sm:via-bg/45 sm:to-transparent" />
      </div>
      <Container>
        <div className="grid items-end gap-10 pb-8 pt-24 sm:pb-10 sm:pt-40 lg:grid-cols-[1.25fr_1fr] lg:pb-16">
          <div className="max-w-2xl">
            <p className="aparece-arriba inline-flex rounded-full border border-accent/15 bg-white/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent-light backdrop-blur">
              {copy.eyebrow}
            </p>
            <h1 className="aparece-arriba mt-6 font-display text-[3.3rem] font-normal leading-[1] tracking-tight text-accent [animation-delay:120ms] sm:text-7xl lg:text-[4.6rem] xl:text-[5rem]">
              {copy.titulo} <span className="block text-accent-light">{copy.titulo_2}</span>
            </h1>
            <p className="aparece-arriba mt-6 max-w-xl text-pretty text-lg text-text/85 [animation-delay:240ms] sm:text-xl">{copy.subtitulo}</p>
            <div className="aparece-arriba mt-9 flex flex-col gap-3 [animation-delay:360ms] sm:flex-row">
              <Link href={localePath(lang, "/#lista-de-espera")} className={`${boton} bg-accent text-on-accent hover:bg-accent-hover`}>
                {copy.cta}
              </Link>
              <Link href="/profesionales" className={`${boton} border border-accent/20 bg-white/50 text-accent backdrop-blur hover:bg-white/75`}>
                {copy.cta_2}
              </Link>
            </div>
          </div>
          <div className="flex lg:justify-end">
            <PanelHistorial copy={copy.panel} />
          </div>
        </div>
      </Container>
    </section>
  );
}

// 2. El problema, como tabla de dos columnas: lo de hoy, tachado en gris; lo de Kuova, en verde
function Problema({ copy }: { copy: Portada["problema"] }) {
  return (
    <section className="bg-bg py-12 sm:py-24">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-balance font-display text-4xl font-normal leading-[1.1] tracking-tight text-text sm:text-5xl">
            {copy.titulo} <span className="text-accent-light">{copy.destacado}</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <table className="mt-10 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-text/20">
                <th scope="col" className={`${etiqueta} w-1/2 pb-3 pr-4 text-text-muted`}>{copy.col_hoy}</th>
                <th scope="col" className={`${etiqueta} w-1/2 pb-3 text-accent-light`}>{copy.col_kuova}</th>
              </tr>
            </thead>
            <tbody>
              {copy.filas.map((f) => (
                <tr key={f.hoy} className="border-b border-border align-top">
                  <td className="py-4 pr-4 text-[15px] text-text-muted sm:py-5 sm:text-lg">{f.hoy}</td>
                  <td className="py-4 text-[15px] font-medium text-text sm:py-5 sm:text-lg">{f.kuova}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </section>
  );
}

// 3. Mide · Registra · Entiende · Actúa, en un mosaico: cada paso con su panel, de tamaños distintos.
// Debajo, el visor de imágenes en una franja oscura.
function Recorrido({ copy }: { copy: Portada["recorrido"] }) {
  const p = copy.paneles;
  const PANEL: Record<string, JSX.Element> = {
    mide: <PanelMide p={p} />,
    registra: <PanelRegistra p={p} />,
    entiende: <PanelEntiende p={p} />,
    actua: <PanelActua p={p} />,
  };
  // Registra y Actúa, anchos; Mide y Entiende, estrechos (en escritorio)
  const ANCHO: Record<string, string> = {
    mide: "lg:col-span-2",
    registra: "lg:col-span-3",
    entiende: "lg:col-span-3",
    actua: "lg:col-span-2",
  };
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-bg-soft py-12 sm:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
          <h2 className="mt-4 text-balance font-display text-4xl font-normal tracking-tight text-text sm:text-5xl">
            {copy.titulo} <span className="text-accent-light">{copy.destacado}</span>
          </h2>
        </Reveal>
        {/* En el móvil, los cuatro pasos se pasan de lado (se ve asomar el siguiente); en escritorio, mosaico */}
        <ol className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
          {copy.pasos.map((paso, i) => (
            <li key={paso.id} id={paso.id} className={`w-[86%] max-w-md shrink-0 snap-center scroll-mt-24 lg:w-auto lg:max-w-none ${ANCHO[paso.id] ?? ""}`}>
              <Reveal delay={(i % 2) * 90} className="h-full">
                <article className={`flex h-full flex-col gap-5 rounded-3xl border border-border bg-surface p-5 sm:p-7 ${i % 2 ? "lg:flex-col-reverse" : ""}`}>
                  <div>
                    <p className={`${etiqueta} text-accent-light`}>
                      {String(i + 1).padStart(2, "0")} · {paso.etiqueta}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-normal leading-tight tracking-tight text-text sm:text-3xl">{paso.titulo}</h3>
                    <p className="mt-3 text-[15px] text-text-muted">{paso.texto}</p>
                  </div>
                  <div className="text-[15px]">{PANEL[paso.id]}</div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-text-muted">{copy.nota}</p>

        <Reveal className="mt-12">
          <div className="grid items-center gap-8 rounded-[2rem] bg-ink p-6 text-on-accent sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
              <p className={`${etiqueta} text-gold`}>{copy.visor.eyebrow}</p>
              <h3 className="mt-4 font-display text-4xl font-normal tracking-tight sm:text-5xl">
                {copy.visor.titulo} <span className="whitespace-nowrap text-gold">{copy.visor.destacado}</span>
              </h3>
              <p className="mt-5 max-w-md text-on-accent/75">{copy.visor.texto}</p>
              <Link href="/imagenes-medicas" className="mt-6 inline-flex text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                {copy.visor.enlace} →
              </Link>
            </div>
            <PanelVisor v={copy.visor} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// 3 bis. Un bloque por profesional, como lista con el nombre grande y lo que devuelve
function Profesionales({ copy }: { copy: Portada["profesionales"] }) {
  return (
    <section className="bg-bg py-12 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr]">
          <Reveal>
            <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl font-normal tracking-tight text-text sm:text-5xl">{copy.titulo}</h2>
            <p className="mt-5 max-w-sm text-text-muted">{copy.texto}</p>
          </Reveal>
          <ul className="border-t border-text/20">
            {copy.roles.map((r, i) => (
              <li key={r.id} className="border-b border-text/20">
                <Reveal delay={i * 70} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:py-6">
                  <h3 className="font-display text-2xl font-normal text-accent">{r.nombre}</h3>
                  <p className="text-text sm:text-lg">{r.devuelve}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

// 4. Análisis de laboratorio y plan, resumido: texto a la izquierda, edad KUOVA de ejemplo a la derecha
function MasLejos({ copy }: { copy: Portada["mas_lejos"] }) {
  return (
    <section className="relative isolate overflow-hidden bg-bg-soft py-12 sm:py-24">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image src="/images/inicio/capas-claro-movil.jpg" alt="" fill sizes="100vw" className="object-cover sm:hidden" />
        <Image src="/images/inicio/capas-claro.jpg" alt="" fill sizes="100vw" className="hidden object-cover sm:block" />
      </div>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl font-normal tracking-tight text-text sm:text-5xl">
              {copy.titulo} <span className="block text-accent-light">{copy.destacado}</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-text-muted">{copy.texto}</p>
            <Link href="/edad-biologica" className="mt-6 inline-flex text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
              {copy.enlace} →
            </Link>
          </Reveal>
          <Reveal delay={100} className="flex lg:justify-end">
            <PanelEdad m={copy} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

// 5. Franja para profesionales: una frase y el enlace
function FranjaPro({ copy }: { copy: Portada["franja_pro"] }) {
  return (
    <section className="bg-accent py-10 text-on-accent">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl sm:text-3xl">{copy.texto}</p>
            <p className="mt-1 text-sm text-on-accent/70">{copy.sub}</p>
          </div>
          <Link href="/profesionales" className={`${boton} shrink-0 bg-gold text-ink hover:bg-[#d6b47f]`}>
            {copy.enlace}
          </Link>
        </div>
      </Container>
    </section>
  );
}

// 6. Privacidad: cuatro compromisos numerados, en primera persona
function Compromisos({ copy }: { copy: Portada["compromisos"] }) {
  return (
    <section id="privacidad" className="scroll-mt-20 bg-bg py-12 sm:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-normal tracking-tight text-text sm:text-5xl">{copy.titulo}</h2>
        </Reveal>
        <ol className="mt-8 grid gap-x-12 gap-y-6 sm:mt-10 sm:grid-cols-2 sm:gap-y-8">
          {copy.puntos.map((pt, i) => (
            <li key={pt.titulo} className="flex gap-5">
              <span className="font-display text-3xl text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-lg font-semibold text-text">{pt.titulo}</h3>
                <p className="mt-1 text-text-muted">{pt.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl text-sm text-text-muted">{copy.nota}</p>
      </Container>
    </section>
  );
}

// 7. Quién hay detrás: una línea y el enlace a /quienes-somos
function Quien({ copy }: { copy: Portada["quien"] }) {
  return (
    <section className="border-y border-border bg-bg-soft py-10">
      <Container>
        <p className="mx-auto max-w-3xl text-center text-text">
          {copy.texto}{" "}
          <Link href="/quienes-somos" className="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
            {copy.enlace}
          </Link>
        </p>
      </Container>
    </section>
  );
}
