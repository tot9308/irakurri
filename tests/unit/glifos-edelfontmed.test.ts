import { describe, expect, it } from "vitest";
import { GLIFOS_EDELFONTMED } from "@/lib/glifos-edelfontmed";

const LETRAS = ["a", "A", "e", "E", "i", "I", "o", "O", "u", "U"];

describe("glifos de Edelfontmed", () => {
  it("tiene un glifo real para cada caja", () => {
    expect(Object.keys(GLIFOS_EDELFONTMED).sort()).toEqual([...LETRAS].sort());
  });

  it("todos los glifos son rutas SVG validas", () => {
    LETRAS.forEach((letra) => {
      const glifo =
        GLIFOS_EDELFONTMED[letra as keyof typeof GLIFOS_EDELFONTMED];
      expect(glifo).toMatch(/^M/);
      expect(glifo).not.toMatch(/NaN|Infinity/);
    });
  });
});
