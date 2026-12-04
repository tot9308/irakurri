import { describe, expect, it } from "vitest";
import {
  COPIAS_OBJETIVO_BUSQUEDA,
  TOTAL_LETRAS_BUSQUEDA,
  cuadriculaDeVocal,
  opcionesDeVocal,
  rondasDeBusqueda,
  rondasDeMemoria,
  rondasDePalabrasVocales,
  rondasDeVocales,
} from "@/lib/leccion/vocales";
import { PALABRAS_VOCALES, VOCALES } from "@/lib/vocales";

describe("actividades de vocales", () => {
  it("las rondas de letras reparten las cinco vocales sin perder ninguna", () => {
    const rondas = rondasDeVocales(10, 31);
    expect(rondas).toHaveLength(10);
    VOCALES.forEach((vocal) => {
      expect(rondas.filter((r) => r === vocal)).toHaveLength(2);
    });
  });

  it("las opciones son las cinco vocales, sin repetir", () => {
    const opciones = opcionesDeVocal(31);
    expect(opciones).toHaveLength(5);
    expect(new Set(opciones).size).toBe(5);
    VOCALES.forEach((vocal) => expect(opciones).toContain(vocal));
  });

  it("las rondas de palabras usan cada palabra una vez y cinco opciones", () => {
    const rondas = rondasDePalabrasVocales(PALABRAS_VOCALES, 20, 41);
    expect(rondas).toHaveLength(20);
    expect(new Set(rondas.map((r) => r.objetivo.id)).size).toBe(20);
    rondas.forEach((ronda) => {
      expect(ronda.opciones).toHaveLength(5);
      expect(ronda.opciones).toContain(ronda.objetivo.vocal);
    });
  });

  it("la cuadricula de busqueda tiene 25 letras y cinco copias del objetivo", () => {
    const letras = cuadriculaDeVocal("a", 71);
    expect(letras).toHaveLength(TOTAL_LETRAS_BUSQUEDA);
    expect(letras.filter((letra) => letra === "a")).toHaveLength(
      COPIAS_OBJETIVO_BUSQUEDA
    );
    VOCALES.filter((vocal) => vocal !== "a").forEach((vocal) => {
      expect(letras.filter((letra) => letra === vocal)).toHaveLength(5);
    });
    expect(cuadriculaDeVocal("a", 71)).toEqual(letras);
  });

  it("prepara cinco rondas de busqueda, una por vocal", () => {
    const rondas = rondasDeBusqueda(71);
    expect(rondas).toHaveLength(5);
    expect(new Set(rondas.map((ronda) => ronda.objetivo)).size).toBe(5);
    rondas.forEach((ronda) => {
      expect(ronda.letras).toHaveLength(TOTAL_LETRAS_BUSQUEDA);
      expect(ronda.letras).toContain(ronda.objetivo);
    });
  });

  it("la memoria agrupa 2, 3 y 4 vocales con varias rondas por nivel", () => {
    const rondas = rondasDeMemoria(83);
    expect(rondas.map((ronda) => ronda.secuencia.length)).toEqual([
      2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4,
    ]);
    expect(rondas.map((ronda) => ronda.duracionMs)).toEqual([
      3000, 3000, 3500, 3500, 3500, 3500, 4000, 4000, 4000, 4000, 4000, 4000,
    ]);
    rondas.forEach((ronda) => {
      expect(new Set(ronda.secuencia).size).toBe(ronda.secuencia.length);
      ronda.secuencia.forEach((vocal) => expect(VOCALES).toContain(vocal));
    });
  });
});
