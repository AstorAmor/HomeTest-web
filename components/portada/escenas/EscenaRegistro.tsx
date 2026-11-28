"use client";

import { escalon, useFases } from "@/components/inicio/escenas/animacion";
import { BarraCiclo, COLOR_FASE, Cara, ReglaMini } from "@/components/inicio/escenas/EscenaDiario";

export interface DatosRegistro {
  titulo: string;
  hora: string;
  energia: string;
  animo: string;
  digestion: string;
  digestion_valor: string;
  ciclo_fase: string;
  ciclo_valor: string;
  historial: string;
  analitica: string;
  analitica_detalle: string;
  en_rango: number;
  fuera: number;
  en_rango_texto: string;
  fuera_texto: string;
  resonancia: string;
  resonancia_detalle: string;
  resonancia_imagen: string;
  informe: string;
  informe_detalle: string;
}

// Paso «Registra» de la portada 2027: el check-in del día (energía, ánimo, digestión y ciclo) y, al lado,
// el historial: la analítica con sus valores en rango y fuera, la resonancia con su miniatura y el
// informe en PDF. Datos de ejemplo (content/portada.json → recorrido.pasos[1].escena).
const FASES_ESCENA = [700, 800, 700, 700, 900, 700, 700, 700, 3600] as const;

export default function EscenaRegistro({ datos, activa }: { datos: DatosRegistro; activa: boolean }) {
  const { fase } = useFases(activa, FASES_ESCENA);
  const fila = "flex items-center justify-between gap-[0.8em] py-[0.42em]";
  const nombre = "text-[0.8em] text-text-muted";
  const total = datos.en_rango + datos.fuera;

  return (
    <div className="flex w-[82%] flex-col gap-[0.6em] sm:w-[62%]">
      <div className="vidrio entra w-[78%] p-[1em]" data-on={fase >= 1}>
        <div className="flex items-baseline justify-between">
          <p className="text-[1.05em] font-medium">{datos.titulo}</p>
          <p className="text-[0.7em] tabular-nums text-text-muted">{datos.hora}</p>
        </div>
        <div className="mt-[0.3em] divide-y divide-text/10">
          <div className={fila}>
            <span className={nombre}>{datos.energia}</span>
            <ReglaMini valor={4} on={fase >= 2} />
          </div>
          <div className={fila}>
            <span className={nombre}>{datos.animo}</span>
            <Cara on={fase >= 3} />
          </div>
          <div className={fila}>
            <span className={nombre}>{datos.digestion}</span>
            <span className="opcion opcion-mini" data-elegida={fase >= 4}>
              {datos.digestion_valor}
            </span>
          </div>
          <div className="entra pt-[0.45em]" data-on={fase >= 4}>
            <div className="flex items-baseline justify-between gap-[0.6em]">
              <span className="text-[0.8em] font-medium" style={{ color: COLOR_FASE.folicular }}>{datos.ciclo_fase}</span>
              <span className="text-[0.68em] tabular-nums text-text-muted">{datos.ciclo_valor}</span>
            </div>
            <BarraCiclo dia={12} duracion={28} on={fase >= 4} />
          </div>
        </div>
      </div>

      <div className="vidrio entra ml-[14%] p-[1em]" data-on={fase >= 5}>
        <p className="etiqueta-escena">{datos.historial}</p>
        <ul className="mt-[0.5em] space-y-[0.6em]">
          <li className="entra" data-on={fase >= 6}>
            <div className="flex items-baseline justify-between gap-[0.6em]">
              <span className="text-[0.88em] font-medium">{datos.analitica}</span>
              <span className="text-[0.68em] text-text-muted">{datos.analitica_detalle}</span>
            </div>
            {/* Un trazo por valor: en jade los que están en rango, en oro los de fuera */}
            <div className="mt-[0.4em] flex gap-[0.14em]">
              {Array.from({ length: total }, (_, i) => (
                <span
                  key={i}
                  className="h-[0.75em] flex-1 rounded-[0.1em] transition-opacity duration-300"
                  style={{
                    backgroundColor: i < datos.en_rango ? "rgb(131 214 180 / 0.7)" : "#D8B978",
                    opacity: fase >= 6 ? 1 : 0.15,
                    transitionDelay: fase >= 6 ? `${i * 25}ms` : "650ms",
                  }}
                />
              ))}
            </div>
            <div className="mt-[0.35em] flex justify-between text-[0.66em] text-text-muted">
              <span>
                <b className="font-semibold text-accent">{datos.en_rango}</b> {datos.en_rango_texto}
              </span>
              <span>
                <b className="font-semibold text-gold">{datos.fuera}</b> {datos.fuera_texto}
              </span>
            </div>
          </li>
          <li className="entra flex items-center gap-[0.7em]" data-on={fase >= 7} style={escalon(fase >= 7, 0)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={datos.resonancia_imagen} alt="" className="h-[2.6em] w-[2.6em] shrink-0 rounded-[0.45em] object-cover object-[30%_50%] ring-1 ring-text/15" />
            <span className="flex-1">
              <span className="block text-[0.88em] font-medium">{datos.resonancia}</span>
              <span className="block text-[0.68em] text-text-muted">{datos.resonancia_detalle}</span>
            </span>
          </li>
          <li className="entra flex items-center gap-[0.7em]" data-on={fase >= 8}>
            <span className="relative flex h-[2.6em] w-[2.6em] shrink-0 items-center justify-center rounded-[0.45em] bg-text/[0.06] ring-1 ring-text/15">
              <svg viewBox="0 0 24 24" className="h-[1.3em] w-[1.3em] text-text-muted" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                <path d="M7 3h7l4 4v14H7z" />
                <path d="M14 3v4h4M9.5 12h6M9.5 15h6M9.5 18h4" />
              </svg>
              <span className="absolute -bottom-[0.35em] -right-[0.35em] rounded-[0.25em] bg-gold px-[0.3em] text-[0.5em] font-bold leading-[1.5] text-ink">PDF</span>
            </span>
            <span className="flex-1">
              <span className="block text-[0.88em] font-medium">{datos.informe}</span>
              <span className="block text-[0.68em] text-text-muted">{datos.informe_detalle}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
