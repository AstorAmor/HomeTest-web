import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header, { type HeaderCopy } from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Medicion from "@/components/inicio/Medicion";
import PrelaunchBar from "@/components/prelaunch/PrelaunchBar";
import { getContent } from "@/lib/content";
import { getLang } from "@/lib/i18n";
import ProbadorFuentes from "@/components/estrategia/ProbadorFuentes";
import { ESTRATEGIA_2027, ESTRATEGIA_2027_EN, PRELAUNCH } from "@/lib/launch";
import { SITE_URL, organizationJsonLd, pageMetadata } from "@/lib/seo";

// Tipografías de la marca Kuova Health: Inter (texto), Playfair Display (titulares y claim)
// y Montserrat ("HEALTH" bajo el logotipo y textos de marca en mayúsculas).
const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const fontLogo = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-logo",
  display: "swap",
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata("home", "/"),
    // Verificación de Bing Webmaster Tools (Google se verificó por DNS, registro TXT en Microsoft 365).
    verification: { other: { "msvalidate.01": "02B68E80B1B05612CD7F8B0B061C1074" } },
  };
}

export const viewport: Viewport = { themeColor: PRELAUNCH ? "#0e2a24" : "#faf8f3" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = getLang();
  const { marca, nav, ui } = getContent(lang).siteCopy;
  // La cabecera es de cliente: recibe solo sus textos (ver HeaderCopy en components/layout/Header.tsx)
  const headerCopy: HeaderCopy = {
    marca: { nombre: marca.nombre },
    // Estrategia 2027 (encargo web, W6): «Profesionales» ocupa el sitio de «Privacidad», que sigue en la portada y el pie
    nav:
      ESTRATEGIA_2027 && (lang === "es" || ESTRATEGIA_2027_EN)
        ? { ...nav, enlaces: nav.enlaces.map((e) => (e.href === "/#privacidad" ? { label: lang === "en" ? "Professionals" : "Profesionales", href: "/profesionales" } : e)) }
        : nav,
    ui: { idioma_cambiar: ui.idioma_cambiar, idioma_cambiar_codigo: ui.idioma_cambiar_codigo, abrir_menu: ui.abrir_menu },
  };
  return (
    <html lang={lang} className={`${fontSans.variable} ${fontDisplay.variable} ${fontLogo.variable}`}>
      <body className="min-h-screen bg-bg font-sans text-text antialiased">
        {/* Sin JavaScript no hay quien encienda la aparición de las secciones (Reveal): se ven desde el principio */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={organizationJsonLd(lang)} />
        {PRELAUNCH ? (
          // Pre-lanzamiento (lib/launch.ts): la portada ocupa toda la pantalla; las páginas legales
          // llevan solo el logo para volver a ella.
          <>
            <PrelaunchBar />
            <main>{children}</main>
          </>
        ) : (
          <>
            <Header copy={headerCopy} lang={lang} />
            <main>{children}</main>
            <Footer />
          </>
        )}
        {/* Visitas de la web (Vercel Web Analytics): sin cookies ni datos personales, así que no hace
            falta banner de consentimiento. Se ven en vercel.com → hometest-web → Analytics. */}
        <Analytics />
        {/* Nuestra propia medición, también sin cookies: canal de cada visita, secciones, clics y
            altas (lib/medicion.ts). Se consulta en Supabase (vistas web_*). */}
        <Medicion lang={lang} />
        {/* Probador de tipografías de los titulares: solo con la web nueva y «?fuentes» en la dirección */}
        {ESTRATEGIA_2027 && !PRELAUNCH && <ProbadorFuentes />}
      </body>
    </html>
  );
}
