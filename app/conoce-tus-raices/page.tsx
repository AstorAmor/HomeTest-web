import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Referencias } from "@/components/knowledge/ArticleBody";
import Inline from "@/components/knowledge/Inline";
import JsonLd from "@/components/seo/JsonLd";
import Container from "@/components/ui/Container";
import es from "@/content/raices.json";
import en from "@/content/en/raices.json";
import { getLang, localePath } from "@/lib/i18n";
import { perezoso } from "@/lib/profesionales-servidor";
import type { CancerType, TriageId } from "@/lib/raices/familyHistory";
import { t as tEs } from "@/lib/raices/i18n";
import { AGES, ASHKENAZI, FAMILY_CANCER, FIRST_DEGREE, GENES, TRIAGE, YES_NO } from "@/lib/raices/pantalla";
import { AGE_LABEL, CANCER_LABEL, RELATION_GROUPS, RELATIONS } from "@/lib/raices/parentescos";
import { SITE_URL } from "@/lib/seo";

// kuovahealth.com/conoce-tus-raices: el cuestionario de antecedentes familiares de la app («Conoce tus
// raíces»), al que enlaza la Kuova Letter. Qué es, qué no es, cómo prepararlo y sus preguntas tal cual,
// para leerlas sin cuenta; el cuestionario se hace en la app (o, mientras no sea pública, la lista de
// espera). No recoge ningún dato ni calcula nada, así que no va detrás de ninguna variable: sale en
// cuanto se publica, también en pre-lanzamiento. Solo en español: /en/conoce-tus-raices lleva aquí
// (middleware.ts).
//
// Textos: los propios de la web en content/raices.json; los de las preguntas (preguntas, opciones,
// quién cuenta como familia) son los de la app, con t() de lib/raices, que copia
// scripts/importar-raices.mjs. Nunca se reescriben aquí.

// En inglés desde el 01/12, solo con ESTRATEGIA_2027 (middleware.ts): los textos de la web, de
// content/en/raices.json; los de la app, en inglés tal cual, porque la app escribe sus textos en inglés y t()
// los traduce al español. `p` y `t` leen el idioma de la página al usarse (perezoso, lib/profesionales-servidor).
const EN: typeof es = en;
const p = perezoso(() => (getLang() === "en" ? EN : es));
const t = (texto: string, vars?: Record<string, string | number>) =>
  getLang() === "en" ? (vars ? texto.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : texto) : tEs(texto, vars);

const RUTA = "/conoce-tus-raices";
const imagen = () => ({ url: `${SITE_URL}/images/raices/conoce-tus-raices-og.jpg`, width: 1200, height: 630, alt: p.imagen_alt, type: "image/jpeg" });

export function generateMetadata(): Metadata {
  const lang = getLang();
  const url = localePath(lang, RUTA);
  const img = imagen();
  return {
    title: p.titulo_seo,
    description: p.descripcion,
    alternates: { canonical: url, ...(lang === "en" ? { languages: { es: RUTA, en: `/en${RUTA}` } } : {}) },
    openGraph: { type: "website", siteName: "Kuova Health", title: p.titulo_seo, description: p.descripcion, url, locale: lang === "en" ? "en_GB" : "es_ES", images: [img] },
    twitter: { card: "summary_large_image", title: p.titulo_seo, description: p.descripcion, images: [img.url] },
  };
}

const H2 = ({ id, children }: { id: string; children: string }) => (
  <h2 id={id} className="font-display text-3xl font-medium text-text">
    {children}
  </h2>
);

// Número de cada pregunta de sí o no, para decir tras cuál sale cada pregunta de la segunda parte
const numero = (id: TriageId) => TRIAGE.findIndex((q) => q.id === id) + 1;
const cuando = (ids: TriageId[]) => {
  const n = ids.map(numero);
  if (n.length === 1) return p.preguntas.cuando_una.replace("{n}", String(n[0]));
  return p.preguntas.cuando_varias.replace("{n}", `${n.slice(0, -1).join(", ")} ${getLang() === "en" ? "or" : "o"} ${n[n.length - 1]}`);
};

// Las opciones de una pregunta, como etiquetas y no como botones: aquí no se contesta nada
const Opciones = ({ items }: { items: string[] }) => (
  <ul className="mt-3 flex flex-wrap gap-1.5">
    {items.map((x) => (
      <li key={x} className="rounded-md bg-bg-soft px-2.5 py-1 text-sm text-text">
        {x}
      </li>
    ))}
  </ul>
);

// Una pregunta de la segunda parte: el texto de la app, su ayuda y sus opciones
const Pregunta = ({ titulo, ayuda, opciones, children }: { titulo: string; ayuda?: string; opciones?: string[]; children?: ReactNode }) => (
  <div className="mt-4">
    <p className="font-medium text-text">{titulo}</p>
    {ayuda && <p className="mt-1 text-sm text-text-muted">{ayuda}</p>}
    {opciones && <Opciones items={opciones} />}
    {children}
  </div>
);

const Bloque = ({ n, titulo, sub, children }: { n: number; titulo: string; sub: string; children: ReactNode }) => (
  <div className="mt-8">
    <h3 className="flex items-center gap-3 font-display text-xl font-medium text-text">
      <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/20 font-sans text-sm font-semibold text-accent-light">
        {n}
      </span>
      {titulo}
    </h3>
    <p className="mt-1 text-sm text-text-muted">{sub}</p>
    {children}
  </div>
);

const Caso = ({ cuando, children }: { cuando: string; children: ReactNode }) => (
  <div className="mt-4 rounded-2xl border border-border bg-surface px-5 py-4">
    <p className="text-xs font-semibold uppercase tracking-wide text-accent-light">{cuando}</p>
    {children}
  </div>
);

export default function ConoceTusRaices() {
  const lang = getLang();
  const IMAGEN = imagen();
  // Antes del lanzamiento, la lista de espera; con la app abierta (content/raices.json → app.url), la app
  const conApp = Boolean(p.app.url);
  const cta = conApp ? p.cta_app : p.cta_espera;
  const refs = p.fuentes.map((text, i) => ({ id: String(i + 1), text }));
  const canceres = (Object.keys(CANCER_LABEL) as CancerType[]).map((c) => t(CANCER_LABEL[c]));
  const edades = AGES.map((a) => t(AGE_LABEL[a]));

  return (
    <article lang={lang} className="bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: p.titulo_seo,
          description: p.descripcion,
          inLanguage: lang,
          url: `${SITE_URL}${localePath(lang, RUTA)}`,
          image: IMAGEN.url,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          citation: p.fuentes.map((f) => f.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*/g, "")),
        }}
      />
      <header className="border-b border-border bg-bg-soft">
        <Container>
          <div className="mx-auto max-w-[44rem] pb-12 pt-28 sm:pb-16 sm:pt-36">
            <p className="font-logo text-sm font-semibold uppercase tracking-[0.14em] text-accent-light">{p.eyebrow}</p>
            <h1 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight text-text sm:text-[3.4rem]">{p.titulo}</h1>
            <p className="mt-5 text-balance text-lg leading-relaxed text-text-muted sm:text-xl">{p.entradilla}</p>
            <p className="mt-6 inline-block rounded-2xl border border-accent-light/30 bg-surface/60 px-4 py-1.5 text-sm font-medium text-text sm:rounded-full">{p.aviso}</p>
            <div>
              <a
                href="#las-preguntas"
                className="mt-7 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
              >
                {p.boton_preguntas}
              </a>
            </div>
          </div>
        </Container>
      </header>

      <Container>
        <div className="mx-auto max-w-[44rem] space-y-14 py-12 sm:space-y-16 sm:py-16">
          <section aria-labelledby="que-es">
            <H2 id="que-es">{p.que_es.titulo}</H2>
            <p className="mt-4 leading-relaxed text-text">
              {t("The questions a genetic counsellor asks at a first visit. Your answers show whether your family history is worth talking about with a professional.")}
            </p>
            <p className="mt-3 leading-relaxed text-text">
              {p.que_es.texto} {t("About 4–6 minutes")}.
            </p>
          </section>

          <section aria-labelledby="que-no-es">
            <H2 id="que-no-es">{p.que_no_es.titulo}</H2>
            <ul className="mt-5 space-y-3">
              {p.que_no_es.puntos.map((punto) => (
                <li key={punto} className="rounded-xl border border-border bg-surface px-4 py-3 leading-relaxed text-text-muted">
                  <Inline text={punto} />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              {t("Kuova helps you understand your health and does not replace your doctor. If something worries you, talk to a professional.")}
            </p>
          </section>

          <section aria-labelledby="preparar">
            <H2 id="preparar">{p.preparar.titulo}</H2>
            <p className="mt-4 leading-relaxed text-text">{p.preparar.intro.replace("{no_lo_se}", t("Not sure"))}</p>

            <h3 id="a-quien-preguntar" className="mt-8 scroll-mt-24 font-display text-xl font-medium text-text">
              {p.preparar.a_quien}
            </h3>
            <p className="mt-2 leading-relaxed text-text-muted">
              {t("When we ask about your family we mean blood relatives on both sides, up to first cousins, nieces and nephews.")}
            </p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {RELATION_GROUPS.map((g) => (
                <div key={g.title} className="rounded-xl border border-border bg-surface px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-accent-light">{t(g.title)}</dt>
                  <dd className="mt-1 text-sm text-text">
                    {/* Primos: «Prima» y «Primo», sin el lado (ya lo dice el grupo) */}
                    {g.ids.map((id) => t(RELATIONS[id].short)).join(", ")}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 font-display text-xl font-medium text-text">{p.preparar.que_apuntar}</h3>
            <p className="mt-2 leading-relaxed text-text-muted">{p.preparar.que_apuntar_texto}</p>
            <p className="mt-2 leading-relaxed text-text-muted">{t("A rough guess is fine. The age is what changes the risk most.")}</p>
            <p className="mt-5 rounded-xl bg-bg-soft px-4 py-3 text-sm leading-relaxed text-text">
              <Inline text={p.preparar.cdc} />
            </p>

            <h3 className="mt-8 font-display text-xl font-medium text-text">{p.preparar.quien_no}</h3>
            <p className="mt-2 leading-relaxed text-text-muted">{p.preparar.quien_no_texto}</p>
          </section>

          <section id="las-preguntas" aria-labelledby="las-preguntas-titulo" className="scroll-mt-24">
            <H2 id="las-preguntas-titulo">{p.preguntas.titulo}</H2>
            <p className="mt-4 leading-relaxed text-text">{p.preguntas.intro}</p>

            <Bloque n={1} titulo={t("Quick check")} sub={t("About 1 minute · 10 yes/no questions")}>
              <div className="mt-4 rounded-xl bg-bg-soft px-4 py-3 text-sm leading-relaxed">
                <p className="font-semibold text-text">{t("Who counts")}</p>
                <p className="mt-1 text-text">
                  {t("Blood relatives on both sides (your mother’s and your father’s): parents, brothers and sisters, children, grandparents, aunts and uncles, first cousins, nieces and nephews. Partners and in-laws do not count.")}
                </p>
                <p className="mt-1 text-text-muted">{t("If you answer yes, next we ask who it was and at what age.")}</p>
              </div>
              <div className="mt-4">
                <p className="text-sm text-text-muted">{p.preguntas.respuestas}</p>
                <Opciones items={YES_NO.map((o) => t(o.label))} />
              </div>
              <ol className="mt-5 space-y-4">
                {TRIAGE.map((q, i) => (
                  <li key={q.id} className="flex gap-3">
                    <span className="w-6 shrink-0 pt-px text-right font-semibold tabular-nums text-accent-light">{i + 1}.</span>
                    <div>
                      <p className="font-medium text-text">{t(q.title)}</p>
                      {q.hint && <p className="mt-1 text-sm leading-relaxed text-text-muted">{t(q.hint)}</p>}
                      {/* La única con otras respuestas: de qué lado de la familia */}
                      {q.id === "ashkenazi" && <Opciones items={ASHKENAZI.map((o) => t(o.label))} />}
                    </div>
                  </li>
                ))}
              </ol>
            </Bloque>

            <Bloque n={2} titulo={t("Your family")} sub={t("2–4 minutes · only if something comes up")}>
              <Caso cuando={cuando(["variant"])}>
                <Pregunta titulo={t("Which gene was it?")} ayuda={t("If you have the report, it is worth bringing to your appointment. Optional.")} opciones={GENES.map((g) => t(g.label))} />
              </Caso>
              <Caso cuando={cuando(FAMILY_CANCER)}>
                <Pregunta
                  titulo={t("Who had cancer?")}
                  ayuda={t("Tap everyone you know of. If there were two aunts, add two. Only blood relatives; great-grandparents and second cousins are not needed.")}
                />
                <p className="mt-3 text-sm text-text">
                  <Inline text={p.preguntas.familia_opciones} />
                </p>
                <Pregunta titulo={t("Which cancer did she have?")} ayuda={`${t("Pick one or more.")} ${p.preguntas.segun}`} opciones={canceres} />
                <Pregunta titulo={t("How old was she when it was diagnosed?")} ayuda={t("A rough guess is fine. The age is what changes the risk most.")} opciones={edades}>
                  <p className="mt-3 text-sm text-text-muted">
                    {p.preguntas.si_mama} {t("It was in both breasts (or in several places in one)")}
                  </p>
                </Pregunta>
              </Caso>
              <Caso cuando={cuando(["self_cancer"])}>
                <Pregunta titulo={t("Which cancer did you have?")} ayuda={`${t("Pick one or more.")} ${p.preguntas.segun}`} opciones={canceres} />
                <Pregunta titulo={t("How old were you when it was diagnosed?")} opciones={edades} />
              </Caso>
              <Caso cuando={cuando(["heart_early"])}>
                <Pregunta titulo={t("Who had heart disease young?")} ayuda={t("Optional, but it helps your doctor.")} opciones={FIRST_DEGREE.map((id) => t(RELATIONS[id].short))} />
              </Caso>
            </Bloque>

            <Bloque n={3} titulo={t("Your result")} sub={t("1 minute · what to tell your doctor")}>
              <p className="mt-4 leading-relaxed text-text">{p.preguntas.resultado}</p>
            </Bloque>
          </section>

          <section aria-labelledby="hacerlo" className="rounded-2xl bg-accent px-6 py-8 text-on-accent sm:px-8">
            <h2 id="hacerlo" className="font-display text-2xl leading-snug">
              {cta.titulo}
            </h2>
            <p className="mt-2 text-on-accent/80">{cta.texto}</p>
            <Link
              href={conApp ? p.app.url : localePath(lang, "/#lista-de-espera")}
              className="mt-5 inline-flex rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-accent transition-opacity hover:opacity-90"
            >
              {cta.boton}
            </Link>
          </section>

          <section aria-labelledby="base">
            <H2 id="base">{p.base.titulo}</H2>
            <p className="mt-4 leading-relaxed text-text">
              <Inline text={p.base.texto} />
            </p>
          </section>
        </div>
        <div className="mx-auto max-w-[44rem] pb-24 sm:pb-32">
          <Referencias refs={refs} />
        </div>
      </Container>
    </article>
  );
}
