import { ESTRATEGIA_2027 } from "./launch";
import { SITE_URL } from "./seo";

// Firma de guías y fichas (encargo web 27/11, W7). El autor es siempre la organización, nunca el
// fundador. El revisor médico solo cuando Astor lo confirme: [PENDIENTE: revisor].
// Rellénalo así (y la ficha y la guía lo enseñan y lo ponen en su JSON-LD como `reviewedBy`):
//   { nombre: "Nombre Apellido", cargo: "Médica especialista en …", url: "https://…/colegiado" }
export const REVISOR: { nombre: string; cargo: string; url?: string } | null = null;

// `reviewedBy` para el JSON-LD de guías y fichas; vacío mientras no haya revisor confirmado
export function revisadoPor() {
  if (!ESTRATEGIA_2027 || !REVISOR) return {};
  return {
    reviewedBy: {
      "@type": "Person",
      name: REVISOR.nombre,
      jobTitle: REVISOR.cargo,
      ...(REVISOR.url ? { url: REVISOR.url } : {}),
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
  };
}
