import { getLang } from "./i18n";
import { profesionalesDe, type Profesionales } from "./profesionales";

// Solo servidor. Los paneles del portal leen sus datos en muchas funciones; en vez de pasar el idioma a cada
// una, `prof` y `perezoso` resuelven el idioma de la página al leer cada dato (no al importar el archivo,
// cuando aún no hay petición).
export function perezoso<T extends object>(f: () => T): T {
  return new Proxy({} as T, { get: (_, k) => Reflect.get(f(), k) });
}

export const prof: Profesionales = perezoso(() => profesionalesDe(getLang()));
