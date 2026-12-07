import { describe, it, expect } from "vitest";
import {
  PASOS,
  PASOS_PUNTUABLES,
  PSEUDOPALABRAS,
  PSEUDOPALABRAS_POR_FONEMA,
  anclaDeSilaba,
  anclaDeSilabaEnCualquierPosicion,
  barajar,
  combinacionSilaba,
  opcionesDeSilaba,
  partesDePalabraConSilaba,
  pseudopalabrasDeFonema,
  rondasDePalabras,
  rondasDePseudopalabras,
  rondasDeSilabas,
  silabaClavePalabra,
  silabasDePseudopalabra,
} from "@/lib/leccion/pasos";
import { DURACIONES_MS, claveSilaba } from "@/lib/audio-provider/manifest";
import { palabrasConAudio, palabrasDeFonema, textoPalabra } from "@/lib/palabras";

const SILABAS = ["ma", "me", "mi", "mo", "mu"];
const PALABRAS = palabrasDeFonema("m");

describe("leccion de la letra", () => {
  it("define los pasos en el orden acordado", () => {
    expect(PASOS).toEqual([
      "grafema",
      "silabak",
      "errepikatu",
      "anclas",
      "pres",
      "entzun",
      "silabaInicial",
      "pseudo",
      "pseudoElegir",
      "hitzak",
      "irudia",
      "irudiaHitza",
    ]);
  });

  it("baraja de forma determinista y conserva los elementos", () => {
    expect(barajar(SILABAS, 42)).toEqual(barajar(SILABAS, 42));
    expect([...barajar(SILABAS, 7)].sort()).toEqual([...SILABAS].sort());
    expect(barajar(SILABAS, 1)).not.toEqual(SILABAS);
  });

  it("genera 12 rondas de repeticion con las cinco silabas", () => {
    const rondas = rondasDeSilabas(SILABAS, 12, 3);
    expect(rondas).toHaveLength(12);
    rondas.forEach((ronda) => expect(SILABAS).toContain(ronda));
    expect(rondas.slice(0, 5).sort()).toEqual([...SILABAS].sort());
  });

  it("cada ronda auditiva tiene la correcta y cuatro distractoras sin repetir", () => {
    const opciones = opcionesDeSilaba("mu", SILABAS, 5, 11);
    expect(opciones).toHaveLength(5);
    expect(opciones).toContain("mu");
    expect(new Set(opciones).size).toBe(5);
  });

  it("genera rondas palabra escrita -> 3 fotos sin repetir opciones", () => {
    const rondas = rondasDePalabras(PALABRAS, 6, 5);
    expect(rondas).toHaveLength(6);
    rondas.forEach((ronda) => {
      expect(ronda.opciones).toHaveLength(3);
      expect(ronda.opciones.map((p) => p.id)).toContain(ronda.objetivo.id);
      expect(new Set(ronda.opciones.map((p) => p.id)).size).toBe(3);
    });
  });

  it("descompone pseudopalabras CV", () => {
    expect(silabasDePseudopalabra("mema")).toEqual(["me", "ma"]);
    expect(silabasDePseudopalabra("mumo")).toEqual(["mu", "mo"]);
    PSEUDOPALABRAS.forEach((pseudo) => {
      expect(silabasDePseudopalabra(pseudo).join("")).toBe(pseudo);
    });
  });

  it("genera rondas de pseudopalabras con cuatro opciones escritas", () => {
    const rondas = rondasDePseudopalabras(6, 13);
    expect(rondas).toHaveLength(6);
    rondas.forEach((ronda) => {
      expect(ronda.opciones).toHaveLength(4);
      expect(ronda.opciones).toContain(ronda.objetivo);
      expect(new Set(ronda.opciones).size).toBe(4);
    });
  });

  it("no mezcla pseudopalabras entre fonemas", () => {
    expect(pseudopalabrasDeFonema("k")).toEqual([
      "kako",
      "keki",
      "keku",
      "kiku",
      "kuke",
      "kuko",
    ]);
    expect(pseudopalabrasDeFonema("b")).toEqual([
      "bebi",
      "bibu",
      "bubo",
      "boba",
      "bebu",
      "bube",
    ]);
    expect(pseudopalabrasDeFonema("l")).toEqual([
      "leli",
      "lilu",
      "lulo",
      "lola",
      "lelu",
      "lule",
    ]);
    const rondas = rondasDePseudopalabras(3, 5, 4, pseudopalabrasDeFonema("t"));
    rondas.forEach((ronda) => {
      expect(pseudopalabrasDeFonema("t")).toContain(ronda.objetivo);
      expect(ronda.opciones.every((opcion) => pseudopalabrasDeFonema("t").includes(opcion))).toBe(
        true
      );
    });
  });

  it("genera todas las pseudopalabras uniendo silabas grabadas", () => {
    Object.entries(PSEUDOPALABRAS_POR_FONEMA).forEach(([fonema, pseudopalabras]) => {
      pseudopalabras.forEach((pseudopalabra) => {
        expect(
          DURACIONES_MS[`pseudohitzak/${pseudopalabra}`],
          `falta el audio de ${pseudopalabra}`
        ).toBeDefined();
        silabasDePseudopalabra(pseudopalabra).forEach((silaba) => {
          expect(
            claveSilaba(fonema, silaba) in DURACIONES_MS,
            `falta la silaba ${fonema}/${silaba} para ${pseudopalabra}`
          ).toBe(true);
        });
      });
    });
  });

  it("puntua Hitzak al completar la lectura", () => {
    expect(PASOS_PUNTUABLES).toContain("hitzak");
  });

  it("encuentra la palabra-ancla por el inicio del texto", () => {
    const ancla = anclaDeSilaba("ma", PALABRAS);
    expect(ancla?.silabas[0]).toBe("ma");
    // Si hay ancla, empieza por esa silaba; si no, no se inventa.
    SILABAS.forEach((silaba) => {
      const encontrada = anclaDeSilaba(silaba, PALABRAS);
      if (encontrada) expect(textoPalabra(encontrada).startsWith(silaba)).toBe(true);
    });
  });

  it("extrae la silaba clave que se trabaja en una palabra", () => {
    const buscar = (id: string, fonema: string) => {
      const palabra = palabrasDeFonema(fonema).find((candidata) => candidata.id === id);
      expect(palabra).toBeDefined();
      return palabra ? silabaClavePalabra(palabra, fonema) : undefined;
    };

    expect(buscar("mamua", "m")).toBe("ma");
    expect(buscar("momia", "m")).toBe("mo");
    expect(buscar("tarta", "t")).toBe("ta");
    expect(buscar("kuadernoa", "k")).toBe("ku");
    expect(buscar("ura", "r")).toBe("ra");
    expect(buscar("arraina", "rr")).toBe("rra");

    const mamua = palabrasDeFonema("m").find((palabra) => palabra.id === "mamua");
    expect(mamua).toBeDefined();
    if (mamua) {
      expect(partesDePalabraConSilaba(mamua, "ma")).toEqual({
        antes: "",
        clave: "ma",
        despues: "mua",
      });
    }
  });

  it("encuentra anclas de b y p por el inicio del texto", () => {
    const anclasB = ["ba", "be", "bi", "bo", "bu"];
    const anclasP = ["pa", "pe", "pi", "po", "pu"];
    expect(anclasB.map((silaba) => anclaDeSilaba(silaba, palabrasDeFonema("b"))?.id)).toEqual([
      "baloia",
      "begia",
      "bi",
      "bota",
      "burua",
    ]);
    expect(anclasP.map((silaba) => anclaDeSilaba(silaba, palabrasDeFonema("p"))?.id)).toEqual([
      "patata",
      "pelikula",
      "pilota",
      "pozik",
      "puxika",
    ]);
  });

  it("encuentra anclas de t y k aunque la silaba ortografica sea mas larga", () => {
    expect(anclaDeSilaba("ta", palabrasDeFonema("t"))?.id).toBe("tarta");
    expect(anclaDeSilaba("ku", palabrasDeFonema("k"))?.id).toBe("kuadernoa");

    const anclasT = ["ta", "te", "ti", "to", "tu"];
    const anclasK = ["ka", "ke", "ki", "ko", "ku"];
    expect(anclasT.map((silaba) => anclaDeSilaba(silaba, palabrasDeFonema("t"))?.id)).toEqual([
      "tarta",
      "telefonoa",
      "tirita",
      "tomatea",
      "tunela",
    ]);
    expect(anclasK.map((silaba) => anclaDeSilaba(silaba, palabrasDeFonema("k"))?.id)).toEqual([
      "kamioia",
      "kea",
      "kirola",
      "komikia",
      "kuadernoa",
    ]);
  });

  it("encuentra el ancla en cualquier posicion para r y rr", () => {
    const palabrasR = [
      { id: "ura", fonema: "r", silabas: ["u", "ra"] },
      { id: "arraina", fonema: "rr", silabas: ["a", "rrai", "na"] },
    ];
    expect(anclaDeSilaba("ra", palabrasR)?.id).not.toBe("ura");
    expect(anclaDeSilabaEnCualquierPosicion("ra", palabrasR)?.id).toBe("ura");
    expect(anclaDeSilabaEnCualquierPosicion("rra", palabrasR)?.id).toBe(
      "arraina"
    );
  });

  it("toda silaba de la m tiene palabra-ancla", () => {
    const palabras = palabrasConAudio("m");
    ["ma", "me", "mi", "mo", "mu"].forEach((silaba) => {
      const ancla = anclaDeSilaba(silaba, palabras);
      expect(ancla, `falta ancla para ${silaba}`).toBeDefined();
      expect(ancla?.silabas[0]).toBe(silaba);
    });
  });

  it("separa consonante y vocal de la silaba", () => {
    expect(combinacionSilaba("m", "ma")).toEqual({ consonante: "m", vocal: "a" });
    expect(combinacionSilaba("m", "mu")).toEqual({ consonante: "m", vocal: "u" });
    expect(combinacionSilaba("m", "m")).toBeNull();
    expect(combinacionSilaba("m", "ka")).toBeNull();
  });
});
