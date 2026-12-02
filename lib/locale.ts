import { ESTRATEGIA_2027_EN } from "./launch";

// Utilidades de idioma sin dependencias de servidor (las usa también la cabecera, que es cliente).
export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];

// Páginas con versión en inglés (/en/...). El resto (guías, fichas, comparativas, newsletter…) solo
// existe en español: desde una página en inglés se enlaza su dirección en español, sin pasar por la
// redirección de /en/... (Google cuenta cada enlace que redirige como "Página con redirección").
// Desde el 30/11 también /profesionales y sus especialidades (solo con ESTRATEGIA_2027; apagado, no existen)
// Desde el 02/12 («traduce también») también /aprende, las guías, las fichas y las comparativas (content/en/...).
// Las guías van en la lista porque este archivo lo usa también el cliente, que no puede leer content/en/guias.
const GUIAS_EN = ["abrir-cd-resonancia", "alimentacion", "analisis-de-sangre", "ciclo-menstrual", "edad-biologica", "ejercicio", "heces-y-orina", "interpretar-analisis-de-sangre", "lipoproteinas", "longevidad", "salud-preventiva"];
const CON_INGLES = [
  "/",
  "/privacy",
  "/terms",
  ...(ESTRATEGIA_2027_EN
    ? ["/profesionales", "/historial-de-salud", "/imagenes-medicas", "/quienes-somos", "/conoce-tus-raices", "/aprende", "/biomarcadores", "/comparativas", ...GUIAS_EN.map((g) => `/${g}`)]
    : []),
];
const conIngles = (p: string) => CON_INGLES.includes(p) || (ESTRATEGIA_2027_EN && /^\/(profesionales|biomarcadores|comparativas)\/[^/]+$/.test(p));

// Ruta en el idioma indicado: el español va sin prefijo y el inglés con "/en".
// Las anclas y los enlaces externos se dejan tal cual.
export function localePath(lang: Lang, path: string): string {
  if (!path.startsWith("/")) return path;
  if (lang === "es" || !conIngles(path.split(/[?#]/)[0])) return path;
  return path === "/" ? "/en" : path.startsWith("/#") ? `/en${path.slice(1)}` : `/en${path}`;
}

// Quita el prefijo de idioma de una ruta del navegador ("/en/faq" -> "/faq").
export function stripLang(pathname: string): string {
  if (pathname === "/en") return "/";
  return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}
