/**
 * Logica pura de las actividades de vocales (sin DOM, sin React).
 * Las opciones siempre son las cinco vocales; no hay distractores inventados.
 */
import type { PalabraVocal, Vocal } from "@/lib/vocales";
import { VOCALES } from "@/lib/vocales";
import { barajar } from "./pasos";

export interface RondaVocal {
  objetivo: Vocal;
  opciones: Vocal[];
}

export interface RondaPalabraVocal {
  objetivo: PalabraVocal;
  opciones: Vocal[];
}

export interface RondaBusquedaVocal {
  objetivo: Vocal;
  letras: Vocal[];
}

export interface RondaMemoriaVocal {
  secuencia: Vocal[];
  duracionMs: number;
}

/** Cuadricula de busqueda: 25 letras y 5 copias de la vocal objetivo. */
export const TOTAL_LETRAS_BUSQUEDA = 25;
export const COPIAS_OBJETIVO_BUSQUEDA = 5;

/** Actividades de vocales con correccion automatica. */
export const ACTIVIDADES_VOCALES_PUNTUABLES = [
  "escuchar",
  "inicial",
  "buscar",
  "memoria",
] as const;

/** Niveles de memoria: longitud, numero de rondas y tiempo de presentacion. */
export const NIVELES_MEMORIA = [
  { longitud: 2, rondas: 2, duracionMs: 3000 },
  { longitud: 3, rondas: 4, duracionMs: 3500 },
  { longitud: 4, rondas: 6, duracionMs: 4000 },
] as const;

/** Las cinco vocales barajadas; la correcta siempre esta entre ellas. */
export function opcionesDeVocal(semilla: number): Vocal[] {
  return barajar(VOCALES, semilla);
}

/** Rondas de letras: cada vuelta recorre las cinco barajadas. */
export function rondasDeVocales(total: number, semilla: number): Vocal[] {
  const rondas: Vocal[] = [];
  let vuelta = 0;
  while (rondas.length < total) {
    for (const vocal of barajar(VOCALES, semilla + vuelta)) {
      rondas.push(vocal);
      if (rondas.length >= total) break;
    }
    vuelta += 1;
  }
  return rondas;
}

/**
 * Rondas de palabra -> vocal inicial. Con 20 palabras y total 20 cada una
 * aparece una vez; si se pide mas, se vuelve a barajar.
 */
export function rondasDePalabrasVocales(
  palabras: readonly PalabraVocal[],
  total: number,
  semilla: number
): RondaPalabraVocal[] {
  if (palabras.length === 0) return [];
  const objetivos: PalabraVocal[] = [];
  let vuelta = 0;
  while (objetivos.length < total) {
    for (const palabra of barajar(palabras, semilla + vuelta)) {
      objetivos.push(palabra);
      if (objetivos.length >= total) break;
    }
    vuelta += 1;
  }

  return objetivos.map((objetivo, indice) => ({
    objetivo,
    opciones: opcionesDeVocal(semilla + indice * 3 + 1),
  }));
}

/**
 * Cuadricula 5x5 con cinco copias de la vocal objetivo y el resto repartido
 * entre las otras cuatro vocales. Se baraja para que las copias no queden
 * siempre en las mismas posiciones.
 */
export function cuadriculaDeVocal(
  objetivo: Vocal,
  semilla: number,
  total: number = TOTAL_LETRAS_BUSQUEDA,
  copias: number = COPIAS_OBJETIVO_BUSQUEDA
): Vocal[] {
  const letras: Vocal[] = Array.from({ length: Math.min(copias, total) }, () => objetivo);
  const otras = VOCALES.filter((vocal) => vocal !== objetivo);
  let indice = 0;

  while (letras.length < total) {
    letras.push(otras[indice % otras.length]);
    indice += 1;
  }

  return barajar(letras, semilla);
}

/** Cinco rondas de busqueda, una por vocal, con su cuadricula ya barajada. */
export function rondasDeBusqueda(
  semilla: number,
  total: number = VOCALES.length
): RondaBusquedaVocal[] {
  return rondasDeVocales(total, semilla).map((objetivo, indice) => ({
    objetivo,
    letras: cuadriculaDeVocal(objetivo, semilla + indice * 11 + 3),
  }));
}

/** Secuencia sin vocales repetidas: la memoria se centra en el orden. */
export function secuenciaDeMemoria(longitud: number, semilla: number): Vocal[] {
  return barajar(VOCALES, semilla).slice(0, Math.min(longitud, VOCALES.length));
}

/**
 * Dos rondas de 2 vocales, cuatro de 3 y seis de 4.
 * Se agrupan por nivel para que el nino practique varias veces antes de subir.
 */
export function rondasDeMemoria(semilla: number): RondaMemoriaVocal[] {
  return NIVELES_MEMORIA.flatMap((nivel, nivelIndice) =>
    Array.from({ length: nivel.rondas }, (_, rondaIndice) => ({
      secuencia: secuenciaDeMemoria(
        nivel.longitud,
        semilla + nivelIndice * 101 + rondaIndice * 7
      ),
      duracionMs: nivel.duracionMs,
    }))
  );
}
