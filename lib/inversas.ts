import { DURACIONES_MS } from "@/lib/audio-provider/manifest";
import { VOCALES } from "@/lib/fonema/secuencia";

/**
 * Modulo de silabas inversas (VC): an/na, en/ne...
 * Solo se incluyen las letras que el equipo ha decidido trabajar: n, l, r y s.
 * Las palabras deben existir en public/img/v1/palabras; el audio completo de
 * cada palabra se grabara en public/audio/v2/palabras.
 */

export type LetraInversa = "n" | "l" | "r" | "s";

export const LETRAS_INVERSAS: readonly LetraInversa[] = ["n", "l", "r", "s"];

export interface PalabraInversa {
  /** Id y nombre del archivo de imagen. */
  id: string;
  texto: string;
  /** Silaba inversa que contiene: un, ar, er, ur, as, es... */
  silaba: string;
  audioKey: string;
  imagenKey: string;
}

export interface ContrasteInversa {
  id: string;
  letra: LetraInversa;
  vocal: (typeof VOCALES)[number];
  /** Silaba inversa: an, en, in, on, un... */
  inversa: string;
  /** Silaba directa: na, ne, ni, no, nu... */
  directa: string;
  palabras: readonly PalabraInversa[];
}

/** Palabras con imagen ya disponible y silaba inversa real. */
export const PALABRAS_INVERSAS: readonly PalabraInversa[] = [
  {
    id: "untxia",
    texto: "untxia",
    silaba: "un",
    audioKey: "palabras/untxia",
    imagenKey: "palabras/untxia",
  },
  {
    id: "armiarma",
    texto: "armiarma",
    silaba: "ar",
    audioKey: "palabras/armiarma",
    imagenKey: "palabras/armiarma",
  },
  {
    id: "erlea",
    texto: "erlea",
    silaba: "er",
    audioKey: "palabras/erlea",
    imagenKey: "palabras/erlea",
  },
  {
    id: "urdina",
    texto: "urdina",
    silaba: "ur",
    audioKey: "palabras/urdina",
    imagenKey: "palabras/urdina",
  },
  {
    id: "astoa",
    texto: "astoa",
    silaba: "as",
    audioKey: "palabras/astoa",
    imagenKey: "palabras/astoa",
  },
  {
    id: "eskua",
    texto: "eskua",
    silaba: "es",
    audioKey: "palabras/eskua",
    imagenKey: "palabras/eskua",
  },
];

export const CONTRASTES_INVERSAS: readonly ContrasteInversa[] =
  LETRAS_INVERSAS.flatMap((letra) =>
    VOCALES.map((vocal) => {
      const inversa = `${vocal}${letra}`;
      const directa = `${letra}${vocal}`;
      return {
        id: `${inversa}-${directa}`,
        letra,
        vocal,
        inversa,
        directa,
        palabras: PALABRAS_INVERSAS.filter(
          (palabra) => palabra.silaba === inversa
        ),
      };
    })
  );

/** Clave de audio de una silaba inversa o directa del modulo. */
export function claveAudioInversa(silaba: string): string {
  return `inversas/${silaba}`;
}

export function audioInversaDisponible(silaba: string): boolean {
  return claveAudioInversa(silaba) in DURACIONES_MS;
}

/** El ejercicio auditivo solo se abre cuando estan las dos silabas de todos los contrastes. */
export function hayAudioInversas(letra: LetraInversa): boolean {
  return contrastesDeLetra(letra).every(
    (contraste) =>
      audioInversaDisponible(contraste.inversa) &&
      audioInversaDisponible(contraste.directa)
  );
}

export function tieneInversas(valor: string): valor is LetraInversa {
  return (LETRAS_INVERSAS as readonly string[]).includes(valor);
}

export function contrastesDeLetra(
  letra: LetraInversa
): readonly ContrasteInversa[] {
  return CONTRASTES_INVERSAS.filter((contraste) => contraste.letra === letra);
}

export function palabrasConImagenDeLetra(
  letra: LetraInversa
): readonly PalabraInversa[] {
  return PALABRAS_INVERSAS.filter(
    (palabra) =>
      palabra.imagenKey.length > 0 &&
      contrastesDeLetra(letra).some((contraste) =>
        contraste.palabras.some((p) => p.id === palabra.id)
      )
  );
}

export function palabrasDeContraste(
  contraste: ContrasteInversa
): readonly PalabraInversa[] {
  return contraste.palabras;
}
