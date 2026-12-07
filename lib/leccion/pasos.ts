import { textoPalabra, type Palabra } from "@/lib/palabras";
import { VOCALES } from "@/lib/vocales";
import PSEUDOPALABRAS_JSON from "./pseudopalabras.json";

/**
 * Progresion didactica de la letra (12 pasos), en el orden acordado:
 * grafema -> silabas -> repeticion -> palabra-ancla -> silaba en palabras ->
 * discriminacion -> pseudopalabras -> lectura -> imagen/palabra.
 */
export const PASOS = [
  "grafema",
  "silabak",
  "errepikatu",
  "anclas",
  "pres",
  "entzun",
  "silabaInicial",
  "pseudo",
  "pseudoElegir",
  "hitzak",
  "irudia",
  "irudiaHitza",
] as const;

export type PasoId = (typeof PASOS)[number];

/**
 * Pasos con resultado y estrellas.
 * `hitzak` se puntua por completar la lectura de las seis palabras.
 */
export const PASOS_PUNTUABLES = [
  "entzun",
  "silabaInicial",
  "pseudoElegir",
  "hitzak",
  "irudia",
  "irudiaHitza",
] as const satisfies readonly PasoId[];

export const ETIQUETAS: Record<PasoId, string> = {
  grafema: "Grafema",
  silabak: "Silaba: m + a = ma",
  errepikatu: "Errepikatu silabak",
  anclas: "Hitza lehenengoa",
  pres: "Silaba hitzetan",
  entzun: "Entzun eta aukeratu",
  silabaInicial: "Aukeratu lehen silaba",
  pseudo: "Entzun pseudohitzak",
  pseudoElegir: "Aukeratu pseudohitza",
  hitzak: "Irakurri hitzak",
  irudia: "Aukeratu irudia",
  irudiaHitza: "Aukeratu hitza",
};

/** Nombres cortos para los botones del menu. */
export const ETIQUETAS_CORTAS: Record<PasoId, string> = {
  grafema: "Grafema",
  silabak: "Silabak",
  errepikatu: "Errepikatu",
  anclas: "Hitza",
  pres: "Silaba hitzetan",
  entzun: "Entzun eta aukeratu",
  silabaInicial: "Lehen silaba",
  pseudo: "Entzun pseudohitzak",
  pseudoElegir: "Aukeratu pseudohitza",
  hitzak: "Irakurri",
  irudia: "Aukeratu irudia",
  irudiaHitza: "Aukeratu hitza",
};

/** Mezcla determinista (misma semilla, mismo orden): testeable. */
export function barajar<T>(elementos: readonly T[], semilla: number): T[] {
  const copia = [...elementos];
  let estado = semilla >>> 0;
  for (let i = copia.length - 1; i > 0; i -= 1) {
    estado = (estado * 1664525 + 1013904223) >>> 0;
    const j = estado % (i + 1);
    const temporal = copia[i];
    copia[i] = copia[j];
    copia[j] = temporal;
  }
  return copia;
}

/** Rondas de silabas en orden no alfabetico, ciclando hasta `total`. */
export function rondasDeSilabas(
  silabas: readonly string[],
  total: number,
  semilla: number
): string[] {
  const rondas: string[] = [];
  let vuelta = 0;
  while (rondas.length < total && silabas.length > 0) {
    for (const silaba of barajar(silabas, semilla + vuelta)) {
      rondas.push(silaba);
      if (rondas.length >= total) break;
    }
    vuelta += 1;
  }
  return rondas;
}

/** Opciones de una ronda auditiva: la correcta + distractoras, barajadas. */
export function opcionesDeSilaba(
  objetivo: string,
  silabas: readonly string[],
  cuantas: number,
  semilla: number
): string[] {
  const otras = barajar(
    silabas.filter((silaba) => silaba !== objetivo),
    semilla
  ).slice(0, Math.max(0, cuantas - 1));
  return barajar([objetivo, ...otras], semilla + 7);
}

export interface RondaPalabra {
  objetivo: Palabra;
  opciones: Palabra[];
}

/** Rondas palabra escrita -> 3 fotos. */
export function rondasDePalabras(
  palabras: readonly Palabra[],
  total: number,
  semilla: number
): RondaPalabra[] {
  if (palabras.length === 0) return [];
  const objetivo = rondasDePalabrasBase(palabras, total, semilla);
  return objetivo.map((palabra, indice) => {
    const otras = barajar(
      palabras.filter((p) => p.id !== palabra.id),
      semilla + indice
    ).slice(0, 2);
    return {
      objetivo: palabra,
      opciones: barajar([palabra, ...otras], semilla + indice * 3 + 1),
    };
  });
}

function rondasDePalabrasBase(
  palabras: readonly Palabra[],
  total: number,
  semilla: number
): Palabra[] {
  const rondas: Palabra[] = [];
  let vuelta = 0;
  while (rondas.length < total) {
    for (const palabra of barajar(palabras, semilla + vuelta)) {
      rondas.push(palabra);
      if (rondas.length >= total) break;
    }
    vuelta += 1;
  }
  return rondas;
}

/**
 * Pseudopalabras CV construidas uniendo silabas grabadas.
 * La lista vive en JSON para que el generador de audio y el runtime usen
 * exactamente la misma fuente. No se mezclan pseudopalabras entre letras.
 */
export const PSEUDOPALABRAS_POR_FONEMA: Readonly<Record<string, readonly string[]>> =
  PSEUDOPALABRAS_JSON;

/** Lista historica de la m; se mantiene para tests y compatibilidad. */
export const PSEUDOPALABRAS = PSEUDOPALABRAS_POR_FONEMA.m ?? [];

export function pseudopalabrasDeFonema(fonema: string): readonly string[] {
  return PSEUDOPALABRAS_POR_FONEMA[fonema] ?? [];
}

export interface RondaPseudopalabra {
  objetivo: string;
  opciones: string[];
}

/** Rondas "suena y elige entre las escritas" para pseudopalabras. */
export function rondasDePseudopalabras(
  total: number,
  semilla: number,
  opcionesPorRonda = 4,
  disponibles: readonly string[] = PSEUDOPALABRAS
): RondaPseudopalabra[] {
  const objetivos: string[] = [];
  let vuelta = 0;
  while (objetivos.length < total && disponibles.length > 0) {
    for (const pseudopalabra of barajar(disponibles, semilla + vuelta)) {
      objetivos.push(pseudopalabra);
      if (objetivos.length >= total) break;
    }
    vuelta += 1;
  }

  return objetivos.map((objetivo, indice) => {
    const otras = barajar(
      disponibles.filter((p) => p !== objetivo),
      semilla + indice
    ).slice(0, Math.max(0, opcionesPorRonda - 1));
    return {
      objetivo,
      opciones: barajar([objetivo, ...otras], semilla + indice * 3 + 1),
    };
  });
}

/** "mema" -> ["me", "ma"] */
export function silabasDePseudopalabra(pseudopalabra: string): string[] {
  const silabas: string[] = [];
  for (let i = 0; i < pseudopalabra.length; i += 2) {
    silabas.push(pseudopalabra.slice(i, i + 2));
  }
  return silabas;
}

/** Silaba clave que se trabaja en una palabra (la primera que contiene el fonema). */
export function silabaClavePalabra(
  palabra: Palabra,
  fonema: string
): string | undefined {
  const texto = textoPalabra(palabra);
  let elegida: { silaba: string; posicion: number } | undefined;

  for (const vocal of VOCALES) {
    const candidata = `${fonema}${vocal}`;
    const posicion = texto.indexOf(candidata);
    if (posicion === -1) continue;
    if (!elegida || posicion < elegida.posicion) {
      elegida = { silaba: candidata, posicion };
    }
  }

  if (elegida) return elegida.silaba;
  return palabra.silabas.find((silaba) => silaba.includes(fonema));
}

/** Silaba-ancla para la presentacion de palabras en la etapa Hasi. */
export function partesDePalabraConSilaba(
  palabra: Palabra,
  silabaClave: string
): { antes: string; clave: string; despues: string } | null {
  const texto = textoPalabra(palabra);
  const posicion = texto.indexOf(silabaClave);
  if (posicion === -1) return null;
  return {
    antes: texto.slice(0, posicion),
    clave: silabaClave,
    despues: texto.slice(posicion + silabaClave.length),
  };
}

/** Primera palabra disponible cuyo texto empieza por esa silaba (palabra-ancla). */
export function anclaDeSilaba(
  silaba: string,
  palabras: readonly Palabra[]
): Palabra | undefined {
  return palabras.find((palabra) => textoPalabra(palabra).startsWith(silaba));
}

/**
 * Palabra-ancla para fonemas como r/rr, donde la letra puede ir en medio.
 * Busca la silaba en cualquier posicion de la palabra.
 */
export function anclaDeSilabaEnCualquierPosicion(
  silaba: string,
  palabras: readonly Palabra[]
): Palabra | undefined {
  return palabras.find((palabra) => textoPalabra(palabra).includes(silaba));
}

/** "ma" -> { consonante: "m", vocal: "a" } */
export function combinacionSilaba(
  fonema: string,
  silaba: string
): { consonante: string; vocal: string } | null {
  if (!silaba.startsWith(fonema) || silaba.length <= fonema.length) return null;
  return { consonante: fonema, vocal: silaba.slice(fonema.length) };
}
