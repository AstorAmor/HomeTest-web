import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../landing/Reveal";
import HeroVideo from "../inicio/HeroVideo";
import { ListaEspera, Preguntas } from "../inicio/Secciones";
import { EscenaSola } from "../inicio/Escenario";
import Orbita from "./Orbita";
import { PanelVisor } from "./Paneles";
import MedallonEdad from "./MedallonEdad";
import AreasAnalitica from "./AreasAnalitica";
import RielPasos from "./RielPasos";
import InformeLaboratorio from "./InformeLaboratorio";
import IconoPro from "../estrategia/IconoPro";
import type { Portada } from "@/lib/content";
import { localePath, type Lang } from "@/lib/locale";

// Portada de la estrategia 2027 (encargo web de la revisión integral del 27/11/2026, tarea W3).
// Orden (comentarios de Astor del 28/11): promesa · el problema (Hoy / Con Kuova), con la órbita de datos
// al lado (el 29/11 Astor la quitó de delante del vídeo: «llegado el punto en la página») ·
// Mide · Registra · Entiende · Actúa, con la foto y la escena animada de la portada anterior · análisis
// de laboratorio · imágenes médicas · un bloque por profesional · franja para profesionales ·
// compromisos · quién hay detrás · 7 preguntas · lista de espera, firmada con el lema.
// Cada bloque tiene una forma distinta. Textos en content/portada.json (y content/en/portada.json).
// Solo se pinta con ESTRATEGIA_2027 (lib/launch.ts); la portada anterior (components/inicio/*) sigue
// intacta para kuovahealth.com hasta que Astor apruebe esta.

const boton = "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-colors";
const etiqueta = "text-xs font-semibold uppercase tracking-[0.18em]";

export default function Portada2027({ copy, lang }: { copy: Portada; lang: Lang }) {
  return (
    <>
      <Hero copy={copy.hero} lang={lang} />
      {/* La analítica va lo primero tras la promesa (Astor, 30/11: «el valor son las analíticas») */}
      <MasLejos copy={copy.mas_lejos} lang={lang} />
      <Problema copy={copy.problema} orbita={copy.hero.orbita} />
      <Recorrido copy={copy.recorrido} />
      <Visor copy={copy.recorrido.visor} lang={lang} />
      <Informes copy={copy.recorrido.informes} />
      <Raices copy={copy.raices} />
      <Profesionales copy={copy.profesionales} />
      <FranjaPro copy={copy.franja_pro} lang={lang} />
      <Compromisos copy={copy.compromisos} />
      <Quien copy={copy.quien} />
      <Preguntas copy={copy.preguntas} />
      <ListaEspera copy={copy.lista} lang={lang} />
    </>
  );
}

// 1. La promesa, con el vídeo de la portada de fondo, sin nada delante.
// El velo crema es más denso en el móvil (de arriba abajo) para que el subtítulo se lea sobre el vídeo.
function Hero({ copy, lang }: { copy: Portada["hero"]; lang: Lang }) {
  return (
    <section className="relative isolate flex min-h-screen min-h-[100svh] flex-col overflow-hidden bg-bg-soft">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image src={copy.imagen} alt={copy.imagen_alt} fill priority sizes="100vw" className="object-cover object-[64%_60%] sm:object-[60%_60%]" />
        {copy.video && <HeroVideo src={copy.video} planos={copy.video_planos} />}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/75 to-bg/20 sm:bg-gradient-to-r sm:from-bg/85 sm:via-bg/45 sm:to-transparent" />
      </div>
      <Container>
        <div className="grid items-center gap-10 pb-8 pt-24 sm:pb-10 sm:pt-40 lg:grid-cols-[1.2fr_1fr] lg:pb-16">
          <div className="max-w-2xl">
            <p className="aparece-arriba inline-flex rounded-full border border-accent/15 bg-white/50 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent-light backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.16em]">
              {copy.eyebrow}
            </p>
            <h1 className="aparece-arriba mt-6 font-display text-[2.6rem] font-normal leading-[1.02] tracking-tight text-accent [animation-delay:120ms] sm:text-7xl lg:text-[4.6rem] xl:text-[5rem]">
              {copy.titulo} <span className="block text-accent-light">{copy.titulo_2}</span>
            </h1>
            <p className="aparece-arriba mt-6 max-w-xl text-pretty text-lg text-text/85 [animation-delay:240ms] sm:text-xl">{copy.subtitulo}</p>
            <div className="aparece-arriba mt-9 flex flex-col gap-3 [animation-delay:360ms] sm:flex-row">
              {/* Ancla nativa: con Link, Next salta de golpe; así baja con desplazamiento suave (globals.css) */}
              <a href="#lista-de-espera" className={`${boton} bg-accent text-on-accent hover:bg-accent-hover`}>
                {copy.cta}
              </a>
              <Link href={localePath(lang, "/profesionales")} className={`${boton} border border-accent/20 bg-white/50 text-accent backdrop-blur hover:bg-white/75`}>
                {copy.cta_2}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// 2. El problema, como tabla de dos columnas: lo de hoy, en gris; lo de Kuova, en verde. Al lado (debajo
// en el móvil), la órbita con todo lo que Kuova junta en un sitio: es la respuesta a «están repartidos».
function Problema({ copy, orbita }: { copy: Portada["problema"]; orbita: Portada["hero"]["orbita"] }) {
  return (
    <section className="bg-bg py-12 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <Reveal>
              <h2 className="max-w-3xl text-balance font-display text-4xl font-normal leading-[1.1] tracking-tight text-text sm:text-5xl">
            {copy.titulo} <span className="block text-accent-light">{copy.destacado}</span>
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
          </div>
          <Reveal delay={200}>
            <Orbita copy={orbita} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

// 3. Mide · Registra · Entiende · Actúa. Desde el 30/11 (Astor, a la manera de Lucis), cada paso es una
// tarjeta oscura con la foto a sangre de fondo, el texto encima a la izquierda y las tarjetas de cristal de
// la app a la derecha (EscenaSola). La cabecera de cada tarjeta (número y título) es una franja fija: en
// pantallas anchas y altas las tarjetas se quedan arriba y la siguiente sube y se posa encima dejando a la
// vista la franja de las anteriores, así que al bajar se van acumulando los títulos de los pasos ya vistos
// (.paso-apilado en globals.css: solo CSS). En el móvil, una debajo de otra, con la escena bajo el texto.
function Recorrido({ copy }: { copy: Portada["recorrido"] }) {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-bg-soft">
      <Container>
        <Reveal className="mx-auto max-w-2xl pt-14 text-center sm:pt-24">
          <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
          <h2 className="mt-4 text-balance font-display text-4xl font-normal tracking-tight text-text sm:text-6xl">
            {copy.titulo}{copy.destacado && <span className="text-accent-light"> {copy.destacado}</span>}
          </h2>
        </Reveal>
        <div className="pb-6 pt-6 sm:pt-10">
        <RielPasos pasos={copy.pasos.map((p) => ({ id: p.id, titulo: p.titulo }))} />
        <ol>
          {copy.pasos.map((paso, i) => (
            <li
              key={paso.id}
              id={paso.id}
              style={{ "--paso": i } as CSSProperties}
              className="paso-apilado relative isolate mb-5 scroll-mt-24 overflow-hidden rounded-[2rem] bg-ink text-[#F0EFE6] shadow-[0_-24px_50px_-30px_rgb(14_42_36/0.6)] lg:mb-6 lg:flex lg:flex-col lg:last:mb-0"
            >
              {/* La foto de fondo, con un velo oscuro: más denso a la izquierda (el texto) y arriba (la franja) */}
              <Image src={paso.imagen} alt={paso.imagen_alt} fill sizes="(min-width: 1280px) 1200px, 100vw" className="-z-20 object-cover" style={{ objectPosition: paso.encuadre }} />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/90 via-ink/75 to-ink/90 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/60 lg:to-ink/25" />
              <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-ink/70 to-transparent" />

              {/* La franja: lo que queda a la vista cuando la tarjeta siguiente se posa encima */}
              <div className="paso-franja flex h-14 shrink-0 items-center gap-4 border-b border-white/10 px-6 sm:px-10 lg:px-12">
                <span className="font-display text-lg tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                {/* En el móvil no se apilan: la franja lleva solo la etiqueta, para no repetir el título */}
                <p aria-hidden className="hidden min-w-0 flex-1 truncate text-lg font-medium lg:block">{paso.titulo}</p>
                <span className={`${etiqueta} text-[#F0EFE6]/55 lg:ml-0`}>{paso.etiqueta}</span>
              </div>

              <div className="grid flex-1 items-center gap-8 p-6 pt-7 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-12 lg:py-8">
                <Reveal>
                  <h3 className="paso-titulo font-display text-3xl font-normal leading-[1.1] tracking-tight sm:text-[2.6rem]">{paso.titulo}</h3>
                  <p className="paso-texto mt-4 max-w-lg text-[17px] text-[#F0EFE6]/80">{paso.texto}</p>
                  <ul className="paso-puntos mt-5 space-y-2.5">
                    {paso.puntos.map((punto) => (
                      <li key={punto} className="flex items-start gap-3 text-[15px]">
                        <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-[#83D6B4]" aria-hidden>
                          <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                          <path d="M6.3 10.2l2.4 2.4 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {punto}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                {/* Sin aparición propia: la tarjeta del paso no debe verse vacía ni un momento */}
                <EscenaSola escena={paso.escena} />
              </div>
            </li>
          ))}
        </ol>
        </div>
        <p className="pb-10 text-center text-xs text-text-muted">{copy.nota}</p>
      </Container>
    </section>
  );
}

// 4 bis. Imágenes médicas: franja oscura con el texto y el visor con la resonancia de ejemplo
function Visor({ copy, lang }: { copy: Portada["recorrido"]["visor"]; lang: Lang }) {
  return (
    <section className="bg-bg py-12 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-[2rem] bg-ink p-6 text-on-accent sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <FondoCapas />
            <div>
              <p className={`${etiqueta} text-gold`}>{copy.eyebrow}</p>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal tracking-tight sm:text-5xl">
                {copy.titulo}
                {copy.destacado && <span className="text-gold"> {copy.destacado}</span>}
              </h2>
              <p className="mt-5 max-w-md text-on-accent/75">{copy.texto}</p>
              <Link href={localePath(lang, "/imagenes-medicas")} className="mt-6 inline-flex text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                {copy.enlace} →
              </Link>
            </div>
            <PanelVisor v={copy} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// Fondo abstracto de los bloques oscuros (Astor, 30/11: el de imágenes médicas «se ve pobre»): las capas
// verdes de la marca, veladas para que el texto se lea
function FondoCapas({ espejo = false }: { espejo?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image src="/images/inicio/capas-verde.jpg" alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className={`object-cover ${espejo ? "-scale-x-100" : ""}`} />
      <div className={`absolute inset-0 ${espejo ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-ink/75 via-transparent to-transparent`} />
    </div>
  );
}

// 4 ter. Informes de laboratorio (Astor, 30/11: «algo similar de informes de laboratorio, con muchos
// marcadores… por probar»): el PDF de una analítica que se lee y, al lado, sus marcadores entrando en el
// historial uno tras otro. Al revés que el visor: la ilustración a la izquierda.
function Informes({ copy }: { copy: Portada["recorrido"]["informes"] }) {
  return (
    <section className="bg-bg pb-12 sm:pb-24">
      <Container>
        <Reveal>
          <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-[2rem] bg-ink p-6 text-on-accent sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <FondoCapas espejo />
            <div className="lg:order-2">
              <p className={`${etiqueta} text-gold`}>{copy.eyebrow}</p>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal tracking-tight sm:text-5xl">{copy.titulo}</h2>
              <p className="mt-5 max-w-md text-on-accent/75">{copy.texto}</p>
            </div>
            <InformeLaboratorio copy={copy} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// Tus raíces (Astor, 01/12), bajo imágenes e informes: cuestionario de antecedentes, asesoría genética,
// análisis genético y consulta explicativa. Sin enlace a las preguntas (Astor). El análisis lo valora y lo
// pide el asesor (RD 942/2025: el análisis genético necesita petición). A la derecha, un árbol de tres generaciones con la notación de los asesores
// (cuadrados y círculos; rellenos, los familiares con antecedentes). Datos de ejemplo.
function Raices({ copy }: { copy: Portada["raices"] }) {
  // [x, y, círculo, con antecedentes]
  const nodos: [number, number, boolean, boolean][] = [
    [60, 22, false, false], [110, 22, true, true], [210, 22, false, false], [260, 22, true, false],
    [85, 82, true, false], [235, 82, false, true], [35, 82, false, false],
    [160, 142, true, false],
  ];
  return (
    <section className="bg-bg pb-12 sm:pb-24">
      <Container>
        <Reveal>
          <div className="grid items-center gap-8 rounded-[2rem] border border-border bg-bg-soft p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
              <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal tracking-tight text-text sm:text-5xl">{copy.titulo}</h2>
              <p className="mt-5 max-w-md text-text-muted">{copy.texto}</p>
            </div>
            <div className="rounded-3xl bg-surface p-5 shadow-[0_30px_60px_-40px_rgb(14_42_36/0.5)] sm:p-7">
              <svg viewBox="0 0 300 170" className="w-full" aria-hidden>
                <g stroke="currentColor" className="text-text/30" strokeWidth="1.5" fill="none">
                  <path d="M60 22H110M85 22V60H35V82M85 60V82M210 22H260M235 22V82M85 82V112H235V82M160 112V142" />
                </g>
                {nodos.map(([x, y, circulo, marcado], i) =>
                  circulo ? (
                    <circle key={i} cx={x} cy={y} r="11" fill={marcado ? "#C9A36B" : "#FAF8F3"} stroke={i === 7 ? "#0E2A24" : "#7A8C86"} strokeWidth={i === 7 ? 2.5 : 1.5} />
                  ) : (
                    <rect key={i} x={x - 11} y={y - 11} width="22" height="22" rx="2" fill={marcado ? "#C9A36B" : "#FAF8F3"} stroke="#7A8C86" strokeWidth="1.5" />
                  ),
                )}
                <path d="M134 168L146 156M146 156h-7M146 156v7" stroke="#0E2A24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <ol className="mt-5 grid gap-2">
                {copy.pasos.map((p, i) => (
                  <li key={p} className="flex items-center gap-2.5 rounded-xl border border-border px-3 py-2 text-[13px] text-text">
                    {/* La asesoría y la consulta explicativa, con una persona (Astor, 01/12); el resto, numerados */}
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${i === 1 || i === 3 ? "bg-accent text-on-accent" : "bg-accent/10 text-accent"}`}>
                      {i === 1 || i === 3 ? (
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                          <circle cx="12" cy="8" r="3.5" />
                          <path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </span>
                    {p}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// 5. Un bloque por profesional: su icono, el nombre grande y lo que te aporta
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
                <Reveal delay={i * 70} className="grid gap-1 py-4 sm:grid-cols-[15rem_1fr] sm:gap-6 sm:py-6">
                  <h3 className="flex items-center gap-3 font-display text-2xl font-normal text-accent">
                    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/5">
                      <IconoPro id={r.icono} />
                    </span>
                    {r.nombre}
                  </h3>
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

// 4. Análisis de laboratorio y plan, resumido (antes de las imágenes médicas: es lo que se vende): texto a la izquierda, edad KUOVA de ejemplo a la derecha
function MasLejos({ copy, lang }: { copy: Portada["mas_lejos"]; lang: Lang }) {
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
            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a href="#lista-de-espera" className={`${boton} bg-accent text-on-accent hover:bg-accent-hover`}>
                {copy.cta}
              </a>
              <Link href="/edad-biologica" className="inline-flex text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                {copy.enlace} →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100} className="flex justify-center lg:justify-end">
            <MedallonEdad m={copy} lang={lang} />
          </Reveal>
        </div>
        <div className="mt-10 sm:mt-14">
          <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <p className={`${etiqueta} text-accent-light`}>{copy.areas_titulo}</p>
            <p className="flex items-baseline gap-2">
              <span className="rounded-full bg-accent px-3 py-1 text-sm font-semibold text-on-accent">{copy.areas_cifra}</span>
              <span className="text-xs text-text-muted">{copy.areas_cifra_nota}</span>
            </p>
          </div>
          <AreasAnalitica areas={copy.areas} nota={copy.areas_nota} />
        </div>
      </Container>
    </section>
  );
}

// 5. Franja para profesionales: una frase y el enlace
function FranjaPro({ copy, lang }: { copy: Portada["franja_pro"]; lang: Lang }) {
  return (
    <section className="bg-accent py-12 text-on-accent sm:py-14">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl sm:text-3xl">{copy.texto}</p>
            <p className="mt-3 max-w-2xl text-sm text-on-accent/70">{copy.sub}</p>
          </div>
          <Link href={localePath(lang, "/profesionales")} className={`${boton} shrink-0 bg-gold text-ink hover:bg-[#d6b47f]`}>
            {copy.enlace}
          </Link>
        </div>
      </Container>
    </section>
  );
}

// 6. Privacidad: cuatro compromisos numerados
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
