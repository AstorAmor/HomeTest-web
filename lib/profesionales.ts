import es from "@/content/profesionales.json";
import en from "@/content/en/profesionales.json";
import type { Lang } from "./locale";

// Textos de /profesionales y sus cuatro páginas, en los dos idiomas (desde el 30/11; antes, solo español).
// content/en/profesionales.json tiene la misma forma que el español: si no encaja, falla el tipo de abajo.
export type Profesionales = typeof es;
const EN: Profesionales = en;

export function profesionalesDe(lang: Lang): Profesionales {
  return lang === "en" ? EN : es;
}

// Lo que estaba escrito en las páginas y no en el JSON
export const UI_PRO = {
  es: {
    profesionales: "Profesionales",
    mas_sobre: (x: string) => `Más sobre ${x.toLowerCase()}`,
    kuova_para: (x: string) => `Kuova para ${x.toLowerCase()}`,
    preguntas: "Preguntas",
    tambien_para: "Kuova también para",
    todos: "Todos los profesionales",
  },
  en: {
    profesionales: "Professionals",
    mas_sobre: (x: string) => `More on ${x.toLowerCase()}`,
    kuova_para: (x: string) => `Kuova for ${x.toLowerCase()}`,
    preguntas: "Questions",
    tambien_para: "Kuova is also for",
    todos: "All professionals",
  },
} as const;
