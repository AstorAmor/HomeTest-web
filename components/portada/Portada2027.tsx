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
import Plegable from "./Plegable";
import CarrilPasos from "./CarrilPasos";
import PanelPaso from "./PanelPaso";
import Motivos from "./Motivos";
import Compromiso from "./Compromiso";
import InformeLaboratorio from "./InformeLaboratorio";
import IconoPro from "../estrategia/IconoPro";
import type { Portada } from "@/lib/content";
import { localePath, type Lang } from "@/lib/locale";
import { PORTADA_MOTIVOS } from "@/lib/launch";

// Portada de la estrategia 2027 (encargo web de la revisión integral del 27/11/2026, tarea W3), pensada
// desde el móvil con el bloque M del 30/11: 10 pantallas de 375 × 812 como mucho, el detalle plegado y
// ninguna letra de lectura por debajo de 14 px. Orden: promesa · tu analítica (Astor, 30/11: «el valor son
// las analíticas») · el problema (Hoy / Con Kuova) · ¿cuál es tu motivo? (con PORTADA_MOTIVOS) · Mide ·
// Registra · Entiende · Actúa · tu historial (informes e imágenes médicas) · con tus profesionales ·
// compromisos · preguntas · lista de espera, firmada con el lema. En pantallas anchas se ve más detalle
// desplegado, con los mismos textos. Textos en content/portada.json (y content/en/portada.json).
// Solo se pinta con ESTRATEGIA_2027 (lib/launch.ts); la portada anterior (components/inicio/*) sigue para /en.

const boton = "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-colors";
const etiqueta = "text-xs font-semibold uppercase tracking-[0.18em]";
// Titular de sección: algo más pequeño en el móvil para que no pase de tres líneas
const h2 = "text-balance font-display text-[2rem] font-normal leading-[1.1] tracking-tight text-text sm:text-5xl";
// Enlace suelto: 44 px de alto para el dedo
const enlace = "inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4";

export default function Portada2027({ copy, lang }: { copy: Portada; lang: Lang }) {
  return (
    <>
      <Hero copy={copy.hero} lang={lang} />
      {/* La analítica va lo primero tras la promesa (Astor, 30/11: «el valor son las analíticas») */}
      <MasLejos copy={copy.mas_lejos} lang={lang} />
      <Problema copy={copy.problema} orbita={copy.hero.orbita} />
      {PORTADA_MOTIVOS && <TuMotivo copy={copy.motivos} />}
      <Recorrido copy={copy.recorrido} />
      <Historial visor={copy.recorrido.visor} informes={copy.recorrido.informes} lang={lang} />
      <Raices copy={copy.raices} lang={lang} />
      <Profesionales copy={copy.profesionales} />
      <Compromisos copy={copy.compromisos} />
      {/* «Kuova nace en Madrid…» (copy.quien) va en el pie: components/layout/Footer.tsx */}
      <Preguntas copy={copy.preguntas} cerradas />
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
            <p className="aparece-arriba inline-flex rounded-full border border-accent/15 bg-white/50 whitespace-nowrap px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-accent-light backdrop-blur sm:px-4 sm:tracking-[0.16em]">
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

// 3. El problema, en dos columnas: lo de hoy, en gris; lo de Kuova, en verde. En el móvil, tres filas a la
// vista y el resto tras «Ver más» (bloque M4 del 30/11; Astor probó las tarjetas apiladas y prefirió las dos
// columnas). En pantallas anchas, todas las filas y la órbita al lado; en el móvil la órbita no sale.
function Problema({ copy, orbita }: { copy: Portada["problema"]; orbita: Portada["hero"]["orbita"] }) {
  const fila = (f: Portada["problema"]["filas"][number]) => (
    <li key={f.hoy} className="grid grid-cols-2 gap-4 border-b border-border py-4 lg:py-5">
      <p className="text-[15px] text-text-muted sm:text-lg">{f.hoy}</p>
      <p className="text-[15px] font-medium text-text sm:text-lg">{f.kuova}</p>
    </li>
  );
  return (
    <section className="bg-bg py-10 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <Reveal>
              <h2 className={`max-w-3xl ${h2}`}>
                {copy.titulo} <span className="block text-accent-light">{copy.destacado}</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div aria-hidden className="mt-7 grid grid-cols-2 gap-4 border-b border-text/20 pb-3 sm:mt-10">
                <p className={`${etiqueta} text-text-muted`}>{copy.col_hoy}</p>
                <p className={`${etiqueta} text-accent-light`}>{copy.col_kuova}</p>
              </div>
              <ul>{copy.filas.slice(0, copy.a_la_vista).map(fila)}</ul>
              <Plegable abrir={copy.ver_mas} cerrar={copy.ver_menos} className="flex flex-col-reverse items-center lg:block" claseBoton="mt-1 text-accent">
                <ul className="w-full">{copy.filas.slice(copy.a_la_vista).map(fila)}</ul>
              </Plegable>
            </Reveal>
          </div>
          <Reveal delay={200} className="hidden lg:block">
            <Orbita copy={orbita} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

// 4. «¿Cuál es tu motivo?» (bloque M6 del 30/11): entre el problema y los pasos. Solo con PORTADA_MOTIVOS.
function TuMotivo({ copy }: { copy: Portada["motivos"] }) {
  return (
    <section className="bg-bg pb-10 sm:pb-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <Reveal>
            <h2 className={h2}>
              {copy.titulo} {copy.destacado}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Motivos copy={copy} />
            <a href="#lista-de-espera" className={`${boton} mt-6 w-full bg-accent text-on-accent hover:bg-accent-hover sm:w-auto`}>
              {copy.cta}
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

// 5. Mide · Registra · Entiende · Actúa. Cada paso es una tarjeta oscura con la foto a sangre de fondo
// (Astor, 30/11, a la manera de Lucis): etiqueta, titular, una frase y un panel, sin viñetas (bloque M5).
// En el móvil, un paso a la vista y los demás deslizando (CarrilPasos), con un panel sencillo y de letra
// legible (PanelPaso). En pantallas anchas y altas las tarjetas se apilan al bajar, cada una dejando a la
// vista la franja de las anteriores (.paso-apilado en globals.css), con las escenas animadas a la derecha.
function Recorrido({ copy }: { copy: Portada["recorrido"] }) {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-bg-soft">
      <Container>
        <Reveal className="mx-auto max-w-2xl pt-10 text-center sm:pt-24">
          <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
          <h2 className={`mt-3 sm:text-6xl ${h2}`}>
            {copy.titulo}
            {copy.destacado && <span className="text-accent-light"> {copy.destacado}</span>}
          </h2>
        </Reveal>
        <div className="pb-4 pt-6 sm:pt-10 lg:pb-6">
          <RielPasos pasos={copy.pasos.map((p) => ({ id: p.id, titulo: p.titulo }))} />
          <CarrilPasos
            etiquetas={copy.pasos.map((p) => p.etiqueta)}
            textos={{ nombre: copy.eyebrow, paso: copy.paso, de: copy.de, anterior: copy.anterior, siguiente: copy.siguiente }}
          >
            {copy.pasos.map((paso, i) => (
              <li
                key={paso.id}
                id={paso.id}
                aria-roledescription="slide"
                aria-label={`${i + 1} ${copy.de} ${copy.pasos.length}: ${paso.etiqueta}`}
                style={{ "--paso": i } as CSSProperties}
                className="paso-apilado relative isolate flex w-full shrink-0 snap-center scroll-mt-24 flex-col overflow-hidden rounded-[2rem] bg-ink text-[#F0EFE6] lg:w-auto lg:shadow-[0_-24px_50px_-30px_rgb(14_42_36/0.6)] lg:last:mb-0"
              >
                {/* La foto de fondo, con un velo oscuro: más denso a la izquierda (el texto) y arriba (la franja) */}
                <Image src={paso.imagen} alt={paso.imagen_alt} fill sizes="(min-width: 1280px) 1200px, 100vw" className="-z-20 object-cover" style={{ objectPosition: paso.encuadre }} />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/90 via-ink/75 to-ink/90 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/60 lg:to-ink/25" />
                <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-ink/70 to-transparent" />

                {/* La franja: lo que queda a la vista cuando la tarjeta siguiente se posa encima */}
                <div className="paso-franja flex h-12 shrink-0 items-center gap-4 border-b border-white/10 px-5 sm:px-10 lg:h-14 lg:px-12">
                  <span className="font-display text-lg tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {/* En el móvil no se apilan: la franja lleva solo la etiqueta, para no repetir el título */}
                  <p aria-hidden className="hidden min-w-0 flex-1 truncate text-lg font-medium lg:block">
                    {paso.titulo}
                  </p>
                  <span className={`${etiqueta} text-[#F0EFE6]/70 lg:ml-0`}>{paso.etiqueta}</span>
                </div>

                <div className="grid flex-1 grid-cols-[minmax(0,1fr)] content-start items-center gap-5 p-5 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:content-normal lg:gap-12 lg:px-12 lg:py-8">
                  <div>
                    <h3 className="paso-titulo font-display text-[1.7rem] font-normal leading-[1.1] tracking-tight sm:text-[2.6rem]">{paso.titulo}</h3>
                    <p className="paso-texto mt-3 max-w-lg text-base text-[#F0EFE6]/85 sm:text-[17px] lg:mt-4">{paso.texto}</p>
                  </div>
                  <div className="min-w-0 lg:hidden">
                    <PanelPaso id={paso.id} pasos={copy.pasos} />
                  </div>
                  {/* Sin aparición propia: la tarjeta del paso no debe verse vacía ni un momento */}
                  <EscenaSola escena={paso.escena} className="hidden lg:block" />
                </div>
              </li>
            ))}
          </CarrilPasos>
        </div>
        <p className="pb-8 text-center text-xs text-text-muted">{copy.nota}</p>
      </Container>
    </section>
  );
}

// 6. Tu historial: informes de laboratorio e imágenes médicas en un solo bloque (bloque M7 del 30/11; antes
// eran dos secciones). Franja oscura con el texto y, al lado, el visor con la resonancia de ejemplo y la
// fila del PDF con sus marcadores. Debajo del texto, la línea de «Tus raíces».
function Historial({ visor, informes, lang }: { visor: Portada["recorrido"]["visor"]; informes: Portada["recorrido"]["informes"]; lang: Lang }) {
  return (
    <section className="bg-bg pb-5 pt-10 sm:pb-8 sm:pt-24">
      <Container>
        <Reveal>
          <div className="relative isolate grid items-center gap-6 overflow-hidden rounded-[2rem] bg-ink p-5 text-on-accent sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <FondoCapas />
            <div className="min-w-0">
              <p className={`${etiqueta} text-gold`}>{visor.eyebrow}</p>
              <h2 className="mt-3 text-balance font-display text-[1.75rem] font-normal leading-[1.1] tracking-tight sm:text-5xl">
                {visor.titulo}
                {visor.destacado && <span className="text-gold"> {visor.destacado}</span>}
              </h2>
              <p className="mt-4 max-w-md text-on-accent/80">{visor.texto}</p>
              <p className="mt-3 max-w-md text-on-accent/80">{informes.texto}</p>
              <Link href={localePath(lang, "/imagenes-medicas")} className={`${enlace} mt-1 text-gold decoration-gold/40 hover:decoration-gold`}>
                {visor.enlace} →
              </Link>
            </div>
            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3">
              <PanelVisor v={visor} />
              <InformeLaboratorio copy={informes} />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// Fondo abstracto de los bloques oscuros (Astor, 30/11: el de imágenes médicas «se ve pobre»): las capas
// verdes de la marca, veladas para que el texto se lea
function FondoCapas() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image src="/images/inicio/capas-verde.jpg" alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-transparent to-transparent" />
    </div>
  );
}

// Tus raíces, bajo el historial: el cuestionario de antecedentes como orientación, con el enlace a
// /conoce-tus-raices y un árbol de tres generaciones con la notación de siempre (cuadrados y círculos;
// rellenos, los familiares con antecedentes). Datos de ejemplo. Astor (30/11) prefirió el bloque con el
// árbol a la línea suelta; sin la asesoría ni el análisis genético, que no se comunican (brief §10).
// Astor, 02/12: la abuela materna sin color y la paterna con color, para que el antecedente pase de ella al
// padre; de los abuelos maternos baja una vertical recta al centro de la barra de sus hijos; madre y padre,
// unidos por una horizontal recta con la vertical a la hija desde su centro (antes, una «U» por debajo); y
// el árbol, más estrecho (100 entre madre y padre en vez de 150) y centrado.
function Raices({ copy, lang }: { copy: Portada["raices"]; lang: Lang }) {
  // [x, y, círculo, con antecedentes]
  const nodos: [number, number, boolean, boolean][] = [
    [62, 22, false, false], [112, 22, true, false], [187, 22, false, false], [237, 22, true, true],
    [112, 82, true, false], [212, 82, false, true], [62, 82, false, false],
    [162, 142, true, false],
  ];
  return (
    <section className="bg-bg pb-10 sm:pb-24">
      <Container>
        <Reveal>
          <div className="grid items-center gap-6 rounded-[2rem] border border-border bg-bg-soft p-5 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
              <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
              <h2 className="mt-3 text-balance font-display text-[1.75rem] font-normal leading-[1.1] tracking-tight text-text sm:text-5xl">{copy.titulo}</h2>
              <p className="mt-4 max-w-md text-text-muted">{copy.texto}</p>
              <Link href={localePath(lang, "/conoce-tus-raices")} className={`${enlace} mt-1 text-accent decoration-accent/30 hover:decoration-accent`}>
                {copy.enlace} →
              </Link>
            </div>
            <div className="rounded-3xl bg-surface p-5 shadow-[0_30px_60px_-40px_rgb(14_42_36/0.5)] sm:p-7">
              <svg viewBox="0 0 300 170" className="mx-auto w-full max-w-md" aria-hidden>
                <g stroke="currentColor" className="text-text/30" strokeWidth="1.5" fill="none">
                  <path d="M62 22H112M87 22V60M62 60H112M62 60V82M112 60V82M187 22H237M212 22V82M112 82H212M162 82V142" />
                </g>
                {nodos.map(([x, y, circulo, marcado], i) =>
                  circulo ? (
                    <circle key={i} cx={x} cy={y} r="11" fill={marcado ? "#C9A36B" : "#FAF8F3"} stroke="#7A8C86" strokeWidth="1.5" />
                  ) : (
                    <rect key={i} x={x - 11} y={y - 11} width="22" height="22" rx="2" fill={marcado ? "#C9A36B" : "#FAF8F3"} stroke="#7A8C86" strokeWidth="1.5" />
                  ),
                )}
              </svg>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// 7. Con tus profesionales: una línea por profesional (bloque M7; antes, una tarjeta cada uno), con su icono,
// el nombre y lo que te devuelve
function Profesionales({ copy }: { copy: Portada["profesionales"] }) {
  return (
    <section className="bg-bg pb-10 sm:pb-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-10">
          <Reveal>
            <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
            <h2 className={`mt-3 ${h2}`}>{copy.titulo}</h2>
            <p className="mt-4 max-w-sm text-text-muted">{copy.texto}</p>
          </Reveal>
          <ul className="border-t border-text/20">
            {copy.roles.map((r, i) => (
              <li key={r.id} className="border-b border-text/20">
                <Reveal delay={i * 70} className="flex items-center gap-3.5 py-3 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-6 sm:py-5">
                  <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/5 text-accent sm:hidden">
                    <IconoPro id={r.icono} />
                  </span>
                  <h3 className="hidden items-center gap-3 font-display text-2xl font-normal text-accent sm:flex">
                    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/5">
                      <IconoPro id={r.icono} />
                    </span>
                    {r.nombre}
                  </h3>
                  <p className="text-[15px] text-text sm:text-lg">
                    <strong className="font-semibold text-accent sm:hidden">{r.nombre}. </strong>
                    {r.devuelve}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

// 2. Tu analítica (lo que se vende). Bloque M3 del 30/11: en el móvil, una pantalla con un solo panel a la
// vista (la edad KUOVA de ejemplo); las seis áreas y los 9 marcadores de la edad, plegados tras «Ver qué
// mira tu analítica». En pantallas anchas se ve todo desplegado.
function MasLejos({ copy, lang }: { copy: Portada["mas_lejos"]; lang: Lang }) {
  return (
    <section className="relative isolate overflow-hidden bg-bg-soft py-10 sm:py-24">
      {/* Por debajo de lg el fondo tiene alto fijo, anclado arriba y fundido al color de la sección: al
          desplegar los marcadores la sección crece, pero el dibujo ni se mueve ni se estira (Astor, 01/12) */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[46rem] lg:inset-0 lg:h-auto">
        <Image src="/images/inicio/capas-claro-movil.jpg" alt="" fill sizes="100vw" className="object-cover object-top sm:hidden" />
        <Image src="/images/inicio/capas-claro.jpg" alt="" fill sizes="100vw" className="hidden object-cover object-top sm:block" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg-soft lg:hidden" />
      </div>
      <Container>
        <div className="grid items-center gap-7 md:grid-cols-[1.3fr_1fr] lg:gap-10">
          <Reveal>
            <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
            <h2 className={`mt-3 ${h2}`}>
              {copy.titulo} <span className="block text-accent-light">{copy.destacado}</span>
            </h2>
            <p className="mt-4 max-w-xl text-[17px] text-text-muted sm:mt-5 sm:text-lg">{copy.texto}</p>
            <div className="mt-6 flex flex-col items-start gap-4 sm:mt-7 sm:flex-row sm:items-center sm:gap-6">
              <a href="#lista-de-espera" className={`${boton} bg-accent text-on-accent hover:bg-accent-hover`}>
                {copy.cta}
              </a>
              <Link href="/edad-biologica" className={`hidden lg:inline-flex ${enlace} text-accent decoration-accent/30 hover:decoration-accent`}>
                {copy.enlace} →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100} className="flex justify-center md:justify-end">
            <MedallonEdad m={copy} lang={lang} />
          </Reveal>
        </div>
        <Plegable abrir={copy.ver_mas} cerrar={copy.ver_menos} className="mt-4 text-center lg:mt-14 lg:text-left" claseBoton="text-accent">
          <div className="pt-4 text-left lg:pt-0">
            <p className={`${etiqueta} mb-4 text-accent-light`}>{copy.areas_titulo}</p>
            <AreasAnalitica areas={copy.areas} nota={copy.areas_nota} />
            {/* En el móvil los 9 marcadores de la edad van aquí, en una línea; en ancho, bajo el medallón */}
            <p className="mt-5 text-sm text-text-muted lg:hidden">
              <span className="font-semibold text-text">{copy.edad_marcadores_titulo}:</span> {copy.edad_marcadores.join(", ")}.
            </p>
            <Link href="/edad-biologica" className={`lg:hidden ${enlace} text-accent decoration-accent/30 hover:decoration-accent`}>
              {copy.enlace} →
            </Link>
          </div>
        </Plegable>
      </Container>
    </section>
  );
}

// 8. Privacidad: cuatro compromisos numerados. En el móvil, los cuatro titulares a la vista y el texto de
// cada uno plegado (bloque M7 del 30/11, components/portada/Compromiso.tsx); en ancho, todo desplegado.
function Compromisos({ copy }: { copy: Portada["compromisos"] }) {
  return (
    <section id="privacidad" className="scroll-mt-20 bg-bg-soft py-10 sm:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className={`${etiqueta} text-accent-light`}>{copy.eyebrow}</p>
          <h2 className={`mt-3 ${h2}`}>{copy.titulo}</h2>
        </Reveal>
        <ol className="mt-5 border-t border-text/15 lg:mt-10 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-8 lg:border-0">
          {copy.puntos.map((pt, i) => (
            <Compromiso key={pt.titulo} numero={String(i + 1).padStart(2, "0")} titulo={pt.titulo} texto={pt.texto} />
          ))}
        </ol>
        <p className="mt-5 max-w-2xl text-sm text-text-muted lg:mt-10">{copy.nota}</p>
      </Container>
    </section>
  );
}
