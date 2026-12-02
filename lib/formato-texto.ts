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
 * - En `nahasia`, la primera palabra es minuscula y despues alterna por palabra.
 * - Los espacios, guiones y signos no cuentan para la alternancia.
 * - `semilla` permite desfasar la alternancia en listas de opciones.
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
      const mayuscula = (posicionPalabra + semilla) % 2 === 1;
      posicionPalabra += 1;
      return mayuscula
        ? parte.toLocaleUpperCase("eu")
        : parte.toLocaleLowerCase("eu");
    })
    .join("");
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
