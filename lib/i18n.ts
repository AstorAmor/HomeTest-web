import { headers } from "next/headers";
import { PRELAUNCH } from "./launch";
import type { Lang } from "./locale";

export { LANGS, localePath, stripLang, type Lang } from "./locale";
// Cabecera que pone middleware.ts: "/en/..." es inglés; el resto, español.
export const LANG_HEADER = "x-lang";

// Idioma de la página que se está pintando (lo decide la URL, ver middleware.ts). Solo servidor.
// En pre-lanzamiento (lib/launch.ts) toda la web va en inglés primero, como la portada.
// Idioma de una página de textos (guías, fichas, comparativas, /aprende). En pre-lanzamiento getLang()
// siempre dice «en», pero los textos se sirven en español
export const idiomaTextos = (): Lang => (PRELAUNCH ? "es" : getLang());

export function getLang(): Lang {
  if (PRELAUNCH) return "en";
  return headers().get(LANG_HEADER) === "en" ? "en" : "es";
}
