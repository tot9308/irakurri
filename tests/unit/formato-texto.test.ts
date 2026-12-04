import { describe, expect, it } from "vitest";
import { esFormatoTexto, formatearTexto } from "@/lib/formato-texto";

describe("formato del texto", () => {
  it("reconoce solo los formatos previstos", () => {
    expect(esFormatoTexto("minuskula")).toBe(true);
    expect(esFormatoTexto("maiuskula")).toBe(true);
    expect(esFormatoTexto("nahasia")).toBe(true);
    expect(esFormatoTexto("otro")).toBe(false);
    expect(esFormatoTexto(null)).toBe(false);
  });

  it("convierte a minuscula y mayuscula", () => {
    expect(formatearTexto("aTeA", "minuskula")).toBe("atea");
    expect(formatearTexto("aTeA", "maiuskula")).toBe("ATEA");
  });

  it("en nahasia mezcla palabras completas y respeta espacios y signos", () => {
    const vocales = formatearTexto("a e i o u", "nahasia");
    expect(vocales).toMatch(/^[A-Za-z] [A-Za-z] [A-Za-z] [A-Za-z] [A-Za-z]$/);
    expect(vocales).toMatch(/[A-Z]/);
    expect(vocales).toMatch(/[a-z]/);
    expect(formatearTexto("ma me mi mo mu", "nahasia")).toMatch(
      /^(ma|MA) (me|ME) (mi|MI) (mo|MO) (mu|MU)$/
    );
    expect(formatearTexto("atea", "nahasia")).toMatch(/^(atea|ATEA)$/);
    expect(formatearTexto("a-b", "nahasia")).toMatch(/^[Aa]-[Bb]$/);
  });

  it("no alterna letras dentro de una misma palabra", () => {
    expect(formatearTexto("mamua", "nahasia")).toMatch(/^(mamua|MAMUA)$/);
    expect(formatearTexto("mamua", "nahasia", 1)).toMatch(/^(mamua|MAMUA)$/);
  });

  it("la semilla mezcla listas de opciones de forma determinista", () => {
    const primera = formatearTexto("a", "nahasia", 0);
    const segunda = formatearTexto("a", "nahasia", 1);
    expect(primera).not.toBe(segunda);
    expect(formatearTexto("a", "nahasia", 0)).toBe(primera);
    expect(formatearTexto("e", "nahasia", 1)).toMatch(/^(e|E)$/);
  });
});
