import { barajar } from "./pasos";
import type {
  ContrasteInversa,
  PalabraInversa,
} from "@/lib/inversas";

export type VistaInversa = "presentacion" | "entzun" | "irudia";

export const VISTAS_INVERSAS: readonly VistaInversa[] = [
  "presentacion",
  "entzun",
  "irudia",
];

/** Solo las actividades con correccion automatica. */
export const VISTAS_INVERSAS_PUNTUABLES = [
  "entzun",
  "irudia",
] as const satisfies readonly VistaInversa[];

export const ETIQUETAS_INVERSAS: Record<VistaInversa, string> = {
  presentacion: "Aurkezpena",
  entzun: "Entzun eta aukeratu",
  irudia: "Irudia eta hitza",
};

export function clavePasoInversa(vista: VistaInversa): string {
  return `inversas:${vista}`;
}

export interface RondaPalabraInversa {
  objetivo: PalabraInversa;
  opciones: PalabraInversa[];
}

/** Rondas de contrastes, ciclando hasta `total`. */
export function rondasDeContrastes(
  contrastes: readonly ContrasteInversa[],
  total: number,
  semilla: number
): ContrasteInversa[] {
  if (contrastes.length === 0) return [];
  const rondas: ContrasteInversa[] = [];
  let vuelta = 0;
  while (rondas.length < total) {
    for (const contraste of barajar(contrastes, semilla + vuelta)) {
      rondas.push(contraste);
      if (rondas.length >= total) break;
    }
    vuelta += 1;
  }
  return rondas;
}

/** Opciones de silabas para el ejercicio auditivo, incluida la correcta. */
export function opcionesDeSilabasInversas(
  objetivo: ContrasteInversa,
  contrastes: readonly ContrasteInversa[],
  cuantas: number,
  semilla: number
): string[] {
  const pool = contrastes.flatMap((contraste) => [
    contraste.inversa,
    contraste.directa,
  ]);
  const otras = barajar(
    pool.filter((silaba) => silaba !== objetivo.inversa),
    semilla
  ).slice(0, Math.max(0, cuantas - 1));
  return barajar([objetivo.inversa, ...otras], semilla + 7);
}

/**
 * Rondas de imagen -> palabra. Los distractores pueden venir de cualquier
 * letra del modulo; lo importante es que la imagen objetivo no se repita.
 */
export function rondasDePalabrasInversas(
  objetivos: readonly PalabraInversa[],
  distractores: readonly PalabraInversa[],
  total: number,
  semilla: number
): RondaPalabraInversa[] {
  if (objetivos.length === 0) return [];
  const rondas: RondaPalabraInversa[] = [];
  let vuelta = 0;
  while (rondas.length < total) {
    for (const objetivo of barajar(objetivos, semilla + vuelta)) {
      const otras = barajar(
        distractores.filter(
          (palabra) => palabra.id !== objetivo.id
        ),
        semilla + vuelta + 1
      ).slice(0, 2);
      rondas.push({
        objetivo,
        opciones: barajar([objetivo, ...otras], semilla + vuelta + 9),
      });
      if (rondas.length >= total) break;
    }
    vuelta += 1;
  }
  return rondas;
}
