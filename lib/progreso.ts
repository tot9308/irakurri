/**
 * Progreso anonimo del modo invitado en localStorage.
 * Sin datos personales, sin notas ni rankings (regla del proyecto).
 * Clave versionada para poder migrar el formato sin romper sesiones antiguas.
 */
import {
  esEstrella,
  promedioEstrellas,
  type Estrellas,
  type ResultadoEjercicio,
} from "@/lib/leccion/resultado";

export interface ResultadoProgreso {
  /** Mejor resultado historico: no baja al repetir un ejercicio. */
  estrellas: Estrellas;
  /** Resultado de la ultima pasada. */
  ultimo: Estrellas;
  aciertos: number;
  total: number;
  actualizado: number;
}

export interface ProgresoFonema {
  secuenciaCompletada: boolean;
  palabrasCompletadas: string[];
  pasosCompletados: string[];
  resultados: Record<string, ResultadoProgreso>;
}

export type Progreso = Record<string, ProgresoFonema>;

export const CLAVE_PROGRESO = "irakurri:invitado:v1";

type Almacen = Pick<Storage, "getItem" | "setItem">;

function almacenPorDefecto(): Almacen | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    // Navegacion privada o storage bloqueado por el usuario.
    return null;
  }
}

const VACIO: ProgresoFonema = {
  secuenciaCompletada: false,
  palabrasCompletadas: [],
  pasosCompletados: [],
  resultados: {},
};

function leerResultados(valor: unknown): Record<string, ResultadoProgreso> {
  if (typeof valor !== "object" || valor === null || Array.isArray(valor)) return {};
  const resultado: Record<string, ResultadoProgreso> = {};
  for (const [actividad, bruto] of Object.entries(valor as Record<string, unknown>)) {
    if (typeof bruto !== "object" || bruto === null || Array.isArray(bruto)) continue;
    const registro = bruto as Record<string, unknown>;
    if (!esEstrella(registro.estrellas)) continue;
    const ultimo = esEstrella(registro.ultimo) ? registro.ultimo : registro.estrellas;
    const aciertos =
      typeof registro.aciertos === "number" && Number.isFinite(registro.aciertos)
        ? Math.max(0, Math.floor(registro.aciertos))
        : 0;
    const total =
      typeof registro.total === "number" && Number.isFinite(registro.total)
        ? Math.max(0, Math.floor(registro.total))
        : 0;
    const actualizado =
      typeof registro.actualizado === "number" && Number.isFinite(registro.actualizado)
        ? registro.actualizado
        : 0;
    resultado[actividad] = {
      estrellas: registro.estrellas,
      ultimo,
      aciertos,
      total,
      actualizado,
    };
  }
  return resultado;
}

/** Lee y sanea el progreso: un JSON corrupto nunca rompe la app. */
export function leerProgreso(almacen: Almacen | null = almacenPorDefecto()): Progreso {
  if (!almacen) return {};
  try {
    const bruto = almacen.getItem(CLAVE_PROGRESO);
    if (!bruto) return {};
    const datos: unknown = JSON.parse(bruto);
    if (typeof datos !== "object" || datos === null) return {};

    const resultado: Progreso = {};
    for (const [fonema, valor] of Object.entries(datos as Record<string, unknown>)) {
      if (typeof valor !== "object" || valor === null) continue;
      const registro = valor as Record<string, unknown>;
      resultado[fonema] = {
        secuenciaCompletada: registro.secuenciaCompletada === true,
        palabrasCompletadas: Array.isArray(registro.palabrasCompletadas)
          ? registro.palabrasCompletadas.filter((p): p is string => typeof p === "string")
          : [],
        pasosCompletados: Array.isArray(registro.pasosCompletados)
          ? registro.pasosCompletados.filter((p): p is string => typeof p === "string")
          : [],
        resultados: leerResultados(registro.resultados),
      };
    }
    return resultado;
  } catch {
    return {};
  }
}

/** Guarda el progreso; ignora cuota llena o storage no disponible. */
export function guardarProgreso(
  progreso: Progreso,
  almacen: Almacen | null = almacenPorDefecto()
): void {
  if (!almacen) return;
  try {
    almacen.setItem(CLAVE_PROGRESO, JSON.stringify(progreso));
  } catch {
    /* cuota llena o modo privado: el progreso simplemente no persiste */
  }
}

function actualizar(
  fonema: string,
  transformar: (actual: ProgresoFonema) => ProgresoFonema,
  almacen: Almacen | null
): Progreso {
  const progreso = leerProgreso(almacen);
  progreso[fonema] = transformar(progreso[fonema] ?? VACIO);
  guardarProgreso(progreso, almacen);
  return progreso;
}

export function marcarSecuenciaCompletada(
  fonema: string,
  almacen: Almacen | null = almacenPorDefecto()
): Progreso {
  return actualizar(fonema, (actual) => ({ ...actual, secuenciaCompletada: true }), almacen);
}

export function marcarPalabraCompletada(
  fonema: string,
  palabra: string,
  almacen: Almacen | null = almacenPorDefecto()
): Progreso {
  return actualizar(
    fonema,
    (actual) =>
      actual.palabrasCompletadas.includes(palabra)
        ? actual
        : { ...actual, palabrasCompletadas: [...actual.palabrasCompletadas, palabra] },
    almacen
  );
}

export function marcarPasoCompletado(
  fonema: string,
  paso: string,
  almacen: Almacen | null = almacenPorDefecto()
): Progreso {
  return actualizar(
    fonema,
    (actual) =>
      actual.pasosCompletados.includes(paso)
        ? actual
        : { ...actual, pasosCompletados: [...actual.pasosCompletados, paso] },
    almacen
  );
}

/**
 * Guarda el resultado de un ejercicio evaluable.
 * Se conserva el mejor resultado historico y tambien el ultimo para poder
 * mostrar una evolucion sin convertir la app en una tabla de notas.
 */
export function registrarResultado(
  fonema: string,
  actividad: string,
  resultado: ResultadoEjercicio,
  almacen: Almacen | null = almacenPorDefecto(),
  ahora: number = Date.now()
): Progreso {
  return actualizar(
    fonema,
    (actual) => {
      const previo = actual.resultados[actividad];
      const mejor: Estrellas = previo
        ? (Math.max(previo.estrellas, resultado.estrellas) as Estrellas)
        : resultado.estrellas;
      return {
        ...actual,
        resultados: {
          ...actual.resultados,
          [actividad]: {
            estrellas: mejor,
            ultimo: resultado.estrellas,
            aciertos: resultado.aciertos,
            total: resultado.total,
            actualizado: ahora,
          },
        },
      };
    },
    almacen
  );
}

export function resultadosDeFonema(
  fonema: string,
  almacen: Almacen | null = almacenPorDefecto()
): Record<string, ResultadoProgreso> {
  return leerProgreso(almacen)[fonema]?.resultados ?? {};
}

/** Media de las mejores estrellas de los ejercicios evaluados de un fonema. */
export function promedioEstrellasDeFonema(
  fonema: string,
  almacen: Almacen | null = almacenPorDefecto()
): number {
  const resultados = resultadosDeFonema(fonema, almacen);
  return promedioEstrellas(
    Object.values(resultados).map((resultado) => resultado.estrellas)
  );
}

/** Solo devuelve la media si ya hay resultado en todas las actividades puntuables. */
export function tieneResultadosCompletos(
  resultados: Record<string, ResultadoProgreso>,
  actividades: readonly string[]
): boolean {
  return (
    actividades.length > 0 &&
    actividades.every((actividad) => resultados[actividad] !== undefined)
  );
}

export function pasosDeFonema(
  fonema: string,
  almacen: Almacen | null = almacenPorDefecto()
): string[] {
  return leerProgreso(almacen)[fonema]?.pasosCompletados ?? [];
}

/** Mapa fonema -> completado, para pintar el estado en el selector. */
export function fonemasCompletados(
  almacen: Almacen | null = almacenPorDefecto()
): Record<string, boolean> {
  const progreso = leerProgreso(almacen);
  return Object.fromEntries(
    Object.entries(progreso).map(([fonema, valor]) => [fonema, valor.secuenciaCompletada])
  );
}
