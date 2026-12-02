import { describe, it, expect } from "vitest";
import {
  PALABRAS,
  bancoDeSilabas,
  claveAudioPalabra,
  fonemasConImagen,
  palabrasConAudio,
  palabrasConAudioPermitidas,
  palabrasConImagen,
  palabrasConImagenPermitidas,
  palabrasDeFonema,
  palabrasParaConstruir,
  rutaImagenPalabra,
  textoPalabra,
} from "@/lib/palabras";
import { DURACIONES_MS, claveSilaba, fonemasConAudio } from "@/lib/audio-provider/manifest";

describe("palabras", () => {
  it("incluye las palabras validadas de la m", () => {
    expect(palabrasDeFonema("m").map((p) => p.id)).toEqual([
      "mamua",
      "umea",
      "mimo",
      "ama",
      "amama",
      "momia",
      "meloi",
      "musu",
    ]);
  });

  it("incluye las palabras de t y k con imagen ya subida", () => {
    expect(palabrasDeFonema("t").map((p) => p.id)).toEqual([
      "tarta",
      "telefonoa",
      "tirita",
      "tomatea",
      "tunela",
      "autoa",
      "aita",
      "atea",
    ]);
    expect(palabrasDeFonema("k").map((p) => p.id)).toEqual([
      "kamioia",
      "kea",
      "kirola",
      "komikia",
      "kuadernoa",
    ]);
  });

  it("incluye las palabras de b y p con imagen ya subida", () => {
    expect(palabrasDeFonema("b").map((p) => p.id)).toEqual([
      "baloia",
      "begia",
      "bi",
      "bota",
      "burua",
      "balea",
      "bibotea",
      "botika",
      "botoia",
    ]);
    expect(palabrasDeFonema("p").map((p) => p.id)).toEqual([
      "patata",
      "pelikula",
      "pilota",
      "pozik",
      "puxika",
      "lapikoa",
      "tipula",
      "potolo",
    ]);
  });

  it("no ofrece b ni p hasta que exista su audio", () => {
    expect(palabrasConAudio("b")).toEqual([]);
    expect(palabrasConAudio("p")).toEqual([]);
    expect(palabrasParaConstruir("b")).toEqual([]);
    expect(palabrasParaConstruir("p")).toEqual([]);
  });

  it("no ofrece t ni k hasta que exista su audio", () => {
    expect(palabrasConAudio("t")).toEqual([]);
    expect(palabrasConAudio("k")).toEqual([]);
    expect(palabrasParaConstruir("t")).toEqual([]);
    expect(palabrasParaConstruir("k")).toEqual([]);
  });

  it("ofrece palabras con imagen aunque todavia no tengan audio", () => {
    expect(palabrasConImagen("d").map((p) => p.id)).toEqual([
      "dadoa",
      "denda",
      "dirua",
      "domino",
      "dutxa",
      "diana",
      "diadema",
    ]);
    expect(palabrasConImagen("r").map((p) => p.id)).toContain("haragia");
    expect(palabrasConImagen("b").map((p) => p.id)).not.toContain("bikotea");
    expect(palabrasConImagen("p").map((p) => p.id)).not.toContain("polita");
  });

  it("filtra las palabras de audio antes de ofrecerlas en los ejercicios", () => {
    expect(palabrasConAudioPermitidas("m").map((p) => p.id)).toEqual([
      "mamua",
      "umea",
      "mimo",
      "ama",
      "amama",
      "momia",
    ]);
  });

  it("filtra las palabras segun los fonemas ya trabajados", () => {
    expect(palabrasConImagenPermitidas("t").map((p) => p.id)).toEqual([
      "tomatea",
      "autoa",
      "aita",
      "atea",
    ]);
    expect(palabrasConImagenPermitidas("d").map((p) => p.id)).toEqual([
      "dadoa",
      "diadema",
    ]);
    expect(palabrasConImagenPermitidas("r").map((p) => p.id)).toContain("ura");
    expect(palabrasConImagenPermitidas("rr").map((p) => p.id)).toContain("arraina");
  });

  it("solo abre la vista visual para letras con al menos tres fotos", () => {
    const visuales = fonemasConImagen();
    expect(visuales).toEqual(["m", "t", "k", "l", "b", "p", "d", "n", "f", "g", "r", "rr", "j"]);
    visuales.forEach((fonema) => {
      expect(palabrasConImagen(fonema).length).toBeGreaterThanOrEqual(3);
    });
  });

  it("descompone en silabas que reconstruyen la palabra", () => {
    PALABRAS.forEach((palabra) => {
      expect(textoPalabra(palabra)).toBe(palabra.id);
      expect(palabra.silabas.length).toBeGreaterThan(0);
      palabra.silabas.forEach((silaba) => {
        expect(silaba).toBe(silaba.toLowerCase());
        // Los grupos rr y algunos clusters pueden ocupar 4 caracteres.
        expect(silaba.length).toBeLessThanOrEqual(4);
      });
      expect(palabra.silabas.some((silaba) => silaba.includes(palabra.fonema))).toBe(true);
    });
  });

  it("solo ofrece palabras con grabacion completa, nunca unidas por silabas", () => {
    const disponibles = palabrasConAudio("m");
    expect(disponibles.map((p) => p.id)).toEqual([
      "mamua",
      "umea",
      "mimo",
      "ama",
      "amama",
      "momia",
      "meloi",
      "musu",
    ]);
    disponibles.forEach((palabra) => {
      expect(claveAudioPalabra(palabra) in DURACIONES_MS).toBe(true);
    });
  });

  it("construye la ruta de la foto versionada", () => {
    expect(rutaImagenPalabra("mimo", "png")).toBe("/img/v1/palabras/mimo.png");
  });

  it("permite una clave de audio compartida para palabras repetidas", () => {
    const compartida = { ...PALABRAS[0], audioKey: "palabras/mamua" };
    expect(claveAudioPalabra(compartida)).toBe("palabras/mamua");
  });

  it("el banco no duplica y limita los distractores", () => {
    const banco = bancoDeSilabas(["a", "ma", "ma"], ["ma", "me", "mi", "mo"], 2);
    expect(banco).toEqual(["a", "ma", "me", "mi"]);
    expect(new Set(banco).size).toBe(banco.length);
  });

  it("las vocales usan la clave compartida, no la del fonema", () => {
    expect(claveSilaba("m", "a")).toBe("vocales/a");
    expect(claveSilaba("m", "ma")).toBe("m/ma");
  });

  it("el constructor solo usa palabras con todas sus silabas grabadas", () => {
    const construir = palabrasParaConstruir("m").map((p) => p.id);
    expect(construir).toContain("mimo");
    expect(construir).not.toContain("meloi");
    expect(construir).not.toContain("musu");
    construir.forEach((id) => {
      const palabra = palabrasDeFonema("m").find((p) => p.id === id);
      expect(palabra).toBeDefined();
      if (!palabra) return;
      expect(claveAudioPalabra(palabra) in DURACIONES_MS).toBe(true);
    });
  });

  it("deriva del manifest los fonemas disponibles", () => {
    expect(fonemasConAudio()).toEqual(["m"]);
  });
});
