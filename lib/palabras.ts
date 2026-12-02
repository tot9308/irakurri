import { DURACIONES_MS, claveAudio, claveSilaba } from "@/lib/audio-provider/manifest";
import { palabraUsaSoloFonemasTrabajados } from "@/lib/fonologia";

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
  /**
   * Marca que la foto de la palabra existe en public/img/v1/palabras.
   * La ruta se sigue construyendo con el id; el campo sirve para no ofrecer
   * palabras sin imagen en la vista previa visual.
   */
  imagenKey?: string;
}

export const PALABRAS: readonly Palabra[] = [
  { id: "mamua", fonema: "m", silabas: ["ma", "mu", "a"], imagenKey: "palabras/mamua" },
  { id: "umea", fonema: "m", silabas: ["u", "me", "a"], imagenKey: "palabras/umea" },
  { id: "mimo", fonema: "m", silabas: ["mi", "mo"], imagenKey: "palabras/mimo" },
  { id: "ama", fonema: "m", silabas: ["a", "ma"], imagenKey: "palabras/ama" },
  { id: "amama", fonema: "m", silabas: ["a", "ma", "ma"], imagenKey: "palabras/amama" },
  { id: "momia", fonema: "m", silabas: ["mo", "mi", "a"], imagenKey: "palabras/momia" },
  { id: "meloi", fonema: "m", silabas: ["me", "loi"], imagenKey: "palabras/meloi" },
  { id: "musu", fonema: "m", silabas: ["mu", "su"], imagenKey: "palabras/musu" },
  // T: palabras con imagen ya subida. Las de repaso no son ancla.
  { id: "tarta", fonema: "t", silabas: ["tar", "ta"], audioKey: "palabras/tarta", imagenKey: "palabras/tarta" },
  {
    id: "telefonoa",
    fonema: "t",
    silabas: ["te", "le", "fo", "no", "a"],
    audioKey: "palabras/telefonoa",
    imagenKey: "palabras/telefonoa",
  },
  { id: "tirita", fonema: "t", silabas: ["ti", "ri", "ta"], audioKey: "palabras/tirita", imagenKey: "palabras/tirita" },
  { id: "tomatea", fonema: "t", silabas: ["to", "ma", "te", "a"], audioKey: "palabras/tomatea", imagenKey: "palabras/tomatea" },
  { id: "tunela", fonema: "t", silabas: ["tu", "ne", "la"], audioKey: "palabras/tunela", imagenKey: "palabras/tunela" },
  { id: "autoa", fonema: "t", silabas: ["au", "to", "a"], audioKey: "palabras/autoa", imagenKey: "palabras/autoa" },
  { id: "aita", fonema: "t", silabas: ["ai", "ta"], audioKey: "palabras/aita", imagenKey: "palabras/aita" },
  { id: "atea", fonema: "t", silabas: ["a", "te", "a"], audioKey: "palabras/atea", imagenKey: "palabras/atea" },
  // K: palabras con imagen ya subida.
  { id: "kamioia", fonema: "k", silabas: ["ka", "mi", "oi", "a"], audioKey: "palabras/kamioia", imagenKey: "palabras/kamioia" },
  { id: "kea", fonema: "k", silabas: ["ke", "a"], audioKey: "palabras/kea", imagenKey: "palabras/kea" },
  { id: "kirola", fonema: "k", silabas: ["ki", "ro", "la"], audioKey: "palabras/kirola", imagenKey: "palabras/kirola" },
  { id: "komikia", fonema: "k", silabas: ["ko", "mi", "ki", "a"], audioKey: "palabras/komikia", imagenKey: "palabras/komikia" },
  {
    id: "kuadernoa",
    fonema: "k",
    silabas: ["kua", "der", "no", "a"],
    audioKey: "palabras/kuadernoa",
    imagenKey: "palabras/kuadernoa",
  },
  // L: palabras con imagen ya subida.
  { id: "lamia", fonema: "l", silabas: ["la", "mi", "a"], audioKey: "palabras/lamia", imagenKey: "palabras/lamia" },
  { id: "lehoia", fonema: "l", silabas: ["le", "ho", "ia"], audioKey: "palabras/lehoia", imagenKey: "palabras/lehoia" },
  { id: "limoia", fonema: "l", silabas: ["li", "mo", "ia"], audioKey: "palabras/limoia", imagenKey: "palabras/limoia" },
  { id: "luma", fonema: "l", silabas: ["lu", "ma"], audioKey: "palabras/luma", imagenKey: "palabras/luma" },
  { id: "kaiola", fonema: "l", silabas: ["ka", "io", "la"], audioKey: "palabras/kaiola", imagenKey: "palabras/kaiola" },
  { id: "mailua", fonema: "l", silabas: ["mai", "lu", "a"], audioKey: "palabras/mailua", imagenKey: "palabras/mailua" },
  // B: palabras con imagen ya subida.
  { id: "baloia", fonema: "b", silabas: ["ba", "lo", "ia"], audioKey: "palabras/baloia", imagenKey: "palabras/baloia" },
  { id: "begia", fonema: "b", silabas: ["be", "gi", "a"], audioKey: "palabras/begia", imagenKey: "palabras/begia" },
  { id: "bi", fonema: "b", silabas: ["bi"], audioKey: "palabras/bi", imagenKey: "palabras/bi" },
  { id: "bota", fonema: "b", silabas: ["bo", "ta"], audioKey: "palabras/bota", imagenKey: "palabras/bota" },
  { id: "burua", fonema: "b", silabas: ["bu", "ru", "a"], audioKey: "palabras/burua", imagenKey: "palabras/burua" },
  { id: "balea", fonema: "b", silabas: ["ba", "le", "a"], audioKey: "palabras/balea", imagenKey: "palabras/balea" },
  { id: "bibotea", fonema: "b", silabas: ["bi", "bo", "te", "a"], audioKey: "palabras/bibotea", imagenKey: "palabras/bibotea" },
  { id: "botika", fonema: "b", silabas: ["bo", "ti", "ka"], audioKey: "palabras/botika", imagenKey: "palabras/botika" },
  { id: "botoia", fonema: "b", silabas: ["bo", "toi", "a"], audioKey: "palabras/botoia", imagenKey: "palabras/botoia" },
  // P: palabras con imagen ya subida.
  { id: "patata", fonema: "p", silabas: ["pa", "ta", "ta"], audioKey: "palabras/patata", imagenKey: "palabras/patata" },
  { id: "pelikula", fonema: "p", silabas: ["pe", "li", "ku", "la"], audioKey: "palabras/pelikula", imagenKey: "palabras/pelikula" },
  { id: "pilota", fonema: "p", silabas: ["pi", "lo", "ta"], audioKey: "palabras/pilota", imagenKey: "palabras/pilota" },
  { id: "pozik", fonema: "p", silabas: ["po", "zik"], audioKey: "palabras/pozik", imagenKey: "palabras/pozik" },
  { id: "puxika", fonema: "p", silabas: ["pu", "xi", "ka"], audioKey: "palabras/puxika", imagenKey: "palabras/puxika" },
  { id: "lapikoa", fonema: "p", silabas: ["la", "pi", "ko", "a"], audioKey: "palabras/lapikoa", imagenKey: "palabras/lapikoa" },
  { id: "tipula", fonema: "p", silabas: ["ti", "pu", "la"], audioKey: "palabras/tipula", imagenKey: "palabras/tipula" },
  { id: "potolo", fonema: "p", silabas: ["po", "to", "lo"], audioKey: "palabras/potolo", imagenKey: "palabras/potolo" },
  // D: palabras con imagen ya subida.
  { id: "dadoa", fonema: "d", silabas: ["da", "do", "a"], audioKey: "palabras/dadoa", imagenKey: "palabras/dadoa" },
  { id: "denda", fonema: "d", silabas: ["den", "da"], audioKey: "palabras/denda", imagenKey: "palabras/denda" },
  { id: "dirua", fonema: "d", silabas: ["di", "ru", "a"], audioKey: "palabras/dirua", imagenKey: "palabras/dirua" },
  { id: "domino", fonema: "d", silabas: ["do", "mi", "no"], audioKey: "palabras/domino", imagenKey: "palabras/domino" },
  { id: "dutxa", fonema: "d", silabas: ["du", "txa"], audioKey: "palabras/dutxa", imagenKey: "palabras/dutxa" },
  { id: "diana", fonema: "d", silabas: ["di", "a", "na"], audioKey: "palabras/diana", imagenKey: "palabras/diana" },
  { id: "diadema", fonema: "d", silabas: ["di", "a", "de", "ma"], audioKey: "palabras/diadema", imagenKey: "palabras/diadema" },
  // N: palabras con imagen ya subida.
  { id: "natura", fonema: "n", silabas: ["na", "tu", "ra"], audioKey: "palabras/natura", imagenKey: "palabras/natura" },
  { id: "neska", fonema: "n", silabas: ["nes", "ka"], audioKey: "palabras/neska", imagenKey: "palabras/neska" },
  { id: "ninia", fonema: "n", silabas: ["ni", "ni", "a"], audioKey: "palabras/ninia", imagenKey: "palabras/ninia" },
  { id: "nota", fonema: "n", silabas: ["no", "ta"], audioKey: "palabras/nota", imagenKey: "palabras/nota" },
  { id: "nuklearra", fonema: "n", silabas: ["nu", "kle", "a", "rra"], audioKey: "palabras/nuklearra", imagenKey: "palabras/nuklearra" },
  { id: "kanoa", fonema: "n", silabas: ["ka", "no", "a"], audioKey: "palabras/kanoa", imagenKey: "palabras/kanoa" },
  { id: "pianoa", fonema: "n", silabas: ["pi", "a", "no", "a"], audioKey: "palabras/pianoa", imagenKey: "palabras/pianoa" },
  { id: "nekatuta", fonema: "n", silabas: ["ne", "ka", "tu", "ta"], audioKey: "palabras/nekatuta", imagenKey: "palabras/nekatuta" },
  { id: "labana", fonema: "n", silabas: ["la", "ba", "na"], audioKey: "palabras/labana", imagenKey: "palabras/labana" },
  // F: palabras con imagen ya subida.
  { id: "farola", fonema: "f", silabas: ["fa", "ro", "la"], audioKey: "palabras/farola", imagenKey: "palabras/farola" },
  { id: "festa", fonema: "f", silabas: ["fes", "ta"], audioKey: "palabras/festa", imagenKey: "palabras/festa" },
  { id: "fideo", fonema: "f", silabas: ["fi", "de", "o"], audioKey: "palabras/fideo", imagenKey: "palabras/fideo" },
  { id: "foka", fonema: "f", silabas: ["fo", "ka"], audioKey: "palabras/foka", imagenKey: "palabras/foka" },
  { id: "futbola", fonema: "f", silabas: ["fut", "bo", "la"], audioKey: "palabras/futbola", imagenKey: "palabras/futbola" },
  { id: "familia", fonema: "f", silabas: ["fa", "mi", "li", "a"], audioKey: "palabras/familia", imagenKey: "palabras/familia" },
  { id: "foku", fonema: "f", silabas: ["fo", "ku"], audioKey: "palabras/foku", imagenKey: "palabras/foku" },
  // G: palabras con imagen ya subida.
  { id: "gaileta", fonema: "g", silabas: ["gai", "le", "ta"], audioKey: "palabras/gaileta", imagenKey: "palabras/gaileta" },
  { id: "gela", fonema: "g", silabas: ["ge", "la"], audioKey: "palabras/gela", imagenKey: "palabras/gela" },
  { id: "gibela", fonema: "g", silabas: ["gi", "be", "la"], audioKey: "palabras/gibela", imagenKey: "palabras/gibela" },
  { id: "gorila", fonema: "g", silabas: ["go", "ri", "la"], audioKey: "palabras/gorila", imagenKey: "palabras/gorila" },
  { id: "gutuna", fonema: "g", silabas: ["gu", "tu", "na"], audioKey: "palabras/gutuna", imagenKey: "palabras/gutuna" },
  { id: "negua", fonema: "g", silabas: ["ne", "gu", "a"], audioKey: "palabras/negua", imagenKey: "palabras/negua" },
  // R: palabras con imagen ya subida; la letra puede ir en medio.
  { id: "ura", fonema: "r", silabas: ["u", "ra"], audioKey: "palabras/ura", imagenKey: "palabras/ura" },
  { id: "lorea", fonema: "r", silabas: ["lo", "re", "a"], audioKey: "palabras/lorea", imagenKey: "palabras/lorea" },
  { id: "haria", fonema: "r", silabas: ["ha", "ri", "a"], audioKey: "palabras/haria", imagenKey: "palabras/haria" },
  { id: "loroa", fonema: "r", silabas: ["lo", "ro", "a"], audioKey: "palabras/loroa", imagenKey: "palabras/loroa" },
  { id: "garuna", fonema: "r", silabas: ["ga", "ru", "na"], audioKey: "palabras/garuna", imagenKey: "palabras/garuna" },
  { id: "piramidea", fonema: "r", silabas: ["pi", "ra", "mi", "de", "a"], audioKey: "palabras/piramidea", imagenKey: "palabras/piramidea" },
  { id: "oreina", fonema: "r", silabas: ["o", "rei", "na"], audioKey: "palabras/oreina", imagenKey: "palabras/oreina" },
  { id: "haragia", fonema: "r", silabas: ["ha", "ra", "gi", "a"], audioKey: "palabras/haragia", imagenKey: "palabras/haragia" },
  { id: "euria", fonema: "r", silabas: ["eu", "ri", "a"], audioKey: "palabras/euria", imagenKey: "palabras/euria" },
  // RR: palabras con imagen ya subida; la letra puede ir en medio.
  { id: "arraina", fonema: "rr", silabas: ["a", "rrai", "na"], audioKey: "palabras/arraina", imagenKey: "palabras/arraina" },
  { id: "erregea", fonema: "rr", silabas: ["e", "rre", "ge", "a"], audioKey: "palabras/erregea", imagenKey: "palabras/erregea" },
  { id: "iturria", fonema: "rr", silabas: ["i", "tu", "rri", "a"], audioKey: "palabras/iturria", imagenKey: "palabras/iturria" },
  { id: "borrokatu", fonema: "rr", silabas: ["bo", "rro", "ka", "tu"], audioKey: "palabras/borrokatu", imagenKey: "palabras/borrokatu" },
  { id: "errugbia", fonema: "rr", silabas: ["e", "rrug", "bi", "a"], audioKey: "palabras/errugbia", imagenKey: "palabras/errugbia" },
  // J: palabras con imagen ya subida.
  { id: "janaria", fonema: "j", silabas: ["ja", "na", "ri", "a"], audioKey: "palabras/janaria", imagenKey: "palabras/janaria" },
  { id: "jendea", fonema: "j", silabas: ["jen", "de", "a"], audioKey: "palabras/jendea", imagenKey: "palabras/jendea" },
  { id: "jirafa", fonema: "j", silabas: ["ji", "ra", "fa"], audioKey: "palabras/jirafa", imagenKey: "palabras/jirafa" },
  { id: "jolasa", fonema: "j", silabas: ["jo", "la", "sa"], audioKey: "palabras/jolasa", imagenKey: "palabras/jolasa" },
  { id: "judo", fonema: "j", silabas: ["ju", "do"], audioKey: "palabras/judo", imagenKey: "palabras/judo" },
  { id: "jaia", fonema: "j", silabas: ["ja", "ia"], audioKey: "palabras/jaia", imagenKey: "palabras/jaia" },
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
 * Palabras con audio que solo usan fonemas ya trabajados hasta `fonema`.
 * Es la lista que deben usar todos los ejercicios de lectura, no solo
 * `Aukeratu hitza`.
 */
export function palabrasConAudioPermitidas(fonema: string): Palabra[] {
  return palabrasConAudio(fonema).filter((palabra) =>
    palabraUsaSoloFonemasTrabajados(textoPalabra(palabra), fonema)
  );
}

/**
 * Palabras con foto real en public/img/v1/palabras. No exige audio:
 * es la base de la vista previa "Irudia eta hitza".
 */
export function palabrasConImagen(fonema: string): Palabra[] {
  return palabrasDeFonema(fonema).filter((palabra) => palabra.imagenKey !== undefined);
}

/**
 * Palabras con imagen que solo usan fonemas ya trabajados hasta `fonema`.
 * Se usa en Aukeratu hitza para no pedir lectura de grafemas no ensenados.
 */
export function palabrasConImagenPermitidas(fonema: string): Palabra[] {
  return palabrasConImagen(fonema).filter((palabra) =>
    palabraUsaSoloFonemasTrabajados(textoPalabra(palabra), fonema)
  );
}

/** Letras que pueden abrir la vista previa: al menos 3 fotos para elegir. */
export function fonemasConImagen(): string[] {
  const fonemas = [...new Set(PALABRAS.map((palabra) => palabra.fonema))];
  return fonemas.filter((fonema) => palabrasConImagen(fonema).length >= 3);
}

/**
 * Para el constructor: la palabra debe tener grabacion completa (suena al entrar)
 * y todas sus silabas (cada ficha del banco suena al colocarla).
 */
export function palabrasParaConstruir(fonema: string): Palabra[] {
  return palabrasConAudioPermitidas(fonema).filter(
    (palabra) => palabra.silabas.every((silaba) => claveSilaba(palabra.fonema, silaba) in DURACIONES_MS)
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
