import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import ComingSoon from "@/components/prelaunch/ComingSoon";
import Portada from "@/components/inicio/Portada";
import Pasos from "@/components/inicio/Pasos";
import LaApp from "@/components/inicio/LaApp";
import EdadKuova from "@/components/inicio/EdadKuova";
import Portada2027 from "@/components/portada/Portada2027";
import { Intro, ListaEspera, Preguntas, Privacidad } from "@/components/inicio/Secciones";
import { getContent } from "@/lib/content";
import { getLang } from "@/lib/i18n";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN, PRELAUNCH } from "@/lib/launch";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const meta = pageMetadata("home", "/");
  if (!ESTRATEGIA_2027 || PRELAUNCH || (getLang() === "en" && !ESTRATEGIA_2027_EN)) return meta;
  // Portada nueva: su propio título y descripción (content/portada.json → seo)
  const { title, description } = getContent(getLang()).portada.seo;
  return { ...meta, title, description, openGraph: { ...meta.openGraph, title, description }, twitter: { ...meta.twitter, title, description } };
}

// Portada: mensaje principal, los siete pasos de "Cómo funciona" con sus escenas animadas,
// «La app, por dentro», Tu edad KUOVA, privacidad, preguntas y lista de espera.
// Textos en content/inicio.json (y content/en/inicio.json).
export default function Home() {
  if (PRELAUNCH) return <ComingSoon />;

  const lang = getLang();
  const { inicio, portada } = getContent(lang);

  // Estrategia 2027 (lib/launch.ts): la portada nueva; los siete pasos de abajo se quedan sin usar
  if (ESTRATEGIA_2027 && (lang === "es" || ESTRATEGIA_2027_EN))
    return (
      <>
        <JsonLd data={serviceJsonLd(lang)} />
        <JsonLd data={faqJsonLd(portada.preguntas.lista)} />
        <Portada2027 copy={portada} lang={lang} />
      </>
    );

  return (
    <>
      <JsonLd data={serviceJsonLd(lang)} />
      <JsonLd data={faqJsonLd(inicio.preguntas.lista)} />
      <Portada copy={inicio.hero} lang={lang} />
      <Intro copy={inicio.intro} />
      <Pasos copy={inicio} lang={lang} />
      <LaApp copy={inicio.app} lang={lang} />
      <EdadKuova copy={inicio.edad} lang={lang} />
      <Privacidad copy={inicio.datos} />
      <Preguntas copy={inicio.preguntas} />
      <ListaEspera copy={inicio.lista} lang={lang} />
    </>
  );
}
