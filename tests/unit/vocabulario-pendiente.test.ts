import { describe, expect, it } from "vitest";
import {
  REPASOS_PENDIENTES,
  VOCABULARIO_PENDIENTE,
} from "@/lib/vocabulario-pendiente";
import { palabrasDeFonema } from "@/lib/palabras";

const LETRAS = [
  "a",
  "e",
  "i",
  "o",
  "u",
  "t",
  "k",
  "l",
  "b",
  "p",
  "d",
  "n",
  "f",
  "g",
  "r",
  "rr",
  "j",
];

describe("vocabulario pendiente", () => {
  it("contiene todas las entradas normalizadas y una sola ilargia", () => {
    expect(VOCABULARIO_PENDIENTE).toHaveLength(109);
    expect(VOCABULARIO_PENDIENTE.filter((p) => p.id === "ilargia")).toHaveLength(1);
    expect(VOCABULARIO_PENDIENTE.some((p) => p.id === "i")).toBe(false);
    expect(LETRAS).toEqual([...new Set(VOCABULARIO_PENDIENTE.map((p) => p.letra))]);
  });

  it("no repite una palabra dentro de la misma letra y usa claves compartidas", () => {
    const claves = VOCABULARIO_PENDIENTE.map((p) => `${p.letra}/${p.id}`);
    expect(new Set(claves).size).toBe(claves.length);
    VOCABULARIO_PENDIENTE.forEach((palabra) => {
      expect(palabra.id).toMatch(/^[a-z]+$/);
      expect(palabra.audioKey).toBe(`palabras/${palabra.id}`);
      expect(palabra.imagenKey).toBe(`palabras/${palabra.id}`);
    });
  });

  it("marca las palabras base y las anclas de r y rr", () => {
    VOCABULARIO_PENDIENTE.forEach((palabra) => {
      if (palabra.tipo === "repaso") {
        expect(palabra.ancla).toBe(false);
        return;
      }
      expect(palabra.ancla).toBe(true);
      if (palabra.letra === "rr") {
        expect(palabra.inicio).toBe(false);
        expect(palabra.id.includes("rr")).toBe(true);
      } else if (palabra.letra === "r") {
        expect(palabra.inicio).toBe(false);
        expect(palabra.id.includes("r")).toBe(true);
      } else {
        expect(palabra.inicio).toBe(true);
        expect(palabra.id.startsWith(palabra.letra)).toBe(true);
      }
    });
  });

  it("unifica meloi en la leccion de la m y en el vocabulario de la l", () => {
    expect(palabrasDeFonema("m").map((p) => p.id)).toContain("meloi");
    expect(VOCABULARIO_PENDIENTE.map((p) => p.id)).toContain("meloi");
    expect(VOCABULARIO_PENDIENTE.map((p) => p.id)).not.toContain("meloia");
  });

  it("detecta las palabras que se comparten entre lecciones", () => {
    const cuenta = new Map<string, number>();
    VOCABULARIO_PENDIENTE.forEach((palabra) => {
      cuenta.set(palabra.id, (cuenta.get(palabra.id) ?? 0) + 1);
    });
    const duplicadas = [...cuenta.entries()]
      .filter(([, veces]) => veces > 1)
      .map(([id]) => id)
      .sort();
    expect(duplicadas).toEqual(["arraina", "atea", "ura"]);
    expect(REPASOS_PENDIENTES).toEqual(["mtk", "lbp", "dnf"]);
  });
});
