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

  it("en nahasia alterna palabras completas y respeta espacios y signos", () => {
    expect(formatearTexto("a e i o u", "nahasia")).toBe("a E i O u");
    expect(formatearTexto("ma me mi mo mu", "nahasia")).toBe("ma ME mi MO mu");
    expect(formatearTexto("atea", "nahasia")).toBe("atea");
    expect(formatearTexto("atea", "nahasia", 1)).toBe("ATEA");
    expect(formatearTexto("a-b", "nahasia")).toBe("a-B");
  });

  it("no alterna letras dentro de una misma palabra", () => {
    expect(formatearTexto("mamua", "nahasia")).toBe("mamua");
    expect(formatearTexto("mamua", "nahasia", 1)).toBe("MAMUA");
  });

  it("la semilla desplaza la alternancia en listas de opciones", () => {
    expect(formatearTexto("a", "nahasia", 0)).toBe("a");
    expect(formatearTexto("a", "nahasia", 1)).toBe("A");
    expect(formatearTexto("e", "nahasia", 1)).toBe("E");
  });
});
