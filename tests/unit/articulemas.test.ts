import { describe, expect, it } from "vitest";
import {
  claveArticulema,
  rutaArticulema,
  tieneArticulema,
} from "@/lib/articulemas";

describe("articulemas", () => {
  it("comparte el articulema de s para x y z", () => {
    expect(claveArticulema("x")).toBe("s");
    expect(claveArticulema("z")).toBe("s");
    expect(rutaArticulema("x")).toBe("/img/v1/articulemas/s.png");
    expect(rutaArticulema("z")).toBe("/img/v1/articulemas/s.png");
    expect(tieneArticulema("x")).toBe(true);
    expect(tieneArticulema("z")).toBe(true);
  });

  it("comparte el articulema de tx para ts y tz", () => {
    expect(claveArticulema("ts")).toBe("tx");
    expect(claveArticulema("tz")).toBe("tx");
    expect(rutaArticulema("ts")).toBe("/img/v1/articulemas/tx.png");
    expect(rutaArticulema("tz")).toBe("/img/v1/articulemas/tx.png");
  });

  it("mantiene los articulemas propios y detecta los que faltan", () => {
    expect(rutaArticulema("m")).toBe("/img/v1/articulemas/m.png");
    expect(rutaArticulema("rr")).toBe("/img/v1/articulemas/rr.png");
    expect(tieneArticulema("h")).toBe(false);
  });
});
