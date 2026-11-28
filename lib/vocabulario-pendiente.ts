/**
 * Vocabulario pendiente de audio e imagen. No se importa en el runtime.
 * Las palabras nuevas usan una unica grabacion compartida:
 * public/audio/v1/palabras/{id}.mp3. Las palabras de la m mantienen su ruta.
 */

export type LetraVocabulario =
  | "a" | "e" | "i" | "o" | "u"
  | "t" | "k" | "l" | "b" | "p" | "d" | "n" | "f" | "g" | "r" | "rr" | "j";

export type TipoPalabraPendiente = "base" | "repaso";

export interface PalabraPendiente {
  id: string;
  letra: LetraVocabulario;
  tipo: TipoPalabraPendiente;
  /** La palabra empieza por la letra objetivo. */
  inicio: boolean;
  /** Puede usarse como palabra-ancla en Hitza. */
  ancla: boolean;
  audioKey: string;
  imagenKey: string;
}

export const VOCABULARIO_PENDIENTE: readonly PalabraPendiente[] = [
  { id: "atea", letra: "a", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/atea", imagenKey: "palabras/atea" },
  { id: "arraina", letra: "a", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/arraina", imagenKey: "palabras/arraina" },
  { id: "armiarma", letra: "a", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/armiarma", imagenKey: "palabras/armiarma" },
  { id: "astoa", letra: "a", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/astoa", imagenKey: "palabras/astoa" },
  { id: "elefantea", letra: "e", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/elefantea", imagenKey: "palabras/elefantea" },
  { id: "erlea", letra: "e", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/erlea", imagenKey: "palabras/erlea" },
  { id: "etxea", letra: "e", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/etxea", imagenKey: "palabras/etxea" },
  { id: "eskua", letra: "e", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/eskua", imagenKey: "palabras/eskua" },
  { id: "igela", letra: "i", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/igela", imagenKey: "palabras/igela" },
  { id: "iglu", letra: "i", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/iglu", imagenKey: "palabras/iglu" },
  { id: "izarra", letra: "i", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/izarra", imagenKey: "palabras/izarra" },
  { id: "ilargia", letra: "i", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/ilargia", imagenKey: "palabras/ilargia" },
  { id: "oilarra", letra: "o", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/oilarra", imagenKey: "palabras/oilarra" },
  { id: "otsoa", letra: "o", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/otsoa", imagenKey: "palabras/otsoa" },
  { id: "ogia", letra: "o", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/ogia", imagenKey: "palabras/ogia" },
  { id: "oina", letra: "o", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/oina", imagenKey: "palabras/oina" },
  { id: "untxia", letra: "u", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/untxia", imagenKey: "palabras/untxia" },
  { id: "urdina", letra: "u", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/urdina", imagenKey: "palabras/urdina" },
  { id: "ura", letra: "u", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/ura", imagenKey: "palabras/ura" },
  { id: "usoa", letra: "u", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/usoa", imagenKey: "palabras/usoa" },
  { id: "tarta", letra: "t", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/tarta", imagenKey: "palabras/tarta" },
  { id: "telefonoa", letra: "t", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/telefonoa", imagenKey: "palabras/telefonoa" },
  { id: "tirita", letra: "t", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/tirita", imagenKey: "palabras/tirita" },
  { id: "tomatea", letra: "t", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/tomatea", imagenKey: "palabras/tomatea" },
  { id: "tutua", letra: "t", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/tutua", imagenKey: "palabras/tutua" },
  { id: "autoa", letra: "t", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/autoa", imagenKey: "palabras/autoa" },
  { id: "aita", letra: "t", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/aita", imagenKey: "palabras/aita" },
  { id: "mateo", letra: "t", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/mateo", imagenKey: "palabras/mateo" },
  { id: "atea", letra: "t", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/atea", imagenKey: "palabras/atea" },
  { id: "kamioia", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/kamioia", imagenKey: "palabras/kamioia" },
  { id: "kea", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/kea", imagenKey: "palabras/kea" },
  { id: "kirola", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/kirola", imagenKey: "palabras/kirola" },
  { id: "komikia", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/komikia", imagenKey: "palabras/komikia" },
  { id: "kuadernoa", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/kuadernoa", imagenKey: "palabras/kuadernoa" },
  { id: "kometa", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/kometa", imagenKey: "palabras/kometa" },
  { id: "katua", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/katua", imagenKey: "palabras/katua" },
  { id: "katea", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/katea", imagenKey: "palabras/katea" },
  { id: "kotoia", letra: "k", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/kotoia", imagenKey: "palabras/kotoia" },
  { id: "lamia", letra: "l", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/lamia", imagenKey: "palabras/lamia" },
  { id: "lehoia", letra: "l", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/lehoia", imagenKey: "palabras/lehoia" },
  { id: "limoia", letra: "l", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/limoia", imagenKey: "palabras/limoia" },
  { id: "luma", letra: "l", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/luma", imagenKey: "palabras/luma" },
  { id: "kaiola", letra: "l", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/kaiola", imagenKey: "palabras/kaiola" },
  { id: "meloia", letra: "l", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/meloia", imagenKey: "palabras/meloia" },
  { id: "mailua", letra: "l", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/mailua", imagenKey: "palabras/mailua" },
  { id: "baloia", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/baloia", imagenKey: "palabras/baloia" },
  { id: "begia", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/begia", imagenKey: "palabras/begia" },
  { id: "bi", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/bi", imagenKey: "palabras/bi" },
  { id: "bota", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/bota", imagenKey: "palabras/bota" },
  { id: "burua", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/burua", imagenKey: "palabras/burua" },
  { id: "balea", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/balea", imagenKey: "palabras/balea" },
  { id: "bibotea", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/bibotea", imagenKey: "palabras/bibotea" },
  { id: "botika", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/botika", imagenKey: "palabras/botika" },
  { id: "bikotea", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/bikotea", imagenKey: "palabras/bikotea" },
  { id: "botoia", letra: "b", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/botoia", imagenKey: "palabras/botoia" },
  { id: "patata", letra: "p", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/patata", imagenKey: "palabras/patata" },
  { id: "pelikula", letra: "p", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/pelikula", imagenKey: "palabras/pelikula" },
  { id: "pilota", letra: "p", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/pilota", imagenKey: "palabras/pilota" },
  { id: "pozik", letra: "p", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/pozik", imagenKey: "palabras/pozik" },
  { id: "puxika", letra: "p", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/puxika", imagenKey: "palabras/puxika" },
  { id: "lapikoa", letra: "p", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/lapikoa", imagenKey: "palabras/lapikoa" },
  { id: "tipula", letra: "p", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/tipula", imagenKey: "palabras/tipula" },
  { id: "potolo", letra: "p", tipo: "repaso", inicio: true, ancla: false, audioKey: "palabras/potolo", imagenKey: "palabras/potolo" },
  { id: "polita", letra: "p", tipo: "repaso", inicio: true, ancla: false, audioKey: "palabras/polita", imagenKey: "palabras/polita" },
  { id: "dadoa", letra: "d", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/dadoa", imagenKey: "palabras/dadoa" },
  { id: "denda", letra: "d", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/denda", imagenKey: "palabras/denda" },
  { id: "dirua", letra: "d", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/dirua", imagenKey: "palabras/dirua" },
  { id: "domino", letra: "d", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/domino", imagenKey: "palabras/domino" },
  { id: "dutxa", letra: "d", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/dutxa", imagenKey: "palabras/dutxa" },
  { id: "diana", letra: "d", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/diana", imagenKey: "palabras/diana" },
  { id: "diadema", letra: "d", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/diadema", imagenKey: "palabras/diadema" },
  { id: "natura", letra: "n", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/natura", imagenKey: "palabras/natura" },
  { id: "neska", letra: "n", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/neska", imagenKey: "palabras/neska" },
  { id: "ninia", letra: "n", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/ninia", imagenKey: "palabras/ninia" },
  { id: "nota", letra: "n", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/nota", imagenKey: "palabras/nota" },
  { id: "nuklearra", letra: "n", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/nuklearra", imagenKey: "palabras/nuklearra" },
  { id: "kanoa", letra: "n", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/kanoa", imagenKey: "palabras/kanoa" },
  { id: "pianoa", letra: "n", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/pianoa", imagenKey: "palabras/pianoa" },
  { id: "nekatuta", letra: "n", tipo: "repaso", inicio: true, ancla: false, audioKey: "palabras/nekatuta", imagenKey: "palabras/nekatuta" },
  { id: "labana", letra: "n", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/labana", imagenKey: "palabras/labana" },
  { id: "farola", letra: "f", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/farola", imagenKey: "palabras/farola" },
  { id: "festa", letra: "f", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/festa", imagenKey: "palabras/festa" },
  { id: "fideo", letra: "f", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/fideo", imagenKey: "palabras/fideo" },
  { id: "foka", letra: "f", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/foka", imagenKey: "palabras/foka" },
  { id: "futbola", letra: "f", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/futbola", imagenKey: "palabras/futbola" },
  { id: "familia", letra: "f", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/familia", imagenKey: "palabras/familia" },
  { id: "foku", letra: "f", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/foku", imagenKey: "palabras/foku" },
  { id: "gaileta", letra: "g", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/gaileta", imagenKey: "palabras/gaileta" },
  { id: "gela", letra: "g", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/gela", imagenKey: "palabras/gela" },
  { id: "gibela", letra: "g", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/gibela", imagenKey: "palabras/gibela" },
  { id: "gorila", letra: "g", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/gorila", imagenKey: "palabras/gorila" },
  { id: "gutuna", letra: "g", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/gutuna", imagenKey: "palabras/gutuna" },
  { id: "negua", letra: "g", tipo: "repaso", inicio: false, ancla: false, audioKey: "palabras/negua", imagenKey: "palabras/negua" },
  { id: "ura", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/ura", imagenKey: "palabras/ura" },
  { id: "lorea", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/lorea", imagenKey: "palabras/lorea" },
  { id: "haria", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/haria", imagenKey: "palabras/haria" },
  { id: "loroa", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/loroa", imagenKey: "palabras/loroa" },
  { id: "garuna", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/garuna", imagenKey: "palabras/garuna" },
  { id: "piramidea", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/piramidea", imagenKey: "palabras/piramidea" },
  { id: "oreina", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/oreina", imagenKey: "palabras/oreina" },
  { id: "haragia", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/haragia", imagenKey: "palabras/haragia" },
  { id: "euria", letra: "r", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/euria", imagenKey: "palabras/euria" },
  { id: "arraina", letra: "rr", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/arraina", imagenKey: "palabras/arraina" },
  { id: "erregea", letra: "rr", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/erregea", imagenKey: "palabras/erregea" },
  { id: "iturria", letra: "rr", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/iturria", imagenKey: "palabras/iturria" },
  { id: "borrokatu", letra: "rr", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/borrokatu", imagenKey: "palabras/borrokatu" },
  { id: "errugbia", letra: "rr", tipo: "base", inicio: false, ancla: true, audioKey: "palabras/errugbia", imagenKey: "palabras/errugbia" },
  { id: "janaria", letra: "j", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/janaria", imagenKey: "palabras/janaria" },
  { id: "jendea", letra: "j", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/jendea", imagenKey: "palabras/jendea" },
  { id: "jirafa", letra: "j", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/jirafa", imagenKey: "palabras/jirafa" },
  { id: "jolasa", letra: "j", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/jolasa", imagenKey: "palabras/jolasa" },
  { id: "judo", letra: "j", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/judo", imagenKey: "palabras/judo" },
  { id: "jaia", letra: "j", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/jaia", imagenKey: "palabras/jaia" },
  { id: "jarabea", letra: "j", tipo: "base", inicio: true, ancla: true, audioKey: "palabras/jarabea", imagenKey: "palabras/jarabea" },
];

/** Grupos de repaso que faltan por concretar. */
export const REPASOS_PENDIENTES = ["mtk", "lbp", "dnf"] as const;
