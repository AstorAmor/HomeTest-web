import historial from "@/content/historial.json";
import imagenes from "@/content/imagenes.json";
import newsletter from "@/content/newsletter.json";
import profesionales from "@/content/profesionales.json";
import { profesionalesDe, UI_PRO } from "./profesionales";
import { paginas2027, UI_2027 } from "./paginas2027";
import quienes from "@/content/quienes-somos.json";
import { familiaEn, getArticle } from "./knowledge";
import { ESTRATEGIA_2027 } from "./launch";
import { SITE_URL } from "./seo";

// Imagen propia al compartir cada página (encargo web 27/11, W10): título y categoría sobre fondo crema,
// con la K. La dibuja app/og/[...ruta]/route.tsx a partir de la dirección de la página, nunca de un
// texto que venga en la petición (así nadie puede fabricar una tarjeta de Kuova con otro texto).
// Con ESTRATEGIA_2027 apagado, las páginas siguen con la imagen general (/images/kuova-og.jpg).

export type DatosOg = { titulo: string; categoria: string };

const FIJAS: Record<string, DatosOg> = {
  "historial-de-salud": { titulo: historial.titulo, categoria: "Historial de salud" },
  "imagenes-medicas": { titulo: imagenes.titulo, categoria: "Imágenes médicas" },
  profesionales: { titulo: profesionales.titulo, categoria: "Para profesionales" },
  "quienes-somos": { titulo: quienes.titulo, categoria: "Kuova Health" },
  newsletter: { titulo: newsletter.pagina.titulo_seo.split(":")[0], categoria: "Newsletter" },
};

// La dirección de la página (sin la barra inicial), partida en trozos: ["longevidad"], ["biomarcadores", "ferritina"]...
export function datosOg(ruta: string[]): DatosOg | null {
  // En inglés: /en/profesionales y sus especialidades (30/11), historial, imágenes y quiénes somos (01/12)
  if (ruta[0] === "en") {
    const [, a, b, ...resto] = ruta;
    const p = paginas2027("en");
    if (!b && !resto.length) {
      if (a === "historial-de-salud") return { titulo: p.historial.titulo, categoria: UI_2027.en.historial };
      if (a === "imagenes-medicas") return { titulo: p.imagenes.titulo, categoria: UI_2027.en.imagenes };
      if (a === "quienes-somos") return { titulo: p.quienes.titulo, categoria: "Kuova Health" };
      // Guías en inglés (02/12)
      const g = a ? getArticle(a, "guias", "en") : undefined;
      if (g) return { titulo: g.titulo, categoria: "Guide" };
    }
    if ((a === "biomarcadores" || a === "comparativas") && b && !resto.length) {
      const x = getArticle(b, a, "en");
      if (!x) return null;
      const titulo = ((a === "biomarcadores" && x.meta.titulo_seo) || x.titulo).replace(/ · Kuova Health$/, "");
      return { titulo, categoria: a === "biomarcadores" ? `Biomarkers${x.categoria ? ` · ${familiaEn(x.categoria, "en")}` : ""}` : "Comparison" };
    }
    if (a !== "profesionales" || resto.length) return null;
    const en = profesionalesDe("en");
    if (!b) return { titulo: en.titulo, categoria: "For professionals" };
    const r = en.roles.find((x) => x.id === b);
    return r ? { titulo: en.paginas[r.id as keyof typeof en.paginas].titulo, categoria: UI_PRO.en.kuova_para(r.corto) } : null;
  }
  const [a, b, ...resto] = ruta;
  if (resto.length) return null;
  if (!b) {
    if (FIJAS[a]) return FIJAS[a];
    const g = getArticle(a, "guias");
    return g ? { titulo: g.titulo, categoria: "Guía" } : null;
  }
  if (a === "biomarcadores" || a === "comparativas") {
    const x = getArticle(b, a);
    return x ? { titulo: ((a === "biomarcadores" && x.meta.titulo_seo) || x.titulo).replace(/ · Kuova Health$/, ""), categoria: a === "biomarcadores" ? `Biomarcadores${x.categoria ? ` · ${x.categoria}` : ""}` : "Comparativa" } : null;
  }
  if (a === "profesionales") {
    const r = profesionales.roles.find((x) => x.id === b);
    return r ? { titulo: profesionales.paginas[r.id as keyof typeof profesionales.paginas].titulo, categoria: `Kuova para ${r.corto.toLowerCase()}` } : null;
  }
  return null;
}

// La imagen para los metadatos de una página («/longevidad» → …/og/longevidad), o null con el interruptor apagado
export function imagenOg(path: string): { url: string; width: number; height: number; alt: string } | null {
  if (!ESTRATEGIA_2027) return null;
  const d = datosOg(path.replace(/^\//, "").split("/"));
  return d ? { url: `${SITE_URL}/og${path}`, width: 1200, height: 630, alt: `${d.titulo} · Kuova Health` } : null;
}
