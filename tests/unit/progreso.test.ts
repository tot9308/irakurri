import { describe, it, expect, beforeEach } from "vitest";
import {
  CLAVE_PROGRESO,
  fonemasCompletados,
  guardarProgreso,
  leerProgreso,
  marcarPalabraCompletada,
  marcarPasoCompletado,
  marcarSecuenciaCompletada,
  pasosDeFonema,
  promedioEstrellasDeFonema,
  registrarResultado,
  resultadosDeFonema,
  tieneResultadosCompletos,
} from "@/lib/progreso";

type AlmacenFalso = Pick<Storage, "getItem" | "setItem"> & {
  datos: Map<string, string>;
  fallarAlGuardar: boolean;
};

function crearAlmacen(): AlmacenFalso {
  const datos = new Map<string, string>();
  return {
    datos,
    fallarAlGuardar: false,
    getItem(clave: string) {
      return datos.has(clave) ? (datos.get(clave) as string) : null;
    },
    setItem(clave: string, valor: string) {
      if (this.fallarAlGuardar) throw new Error("QuotaExceededError");
      datos.set(clave, valor);
    },
  };
}

let almacen: AlmacenFalso;

beforeEach(() => {
  almacen = crearAlmacen();
});

describe("progreso", () => {
  it("empieza vacio", () => {
    expect(leerProgreso(almacen)).toEqual({});
    expect(fonemasCompletados(almacen)).toEqual({});
  });

  it("marca la secuencia de un fonema sin tocar los demas", () => {
    marcarSecuenciaCompletada("m", almacen);
    expect(leerProgreso(almacen).m.secuenciaCompletada).toBe(true);
    expect(leerProgreso(almacen).k).toBeUndefined();
    expect(fonemasCompletados(almacen)).toEqual({ m: true });
  });

  it("no duplica palabras completadas", () => {
    marcarPalabraCompletada("m", "mamu", almacen);
    marcarPalabraCompletada("m", "mamu", almacen);
    marcarPalabraCompletada("m", "mami", almacen);
    expect(leerProgreso(almacen).m.palabrasCompletadas).toEqual(["mamu", "mami"]);
  });

  it("no rompe con JSON corrupto", () => {
    almacen.datos.set(CLAVE_PROGRESO, "{no-es-json");
    expect(leerProgreso(almacen)).toEqual({});
  });

  it("descarta registros con forma invalida", () => {
    almacen.datos.set(
      CLAVE_PROGRESO,
      JSON.stringify({ m: { secuenciaCompletada: "si", palabrasCompletadas: [1, "mamu"] }, k: null })
    );
    const progreso = leerProgreso(almacen);
    expect(progreso.m).toEqual({
      secuenciaCompletada: false,
      palabrasCompletadas: ["mamu"],
      pasosCompletados: [],
      resultados: {},
    });
    expect(progreso.k).toBeUndefined();
  });

  it("no propaga errores de cuota al guardar", () => {
    almacen.fallarAlGuardar = true;
    expect(() =>
      guardarProgreso(
        {
          m: {
            secuenciaCompletada: true,
            palabrasCompletadas: [],
            pasosCompletados: [],
            resultados: {},
          },
        },
        almacen
      )
    ).not.toThrow();
    expect(leerProgreso(almacen)).toEqual({});
  });

  it("funciona sin almacen (SSR)", () => {
    expect(leerProgreso(null)).toEqual({});
    expect(() => marcarSecuenciaCompletada("m", null)).not.toThrow();
    expect(fonemasCompletados(null)).toEqual({});
  });

  it("registra pasos de la leccion sin duplicados", () => {
    marcarPasoCompletado("m", "grafema", almacen);
    marcarPasoCompletado("m", "grafema", almacen);
    marcarPasoCompletado("m", "silabak", almacen);
    expect(pasosDeFonema("m", almacen)).toEqual(["grafema", "silabak"]);
    expect(pasosDeFonema("k", almacen)).toEqual([]);
  });

  it("guarda el mejor resultado y el ultimo de un ejercicio", () => {
    registrarResultado(
      "m",
      "entzun",
      { aciertos: 10, total: 12, estrellas: 2 },
      almacen,
      1000
    );
    registrarResultado(
      "m",
      "entzun",
      { aciertos: 12, total: 12, estrellas: 3 },
      almacen,
      2000
    );
    registrarResultado(
      "m",
      "entzun",
      { aciertos: 4, total: 12, estrellas: 1 },
      almacen,
      3000
    );

    expect(resultadosDeFonema("m", almacen).entzun).toEqual({
      estrellas: 3,
      ultimo: 1,
      aciertos: 4,
      total: 12,
      actualizado: 3000,
    });
    expect(promedioEstrellasDeFonema("m", almacen)).toBe(3);
  });

  it("calcula la media de las mejores estrellas de cada actividad", () => {
    registrarResultado("m", "entzun", { aciertos: 12, total: 12, estrellas: 3 }, almacen);
    registrarResultado("m", "irudia", { aciertos: 3, total: 6, estrellas: 2 }, almacen);
    registrarResultado("m", "irudiaHitza", { aciertos: 1, total: 6, estrellas: 1 }, almacen);

    expect(promedioEstrellasDeFonema("m", almacen)).toBe(2);
    expect(resultadosDeFonema("k", almacen)).toEqual({});
  });

  it("solo considera completa una seccion con todas sus actividades puntuables", () => {
    expect(tieneResultadosCompletos({}, ["entzun"])).toBe(false);
    expect(
      tieneResultadosCompletos(
        { entzun: { estrellas: 3 } as never },
        ["entzun"]
      )
    ).toBe(true);
    expect(
      tieneResultadosCompletos(
        { entzun: { estrellas: 3 } as never },
        ["entzun", "irudia"]
      )
    ).toBe(false);
  });

  it("sanea resultados corruptos sin perder el resto del progreso", () => {
    almacen.datos.set(
      CLAVE_PROGRESO,
      JSON.stringify({
        m: {
          secuenciaCompletada: true,
          resultados: {
            entzun: { estrellas: 9 },
            irudia: { estrellas: 2, ultimo: 1, aciertos: "tres", total: 6 },
            otra: null,
          },
        },
      })
    );

    const progreso = leerProgreso(almacen);
    expect(progreso.m.secuenciaCompletada).toBe(true);
    expect(progreso.m.resultados).toEqual({
      irudia: {
        estrellas: 2,
        ultimo: 1,
        aciertos: 0,
        total: 6,
        actualizado: 0,
      },
    });
  });
});
