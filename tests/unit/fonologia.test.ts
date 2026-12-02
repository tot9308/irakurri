import { describe, expect, it } from "vitest";
import {
  ORDEN_FONEMAS,
  fonemasTrabajadosHasta,
  palabraUsaSoloFonemasTrabajados,
  segmentarGrafemas,
} from "@/lib/fonologia";

describe("filtro fonologico", () => {
  it("mantiene unida la progresion acordada", () => {
    expect(ORDEN_FONEMAS[0]).toBe("m");
    expect(ORDEN_FONEMAS.at(-1)).toBe("tz");
  });

  it("separa digrafos como una unidad", () => {
    expect(segmentarGrafemas("arraina")).toEqual([
      "a",
      "rr",
      "a",
      "i",
      "n",
      "a",
    ]);
    expect(segmentarGrafemas("txartela")).toEqual([
      "tx",
      "a",
      "r",
      "t",
      "e",
      "l",
      "a",
    ]);
  });

  it("solo permite fonemas trabajados hasta la letra actual", () => {
    const permitidosT = fonemasTrabajadosHasta("t");
    expect(permitidosT.has("m")).toBe(true);
    expect(permitidosT.has("k")).toBe(true);
    expect(permitidosT.has("t")).toBe(true);
    expect(permitidosT.has("r")).toBe(false);
    expect(permitidosT.has("s")).toBe(false);
  });

  it("acepta palabras con vocales y rechaza grafemas posteriores", () => {
    expect(palabraUsaSoloFonemasTrabajados("tomatea", "t")).toBe(true);
    expect(palabraUsaSoloFonemasTrabajados("autoa", "t")).toBe(true);
    expect(palabraUsaSoloFonemasTrabajados("tarta", "t")).toBe(false);
    expect(palabraUsaSoloFonemasTrabajados("telefonoa", "t")).toBe(false);
  });

  it("distingue r de rr", () => {
    expect(palabraUsaSoloFonemasTrabajados("arraina", "r")).toBe(false);
    expect(palabraUsaSoloFonemasTrabajados("arraina", "rr")).toBe(true);
    expect(palabraUsaSoloFonemasTrabajados("ura", "r")).toBe(true);
  });
});
