import historialEs from "@/content/historial.json";
import historialEn from "@/content/en/historial.json";
import imagenesEs from "@/content/imagenes.json";
import imagenesEn from "@/content/en/imagenes.json";
import quienesEs from "@/content/quienes-somos.json";
import quienesEn from "@/content/en/quienes-somos.json";
import type { Lang } from "./locale";

// Textos de /historial-de-salud, /imagenes-medicas y /quienes-somos en los dos idiomas (desde el 01/12;
// antes, solo español). Cada archivo en inglés tiene la forma del español: si no encaja, fallan los tipos.
const ES = { historial: historialEs, imagenes: imagenesEs, quienes: quienesEs };
const EN: typeof ES = { historial: historialEn, imagenes: imagenesEn, quienes: quienesEn };

export function paginas2027(lang: Lang) {
  return lang === "en" ? EN : ES;
}

// Lo que estaba escrito en las páginas y no en el JSON
export const UI_2027 = {
  es: { historial: "Historial de salud", imagenes: "Imágenes médicas", quienes: "Quiénes somos", revision: "Revisión médica" },
  en: { historial: "Health record", imagenes: "Medical images", quienes: "About us", revision: "Medical review" },
} as const;
