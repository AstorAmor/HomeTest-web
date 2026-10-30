// Generado por scripts/importar-raices.mjs desde hometest-app/src/i18n/index.ts (commit 0d0a21d).
// No editar a mano: se sobrescribe al volver a importar.
// El mismo t() de la app con el diccionario español fijo: la web solo va en español.
/* eslint-disable */

import { es } from './es';

export function t(text: string, vars?: Record<string, string | number>): string {
  const out = es[text] ?? text;
  return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : out;
}
