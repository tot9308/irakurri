/**
 * Formato de presentacion del texto de lectura.
 * `nahasia` alterna palabras completas, no letras dentro de una palabra:
 * `ma ME mi MO` si; `mU` no.
 */

export type FormatoTexto = "minuskula" | "maiuskula" | "nahasia";

export const FORMATOS_TEXTO: readonly { id: FormatoTexto; etiqueta: string }[] = [
  { id: "minuskula", etiqueta: "Minuskula" },
  { id: "maiuskula", etiqueta: "Maiuskula" },
  { id: "nahasia", etiqueta: "Nahasia" },
];

/** Clave versionada; si cambia el formato guardado, se ignora. */
export const CLAVE_FORMATO_TEXTO = "irakurri:formato:v1";

export function esFormatoTexto(valor: unknown): valor is FormatoTexto {
  return (
    typeof valor === "string" &&
    FORMATOS_TEXTO.some((formato) => formato.id === valor)
  );
}

/**
 * Aplica el formato a un texto.
 * - En `nahasia`, cada palabra completa se muestra en mayuscula o minuscula.
 *   La eleccion es pseudoaleatoria pero determinista: misma palabra y misma
 *   semilla producen el mismo resultado, sin romper la hidratacion.
 * - Los espacios, guiones y signos no cuentan como palabras.
 * - `semilla` permite variar la mezcla en listas de opciones y cuadriculas.
 */
export function formatearTexto(
  texto: string,
  formato: FormatoTexto,
  semilla = 0
): string {
  if (formato === "minuskula") return texto.toLocaleLowerCase("eu");
  if (formato === "maiuskula") return texto.toLocaleUpperCase("eu");

  let posicionPalabra = 0;
  return texto
    .split(/(\p{L}+)/u)
    .map((parte) => {
      if (!/\p{L}/u.test(parte)) return parte;
      const mayuscula = mezclaMayuscula(parte, semilla, posicionPalabra);
      posicionPalabra += 1;
      return mayuscula
        ? parte.toLocaleUpperCase("eu")
        : parte.toLocaleLowerCase("eu");
    })
    .join("");
}

/**
 * Hash estable (FNV-1a + avalancha) para elegir la caja de una palabra.
 * Es determinista para que servidor y cliente pinten lo mismo.
 */
function mezclaMayuscula(texto: string, semilla: number, posicion: number): boolean {
  let hash = 2166136261;
  for (const caracter of texto.toLocaleLowerCase("eu")) {
    hash ^= caracter.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  const desplazamiento = (posicion * 0x9e3779b1) >>> 0;
  hash ^= ((semilla >>> 0) + desplazamiento) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909) >>> 0;
  hash ^= hash >>> 16;
  return ((hash >>> 1) & 1) === 1;
}

/** Lectura segura: SSR y almacenamiento no disponible devuelven nahasia. */
export function leerFormatoTexto(): FormatoTexto {
  if (typeof window === "undefined") return "nahasia";
  try {
    const guardado = window.localStorage.getItem(CLAVE_FORMATO_TEXTO);
    return esFormatoTexto(guardado) ? guardado : "nahasia";
  } catch {
    return "nahasia";
  }
}

/** Persistencia tolerante a cuota llena o navegacion privada. */
export function guardarFormatoTexto(formato: FormatoTexto): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CLAVE_FORMATO_TEXTO, formato);
  } catch {
    // El formato sigue activo durante la sesion aunque no se pueda guardar.
  }
}
