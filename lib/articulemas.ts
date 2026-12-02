/**
 * Articulemas: imagenes de la posicion de la boca.
 * Varios grafemas pueden compartir el mismo articulema:
 * - `x` y `z` usan la boca de `s`.
 * - `ts` y `tz` usan la boca de `tx`.
 */

export const EXTENSIONES_ARTICULEMA = ["png", "webp", "jpg", "jpeg", "svg"] as const;

/** Articulemas base que existen en public/img/v1/articulemas. */
export const ARTICULEMAS_DISPONIBLES = [
  "a",
  "b",
  "d",
  "e",
  "f",
  "g",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "r",
  "rr",
  "s",
  "t",
  "tx",
  "u",
] as const;

const ALIAS: Readonly<Record<string, string>> = {
  x: "s",
  z: "s",
  ts: "tx",
  tz: "tx",
};

/** Devuelve el articulema base que hay que cargar para un grafema. */
export function claveArticulema(fonema: string): string {
  return ALIAS[fonema] ?? fonema;
}

/** Ruta publica del articulema, con extension intercambiable. */
export function rutaArticulema(
  fonema: string,
  extension: string = EXTENSIONES_ARTICULEMA[0]
): string {
  return `/img/v1/articulemas/${claveArticulema(fonema)}.${extension}`;
}

/** Comprueba si hay un articulema base para el grafema o alguno de sus alias. */
export function tieneArticulema(fonema: string): boolean {
  return (ARTICULEMAS_DISPONIBLES as readonly string[]).includes(claveArticulema(fonema));
}
