// Pre-lanzamiento: mientras sea true, la web pública es solo la portada "Know more. Live better."
// con la lista de espera (components/prelaunch/); solo quedan visibles /privacy y /terms.
// Está activo salvo que la variable NEXT_PUBLIC_PRELAUNCH valga "false": así kuovahealth.com sigue
// con la portada y una vista previa privada (o el servidor local) puede enseñar la web completa.
// Para volver a la web completa en kuovahealth.com: poner esa variable a "false" en Vercel
// (Production) y volver a publicar.
export const PRELAUNCH = process.env.NEXT_PUBLIC_PRELAUNCH !== "false";

// Páginas de la web antigua, borradas del repositorio el 27/11/2026 (encargo web, W12): sus enlaces
// viejos llevan a su sección de la portada (middleware.ts). No salen en el sitemap.
export const RETIRADAS: Record<string, string> = {
  "/como-funciona": "como-funciona",
  "/catalogo": "como-funciona",
  "/faq": "preguntas",
  "/contacto": "preguntas",
};

// Sección "Conocimiento" (/conocimiento, textos en content/conocimiento/). Mientras se escribe solo
// se ve en el servidor local (npm run dev); en kuovahealth.com aparece cuando la variable
// NEXT_PUBLIC_KNOWLEDGE vale "true" en Vercel (Production) y se vuelve a publicar.
export const KNOWLEDGE = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_KNOWLEDGE === "true";

// Newsletter (Kuova Letter): formulario de alta en los artículos, casilla en la lista de espera,
// página de confirmación y su sección del panel. Mientras se prepara solo se ve en el servidor local;
// en kuovahealth.com aparece cuando NEXT_PUBLIC_NEWSLETTER vale "true" en Vercel (Production), con la
// migración …_newsletter.sql aplicada, Brevo configurado y los textos revisados por el abogado.
export const NEWSLETTER = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_NEWSLETTER === "true";

// Estrategia 2027 (revisión integral del 27/11/2026): portada nueva (historial de salud, recorrido
// Mide · Registra · Entiende · Actúa, profesionales) y las páginas /historial-de-salud,
// /imagenes-medicas, /profesionales (y sus cuatro subpáginas) y /quienes-somos. Apagada en
// kuovahealth.com hasta que Astor apruebe los textos: se enciende con NEXT_PUBLIC_ESTRATEGIA_2027="true"
// en Vercel (Production) y volviendo a publicar. En el servidor local (npm run dev) está encendida;
// para ver la web como en producción, NEXT_PUBLIC_ESTRATEGIA_2027="false". Ver content/README.md.
export const ESTRATEGIA_2027 =
  process.env.NEXT_PUBLIC_ESTRATEGIA_2027 === "true" ||
  (process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_ESTRATEGIA_2027 !== "false");

// El inglés de la estrategia 2027 (la portada nueva en /en y las páginas nuevas en /en/...), aparte desde el
// 01/12: Astor publica primero en español. Apagado, /en sigue con la portada de antes y las páginas nuevas
// solo existen en español. Encendido en la vista previa de la rama (next.config.mjs) y en local.
export const ESTRATEGIA_2027_EN =
  ESTRATEGIA_2027 &&
  (process.env.NEXT_PUBLIC_ESTRATEGIA_2027_EN === "true" ||
    (process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_ESTRATEGIA_2027_EN !== "false"));

// Bloque «¿Cuál es tu motivo?» de la portada (encargo web, bloque M6 del 30/11/2026): cinco motivos en
// primera persona entre «Hoy / Con Kuova» y los pasos. Apagado en kuovahealth.com hasta que Astor apruebe
// los textos (content/portada.json → motivos): se enciende con NEXT_PUBLIC_PORTADA_MOTIVOS="true" en Vercel
// (Production) y volviendo a publicar. Encendido en local y en la vista previa de la rama (next.config.mjs).
export const PORTADA_MOTIVOS =
  process.env.NEXT_PUBLIC_PORTADA_MOTIVOS === "true" ||
  (process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_PORTADA_MOTIVOS !== "false");
