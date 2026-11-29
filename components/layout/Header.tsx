"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import Logo from "@/components/ui/Logo";
import type { SiteCopy } from "@/lib/content";
import { localePath, stripLang, type Lang } from "@/lib/locale";

// Solo los textos que usa la cabecera. Es un componente de cliente: todo lo que reciba va dentro
// del HTML de cada página y los buscadores lo leen aunque no se vea, así que no se le pasa el
// site-copy.json entero (tiene textos de páginas retiradas). El recorte se hace en app/layout.tsx.
export type HeaderCopy = {
  marca: Pick<SiteCopy["marca"], "nombre">;
  nav: SiteCopy["nav"];
  ui: Pick<SiteCopy["ui"], "idioma_cambiar" | "idioma_cambiar_codigo" | "abrir_menu">;
};

// Cabecera flotante tipo "píldora": se lee igual sobre la foto del hero que sobre el crema.
export default function Header({ copy, lang }: { copy: HeaderCopy; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const { marca, nav, ui } = copy;
  const path = stripLang(usePathname() ?? "/");
  // La misma página en el otro idioma, enlazada directamente; si solo existe en español, la portada
  // en inglés. Recarga completa (no <Link>): el idioma lo decide la URL en el servidor.
  const enIngles = localePath("en", path);
  const langSwitch = lang === "en" ? path : enIngles === path ? "/en" : enIngles;
  const to = (href: string) => localePath(lang, href);
  // «Lista de espera» en la propia portada: se baja con desplazamiento suave. Con <Link>, Next salta de
  // golpe (quita el desplazamiento suave al navegar). Desde otras páginas, el enlace normal.
  const aLaLista = (e: MouseEvent) => {
    const destino = path === "/" ? document.getElementById("lista-de-espera") : null;
    if (!destino) return;
    e.preventDefault();
    destino.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", "#lista-de-espera");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-content rounded-full border border-border/70 bg-bg/85 shadow-sm shadow-black/5 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between pl-5 pr-2 sm:h-16 sm:pl-7 sm:pr-3">
          <Link href={to("/")} className="text-accent" aria-label={marca.nombre}>
            <Logo className="h-[17px] sm:h-[19px]" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {nav.enlaces.map((enlace) => (
              <Link
                key={enlace.href}
                href={to(enlace.href)}
                aria-current={path === enlace.href ? "page" : undefined}
                className="whitespace-nowrap text-sm font-medium text-text-muted transition-colors hover:text-text aria-[current=page]:text-text"
              >
                {enlace.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={langSwitch} hrefLang={ui.idioma_cambiar_codigo} className="px-2 text-sm font-medium text-text-muted transition-colors hover:text-text">
              {ui.idioma_cambiar}
            </a>
            <Link
              href={to("/#lista-de-espera")}
              onClick={aLaLista}
              className="whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
            >
              {nav.cta}
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text lg:hidden"
            aria-label={ui.abrir_menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6l-12 12" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-auto mt-2 flex max-w-content flex-col gap-1 rounded-3xl border border-border bg-bg/95 p-3 shadow-lg backdrop-blur-md lg:hidden">
          {nav.enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={to(enlace.href)}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-text hover:bg-surface"
            >
              {enlace.label}
            </Link>
          ))}
          <a href={langSwitch} hrefLang={ui.idioma_cambiar_codigo} className="rounded-2xl px-4 py-3 text-base font-medium text-text-muted hover:bg-surface">
            {ui.idioma_cambiar}
          </a>
          <Link
            href={to("/#lista-de-espera")}
            onClick={(e) => {
              setOpen(false);
              aLaLista(e);
            }}
            className="mt-1 rounded-full bg-accent px-5 py-3 text-center text-sm font-semibold text-on-accent"
          >
            {nav.cta}
          </Link>
        </nav>
      )}
    </header>
  );
}
