// Importa las preguntas del cuestionario «Conoce tus raíces» de la app a la web (/conoce-tus-raices).
// La app es la fuente: las preguntas, sus opciones, quién cuenta como familia y los textos en español no
// se escriben ni se corrigen en la web, se copian de hometest-app con este script. Así la web y la app no
// pueden decir cosas distintas. La web solo enseña las preguntas: el cuestionario se hace en la app, y
// aquí no se copia ni la puntuación ni el resultado.
//
// Uso (desde la carpeta de la web):
//   node scripts/importar-raices.mjs [ruta a hometest-app]     (por defecto ../hometest-app)
//
// Escribe lib/raices/ (no editar a mano: se sobrescribe al volver a importar, y lo que sobre se borra):
//   familyHistory.ts   tipos                                    ← src/types/familyHistory.ts
//   parentescos.ts     parentescos, tipos de cáncer y edades    ← src/data/genetics/scoring.ts, sin las tablas de puntos
//   pantalla.ts        las preguntas y sus opciones             ← src/screens/KnowYourRootsScreen.tsx, sin React ni pasos
//   es.ts              los textos en español que usa la página   ← src/i18n/es.ts
//   i18n.ts            el t() de la app (src/i18n/index.ts), con el español fijo
//
// La página (app/conoce-tus-raices/page.tsx) llama a t('texto en inglés de la app') igual que la
// pantalla de la app. Si usa un texto que no está en src/i18n/es.ts de la app, el script falla: los
// textos propios de la web van en content/raices.json, en español, sin t().

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import ts from "typescript";

const WEB = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const APP = resolve(process.argv[2] ?? join(WEB, "..", "hometest-app"));
const DESTINO = join(WEB, "lib", "raices");
const PAGINA = "app/conoce-tus-raices";

const fallo = (msg) => {
  console.error(`\n✗ ${msg}\n`);
  process.exit(1);
};
if (!existsSync(join(APP, "src", "screens", "KnowYourRootsScreen.tsx"))) fallo(`No encuentro la app en ${APP} (src/screens/KnowYourRootsScreen.tsx)`);

// Textos de la app que no pueden llegar a la web: Kuova no ofrece pruebas genéticas
const PROHIBIDOS = [/resultados de un test genético/i, /test genético con nosotros/i, /Genetic test results will appear here/i, /do a genetic test with us/i];

const leer = (ruta) => readFileSync(join(APP, ruta), "utf8").replace(/\r\n/g, "\n");
const commit = git("rev-parse", "--short", "HEAD");
const sucios = new Set(git("status", "--porcelain", "--", "src").split("\n").filter(Boolean).map((l) => l.slice(3).trim()));
const cabecera = (ruta, extra = "") => {
  const sucio = sucios.has(ruta) ? " + cambios sin commitear" : "";
  return `// Generado por scripts/importar-raices.mjs desde hometest-app/${ruta} (commit ${commit}${sucio}).\n// No editar a mano: se sobrescribe al volver a importar.${extra}\n/* eslint-disable */\n\n`;
};
const avisos = Array.from(sucios).filter((r) => /familyHistory|scoring|KnowYourRoots|i18n\/es\.ts/.test(r)).map((r) => `${r} tiene cambios sin commitear en la app: la web se queda con ellos`);

// Un trozo de un archivo de la app, de un texto (incluido) a otro
const trozo = (codigo, ruta, desde, hasta) => {
  const i = codigo.indexOf(desde);
  const j = codigo.indexOf(hasta, i);
  if (i < 0 || j < 0) fallo(`${ruta} ha cambiado: no encuentro «${desde}» o «${hasta}». Ajusta el corte en este script`);
  return codigo.slice(i, j).trimEnd();
};
// El import de tipos de la app, solo con los que usa el trozo
const tiposDe = (codigo, ruta, parte) => {
  const tipos = codigo.match(/import \{([^}]+)\} from '@\/types\/familyHistory';/)?.[1];
  if (!tipos) fallo(`${ruta}: no encuentro el import de @/types/familyHistory`);
  const usados = tipos.split(",").map((x) => x.trim()).filter((x) => x && new RegExp(`\\b${x}\\b`).test(parte));
  return `import { ${usados.join(", ")} } from './familyHistory';\n\n`;
};
// [...x] → Array.from(x), que hace lo mismo: el tsconfig de la web no fija «target», TypeScript supone
// ES5 y no deja recorrer un Set con [...x]. Y todo se exporta
const adaptar = (parte) => parte.replace(/\[\.\.\.(new Set\([^()]*\)|[\w.]+)\]/g, "Array.from($1)").replace(/^(const|function|type) /gm, "export $1 ") + "\n";

const archivos = {};
archivos["familyHistory.ts"] = cabecera("src/types/familyHistory.ts") + leer("src/types/familyHistory.ts");

// Parentescos, tipos de cáncer y edades: de scoring.ts, hasta donde empiezan las tablas de puntos
const scoring = leer("src/data/genetics/scoring.ts");
const familia = trozo(scoring, "scoring.ts", "// ── Parentescos", "// ── PAT");
archivos["parentescos.ts"] =
  cabecera("src/data/genetics/scoring.ts", "\n// Solo quién cuenta como familia, los tipos de cáncer y las edades: sin las tablas de puntos.") +
  tiposDe(scoring, "scoring.ts", familia) +
  adaptar(familia);

// Las preguntas y sus opciones: de la pantalla, desde «type TriageStep» hasta los pasos (sin React)
const pantalla = leer("src/screens/KnowYourRootsScreen.tsx");
const preguntas = trozo(pantalla, "KnowYourRootsScreen.tsx", "type TriageStep", "const EMPTY");
archivos["pantalla.ts"] =
  cabecera("src/screens/KnowYourRootsScreen.tsx", "\n// Solo las preguntas y sus opciones, sin React ni los pasos del cuestionario.") +
  tiposDe(pantalla, "KnowYourRootsScreen.tsx", preguntas) +
  adaptar(preguntas);

// Diccionario de la app: es.ts es un objeto literal; se compila con TypeScript y se evalúa aparte
const es = evaluar(leer("src/i18n/es.ts"), "src/i18n/es.ts").es;
if (!es || typeof es !== "object") fallo("src/i18n/es.ts: no encuentro «export const es»");

// El t() de la app, con el español fijo
const indice = leer("src/i18n/index.ts");
const fn = indice.match(/export function t\(text: string, vars\?: Record<string, string \| number>\): string \{\n[\s\S]*?\n\}/)?.[0];
if (!fn || !fn.includes("DICTS[current]?.[text]")) fallo("src/i18n/index.ts: el t() de la app ha cambiado; ajusta este script");
archivos["i18n.ts"] = cabecera("src/i18n/index.ts", "\n// El mismo t() de la app con el diccionario español fijo: la web solo va en español.") + `import { es } from './es';\n\n${fn.replace("DICTS[current]?.[text]", "es[text]")}\n`;

// Lo que enseña la página de las preguntas copiadas: todo tiene que tener su español en la app (salvo
// siglas como BRCA1 y números como 30–39), o saldría en inglés
const datos = { ...evaluar(archivos["parentescos.ts"], "parentescos.ts"), ...evaluar(archivos["pantalla.ts"], "pantalla.ts") };
const visibles = [
  ...datos.TRIAGE.flatMap((q) => [q.title, q.hint]),
  ...[datos.YES_NO, datos.ASHKENAZI, datos.GENES].flat().map((o) => o.label),
  ...datos.RELATION_GROUPS.map((g) => g.title),
  ...Object.values(datos.RELATIONS).flatMap((r) => [r.label, r.short]),
  ...Object.values(datos.CANCER_LABEL),
  ...Object.values(datos.AGE_LABEL),
].filter((x) => x && /[a-z]/i.test(x) && !/^[A-Z0-9]+$/.test(x));
const sinEspanol = visibles.filter((x) => !(x in es));
if (sinEspanol.length) fallo(`Estos textos de las preguntas no tienen español en src/i18n/es.ts de la app:\n  ${sinEspanol.join("\n  ")}`);

// Textos que hacen falta: los de las preguntas copiadas, más los que la página pide con t()
const claves = new Set(visibles);
const usadas = [];
for (const f of readdirSync(join(WEB, PAGINA)).filter((x) => /\.tsx?$/.test(x))) {
  const codigo = readFileSync(join(WEB, PAGINA, f), "utf8");
  for (const m of codigo.matchAll(/\bt\(\s*(?:"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`)/g)) {
    const donde = `${PAGINA}/${f}`;
    if (m[3] !== undefined) {
      // t(`Which cancer did ${quien} have?`): todas las variantes que tenga el diccionario
      const patron = new RegExp(`^${m[3].split(/\$\{[^}]*\}/).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".+")}$`);
      const variantes = Object.keys(es).filter((k) => patron.test(k));
      if (!variantes.length) fallo(`${donde} usa t(\`${m[3]}\`), que no está en src/i18n/es.ts de la app`);
      variantes.forEach((k) => claves.add(k));
      usadas.push(...variantes);
    } else {
      const texto = JSON.parse(`"${(m[1] ?? m[2]).replace(/\\'/g, "'").replace(/(?<!\\)"/g, '\\"')}"`);
      if (!(texto in es)) fallo(`${donde} usa t("${texto}"), que no está en src/i18n/es.ts de la app. Si es un texto propio de la web, va en content/raices.json`);
      claves.add(texto);
      usadas.push(texto);
    }
  }
}
const diccionario = Object.fromEntries(Array.from(claves).sort().map((k) => [k, es[k]]));
for (const [k, v] of Object.entries(diccionario))
  if (PROHIBIDOS.some((r) => r.test(k) || r.test(v))) fallo(`El texto «${v}» no puede ir a la web (Kuova no ofrece pruebas genéticas)`);
archivos["es.ts"] =
  cabecera("src/i18n/es.ts", "\n// Solo los textos que enseña /conoce-tus-raices: los de las preguntas y los que pide la página con t().") +
  `export const es: Record<string, string> = ${JSON.stringify(diccionario, null, 2)};\n`;

// Escritura: lo que ya no se copia, fuera
mkdirSync(DESTINO, { recursive: true });
const cambiados = [];
for (const [nombre, contenido] of Object.entries(archivos)) {
  const ruta = join(DESTINO, nombre);
  if (!existsSync(ruta) || readFileSync(ruta, "utf8") !== contenido) cambiados.push(nombre);
  writeFileSync(ruta, contenido);
}
const sobran = readdirSync(DESTINO).filter((f) => !(f in archivos));
sobran.forEach((f) => unlinkSync(join(DESTINO, f)));

console.log(`\n«Conoce tus raíces» importado de ${relative(WEB, APP) || APP} (commit ${commit}) → lib/raices/`);
console.log(`  ${datos.TRIAGE.length} preguntas de sí o no · ${Object.keys(diccionario).length} textos en español (${new Set(usadas).size} los pide la página con t())`);
console.log(`  ${cambiados.length ? `cambian: ${cambiados.join(", ")}` : "sin cambios respecto a la última importación"}`);
if (sobran.length) console.log(`  borrados (ya no se copian): ${sobran.join(", ")}`);
for (const a of avisos) console.log(`  ! ${a}`);
if (cambiados.length) console.log("  Revisa la página en local (npm run dev → /conoce-tus-raices) antes de publicar");

function git(...a) {
  try {
    return execFileSync("git", ["-C", APP, ...a], { encoding: "utf8" }).trim();
  } catch {
    return "sin git";
  }
}

// Compila un archivo TypeScript que solo importa tipos (es.ts, o los copiados) y devuelve lo que exporta
function evaluar(codigo, ruta) {
  const js = ts.transpileModule(codigo, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  if (/\brequire\(/.test(js)) fallo(`${ruta} importa otros módulos además de tipos: este script solo sabe leer datos`);
  const module = { exports: {} };
  vm.runInNewContext(js, { module, exports: module.exports });
  return module.exports;
}
