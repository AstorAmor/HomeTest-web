import type { Portada } from "@/lib/content";
import { Wordmark } from "../ui/Logo";
import SoloALaVista from "./SoloALaVista";

// Órbita de la portada 2027: todo lo que reúne Kuova girando muy despacio alrededor del logo.
// Tercera versión (comentarios de Astor del 29/11): doce discos con el icono grande y el nombre debajo, a
// dos distancias del centro. Cerca, lo que guardas (analíticas, imágenes, informes, alergias, dieta,
// entrenamientos); lejos, lo que se mide cada día (sueño, pulso, pasos, calorías, ánimo, ciclo). Giran
// todos juntos, como un bloque: al no moverse unos respecto de otros, no se pueden pisar (las píldoras
// anchas de antes sí se pisaban). Cada disco gira a la vez en sentido contrario para quedar derecho.
// En el móvil van solo los iconos y los nombres se leen en una línea fija debajo.
// Con «reducir movimiento» se queda quieta (app/globals.css, .orbita y .orbita-latido).

// Desde el 30/11, dieciséis: se suman vacunas y orina (lo que guardas) e hidratación y digestión (lo que
// apuntas cada día). Astor las quiere como iconos aquí, no en la tabla de texto.
type Icono = "animo" | "ciclo" | "corazon" | "sueno" | "pasos" | "calorias" | "sangre" | "imagen" | "informe" | "alergia" | "dieta" | "entreno" | "vacuna" | "orina" | "agua" | "digestion";

const ICONO: Record<Icono, JSX.Element> = {
  animo: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.8 14.2q3.2 2.6 6.4 0" />
      <circle cx="9.3" cy="10" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="10" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
  // La flor del ciclo: cinco pétalos alrededor de un centro
  ciclo: (
    <>
      {[0, 72, 144, 216, 288].map((g) => (
        <path key={g} d="M12 9.6c-1.9-1.4-2.3-4.2 0-6.1 2.3 1.9 1.9 4.7 0 6.1Z" transform={`rotate(${g} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="1.7" />
    </>
  ),
  corazon: <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" />,
  sueno: <path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5Z" />,
  pasos: (
    <>
      <path d="M8 3.5c1.8 0 2.6 2 2.4 4.3-.2 2-1 3-2.4 3s-2.3-1.1-2.4-3C5.4 5.5 6.2 3.5 8 3.5Z" />
      <path d="M16 9.5c1.8 0 2.6 2 2.4 4.3-.2 2-1 3-2.4 3s-2.3-1.1-2.4-3c-.2-2.3.6-4.3 2.4-4.3Z" />
      <path d="M6.6 13.5h2.8M14.6 19.5h2.8" />
    </>
  ),
  calorias: <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.9 2.4-5 .3 1.6 1 2.5 2 3 .3-3.2.6-5.4.6-8Z" />,
  sangre: <path d="M12 3.5c3 3.6 5 6.6 5 9.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-9.2Z" />,
  imagen: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9 8v8M12 7v10M15 8v8" />
    </>
  ),
  informe: (
    <>
      <path d="M7 3.5h7l4 4v13H7z" />
      <path d="M14 3.5v4h4M9.8 12h5.4M9.8 15h5.4M9.8 18h3.2" />
    </>
  ),
  // Alergias: un escudo con un aviso
  alergia: (
    <>
      <path d="M12 3.5l7 2.6v5.2c0 4.3-2.9 7.6-7 9.2-4.1-1.600-7-4.900-7-9.200V6.100z" />
      <path d="M12 8.500v4.200" />
      <circle cx="12" cy="15.600" r="0.600" fill="currentColor" stroke="none" />
    </>
  ),
  // Dieta: una manzana con su hoja
  dieta: (
    <>
      <path d="M12 7.500c-2.500-2-7-1.200-7 3.800 0 4.600 3.400 9.200 7 9.200s7-4.600 7-9.200c0-5-4.500-5.800-7-3.800Z" />
      <path d="M12 7.500c0-2 1-3.500 3-4" />
    </>
  ),
  entreno: <path d="M6.500 8v8M17.500 8v8M3.500 10v4M20.500 10v4M6.500 12h11" />,
  // Vacunas: una jeringa clásica, inclinada: émbolo, cuerpo con su escala y aguja (Astor, 30/11: la
  // anterior no se entendía)
  vacuna: (
    <g transform="rotate(-45 12 12)">
      <path d="M2.5 9.5v5M2.5 12h3" />
      <rect x="5.5" y="9" width="10" height="6" rx="1" />
      <path d="M8.5 9v2.2M11 9v2.2M13.5 9v2.2" />
      <path d="M15.5 10.5h2v3h-2M17.5 12h4" />
    </g>
  ),
  // Orina: un bote de muestra con tapa de rosca, su etiqueta y el nivel (no un tubo de ensayo)
  orina: (
    <>
      <rect x="6.5" y="3.5" width="11" height="3.5" rx="1" />
      <path d="M8.5 5.2h7" strokeWidth="0.9" />
      <path d="M7 7l.6 12a1.6 1.6 0 0 0 1.6 1.5h5.6a1.6 1.6 0 0 0 1.6-1.5L17 7" />
      <path d="M7.5 13h9" />
      <rect x="9.5" y="9" width="5" height="2.4" rx="0.5" strokeWidth="1" />
    </>
  ),
  // Hidratación: un vaso de agua
  agua: (
    <>
      <path d="M6 4h12l-1.6 15a1.8 1.8 0 0 1-1.8 1.5H9.4a1.8 1.8 0 0 1-1.8-1.5z" />
      <path d="M7 10c1.7-1 3.3 1 5 0s3.3 1 5 0" />
    </>
  ),
  // Digestión: el contorno del estómago
  digestion: <path d="M9.5 3.5v3.2c0 1.6-1 2.6-2.3 3.4C5.6 11.1 4.5 12.6 4.5 15a5 5 0 0 0 5 5c2.4 0 3.7-1.5 5.2-2.4 1.9-1.2 4.8-1.1 4.8-4.6 0-2.9-2.6-4.1-4.6-3.4-1.3.4-2.4.2-2.9-.9-.4-.8-.5-1.9-.5-3.2V3.5" />,
};

const CERCA = 25; // % del lado: lo que guardas
const LEJOS = 41; // lo que se mide cada día

// Un anillo fino que solo deja ver un borde del degradado cónico: así el destello es una cola de luz
const ANILLO_FINO = "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))";

export default function Orbita({ copy }: { copy: Portada["hero"]["orbita"] }) {
  // Doce posiciones cada 30°, en zigzag: las pares, lejos; las impares, cerca
  const n = Math.max(copy.dentro.length, copy.fuera.length);
  const items = Array.from({ length: n * 2 }, (_, i) => {
    const lejos = i % 2 === 0;
    const it = (lejos ? copy.fuera : copy.dentro)[Math.floor(i / 2)];
    return it ? { ...it, lejos, ang: ((i / (n * 2)) * 360 - 90) * (Math.PI / 180) } : null;
  }).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    // El cuadro que gira saca las esquinas (vacías) fuera del ancho en el móvil: se recortan a los lados
    <SoloALaVista className="orbita-caja">
      <div role="img" aria-label={copy.alt} className="relative mx-auto my-4 aspect-square w-[88%] max-w-[30rem] select-none sm:my-0 sm:w-[94%]">
        {/* El disco: cristal claro, casi transparente */}
        <div
          aria-hidden
          className="absolute inset-[2%] rounded-full border border-white/60 bg-[radial-gradient(circle_at_50%_35%,rgb(255_255_255/0.55),rgb(255_255_255/0.2)_60%,rgb(131_214_180/0.14))] shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_40px_90px_-50px_rgb(14_42_36/0.4)]"
        />
        {/* Las dos órbitas, finas */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r={LEJOS} fill="none" stroke="rgb(14 42 36 / 0.14)" strokeWidth="0.25" />
          <circle cx="50" cy="50" r={CERCA} fill="none" stroke="rgb(14 42 36 / 0.14)" strokeWidth="0.25" strokeDasharray="0.5 1.3" />
        </svg>
        {/* El destello que recorre la órbita de fuera */}
        <div
          aria-hidden
          className="orbita orbita-rapida absolute rounded-full bg-[conic-gradient(from_0deg,transparent_0_72%,rgb(131_214_180/0.15)_80%,rgb(47_133_104/0.9)_100%)]"
          style={{ inset: `${50 - LEJOS}%`, WebkitMaskImage: ANILLO_FINO, maskImage: ANILLO_FINO }}
        />
        {/* El centro: el logo de Kuova sobre el verde de la app, con un latido muy lento */}
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[27%] w-[27%] -translate-x-1/2 -translate-y-1/2">
          <span className="orbita-latido absolute inset-0 rounded-full border border-accent/40" />
          <span className="orbita-latido absolute inset-0 rounded-full border border-accent/40 [animation-delay:3s]" />
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(34_78_66),rgb(var(--color-ink))_70%)] text-[#F0EFE6] shadow-[0_0_0_6px_rgb(255_255_255/0.6),0_0_0_7px_rgb(14_42_36/0.08),0_24px_44px_-18px_rgb(14_42_36/0.7)]">
            <Wordmark className="h-auto w-[64%]" />
          </div>
        </div>
        {/* Los doce discos giran juntos; cada uno, a la vez, en sentido contrario para quedar derecho */}
        <div aria-hidden className="orbita orbita-lenta absolute inset-0">
          {items.map((it, i) => {
            const r = it.lejos ? LEJOS : CERCA;
            return (
              <div key={it.texto} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + r * Math.cos(it.ang)}%`, top: `${50 + r * Math.sin(it.ang)}%` }}>
                <span className="orbita orbita-lenta orbita-contra block">
                  <span style={{ animationDelay: `${-i * 0.7}s` }} className="orbita-flota relative block">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full shadow-[0_10px_22px_-10px_rgb(14_42_36/0.55)] sm:h-12 sm:w-12 ${
                        it.lejos ? "border border-white bg-white/90 text-accent" : "bg-ink text-[#83D6B4] ring-2 ring-white/70"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        {ICONO[it.icono as Icono]}
                      </svg>
                    </span>
                    <span className="absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 whitespace-nowrap text-[11.5px] font-medium leading-none text-text sm:block">{it.texto}</span>
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* En el móvil los discos van sin nombre: se leen aquí */}
      <p aria-hidden className="mx-auto mt-5 max-w-xs text-center text-[13px] leading-relaxed text-text-muted sm:hidden">
        {[...copy.dentro, ...copy.fuera].map((it) => it.texto).join(" · ")}
      </p>
    </SoloALaVista>
  );
}
