/**
 * Progresion fonologica y filtro de vocabulario.
 * Una palabra solo debe ofrecerse cuando todos sus grafemas/fonemas ya se han
 * trabajado. Los digrafos cuentan como una unidad: rr, ts, tx, tz.
 */

export const ORDEN_FONEMAS = [
  "m",
  "k",
  "t",
  "l",
  "b",
  "p",
  "d",
  "n",
  "f",
  "g",
  "r",
  "rr",
  "j",
  "s",
  "x",
  "z",
  "ts",
  "tx",
  "tz",
] as const;

export type FonemaProgresion = (typeof ORDEN_FONEMAS)[number];

const VOCALES = ["a", "e", "i", "o", "u"] as const;
const DIGRAFOS = ["rr", "ts", "tx", "tz"] as const;
const GRUPOS_FONEMAS: Record<string, readonly string[]> = {
  sxz: ["s", "x", "z"],
  tstxtz: ["ts", "tx", "tz"],
  ar: ["r"],
  al: ["l"],
  an: ["n"],
  asaz: ["z"],
  "trabadak-r": ["rr"],
  "trabadak-l": ["l"],
};

/** Separa una palabra en grafemas, respetando los digrafos. */
export function segmentarGrafemas(texto: string): string[] {
  const normalizado = texto.toLocaleLowerCase("eu");
  const grafemas: string[] = [];
  let indice = 0;
  while (indice < normalizado.length) {
    const dos = normalizado.slice(indice, indice + 2);
    if ((DIGRAFOS as readonly string[]).includes(dos)) {
      grafemas.push(dos);
      indice += 2;
      continue;
    }
    grafemas.push(normalizado[indice] as string);
    indice += 1;
  }
  return grafemas;
}

/** Fonemas permitidos hasta la letra indicada, incluida ella. */
export function fonemasTrabajadosHasta(fonema: string): Set<string> {
  const posicion = (ORDEN_FONEMAS as readonly string[]).indexOf(fonema);
  if (posicion === -1) {
    const grupo = GRUPOS_FONEMAS[fonema];
    if (!grupo) return new Set(VOCALES);
    const ultimo = grupo[grupo.length - 1] ?? "";
    const posicionGrupo = (ORDEN_FONEMAS as readonly string[]).indexOf(ultimo);
    return new Set([
      ...VOCALES,
      ...ORDEN_FONEMAS.slice(0, Math.max(0, posicionGrupo + 1)),
    ]);
  }
  return new Set([
    ...VOCALES,
    ...ORDEN_FONEMAS.slice(0, posicion + 1),
  ]);
}

/** Devuelve true si todos los grafemas de la palabra ya se trabajaron. */
export function palabraUsaSoloFonemasTrabajados(
  texto: string,
  fonema: string
): boolean {
  const permitidos = fonemasTrabajadosHasta(fonema);
  return segmentarGrafemas(texto).every((grafema) => permitidos.has(grafema));
}
