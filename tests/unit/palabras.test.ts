import { describe, it, expect } from "vitest";
import {
  PALABRAS,
  PALABRAS_IRAKURRI,
  PALABRAS_PRES,
  bancoDeSilabas,
  claveAudioPalabra,
  fonemasConImagen,
  palabrasConAudio,
  palabrasConAudioPermitidas,
  palabrasConImagen,
  palabrasConImagenPermitidas,
  palabrasDeFonema,
  palabrasDeRepaso,
  palabrasIrakurri,
  palabrasIrakurriConAudio,
  palabrasIrakurriConImagen,
  palabrasParaConstruir,
  palabrasPres,
  rutaImagenPalabra,
  textoPalabra,
} from "@/lib/palabras";
import {
  DURACIONES_MS,
  claveSilaba,
  claveSilabaDisponible,
  fonemasConAudio,
} from "@/lib/audio-provider/manifest";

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
      "tutua",
      "mateo",
    ]);
    expect(palabrasDeFonema("k").map((p) => p.id)).toEqual([
      "kamioia",
      "kea",
      "kirola",
      "komikia",
      "kuadernoa",
      "kometa",
      "katua",
      "katea",
      "kotoia",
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
      "bikotea",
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
      "polita",
    ]);
  });

  it("ofrece audio de b, k, l y t, y deja p pendiente", () => {
    expect(palabrasConAudio("b").map((p) => p.id)).toContain("baloia");
    expect(palabrasConAudio("t").map((p) => p.id)).toEqual([
      "tarta",
      "telefonoa",
      "tirita",
      "tomatea",
      "autoa",
      "aita",
      "atea",
      "tutua",
      "mateo",
    ]);
    expect(palabrasConAudio("k").map((p) => p.id)).toEqual([
      "kamioia",
      "kea",
      "kirola",
      "komikia",
      "kuadernoa",
      "kometa",
      "katua",
      "katea",
      "kotoia",
    ]);
    expect(palabrasConAudio("l").map((p) => p.id)).toContain("meloia");
    expect(palabrasConAudio("p")).toEqual([]);
    expect(palabrasParaConstruir("p")).toEqual([]);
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
    expect(visuales).toEqual([
      "m",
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
      "sxz",
      "tstxtz",
      "ar",
      "asaz",
      "trabadak-r",
      "trabadak-l",
    ]);
    visuales.forEach((fonema) => {
      expect(palabrasConImagen(fonema).length).toBeGreaterThanOrEqual(3);
    });
  });

  it("descompone en silabas que reconstruyen la palabra", () => {
    const grupos = new Set([
      "sxz",
      "tstxtz",
      "ar",
      "al",
      "an",
      "asaz",
      "trabadak-r",
      "trabadak-l",
    ]);
    PALABRAS.forEach((palabra) => {
      expect(textoPalabra(palabra)).toBe(palabra.id);
      expect(palabra.silabas.length).toBeGreaterThan(0);
      palabra.silabas.forEach((silaba) => {
        expect(silaba).toBe(silaba.toLowerCase());
        // Los grupos rr y algunos clusters pueden ocupar 4 caracteres.
        expect(silaba.length).toBeLessThanOrEqual(4);
      });
      if (!grupos.has(palabra.fonema)) {
        expect(palabra.silabas.some((silaba) => silaba.includes(palabra.fonema))).toBe(true);
      }
    });
  });

  it("mantiene separadas las listas pres e irakurri", () => {
    expect(palabrasPres("m").map((p) => p.id)).toEqual([
      "mamua",
      "meloi",
      "mimo",
      "momia",
      "musu",
    ]);
    expect(palabrasIrakurri("m").map((p) => p.id)).toEqual([
      "mamua",
      "umea",
      "mimo",
      "ama",
      "amama",
      "momia",
    ]);
    expect(palabrasIrakurri("t").map((p) => p.id)).toEqual([
      ...PALABRAS_IRAKURRI.t,
    ]);
    expect(PALABRAS_PRES.k).toEqual([
      "kamioia",
      "kea",
      "kirola",
      "komikia",
      "kuadernoa",
    ]);
    expect(PALABRAS_IRAKURRI.k).toContain("kometa");
  });

  it("tiene palabras suficientes para Hitzak aunque no todas tengan foto", () => {
    expect(palabrasIrakurriConAudio("k").length).toBeGreaterThanOrEqual(6);
    expect(palabrasIrakurriConAudio("t").length).toBeGreaterThanOrEqual(6);
    expect(palabrasIrakurriConImagen("trabadak-l").length).toBeGreaterThanOrEqual(5);
  });

  it("construye los repasos con las listas de irakurri y sin duplicados", () => {
    const mtk = palabrasDeRepaso("mtk").map((p) => p.id);
    expect(mtk).toContain("mamua");
    expect(mtk).toContain("atea");
    expect(mtk).toContain("kometa");
    expect(new Set(mtk).size).toBe(mtk.length);
    expect(palabrasDeRepaso("sxz").map((p) => p.id)).toContain("xakea");
    expect(palabrasDeRepaso("desconocido")).toEqual([]);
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

  it("el constructor ofrece seis palabras por letra con audio", () => {
    (["m", "b", "k", "l", "t"] as const).forEach((fonema) => {
      const construir = palabrasParaConstruir(fonema);
      expect(construir, `${fonema} debe tener seis palabras`).toHaveLength(6);
      construir.forEach((palabra) => {
        expect(claveAudioPalabra(palabra) in DURACIONES_MS).toBe(true);
      });
    });
    expect(palabrasParaConstruir("p")).toEqual([]);
  });

  it("reutiliza silabas grabadas de otra letra para construir", () => {
    expect(claveSilabaDisponible("b", "le")).toBe("l/le");
    expect(claveSilabaDisponible("b", "ta")).toBe("t/ta");
    expect(claveSilabaDisponible("b", "zz")).toBeUndefined();
  });

  it("deriva del manifest los fonemas disponibles", () => {
    expect(fonemasConAudio()).toEqual(["m", "k", "t", "l", "b"]);
  });
});
