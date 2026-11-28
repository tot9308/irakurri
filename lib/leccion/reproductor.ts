/** Pausa entre elementos de una practica (despues de que termine el audio). */
export const PAUSA_PRACTICA_BASE_MS = 900;
export const PAUSA_PRACTICA_MINIMA_MS = 250;

/**
 * Factor de calibracion acordado para las practicas: la velocidad 1x debe
 * sonar como antes sonaba 0,75x.
 */
export const FACTOR_CALIBRACION_PRACTICA = 0.75;

/**
 * La velocidad solo cambia el silencio entre elementos; el audio nunca se
 * ralentiza para no distorsionar el modelo fonologico.
 */
export function pausaPractica(
  velocidad: number,
  baseMs: number = PAUSA_PRACTICA_BASE_MS
): number {
  const v = velocidad > 0 ? velocidad : 1;
  return Math.max(PAUSA_PRACTICA_MINIMA_MS, Math.round(baseMs / v));
}

/** Base de pausa ya calibrada para que 1x equivalga al antiguo 0,75x. */
export function pausaBaseCalibrada(baseMs: number): number {
  return Math.round(baseMs / FACTOR_CALIBRACION_PRACTICA);
}

/** True cuando la practica debe detenerse antes del elemento siguiente. */
export function esCorteDeFase(indice: number, pausaEn?: number): boolean {
  return pausaEn !== undefined && pausaEn > 0 && indice + 1 === pausaEn;
}
