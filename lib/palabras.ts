import {
  DURACIONES_MS,
  claveAudio,
  claveSilabaDisponible,
} from "@/lib/audio-provider/manifest";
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
  { id: "jarabea", fonema: "j", silabas: ["ja", "ra", "be", "a"], audioKey: "palabras/jarabea" },
  // T: lista actualizada de pres/irakurri.
  { id: "tutua", fonema: "t", silabas: ["tu", "tu", "a"], audioKey: "palabras/tutua" },
  { id: "mateo", fonema: "t", silabas: ["ma", "te", "o"], audioKey: "palabras/mateo" },
  // K: lista actualizada de irakurri.
  { id: "kometa", fonema: "k", silabas: ["ko", "me", "ta"], audioKey: "palabras/kometa" },
  { id: "katua", fonema: "k", silabas: ["ka", "tu", "a"], audioKey: "palabras/katua" },
  { id: "katea", fonema: "k", silabas: ["ka", "te", "a"], audioKey: "palabras/katea" },
  { id: "kotoia", fonema: "k", silabas: ["ko", "toi", "a"], audioKey: "palabras/kotoia" },
  // L: lista actualizada de pres/irakurri.
  { id: "lo", fonema: "l", silabas: ["lo"], audioKey: "palabras/lo", imagenKey: "palabras/lo" },
  { id: "meloia", fonema: "l", silabas: ["me", "loi", "a"], audioKey: "palabras/meloia" },
  // B y P: palabras que faltaban en la lista de irakurri.
  { id: "bikotea", fonema: "b", silabas: ["bi", "ko", "te", "a"], audioKey: "palabras/bikotea" },
  { id: "polita", fonema: "p", silabas: ["po", "li", "ta"], audioKey: "palabras/polita" },
  // SXZ: grupo de lectura s/x/z.
  { id: "sagua", fonema: "sxz", silabas: ["sa", "gu", "a"], audioKey: "palabras/sagua", imagenKey: "palabras/sagua" },
  { id: "semaforoa", fonema: "sxz", silabas: ["se", "ma", "fo", "ro", "a"], audioKey: "palabras/semaforoa", imagenKey: "palabras/semaforoa" },
  { id: "xilofonoa", fonema: "sxz", silabas: ["xi", "lo", "fo", "no", "a"], audioKey: "palabras/xilofonoa", imagenKey: "palabras/xilofonoa" },
  { id: "soka", fonema: "sxz", silabas: ["so", "ka"], audioKey: "palabras/soka", imagenKey: "palabras/soka" },
  { id: "zubia", fonema: "sxz", silabas: ["zu", "bi", "a"], audioKey: "palabras/zubia", imagenKey: "palabras/zubia" },
  { id: "xakea", fonema: "sxz", silabas: ["xa", "ke", "a"], audioKey: "palabras/xakea", imagenKey: "palabras/xakea" },
  { id: "pailazoa", fonema: "sxz", silabas: ["pai", "la", "zo", "a"], audioKey: "palabras/pailazoa", imagenKey: "palabras/pailazoa" },
  { id: "sabela", fonema: "sxz", silabas: ["sa", "be", "la"], audioKey: "palabras/sabela", imagenKey: "palabras/sabela" },
  { id: "zarata", fonema: "sxz", silabas: ["za", "ra", "ta"], audioKey: "palabras/zarata", imagenKey: "palabras/zarata" },
  // TSTXTZ: grupo de lectura ts/tx/tz.
  { id: "bihotza", fonema: "tstxtz", silabas: ["bi", "ho", "tza"], audioKey: "palabras/bihotza", imagenKey: "palabras/bihotza" },
  { id: "txerria", fonema: "tstxtz", silabas: ["txe", "rri", "a"], audioKey: "palabras/txerria", imagenKey: "palabras/txerria" },
  { id: "tximeleta", fonema: "tstxtz", silabas: ["txi", "me", "le", "ta"], audioKey: "palabras/tximeleta", imagenKey: "palabras/tximeleta" },
  { id: "otsoa", fonema: "tstxtz", silabas: ["o", "tso", "a"], audioKey: "palabras/otsoa", imagenKey: "palabras/otsoa" },
  { id: "itsulapikoa", fonema: "tstxtz", silabas: ["i", "tsu", "la", "pi", "ko", "a"], audioKey: "palabras/itsulapikoa", imagenKey: "palabras/itsulapikoa" },
  { id: "motxila", fonema: "tstxtz", silabas: ["mo", "txi", "la"], audioKey: "palabras/motxila", imagenKey: "palabras/motxila" },
  { id: "txoria", fonema: "tstxtz", silabas: ["txo", "ri", "a"], audioKey: "palabras/txoria", imagenKey: "palabras/txoria" },
  { id: "zuhaitza", fonema: "tstxtz", silabas: ["zu", "hai", "tza"], audioKey: "palabras/zuhaitza", imagenKey: "palabras/zuhaitza" },
  { id: "itsasoa", fonema: "tstxtz", silabas: ["i", "tsa", "so", "a"], audioKey: "palabras/itsasoa", imagenKey: "palabras/itsasoa" },
  // Inversas de lectura: ar, al, an y as/az.
  { id: "ardia", fonema: "ar", silabas: ["ar", "di", "a"], audioKey: "palabras/ardia", imagenKey: "palabras/ardia" },
  { id: "erdia", fonema: "ar", silabas: ["er", "di", "a"], audioKey: "palabras/erdia", imagenKey: "palabras/erdia" },
  { id: "irteera", fonema: "ar", silabas: ["ir", "te", "e", "ra"], audioKey: "palabras/irteera", imagenKey: "palabras/irteera" },
  { id: "ordua", fonema: "ar", silabas: ["or", "du", "a"], audioKey: "palabras/ordua", imagenKey: "palabras/ordua" },
  { id: "urmaela", fonema: "ar", silabas: ["ur", "ma", "e", "la"], audioKey: "palabras/urmaela", imagenKey: "palabras/urmaela" },
  { id: "aldaketa", fonema: "al", silabas: ["al", "da", "ke", "ta"], audioKey: "palabras/aldaketa", imagenKey: "palabras/aldaketa" },
  { id: "landarea", fonema: "an", silabas: ["lan", "da", "re", "a"], audioKey: "palabras/landarea", imagenKey: "palabras/landarea" },
  { id: "ondo", fonema: "an", silabas: ["on", "do"], audioKey: "palabras/ondo", imagenKey: "palabras/ondo" },
  { id: "interesgarria", fonema: "an", silabas: ["in", "te", "res", "ga", "rri", "a"], audioKey: "palabras/interesgarria" },
  { id: "azkena", fonema: "asaz", silabas: ["az", "ke", "na"], audioKey: "palabras/azkena", imagenKey: "palabras/azkena" },
  { id: "eskua", fonema: "asaz", silabas: ["es", "ku", "a"], audioKey: "palabras/eskua", imagenKey: "palabras/eskua" },
  { id: "izkina", fonema: "asaz", silabas: ["iz", "ki", "na"], audioKey: "palabras/izkina", imagenKey: "palabras/izkina" },
  { id: "ostadarra", fonema: "asaz", silabas: ["os", "ta", "da", "rra"], audioKey: "palabras/ostadarra", imagenKey: "palabras/ostadarra" },
  { id: "uztaila", fonema: "asaz", silabas: ["uz", "tai", "la"], audioKey: "palabras/uztaila", imagenKey: "palabras/uztaila" },
  // Trabadak: r y l.
  { id: "zebra", fonema: "trabadak-r", silabas: ["ze", "bra"], audioKey: "palabras/zebra", imagenKey: "palabras/zebra" },
  { id: "trena", fonema: "trabadak-r", silabas: ["tre", "na"], audioKey: "palabras/trena", imagenKey: "palabras/trena" },
  { id: "printzesa", fonema: "trabadak-r", silabas: ["prin", "tze", "sa"], audioKey: "palabras/printzesa", imagenKey: "palabras/printzesa" },
  { id: "mikrofonoa", fonema: "trabadak-r", silabas: ["mi", "kro", "fo", "no", "a"], audioKey: "palabras/mikrofonoa", imagenKey: "palabras/mikrofonoa" },
  { id: "deabrua", fonema: "trabadak-r", silabas: ["de", "a", "bru", "a"], audioKey: "palabras/deabrua", imagenKey: "palabras/deabrua" },
  { id: "brokolia", fonema: "trabadak-r", silabas: ["bro", "ko", "li", "a"], audioKey: "palabras/brokolia", imagenKey: "palabras/brokolia" },
  { id: "dragoia", fonema: "trabadak-r", silabas: ["dra", "goi", "a"], audioKey: "palabras/dragoia", imagenKey: "palabras/dragoia" },
  { id: "platera", fonema: "trabadak-l", silabas: ["pla", "te", "ra"], audioKey: "palabras/platera", imagenKey: "palabras/platera" },
  { id: "atleta", fonema: "trabadak-l", silabas: ["a", "tle", "ta"], audioKey: "palabras/atleta", imagenKey: "palabras/atleta" },
  { id: "klipa", fonema: "trabadak-l", silabas: ["kli", "pa"], audioKey: "palabras/klipa", imagenKey: "palabras/klipa" },
  { id: "blokea", fonema: "trabadak-l", silabas: ["blo", "ke", "a"], audioKey: "palabras/blokea", imagenKey: "palabras/blokea" },
  { id: "kluba", fonema: "trabadak-l", silabas: ["klu", "ba"], audioKey: "palabras/kluba" },
  { id: "flamenkoa", fonema: "trabadak-l", silabas: ["fla", "men", "ko", "a"], audioKey: "palabras/flamenkoa", imagenKey: "palabras/flamenkoa" },
];

/**
 * Categorias editoriales de cada letra.
 * `pres` presenta silabas dentro de palabras reales y alimenta los dos
 * ejercicios nuevos; `irakurri` alimenta el bloque Erabili.
 * Una palabra puede estar en las dos categorias.
 */
export type CategoriaPalabra = "pres" | "irakurri";

export const PALABRAS_PRES: Readonly<Record<string, readonly string[]>> = {
  m: ["mamua", "meloi", "mimo", "momia", "musu"],
  t: ["tarta", "telefonoa", "tirita", "tomatea", "tutua"],
  k: ["kamioia", "kea", "kirola", "komikia", "kuadernoa"],
  l: ["lamia", "lehoia", "limoia", "lo", "luma"],
  b: ["baloia", "begia", "bi", "bota", "burua"],
  p: ["patata", "pelikula", "pilota", "pozik", "puxika"],
  d: ["dadoa", "denda", "dirua", "domino", "dutxa"],
  n: ["natura", "neska", "ninia", "nota", "nuklearra"],
  f: ["farola", "festa", "fideo", "foka", "futbola"],
  g: ["gaileta", "gela", "gibela", "gorila", "gutuna"],
  r: ["ura", "lorea", "haria", "loroa", "garuna"],
  rr: ["arraina", "erregea", "iturria", "borrokatu", "errugbia"],
  j: ["janaria", "jendea", "jirafa", "jolasa", "judo"],
  sxz: ["sagua", "semaforoa", "xilofonoa", "soka", "zubia"],
  tstxtz: ["bihotza", "txerria", "tximeleta", "otsoa", "itsulapikoa"],
  ar: ["ardia", "erdia", "irteera", "ordua", "urmaela"],
  al: ["aldaketa"],
  an: ["landarea", "ondo", "interesgarria"],
  asaz: ["azkena", "eskua", "izkina", "ostadarra", "uztaila"],
  "trabadak-r": ["zebra", "trena", "printzesa", "mikrofonoa", "deabrua"],
  "trabadak-l": ["platera", "atleta", "klipa", "blokea", "kluba"],
};

export const PALABRAS_IRAKURRI: Readonly<Record<string, readonly string[]>> = {
  m: ["mamua", "umea", "mimo", "ama", "amama", "momia"],
  t: ["autoa", "aita", "mateo", "atea", "tomatea", "tutua"],
  k: ["kometa", "katua", "katea", "kotoia", "kamioia", "kea", "komikia"],
  l: ["kaiola", "meloia", "mailua", "lamia", "lehoia", "limoia", "lo", "luma"],
  b: ["balea", "bibotea", "botika", "bikotea", "botoia", "baloia", "bi", "bota"],
  p: ["lapikoa", "tipula", "potolo", "polita", "patata", "pelikula", "pilota"],
  d: ["diana", "diadema", "dadoa", "domino"],
  n: ["kanoa", "pianoa", "nekatuta", "labana", "ninia", "nota"],
  f: ["familia", "foku", "foka", "fideo"],
  g: ["gaileta", "gela", "gibela", "gutuna", "negua"],
  r: ["piramidea", "oreina", "haragia", "euria", "ura", "lorea", "haria", "loroa", "garuna"],
  rr: ["arraina", "erregea", "iturria", "borrokatu"],
  j: ["jaia", "jarabea", "janaria", "judo", "jirafa"],
  sxz: ["sagua", "semaforoa", "xilofonoa", "soka", "zubia", "xakea", "pailazoa", "sabela", "zarata"],
  tstxtz: ["bihotza", "txerria", "tximeleta", "otsoa", "itsulapikoa", "motxila", "txoria", "zuhaitza", "itsasoa"],
  ar: ["ardia", "erdia", "irteera", "ordua", "urmaela"],
  al: [],
  an: [],
  asaz: ["azkena", "eskua", "izkina", "ostadarra", "uztaila"],
  "trabadak-r": ["zebra", "trena", "printzesa", "mikrofonoa", "deabrua", "brokolia", "dragoia"],
  "trabadak-l": ["platera", "atleta", "klipa", "blokea", "kluba", "flamenkoa"],
};

/** Repasos de tres letras; se alimentan de las listas de `irakurri`. */
export interface Repaso {
  id: string;
  letras: readonly string[];
  etiqueta: string;
}

export const REPASOS: readonly Repaso[] = [
  { id: "mtk", letras: ["m", "t", "k"], etiqueta: "m · t · k" },
  { id: "lbp", letras: ["l", "b", "p"], etiqueta: "l · b · p" },
  { id: "dnf", letras: ["d", "n", "f"], etiqueta: "d · n · f" },
  { id: "grj", letras: ["g", "r", "j"], etiqueta: "g · r · j" },
  { id: "sxz", letras: ["sxz"], etiqueta: "s · x · z" },
  { id: "tstxtz", letras: ["tstxtz"], etiqueta: "ts · tx · tz" },
];

export function palabraPorId(id: string): Palabra | undefined {
  return PALABRAS.find((palabra) => palabra.id === id);
}

export function palabrasDeCategoria(
  fonema: string,
  categoria: CategoriaPalabra
): Palabra[] {
  const lista = categoria === "pres" ? PALABRAS_PRES[fonema] : PALABRAS_IRAKURRI[fonema];
  return (lista ?? []).flatMap((id) => {
    const palabra = palabraPorId(id);
    return palabra ? [palabra] : [];
  });
}

export function palabrasPres(fonema: string): Palabra[] {
  return palabrasDeCategoria(fonema, "pres");
}

export function palabrasIrakurri(fonema: string): Palabra[] {
  return palabrasDeCategoria(fonema, "irakurri");
}

/** Repaso: union de las listas de irakurri de sus letras, sin duplicados. */
export function palabrasDeRepaso(id: string): Palabra[] {
  const repaso = REPASOS.find((candidato) => candidato.id === id);
  if (!repaso) return [];
  if (repaso.letras.length === 1) return palabrasIrakurri(repaso.letras[0]);
  const vistas = new Set<string>();
  return repaso.letras.flatMap((letra) =>
    palabrasIrakurri(letra).filter((palabra) => {
      if (vistas.has(palabra.id)) return false;
      vistas.add(palabra.id);
      return true;
    })
  );
}

function conAudio(palabras: readonly Palabra[]): Palabra[] {
  return palabras.filter((palabra) => claveAudioPalabra(palabra) in DURACIONES_MS);
}

export function palabrasPresConAudio(fonema: string): Palabra[] {
  return conAudio(palabrasPres(fonema));
}

export function palabrasIrakurriConAudio(fonema: string): Palabra[] {
  return conAudio(palabrasIrakurri(fonema));
}

export function palabrasPresConAudioPermitidas(fonema: string): Palabra[] {
  return palabrasPresConAudio(fonema).filter((palabra) =>
    palabraUsaSoloFonemasTrabajados(textoPalabra(palabra), fonema)
  );
}

export function palabrasIrakurriConAudioPermitidas(fonema: string): Palabra[] {
  return palabrasIrakurriConAudio(fonema).filter((palabra) =>
    palabraUsaSoloFonemasTrabajados(textoPalabra(palabra), fonema)
  );
}

/** Palabras de `irakurri` con foto, sin filtrar por progresion. */
export function palabrasIrakurriConImagen(fonema: string): Palabra[] {
  return palabrasIrakurri(fonema).filter((palabra) => palabra.imagenKey !== undefined);
}

export function palabrasIrakurriConImagenPermitidas(fonema: string): Palabra[] {
  return palabrasIrakurriConImagen(fonema).filter((palabra) =>
    palabraUsaSoloFonemasTrabajados(textoPalabra(palabra), fonema)
  );
}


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

const FONEMAS_AUDIO_POR_LETRA = new Set(["b", "k", "l", "t"]);

export function claveAudioPalabra(palabra: Palabra): string {
  if (FONEMAS_AUDIO_POR_LETRA.has(palabra.fonema)) {
    return claveAudio(palabra.fonema, textoPalabra(palabra));
  }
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
 * Para el constructor: la palabra debe tener grabacion completa (suena al
 * entrar). Las fichas usan la silaba propia o, si no existe, la misma silaba
 * grabada en otra letra. Se ordenan primero las palabras con menos fichas
 * pendientes y se ofrecen seis por sesion.
 */
export const MAX_PALABRAS_CONSTRUIR = 6;

export function palabrasParaConstruir(fonema: string): Palabra[] {
  return palabrasIrakurriConAudio(fonema)
    .map((palabra, orden) => ({
      palabra,
      orden,
      faltantes: palabra.silabas.filter(
        (silaba) => claveSilabaDisponible(palabra.fonema, silaba) === undefined
      ).length,
    }))
    .sort((a, b) => a.faltantes - b.faltantes || a.orden - b.orden)
    .slice(0, MAX_PALABRAS_CONSTRUIR)
    .map(({ palabra }) => palabra);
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
