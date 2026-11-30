"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { Escena } from "@/lib/content";
import { LADO, useEnPantalla, useMenosMovimiento } from "./escenas/animacion";
import EscenaContexto, { type DatosContexto } from "./escenas/EscenaContexto";
import EscenaWearables, { type DatosWearables } from "./escenas/EscenaWearables";
import EscenaDiario, { type DatosDiario } from "./escenas/EscenaDiario";
import EscenaAnalitica, { type DatosAnalitica } from "./escenas/EscenaAnalitica";
import EscenaEntiende, { type DatosEntiende } from "./escenas/EscenaEntiende";
import EscenaPlan, { type DatosPlan } from "./escenas/EscenaPlan";
import EscenaTendencia, { type DatosTendencia } from "./escenas/EscenaTendencia";
import EscenaMide, { type DatosMide } from "../portada/escenas/EscenaMide";
import EscenaRegistro, { type DatosRegistro } from "../portada/escenas/EscenaRegistro";
import EscenaValores, { type DatosValores } from "../portada/escenas/EscenaValores";
import EscenaConjunto, { type DatosConjunto } from "../portada/escenas/EscenaConjunto";
import EscenaPlanPro, { type DatosPlanPro } from "../portada/escenas/EscenaPlanPro";

// Imagen de cada paso de "Cómo funciona": foto (con un zoom muy lento) o vídeo en bucle, y encima
// una escena animada de cristal que se reproduce mientras está a la vista. Las escenas no son
// capturas de la app: son ilustraciones con datos de ejemplo (content/inicio.json → "escena").
export default function Escenario({
  imagen,
  alt,
  video,
  encuadre,
  escena,
  movilDebajo = false,
}: {
  imagen: string;
  alt: string;
  video: string | null;
  encuadre: string;
  escena: Escena | EscenaLibre;
  // Portada 2027: en el móvil, las tarjetas van debajo de la foto (montando solo un poco sobre su borde),
  // porque son varias y dentro de la foto tapaban las caras.
  movilDebajo?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref);
  const tapada = useTapada(ref, visible);
  const activa = visible && !tapada;

  // En el móvil la tarjeta cuelga por debajo de la foto (hueco de pb-[30%]) para no tapar caras;
  // en pantallas más anchas va dentro de la foto, al lado contrario de la persona ("lado").
  return (
    <div ref={ref} className={`escena relative ${movilDebajo ? "" : "pb-[30%]"} sm:pb-0`}>
      <div className={`relative ${movilDebajo ? "aspect-[5/4]" : "aspect-[4/5]"} overflow-hidden rounded-[1.75rem] bg-bg-soft shadow-[0_30px_60px_-30px_rgb(14_42_36/0.35)] sm:aspect-[6/5]`}>
        <Image
          src={imagen}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className={`object-cover ${video ? "" : "deriva"}`}
          style={{ objectPosition: encuadre }}
        />
        {video && <VideoBucle src={video} poster={imagen} encuadre={encuadre} activa={activa} />}
        {/* Velo muy suave para que el cristal destaque sobre fotos claras */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
      </div>
      <div
        aria-hidden
        className={`escena-ui flex justify-center px-[5%] sm:absolute sm:inset-0 sm:mt-0 sm:items-center sm:p-[5%] ${movilDebajo ? "relative -mt-[14%]" : "absolute inset-x-0 bottom-0"} ${LADO[escena.lado] ?? "sm:justify-center"}`}
      >
        <EscenaSegunTipo escena={escena} activa={activa} />
      </div>
    </div>
  );
}

// Portada 2027 (Astor, 30/11, a la manera de Lucis): la foto va de fondo en toda la tarjeta del paso, así
// que aquí solo se pinta la escena de cristal, sin foto propia. Misma pausa fuera de la vista o tapada.
export function EscenaSola({ escena, className = "" }: { escena: Escena | EscenaLibre; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(ref);
  const tapada = useTapada(ref, visible);
  return (
    <div ref={ref} className={`escena ${className}`}>
      <div aria-hidden className="escena-ui flex justify-center">
        <EscenaSegunTipo escena={escena} activa={visible && !tapada} />
      </div>
    </div>
  );
}

// En la portada 2027 los pasos se apilan (.paso-apilado): una tarjeta tapada por la siguiente sigue «a la
// vista» para el navegador, así que aquí se mira si la siguiente ya la cubre más de la mitad, para parar
// su escena. Solo escucha el desplazamiento mientras la escena está en pantalla.
function useTapada(ref: RefObject<HTMLElement>, visible: boolean) {
  const [tapada, setTapada] = useState(false);
  useEffect(() => {
    const paso = ref.current?.closest(".paso-apilado");
    const siguiente = paso?.nextElementSibling;
    if (!visible || !paso || !siguiente) {
      setTapada(false);
      return;
    }
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      const a = paso.getBoundingClientRect();
      setTapada(siguiente.getBoundingClientRect().top < a.top + a.height / 2);
    };
    const alMover = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", alMover, { passive: true });
    return () => {
      window.removeEventListener("scroll", alMover);
      if (pendiente) cancelAnimationFrame(pendiente);
    };
  }, [ref, visible]);
  return tapada;
}

// Las escenas de la portada 2027 (components/portada/escenas) traen sus propios datos
type EscenaLibre = { tipo: string; lado: string };

function EscenaSegunTipo({ escena, activa }: { escena: Escena | EscenaLibre; activa: boolean }) {
  const datos = escena as unknown;
  switch (escena.tipo) {
    case "contexto":
      return <EscenaContexto datos={datos as DatosContexto} activa={activa} />;
    case "wearables":
      return <EscenaWearables datos={datos as DatosWearables} activa={activa} />;
    case "diario":
      return <EscenaDiario datos={datos as DatosDiario} activa={activa} />;
    case "analitica":
      return <EscenaAnalitica datos={datos as DatosAnalitica} activa={activa} />;
    case "entiende":
      return <EscenaEntiende datos={datos as DatosEntiende} activa={activa} />;
    case "plan":
      return <EscenaPlan datos={datos as DatosPlan} activa={activa} />;
    case "tendencia":
      return <EscenaTendencia datos={datos as DatosTendencia} activa={activa} />;
    case "mide":
      return <EscenaMide datos={datos as DatosMide} activa={activa} />;
    case "registro":
      return <EscenaRegistro datos={datos as DatosRegistro} activa={activa} />;
    case "valores":
      return <EscenaValores datos={datos as DatosValores} activa={activa} />;
    case "conjunto":
      return <EscenaConjunto datos={datos as DatosConjunto} activa={activa} />;
    case "plan-pro":
      return <EscenaPlanPro datos={datos as DatosPlanPro} activa={activa} />;
    default:
      return null;
  }
}

// Vídeo mudo en bucle que solo se reproduce a la vista (y nunca con "reducir movimiento": entonces
// se queda la foto, que es su primer fotograma).
export function VideoBucle({
  src,
  poster,
  encuadre,
  activa,
  className = "",
}: {
  src: string;
  poster: string;
  encuadre?: string;
  activa: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const menos = useMenosMovimiento();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (activa && !menos) v.play().catch(() => {});
    else v.pause();
  }, [activa, menos]);

  if (menos) return null;
  return (
    <video
      ref={ref}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      style={encuadre ? { objectPosition: encuadre } : undefined}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}
