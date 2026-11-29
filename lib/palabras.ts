import { DURACIONES_MS, claveAudio, claveSilaba } from "@/lib/audio-provider/manifest";

/**
 * Palabras N1 del fonema m, validadas en euskera batua.
 * `silabas` es la descomposicion silabica real (las vocales solas cuentan).
 */
export interface Palabra {
  id: string;
  fonema: string;
  silabas: string[];
  /** Clave de audio propia (p. ej. una grabacion compartida `palabras/atea`). */
  audioKey?: string;
}

export const PALABRAS: readonly Palabra[] = [
  { id: "mamua", fonema: "m", silabas: ["ma", "mu", "a"] },
  { id: "umea", fonema: "m", silabas: ["u", "me", "a"] },
  { id: "mimo", fonema: "m", silabas: ["mi", "mo"] },
  { id: "ama", fonema: "m", silabas: ["a", "ma"] },
  { id: "amama", fonema: "m", silabas: ["a", "ma", "ma"] },
  { id: "momia", fonema: "m", silabas: ["mo", "mi", "a"] },
  { id: "meloi", fonema: "m", silabas: ["me", "loi"] },
  { id: "musu", fonema: "m", silabas: ["mu", "su"] },
  // T: palabras con imagen ya subida. Las de repaso no son ancla.
  { id: "tarta", fonema: "t", silabas: ["tar", "ta"], audioKey: "palabras/tarta" },
  {
    id: "telefonoa",
    fonema: "t",
    silabas: ["te", "le", "fo", "no", "a"],
    audioKey: "palabras/telefonoa",
  },
  { id: "tirita", fonema: "t", silabas: ["ti", "ri", "ta"], audioKey: "palabras/tirita" },
  { id: "tomatea", fonema: "t", silabas: ["to", "ma", "te", "a"], audioKey: "palabras/tomatea" },
  { id: "tunela", fonema: "t", silabas: ["tu", "ne", "la"], audioKey: "palabras/tunela" },
  { id: "autoa", fonema: "t", silabas: ["au", "to", "a"], audioKey: "palabras/autoa" },
  { id: "aita", fonema: "t", silabas: ["ai", "ta"], audioKey: "palabras/aita" },
  { id: "atea", fonema: "t", silabas: ["a", "te", "a"], audioKey: "palabras/atea" },
  // K: palabras con imagen ya subida.
  { id: "kamioia", fonema: "k", silabas: ["ka", "mi", "oi", "a"], audioKey: "palabras/kamioia" },
  { id: "kea", fonema: "k", silabas: ["ke", "a"], audioKey: "palabras/kea" },
  { id: "kirola", fonema: "k", silabas: ["ki", "ro", "la"], audioKey: "palabras/kirola" },
  { id: "komikia", fonema: "k", silabas: ["ko", "mi", "ki", "a"], audioKey: "palabras/komikia" },
  {
    id: "kuadernoa",
    fonema: "k",
    silabas: ["kua", "der", "no", "a"],
    audioKey: "palabras/kuadernoa",
  },
  // B: palabras con imagen ya subida.
  { id: "baloia", fonema: "b", silabas: ["ba", "lo", "ia"], audioKey: "palabras/baloia" },
  { id: "begia", fonema: "b", silabas: ["be", "gi", "a"], audioKey: "palabras/begia" },
  { id: "bi", fonema: "b", silabas: ["bi"], audioKey: "palabras/bi" },
  { id: "bota", fonema: "b", silabas: ["bo", "ta"], audioKey: "palabras/bota" },
  { id: "burua", fonema: "b", silabas: ["bu", "ru", "a"], audioKey: "palabras/burua" },
  { id: "balea", fonema: "b", silabas: ["ba", "le", "a"], audioKey: "palabras/balea" },
  { id: "bibotea", fonema: "b", silabas: ["bi", "bo", "te", "a"], audioKey: "palabras/bibotea" },
  { id: "botika", fonema: "b", silabas: ["bo", "ti", "ka"], audioKey: "palabras/botika" },
  { id: "botoia", fonema: "b", silabas: ["bo", "toi", "a"], audioKey: "palabras/botoia" },
  // P: palabras con imagen ya subida.
  { id: "patata", fonema: "p", silabas: ["pa", "ta", "ta"], audioKey: "palabras/patata" },
  { id: "pelikula", fonema: "p", silabas: ["pe", "li", "ku", "la"], audioKey: "palabras/pelikula" },
  { id: "pilota", fonema: "p", silabas: ["pi", "lo", "ta"], audioKey: "palabras/pilota" },
  { id: "pozik", fonema: "p", silabas: ["po", "zik"], audioKey: "palabras/pozik" },
  { id: "puxika", fonema: "p", silabas: ["pu", "xi", "ka"], audioKey: "palabras/puxika" },
  { id: "lapikoa", fonema: "p", silabas: ["la", "pi", "ko", "a"], audioKey: "palabras/lapikoa" },
];

/** Extensiones aceptadas para las fotos, en orden de preferencia (hoy son png). */
export const EXTENSIONES_IMAGEN = ["png", "webp", "jpg", "jpeg", "svg"] as const;

export function palabrasDeFonema(fonema: string): Palabra[] {
  return PALABRAS.filter((p) => p.fonema === fonema);
}

export function textoPalabra(palabra: Palabra): string {
  return palabra.silabas.join("");
}

export function rutaImagenPalabra(id: string, extension: string): string {
  return `/img/v1/palabras/${id}.${extension}`;
}

export function claveAudioPalabra(palabra: Palabra): string {
  return palabra.audioKey ?? claveAudio(palabra.fonema, textoPalabra(palabra));
}

/**
 * Una palabra solo se ofrece si existe su grabacion completa.
 * Nunca se construye una palabra uniendo silabas.
 */
export function palabrasConAudio(fonema: string): Palabra[] {
  return palabrasDeFonema(fonema).filter(
    (palabra) => claveAudioPalabra(palabra) in DURACIONES_MS
  );
}

/**
 * Para el constructor: la palabra debe tener grabacion completa (suena al entrar)
 * y todas sus silabas (cada ficha del banco suena al colocarla).
 */
export function palabrasParaConstruir(fonema: string): Palabra[] {
  return palabrasDeFonema(fonema).filter(
    (palabra) =>
      claveAudioPalabra(palabra) in DURACIONES_MS &&
      palabra.silabas.every((silaba) => claveSilaba(palabra.fonema, silaba) in DURACIONES_MS)
  );
}

/** Silabas para el banco: las de la palabra + hasta `maxExtras` distractoras. */
export function bancoDeSilabas(
  objetivo: readonly string[],
  extras: readonly string[] = [],
  maxExtras = 2
): string[] {
  const base = [...new Set(objetivo)];
  const anadidas = extras.filter((s) => !base.includes(s)).slice(0, maxExtras);
  return [...base, ...anadidas];
}
