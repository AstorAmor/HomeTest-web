"use client";

import { useEffect, useState } from "react";

// Probador de tipografías para los titulares (Astor, 29/11: «igual cambiarla»). No cambia nada por
// defecto: los titulares siguen en Playfair Display. Solo si se abre la web con «?fuentes» en la
// dirección aparece abajo un selector para ver toda la web con otra letra en los titulares y comparar;
// lo elegido se recuerda mientras dure la pestaña. Las letras candidatas se piden a Google Fonts en ese
// momento, y solo entonces: quien no abre el probador no carga nada.
// Cuando Astor elija, se cambia la de app/layout.tsx (next/font) y se borra este fichero.
const CLAVE = "kuova-fuente-prueba";
// Con serifa (como la actual) y, al final, dos sin serifa por si se quiere un aire más técnico
const FAMILIAS = [
  ["Fraunces", "Fraunces:opsz,wght@9..144,400..600", "serif"],
  ["Newsreader", "Newsreader:opsz,wght@6..72,400..600", "serif"],
  ["Cormorant", "Cormorant+Garamond:wght@400;500;600", "serif", "Cormorant Garamond"],
  ["Instrument Serif", "Instrument+Serif", "serif"],
  ["Libre Caslon", "Libre+Caslon+Display", "serif", "Libre Caslon Display"],
  ["Bodoni Moda", "Bodoni+Moda:opsz,wght@6..96,400..600", "serif"],
  ["Gloock", "Gloock", "serif"],
  ["Young Serif", "Young+Serif", "serif"],
  ["DM Serif", "DM+Serif+Display", "serif", "DM Serif Display"],
  ["EB Garamond", "EB+Garamond:wght@400;500;600", "serif"],
  ["Spectral", "Spectral:wght@400;500;600", "serif"],
  ["Bricolage", "Bricolage+Grotesque:opsz,wght@12..96,400..600", "sans-serif", "Bricolage Grotesque"],
  ["Schibsted", "Schibsted+Grotesk:wght@400..600", "sans-serif", "Schibsted Grotesk"],
] as const;
const HOJA = `https://fonts.googleapis.com/css2?${FAMILIAS.map((f) => `family=${f[1]}`).join("&")}&display=swap`;
const OPCIONES = [
  { nombre: "Playfair (actual)", familia: "" },
  ...FAMILIAS.map((f) => ({ nombre: f[0] as string, familia: `'${f[3] ?? f[0]}', ${f[2] === "serif" ? "Georgia, serif" : "system-ui, sans-serif"}` })),
];

// Con el almacenamiento bloqueado (modo privado estricto) no debe fallar la página
function leer() {
  try {
    return sessionStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

export default function ProbadorFuentes() {
  const [visible, setVisible] = useState(false);
  const [elegida, setElegida] = useState("");

  useEffect(() => {
    const pedida = new URLSearchParams(window.location.search).has("fuentes");
    const guardada = leer();
    if (!pedida && guardada === null) return;
    const hoja = document.createElement("link");
    hoja.rel = "stylesheet";
    hoja.href = HOJA;
    document.head.appendChild(hoja);
    setVisible(true);
    setElegida(guardada ?? "");
  }, []);

  useEffect(() => {
    if (!visible) return;
    const familia = OPCIONES.find((o) => o.nombre === elegida)?.familia;
    if (familia) document.documentElement.style.setProperty("--font-display", familia);
    else document.documentElement.style.removeProperty("--font-display");
    try {
      sessionStorage.setItem(CLAVE, elegida);
    } catch {
      // Almacenamiento bloqueado: la elección vale solo para esta página
    }
  }, [visible, elegida]);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-2 bottom-2 z-[60] flex justify-center">
      <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-bg/95 p-1.5 shadow-lg backdrop-blur">
        {OPCIONES.map((o) => {
          const activa = (o.familia === "" && elegida === "") || o.nombre === elegida;
          return (
            <button
              key={o.nombre}
              type="button"
              onClick={() => setElegida(o.familia ? o.nombre : "")}
              style={o.familia ? { fontFamily: o.familia } : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm ${o.familia ? "" : "font-display"} ${activa ? "bg-accent text-on-accent" : "text-text hover:bg-bg-soft"}`}
            >
              {o.nombre}
            </button>
          );
        })}
      </div>
    </div>
  );
}
