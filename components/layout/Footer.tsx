import Link from "next/link";
import Container from "../ui/Container";
import Logo from "../ui/Logo";
import { getContent } from "@/lib/content";
import { getLang, localePath } from "@/lib/i18n";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN, NEWSLETTER } from "@/lib/launch";

// Estrategia 2027 (encargo web, W4-W7): las páginas nuevas, solo en español y con el interruptor encendido
const NUEVAS: Record<string, { label: string; href: string }[]> = {
  Producto: [
    { label: "Historial de salud", href: "/historial-de-salud" },
    { label: "Imágenes médicas", href: "/imagenes-medicas" },
    { label: "Para profesionales", href: "/profesionales" },
  ],
  Empresa: [{ label: "Quiénes somos", href: "/quienes-somos" }],
};
// En inglés (desde el 30/11 y el 01/12)
const NUEVAS_EN: Record<string, { label: string; href: string }[]> = {
  Product: [
    { label: "Health record", href: "/historial-de-salud" },
    { label: "Medical images", href: "/imagenes-medicas" },
    { label: "For professionals", href: "/profesionales" },
  ],
  Company: [{ label: "About us", href: "/quienes-somos" }],
};

export default function Footer() {
  const lang = getLang();
  const contenido = getContent(lang);
  const { marca, footer: textos } = contenido.siteCopy;
  // «Kuova nace en Madrid…»: desde el bloque M del 30/11 baja de la portada al pie (content/portada.json → quien)
  const quien = ESTRATEGIA_2027 && (lang === "es" || ESTRATEGIA_2027_EN) ? contenido.portada.quien : null;
  const footer =
    ESTRATEGIA_2027 && lang === "es"
      ? { ...textos, columnas: textos.columnas.map((c) => ({ ...c, enlaces: c.titulo === "Empresa" ? [...(NUEVAS[c.titulo] ?? []), ...c.enlaces] : [...c.enlaces, ...(NUEVAS[c.titulo] ?? [])] })) }
      : ESTRATEGIA_2027_EN
        ? { ...textos, columnas: textos.columnas.map((c) => ({ ...c, enlaces: c.titulo === "Company" ? [...(NUEVAS_EN[c.titulo] ?? []), ...c.enlaces] : [...c.enlaces, ...(NUEVAS_EN[c.titulo] ?? [])] })) }
        : textos;

  return (
    <footer className="border-t border-border bg-bg-soft">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="text-accent">
              <Logo variant="full" align="start" />
            </p>
            <p className="mt-3 max-w-sm text-sm text-text-muted">{marca.descripcion_corta}</p>
            {quien && (
              <p className="mt-3 max-w-sm text-sm text-text-muted">
                {quien.texto}{" "}
                <Link href={localePath(lang, "/quienes-somos")} className="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                  {quien.enlace}
                </Link>
              </p>
            )}
            <div className="mt-5 flex gap-4">
              {/* Las redes con "#" aún no tienen perfil y no se enseñan */}
              {footer.redes.filter((red) => red.href.startsWith("http")).map((red) => (
                <a
                  key={red.label}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted transition-colors hover:text-accent-light"
                >
                  {red.label}
                </a>
              ))}
            </div>
          </div>

          {footer.columnas.map((columna) => (
            <div key={columna.titulo}>
              <p className="text-sm font-semibold text-text">{columna.titulo}</p>
              <ul className="mt-4 space-y-3">
                {/* La página de la newsletter solo existe con la newsletter activa (lib/launch.ts) */}
                {columna.enlaces.filter((e) => NEWSLETTER || e.href !== "/newsletter").map((enlace) => (
                  <li key={enlace.href}>
                    <Link
                      href={localePath(lang, enlace.href)}
                      className="text-sm text-text-muted transition-colors hover:text-text"
                    >
                      {enlace.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {footer.texto_copyright}</p>
          <p>{footer.nota_legal}</p>
        </div>
      </Container>
    </footer>
  );
}
