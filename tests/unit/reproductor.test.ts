import { describe, expect, it } from "vitest";
import {
  esCorteDeFase,
  pausaBaseCalibrada,
  pausaPractica,
} from "@/lib/leccion/reproductor";

describe("pausaPractica", () => {
  it("ajusta la pausa a la velocidad sin bajar del minimo", () => {
    expect(pausaPractica(1)).toBe(900);
    expect(pausaPractica(0.5)).toBe(1800);
    expect(pausaPractica(1.5)).toBe(600);
    expect(pausaPractica(0)).toBe(900);
    expect(pausaPractica(1, 1200)).toBe(1200);
  });

  it("calibra la base para que 1x equivalga al antiguo 0,75x", () => {
    expect(pausaBaseCalibrada(800)).toBe(1067);
    expect(pausaBaseCalibrada(1200)).toBe(1600);
    expect(pausaBaseCalibrada(1000)).toBe(1333);
  });

  it("detecta el corte entre la fase ordenada y la desordenada", () => {
    expect(esCorteDeFase(4, 5)).toBe(true);
    expect(esCorteDeFase(5, 5)).toBe(false);
    expect(esCorteDeFase(4, undefined)).toBe(false);
    expect(esCorteDeFase(4, 0)).toBe(false);
  });
});
