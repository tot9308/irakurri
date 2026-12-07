/**
 * Manifest de audio estatico (nunca TTS en runtime).
 * Las duraciones estan medidas con ffprobe sobre los archivos reales.
 * Al regrabar: subir VERSION_AUDIO a "v2" y actualizar duraciones.
 */

import { ORDEN_FONEMAS } from "@/lib/fonologia";

export const VERSION_AUDIO = "v2";

/** clave (fonema/grafo) -> duracion real en ms */
export const DURACIONES_MS: Record<string, number> = {
  "m/m": 406,
  "m/meloi": 534,
  "m/musu": 519,
  "m/mamua": 692,
  "m/umea": 559,
  "m/mimo": 448,
  "m/ama": 286,
  "m/amama": 506,
  "m/momia": 581,
  "m/ma": 387,
  "m/me": 346,
  "m/mi": 261,
  "m/mo": 348,
  "m/mu": 347,
  "vocales/a": 201,
  "vocales/e": 134,
  "vocales/i": 129,
  "vocales/o": 135,
  "vocales/u": 158,
  "b/b": 362,
  "b/ba": 344,
  "b/balea": 613,
  "b/baloia": 732,
  "b/be": 262,
  "b/begia": 602,
  "b/bi": 255,
  "b/bibotea": 753,
  "b/bikotea": 799,
  "b/bo": 377,
  "b/bota": 470,
  "b/botika": 724,
  "b/botoia": 728,
  "b/bu": 275,
  "b/burua": 605,
  "k/k": 194,
  "k/ka": 227,
  "k/kamioia": 786,
  "k/katea": 722,
  "k/katua": 722,
  "k/ke": 165,
  "k/kea": 396,
  "k/ki": 191,
  "k/kirola": 618,
  "k/ko": 194,
  "k/kometa": 678,
  "k/komikia": 800,
  "k/kotoia": 757,
  "k/ku": 246,
  "k/kuadernoa": 910,
  "l/kaiola": 568,
  "l/l": 619,
  "l/la": 381,
  "l/lamia": 782,
  "l/le": 370,
  "l/lehoia": 838,
  "l/li": 383,
  "l/limoia": 949,
  "l/lo": 383,
  "l/lu": 326,
  "l/luma": 568,
  "l/mailua": 811,
  "l/meloia": 879,
  "t/aita": 556,
  "t/aitite": 673,
  "t/atea": 614,
  "t/autoa": 613,
  "t/mateo": 662,
  "t/mitoa": 514,
  "t/ta": 205,
  "t/tarta": 475,
  "t/te": 159,
  "t/telefonoa": 718,
  "t/ti": 185,
  "t/tirita": 537,
  "t/to": 201,
  "t/tomatea": 678,
  "t/tu": 155,
  "t/tutua": 575,
  "pseudohitzak/bebi": 717,
  "pseudohitzak/bibu": 730,
  "pseudohitzak/bubo": 817,
  "pseudohitzak/boba": 886,
  "pseudohitzak/bebu": 737,
  "pseudohitzak/bube": 737,
  "pseudohitzak/kako": 621,
  "pseudohitzak/keki": 556,
  "pseudohitzak/keku": 611,
  "pseudohitzak/kiku": 637,
  "pseudohitzak/kuke": 611,
  "pseudohitzak/kuko": 640,
  "pseudohitzak/leli": 952,
  "pseudohitzak/lilu": 908,
  "pseudohitzak/lulo": 895,
  "pseudohitzak/lola": 950,
  "pseudohitzak/lelu": 895,
  "pseudohitzak/lule": 895,
  "pseudohitzak/memi": 807,
  "pseudohitzak/memu": 893,
  "pseudohitzak/mimu": 808,
  "pseudohitzak/moma": 935,
  "pseudohitzak/mume": 893,
  "pseudohitzak/mumo": 895,
  "pseudohitzak/teti": 543,
  "pseudohitzak/tetu": 513,
  "pseudohitzak/titu": 539,
  "pseudohitzak/tota": 606,
  "pseudohitzak/tute": 513,
  "pseudohitzak/tuto": 556,
};

/** Fonemas con audio aislado grabado. */
export const FONEMAS_CON_AUDIO_AISLADO: ReadonlySet<string> = new Set([
  "m",
  "b",
  "k",
  "l",
  "t",
]);

const VOCALES = new Set(["a", "e", "i", "o", "u"]);

export function claveAudio(fonema: string, grafo: string): string {
  return `${fonema}/${grafo}`;
}

/**
 * Clave de una silaba suelta: las vocales se comparten entre fonemas
 * (public/audio/v2/vocales/a.mp3), las CV van por fonema (m/ma).
 */
export function claveSilaba(fonema: string, silaba: string): string {
  return VOCALES.has(silaba) ? `vocales/${silaba}` : `${fonema}/${silaba}`;
}

/**
 * Clave de audio real para una silaba. Primero busca la grabacion propia del
 * fonema y, si no existe, reutiliza la misma silaba grabada en otra letra
 * (por ejemplo, `le` de la l para construir una palabra de la b).
 */
const PREFIJOS_COMPARTIDOS = new Set([
  "vocales",
  "pseudohitzak",
  "inversas",
  "palabras",
]);

export function claveSilabaDisponible(
  fonema: string,
  silaba: string
): string | undefined {
  const propia = claveSilaba(fonema, silaba);
  if (propia in DURACIONES_MS) return propia;
  for (const clave of Object.keys(DURACIONES_MS)) {
    const [prefijo, grafo] = clave.split("/");
    if (!prefijo || PREFIJOS_COMPARTIDOS.has(prefijo) || grafo !== silaba) continue;
    return clave;
  }
  return undefined;
}

export function rutaAudio(clave: string): string {
  return `/audio/${VERSION_AUDIO}/${clave}.mp3`;
}

export function duracionAudio(clave: string): number {
  return DURACIONES_MS[clave] ?? 300;
}

export function clavesDisponibles(): string[] {
  return Object.keys(DURACIONES_MS);
}

/** Fonemas que ya tienen algun audio grabado (excluye carpetas compartidas). */
export function fonemasConAudio(): string[] {
  const compartidas = new Set(["vocales", "pseudohitzak"]);
  const fonemas = new Set<string>();
  for (const clave of Object.keys(DURACIONES_MS)) {
    const [primero] = clave.split("/");
    if (primero && !compartidas.has(primero)) fonemas.add(primero);
  }
  return [...fonemas].sort(
    (a, b) => ORDEN_FONEMAS.indexOf(a as (typeof ORDEN_FONEMAS)[number]) - ORDEN_FONEMAS.indexOf(b as (typeof ORDEN_FONEMAS)[number])
  );
}
