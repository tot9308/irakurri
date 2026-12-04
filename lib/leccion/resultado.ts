/**
 * Resultado cualitativo de un ejercicio. Sin notas numericas ni rankings:
 * solo estrellas (3 = todo bien, 2 = mayoria, 1 = menos de la mitad).
 */
export type Estrellas = 1 | 2 | 3;

export interface ResultadoEjercicio {
  aciertos: number;
  total: number;
  estrellas: Estrellas;
}

export function esEstrella(valor: unknown): valor is Estrellas {
  return valor === 1 || valor === 2 || valor === 3;
}

export function estrellas(aciertos: number, total: number): Estrellas {
  if (total <= 0) return 1;
  const proporcion = aciertos / total;
  if (proporcion >= 1) return 3;
  if (proporcion >= 0.5) return 2;
  return 1;
}

/** Media de resultados; se redondea a media estrella para la representacion. */
export function promedioEstrellas(valores: readonly Estrellas[]): number {
  if (valores.length === 0) return 0;
  const suma = valores.reduce((total, valor) => total + valor, 0);
  return Math.round((suma / valores.length) * 2) / 2;
}

export function mensajeResultado(valor: Estrellas): string {
  if (valor === 3) return "Bikain!";
  if (valor === 2) return "Oso ondo!";
  return "Ondo! Segi praktikatzen.";
}
