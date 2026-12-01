/**
 * Manifest de audio estatico (nunca TTS en runtime).
 * Las duraciones estan medidas con ffprobe sobre los archivos reales.
 * Al regrabar: subir VERSION_AUDIO a "v2" y actualizar duraciones.
 */

export const VERSION_AUDIO = "v1";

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
  "pseudohitzak/memi": 459,
  "pseudohitzak/mimu": 502,
  "pseudohitzak/mumo": 517,
  "pseudohitzak/moma": 537,
  "pseudohitzak/memu": 492,
  "pseudohitzak/mume": 537,
};

/** Fonemas con audio aislado grabado. */
export const FONEMAS_CON_AUDIO_AISLADO: ReadonlySet<string> = new Set(["m"]);

const VOCALES = new Set(["a", "e", "i", "o", "u"]);

export function claveAudio(fonema: string, grafo: string): string {
  return `${fonema}/${grafo}`;
}

/**
 * Clave de una silaba suelta: las vocales se comparten entre fonemas
 * (public/audio/v1/vocales/a.mp3), las CV van por fonema (m/ma).
 */
export function claveSilaba(fonema: string, silaba: string): string {
  return VOCALES.has(silaba) ? `vocales/${silaba}` : `${fonema}/${silaba}`;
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
  return [...fonemas];
}
