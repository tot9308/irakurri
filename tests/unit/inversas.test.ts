import { describe, expect, it } from "vitest";
import {
  CONTRASTES_INVERSAS,
  LETRAS_INVERSAS,
  contrastesDeLetra,
  palabrasConImagenDeLetra,
  tieneInversas,
} from "@/lib/inversas";
import {
  opcionesDeSilabasInversas,
  rondasDeContrastes,
  rondasDePalabrasInversas,
} from "@/lib/leccion/inversas";

describe("inversas", () => {
  it("solo ofrece n, l, r y s", () => {
    expect(LETRAS_INVERSAS).toEqual(["n", "l", "r", "s"]);
    expect(tieneInversas("n")).toBe(true);
    expect(tieneInversas("m")).toBe(false);
  });

  it("genera los cinco contrastes de cada letra", () => {
    const contrastes = contrastesDeLetra("n");
    expect(contrastes).toHaveLength(5);
    expect(contrastes[0]).toMatchObject({
      inversa: "an",
      directa: "na",
    });
    expect(CONTRASTES_INVERSAS).toHaveLength(20);
  });

  it("encuentra las palabras con imagen que contienen inversa", () => {
    expect(palabrasConImagenDeLetra("n").map((p) => p.id)).toEqual(["untxia"]);
    expect(palabrasConImagenDeLetra("r").map((p) => p.id)).toEqual([
      "armiarma",
      "erlea",
      "urdina",
    ]);
  });

  it("genera rondas y opciones con la correcta incluida", () => {
    const contrastes = contrastesDeLetra("n");
    const rondas = rondasDeContrastes(contrastes, 10, 3);
    expect(rondas).toHaveLength(10);
    rondas.forEach((ronda) =>
      expect(contrastes.map((c) => c.id)).toContain(ronda.id)
    );

    const opciones = opcionesDeSilabasInversas(contrastes[0], contrastes, 4, 5);
    expect(opciones).toHaveLength(4);
    expect(opciones).toContain("an");
    expect(new Set(opciones).size).toBe(4);
  });

  it("genera imagen + tres palabras distintas", () => {
    const objetivos = palabrasConImagenDeLetra("r");
    const rondas = rondasDePalabrasInversas(
      objetivos,
      objetivos,
      6,
      11
    );
    expect(rondas).toHaveLength(6);
    rondas.forEach((ronda) => {
      expect(ronda.opciones).toHaveLength(3);
      expect(ronda.opciones.map((p) => p.id)).toContain(ronda.objetivo.id);
      expect(new Set(ronda.opciones.map((p) => p.id)).size).toBe(3);
    });
  });
});
