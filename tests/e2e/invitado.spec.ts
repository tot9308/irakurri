import { expect, test, type Page } from "@playwright/test";

const SILABAS = ["ma", "me", "mi", "mo", "mu"];
const TODAS_LAS_PALABRAS = [
  "mamua",
  "umea",
  "mimo",
  "ama",
  "amama",
  "momia",
  "meloi",
  "musu",
];

// Audio stubbeado: la secuencia y el constructor se miden por estado, no por sonido.
test.beforeEach(async ({ page }) => {
  await page.route("**/audio/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "audio/mpeg",
      body: Buffer.alloc(0),
    })
  );
});

async function elegirM(page: Page) {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "m", exact: true }).click();
}

async function entrarEnSecuencia(page: Page) {
  await elegirM(page);
  await page.getByRole("button", { name: /Segida/ }).click();
}

async function entrarEnPalabras(page: Page, palabraObjetivo?: string) {
  if (palabraObjetivo) {
    // Marca el resto como hechas para que el constructor empiece en la palabra buscada.
    const completadas = TODAS_LAS_PALABRAS.filter((p) => p !== palabraObjetivo);
    await page.addInitScript(
      (datos) => {
        const { clave, ids } = datos as { clave: string; ids: string[] };
        localStorage.setItem(
          clave,
          JSON.stringify({ m: { secuenciaCompletada: true, palabrasCompletadas: ids } })
        );
      },
      { clave: "irakurri:invitado:v1", ids: completadas }
    );
  }
  await elegirM(page);
  await page.getByRole("button", { name: /Hitzak/ }).click();
}

async function completar(page: Page, velocidad: string): Promise<number> {
  await page.getByRole("button", { name: `Abiadura ${velocidad}` }).click();
  const inicio = Date.now();
  await page.getByRole("button", { name: /Hasi/ }).click();
  await expect(page.getByRole("button", { name: "Hurrengo ariketa" })).toBeEnabled({
    timeout: 25000,
  });
  return Date.now() - inicio;
}

test("acumula ma-me-mi-mo-mu sin mover el Stage", async ({ page }) => {
  await entrarEnSecuencia(page);
  const escenario = page.locator("main > div").first();
  const cajaInicial = await escenario.boundingBox();

  const fichas = page.locator('main button[aria-label*="silaba"]');
  await page.getByRole("button", { name: "Hasi sekuentzia" }).click();
  await expect(fichas).toHaveCount(5, { timeout: 20000 });
  await expect(fichas).toHaveText(SILABAS);

  const cajaFinal = await escenario.boundingBox();
  expect(cajaFinal).toEqual(cajaInicial);
});

test("la m aislada se puede reescuchar", async ({ page }) => {
  await entrarEnSecuencia(page);
  await expect(page.getByRole("button", { name: "Entzun fonema" })).toBeVisible();
});

test("Gelditu vacia el Stage y las velocidades cambian el ritmo", async ({ page }) => {
  await entrarEnSecuencia(page);

  const lento = await completar(page, "0,5×");
  await page.getByRole("button", { name: "Gelditu eta garbitu" }).click();
  await expect(page.locator('main button[aria-label*="silaba"]')).toHaveCount(0);

  const rapido = await completar(page, "1,5×");
  expect(rapido).toBeLessThan(lento);
  await expect(page.getByRole("button", { name: "Abiadura 1,5×" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
});

test("pausa congela la secuencia y Jarraitu la reanuda", async ({ page }) => {
  await entrarEnSecuencia(page);
  await page.getByRole("button", { name: /Hasi/ }).click();

  await expect(page.locator('main button[aria-label*="silaba"]')).toHaveCount(2, {
    timeout: 15000,
  });
  await page.getByRole("button", { name: "Pausatu sekuentzia" }).click();
  const congeladas = await page.locator('main button[aria-label*="silaba"]').count();
  await page.waitForTimeout(1500);
  await expect(page.locator('main button[aria-label*="silaba"]')).toHaveCount(congeladas);

  await page.getByRole("button", { name: "Jarraitu sekuentzia" }).click();
  await expect(page.locator('main button[aria-label*="silaba"]')).toHaveCount(5, {
    timeout: 20000,
  });
});

test("la silaba activa se distingue de las ya mostradas", async ({ page }) => {
  await entrarEnSecuencia(page);
  await page.getByRole("button", { name: /Hasi/ }).click();

  const fichas = page.locator('main button[aria-label*="silaba"]');
  await expect(fichas).toHaveCount(2, { timeout: 15000 });

  const colores = await page.evaluate(() => {
    const sonda = document.createElement("div");
    sonda.innerHTML =
      '<span class="text-neutral-500"></span><span class="bg-primary-700"></span>';
    document.body.appendChild(sonda);
    const [texto, fondo] = Array.from(sonda.children) as HTMLElement[];
    const resultado = {
      textoNeutro: getComputedStyle(texto).color,
      fondoPrimario: getComputedStyle(fondo).backgroundColor,
    };
    sonda.remove();
    return resultado;
  });

  await expect
    .poll(() => fichas.nth(1).evaluate((el) => getComputedStyle(el).backgroundColor), {
      timeout: 3000,
    })
    .toBe(colores.fondoPrimario);
  await expect
    .poll(() => fichas.nth(0).evaluate((el) => getComputedStyle(el).color), { timeout: 3000 })
    .toBe(colores.textoNeutro);
});

test("el progreso de la secuencia sobrevive a una recarga", async ({ page }) => {
  await entrarEnSecuencia(page);
  await completar(page, "1,5×");

  await page.getByRole("button", { name: "Atzera" }).click();
  await expect(page.getByText("Eginda")).toBeVisible();

  await page.reload();
  await expect(page.getByText("Eginda").first()).toBeVisible();
});

test("construye mimo sin verla escrita y la revela al acertar", async ({ page }) => {
  await entrarEnPalabras(page, "mimo");

  await expect(page.getByRole("heading", { name: /hitzak/i })).toBeVisible();
  await expect(page.getByRole("button", { name: "Abiadura 0,75×" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await page.getByRole("button", { name: "Abiadura 1,5×" }).click();
  await expect(page.getByRole("button", { name: "Abiadura 1,5×" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(page.getByRole("paragraph").filter({ hasText: "mimo" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Entzun hitza" })).toBeVisible();

  await page.getByRole("button", { name: "Silaba mi" }).click();
  await page.getByRole("button", { name: "Silaba mo" }).click();

  await expect(page.getByText("Oso ondo!")).toBeVisible();
  await expect(page.getByRole("paragraph").filter({ hasText: "mimo" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Hurrengo hitza" })).toBeEnabled();
});

test("un error se limpia solo y permite reintentar", async ({ page }) => {
  await entrarEnPalabras(page, "mimo");

  await page.getByRole("button", { name: "Silaba ma" }).click();
  await page.getByRole("button", { name: "Silaba mi" }).click();

  await expect(page.getByText("Saiatu berriro")).toBeVisible();
  await expect(page.locator('main button[aria-label*="kendu"]')).toHaveCount(0, {
    timeout: 4000,
  });

  await page.getByRole("button", { name: "Silaba mi" }).click();
  await page.getByRole("button", { name: "Silaba mo" }).click();
  await expect(page.getByText("Oso ondo!")).toBeVisible();
});

test("tocar una silaba colocada la retira", async ({ page }) => {
  await entrarEnPalabras(page, "mimo");

  await page.getByRole("button", { name: "Silaba mi" }).click();
  await expect(page.getByRole("button", { name: "mi kendu" })).toBeVisible();

  await page.getByRole("button", { name: "mi kendu" }).click();
  await expect(page.locator('main button[aria-label*="kendu"]')).toHaveCount(0);
});


test("las fotos de las palabras existen y se renderizan", async ({ page }) => {
  for (const palabra of TODAS_LAS_PALABRAS) {
    const respuesta = await page.request.get(`/img/v1/palabras/${palabra}.png`);
    expect(respuesta.status(), `falta la foto de ${palabra}`).toBe(200);
  }

  await entrarEnPalabras(page, "mimo");
  const imagen = page.getByRole("img");
  await expect
    .poll(() => imagen.evaluate((el) => (el as HTMLImageElement).naturalWidth), {
      timeout: 5000,
    })
    .toBeGreaterThan(0);
});


// ---------------------------------------------------------------- leccion

async function sembrarPasos(page: Page, pasos: string[]) {
  await page.addInitScript(
    (datos) => {
      const { clave, hechos } = datos as { clave: string; hechos: string[] };
      localStorage.setItem(
        clave,
        JSON.stringify({
          m: {
            secuenciaCompletada: false,
            palabrasCompletadas: [],
            pasosCompletados: hechos,
          },
        })
      );
    },
    { clave: "irakurri:invitado:v1", hechos: pasos }
  );
}

async function entrarEnLeccion(page: Page, paso = "1. Grafema") {
  await elegirM(page);
  await page.getByRole("button", { name: paso }).click();
  await page.getByRole("button", { name: "Minuskula" }).click();
}

test("la leccion empieza por el grafema y sigue con la sintesis m + a = ma", async ({ page }) => {
  await elegirM(page);
  await page.getByRole("button", { name: "1. Grafema" }).click();
  await expect(page.getByRole("main").getByText("M", { exact: true })).toBeVisible();
  await expect(page.getByRole("main").getByText("m", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Nahasia" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await page.getByRole("button", { name: "Minuskula" }).click();
  await expect(page.getByText("1 · Grafema")).toBeVisible();

  await page.getByRole("button", { name: "Traza ezazu" }).click();
  await page.getByRole("button", { name: "Jarraitu" }).click();
  await expect(page.getByText("2 · Silabak")).toBeVisible();
  await expect(page.getByRole("button", { name: "Silaba ma" })).toBeVisible();

  const familia = await page
    .locator('main button[aria-label="Silaba ma"]')
    .evaluate((elemento) => getComputedStyle(elemento).fontFamily);
  expect(familia).toContain("Edelfontmed");

  for (let i = 0; i < 4; i += 1) {
    await page.getByRole("button", { name: "Hurrengo silaba" }).click();
  }
  await expect(page.getByRole("button", { name: "Silaba mu" })).toBeVisible();
  await page.getByRole("button", { name: "Jarraitu" }).click();

  await expect(page.getByText("3 · Errepikatu")).toBeVisible();
  await expect(page.locator('main button[aria-label^="Silaba "]').first()).toBeVisible();
});

test("Errepikatu hace una pausa antes de las silabas desordenadas", async ({ page }) => {
  await sembrarPasos(page, ["grafema", "silabak"]);
  await entrarEnLeccion(page, "3. Errepikatu");

  await page.getByRole("button", { name: "Hasi sekuentzia" }).click();
  await expect(page.getByRole("button", { name: "Jarraitu nahastuta" })).toBeVisible({
    timeout: 15000,
  });

  await page.getByRole("button", { name: "Jarraitu nahastuta" }).click();
  await expect(page.getByText("2 · Nahastuta")).toBeVisible();
  await expect(page.getByRole("button", { name: "Hurrengo ariketa" })).toBeEnabled({
    timeout: 15000,
  });
});

test("la discriminacion auditiva acepta la silaba correcta", async ({ page }) => {
  await sembrarPasos(page, ["grafema", "silabak", "errepikatu", "anclas"]);
  await entrarEnLeccion(page, "6. Entzun eta aukeratu");
  await expect(page.getByText("6 · Entzun eta aukeratu")).toBeVisible();

  const opciones = page.locator('main button[aria-label^="Silaba "]');
  const total = await opciones.count();
  expect(total).toBe(5);

  for (let i = 0; i < total; i += 1) {
    await opciones.nth(i).click();
    await page.waitForTimeout(200);
    if (await page.getByText("Oso ondo!").isVisible()) break;
    await page.waitForTimeout(500);
  }
  await expect(page.getByText("Oso ondo!")).toBeVisible();
});

test("entzun pseudohitzak recorre las seis y lleva a elegir", async ({ page }) => {
  await sembrarPasos(page, ["grafema", "silabak", "errepikatu", "anclas", "pres", "entzun", "silabaInicial"]);
  await entrarEnLeccion(page, "8. Entzun pseudohitzak");

  await expect(page.getByText("8 · Entzun pseudohitzak")).toBeVisible();
  await expect(page.getByText(/^memi$/i)).toBeVisible();
  await expect(page.getByRole("button", { name: "Hasi sekuentzia" })).toBeVisible();
  await expect(page.locator('main button[aria-label^="Pseudohitza "]')).toHaveCount(0);

  await page.getByRole("button", { name: "Hasi sekuentzia" }).click();
  await expect(page.getByRole("button", { name: "Hurrengo ariketa" })).toBeEnabled({
    timeout: 20000,
  });
  await page.getByRole("button", { name: "Hurrengo ariketa" }).click();

  await expect(page.getByText("9 · Aukeratu pseudohitza")).toBeVisible();
  await expect(page.locator('main button[aria-label^="Pseudohitza "]')).toHaveCount(4);
});

test("Hitza recorre las palabras y lleva a la siguiente actividad", async ({ page }) => {
  await elegirM(page);
  await page.getByRole("button", { name: "4. Hitza" }).click();
  await page.getByRole("button", { name: "Minuskula" }).click();

  await expect(page.getByText("mamua", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Hasi sekuentzia" })).toBeVisible();

  await page.getByRole("button", { name: "Hasi sekuentzia" }).click();
  await expect(page.getByRole("button", { name: "Hurrengo ariketa" })).toBeEnabled({
    timeout: 20000,
  });
  await page.getByRole("button", { name: "Hurrengo ariketa" }).click();

  await expect(page.getByText("5 · Silaba hitzetan")).toBeVisible();
});

test("la palabra pres muestra la silaba clave en rojo", async ({ page }) => {
  await sembrarPasos(page, ["grafema", "silabak", "errepikatu", "anclas"]);
  await entrarEnLeccion(page, "5. Silaba hitzetan");

  await expect(page.getByText("5 · Silaba hitzetan")).toBeVisible();
  const palabra = page.getByTestId("palabra-pres");
  await expect(palabra).toHaveAttribute("data-palabra", "mamua");
  await expect(palabra).toHaveAttribute("data-silaba-clave", "ma");
  await expect(palabra.locator(".text-rose-600")).toHaveText("ma");
});

test("la t usa las nuevas listas pres e irakurri", async ({ page }) => {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "t", exact: true }).click();
  await expect(page.getByText("Aukeratu ariketa")).toBeVisible();

  await page.getByRole("button", { name: "5. Silaba hitzetan" }).click();
  await page.getByRole("button", { name: "Minuskula" }).click();
  const palabra = page.getByTestId("palabra-pres");
  await expect(palabra).toHaveAttribute("data-palabra", "tarta");
  await expect(palabra).toHaveAttribute("data-silaba-clave", "ta");
});

test("la silaba inicial elige entre las silabas trabajadas", async ({ page }) => {
  await sembrarPasos(page, ["grafema", "silabak", "errepikatu", "anclas", "pres"]);
  await entrarEnLeccion(page, "7. Lehen silaba");

  const imagen = page.getByTestId("imagen-silaba-inicial");
  const clave = await imagen.getAttribute("data-silaba-clave");
  expect(clave).toBeTruthy();
  await page.getByRole("button", { name: `Silaba ${clave}` }).click();
  await expect(page.getByText("Oso ondo!")).toBeVisible();
});

test("elegir pseudohitza acepta la opcion correcta", async ({ page }) => {
  await sembrarPasos(page, [
    "grafema",
    "silabak",
    "errepikatu",
    "anclas",
    "entzun",
    "pseudo",
  ]);
  await entrarEnLeccion(page, "9. Aukeratu pseudohitza");
  await expect(page.getByText("9 · Aukeratu pseudohitza")).toBeVisible();

  const opciones = page.locator('main button[aria-label^="Pseudohitza "]');
  expect(await opciones.count()).toBe(4);

  for (let i = 0; i < 4; i += 1) {
    await opciones.nth(i).click();
    await page.waitForTimeout(200);
    if (await page.getByText("Oso ondo!").isVisible()) break;
    await page.waitForTimeout(500);
  }
  await expect(page.getByText("Oso ondo!")).toBeVisible();
});

test("lectura y eleccion de imagen cierran la leccion", async ({ page }) => {
  await sembrarPasos(page, [
    "grafema",
    "silabak",
    "errepikatu",
    "anclas",
    "pres",
    "entzun",
    "silabaInicial",
    "pseudo",
    "pseudoElegir",
  ]);
  await entrarEnLeccion(page, "10. Irakurri");
  await expect(page.getByText("10 · Irakurri hitzak")).toBeVisible();

  // Hitzak muestra seis palabras y cierra con resultado antes de Aukeratu irudia.
  for (let i = 0; i < 6; i += 1) {
    await page.getByRole("button", { name: "Jarraitu" }).click();
    await page.waitForTimeout(60);
  }
  await expect(page.getByLabel("3 izar")).toBeVisible();
  await page.getByRole("button", { name: "Hurrengo ariketa" }).click();

  await expect(page.getByText("11 · Aukeratu irudia")).toBeVisible();
  for (let i = 0; i < 6; i += 1) {
    const palabra = await page
      .getByTestId("palabra-objetivo")
      .getAttribute("data-palabra");
    expect(palabra).toBeTruthy();
    await page.getByRole("button", { name: `Irudia ${palabra}` }).click();
    await expect(page.getByText("Oso ondo!")).toBeVisible();
    await page.waitForTimeout(1100);
  }

  await expect(page.getByLabel("3 izar")).toBeVisible();

  await page.getByRole("button", { name: "Hurrengo ariketa" }).click();
  await expect(page.getByText("12 · Aukeratu hitza")).toBeVisible();

  for (let i = 0; i < 6; i += 1) {
    const palabra = await page
      .getByTestId("imagen-objetivo")
      .getAttribute("data-palabra");
    expect(palabra).toBeTruthy();
    await page.getByRole("button", { name: `Hitza ${palabra}` }).click();
    await expect(page.getByText("Oso ondo!")).toBeVisible();
    await page.waitForTimeout(1100);
  }

  await expect(page.getByLabel("3 izar")).toBeVisible();

  await page.getByRole("button", { name: "Menua" }).click();
  await expect(page.getByText("Aukeratu ariketa")).toBeVisible();
  await expect(page.getByText("12/12")).toBeVisible();
});

test("un fallo en la eleccion de imagen da dos estrellas", async ({ page }) => {
  await sembrarPasos(page, [
    "grafema",
    "silabak",
    "errepikatu",
    "anclas",
    "entzun",
    "pseudo",
    "pseudoElegir",
    "hitzak",
  ]);
  await entrarEnLeccion(page, "11. Aukeratu irudia");

  const opciones = page.locator('main button[aria-label^="Irudia "]');
  const objetivo = await page
    .getByTestId("palabra-objetivo")
    .getAttribute("data-palabra");
  expect(objetivo).toBeTruthy();
  const etiquetas = await opciones.evaluateAll((elementos) =>
    elementos.map((elemento) => elemento.getAttribute("aria-label") ?? "")
  );
  const incorrecta = etiquetas.find((etiqueta) => etiqueta !== `Irudia ${objetivo}`);
  expect(incorrecta).toBeDefined();
  await page.getByRole("button", { name: incorrecta as string }).click();
  await page.waitForTimeout(650);

  for (let i = 0; i < 6; i += 1) {
    const palabra = await page
      .getByTestId("palabra-objetivo")
      .getAttribute("data-palabra");
    expect(palabra).toBeTruthy();
    await page.getByRole("button", { name: `Irudia ${palabra}` }).click();
    await page.waitForTimeout(1100);
  }

  await expect(page.getByLabel("2 izar")).toBeVisible();
});


test("el constructor reproduce la palabra sola al entrar", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __plays: number }).__plays = 0;
    HTMLMediaElement.prototype.play = () => {
      (window as unknown as { __plays: number }).__plays += 1;
      return Promise.resolve();
    };
  });

  await entrarEnPalabras(page, "mimo");
  await page.waitForTimeout(2300);

  const reproducciones = await page.evaluate(
    () => (window as unknown as { __plays: number }).__plays
  );
  expect(reproducciones).toBeGreaterThan(0);
});


test("el constructor ofrece seis palabras en la b", async ({ page }) => {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "b", exact: true }).click();
  await page.getByRole("button", { name: /^Hitzak/ }).click();

  await expect(page.getByText("1/6", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Hurrengo hitza" })).toBeDisabled();
});

test("la fuente Edelfontmed carga en el navegador", async ({ page }) => {
  await page.goto("/invitado");

  const respuesta = await page.request.get("/fonts/edelfontmed.ttf");
  expect(respuesta.status()).toBe(200);

  const estado = await page.evaluate(async () => {
    await document.fonts.ready;
    const fuentes = Array.from(document.fonts).filter(
      (fuente) => fuente.family.replace(/["']/g, "") === "Edelfontmed"
    );
    return {
      total: fuentes.length,
      cargadas: fuentes.filter((fuente) => fuente.status === "loaded").length,
    };
  });

  expect(estado.total).toBeGreaterThan(0);
  expect(estado.cargadas).toBeGreaterThan(0);
});

test("bokalek: letra eta pizarra", async ({ page }) => {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "Hasi bokalekin" }).click();
  await page.getByRole("button", { name: /Letra eta trazoa/ }).click();

  await expect(
    page.getByRole("img", { name: "A letra", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: "a letra", exact: true })
  ).toBeVisible();

  await page.getByRole("button", { name: "Traza ezazu" }).click();

  const pizarra = page.getByLabel("a letra trazatzea");
  await expect(pizarra).toBeVisible();

  const caja = await pizarra.boundingBox();
  if (caja) {
    await page.mouse.move(caja.x + caja.width * 0.3, caja.y + caja.height * 0.3);
    await page.mouse.down();
    await page.mouse.move(caja.x + caja.width * 0.6, caja.y + caja.height * 0.6, {
      steps: 8,
    });
    await page.mouse.up();
  }
  await expect(page.getByRole("button", { name: "Garbitu" })).toBeEnabled();

  await page.getByRole("button", { name: "Hurrengo bokala" }).click();
  await expect(
    page.getByRole("img", { name: "E letra", exact: true })
  ).toBeVisible();
});

test("bokalek: selector de formato de letra", async ({ page }) => {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "Hasi bokalekin" }).click();

  const formatoNahasia = /^[A-Za-z] [A-Za-z] [A-Za-z] [A-Za-z] [A-Za-z]$/;
  await expect(page.getByText(formatoNahasia)).toBeVisible();

  await page.getByRole("button", { name: "Maiuskula" }).click();
  await expect(page.getByText("A E I O U", { exact: true })).toBeVisible();

  await page.reload();
  await page.getByRole("button", { name: "Hasi bokalekin" }).click();
  await expect(page.getByText("A E I O U", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: /Entzun letra eta aukeratu/ }).click();
  await expect(page.getByRole("button", { name: "Bokala a" })).toHaveText("A");

  await page.getByRole("button", { name: "Atzera" }).click();
  await page.getByRole("button", { name: "Nahasia" }).click();
  await expect(page.getByText(formatoNahasia)).toBeVisible();
});

test("bokalek: entzun letra eta aukeratu", async ({ page }) => {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "Hasi bokalekin" }).click();
  await page.getByRole("button", { name: /Entzun letra eta aukeratu/ }).click();

  for (const vocal of ["a", "e", "i", "o", "u"]) {
    await expect(page.getByRole("button", { name: `Bokala ${vocal}` })).toBeVisible();
  }
});

test("vista visual sin audio: lee palabras y elige imagen", async ({ page }) => {
  await page.goto("/invitado");

  await expect(
    page.getByRole("heading", { name: "Irudia eta hitza", level: 2 })
  ).toBeVisible();
  await expect(page.getByText("Audioa gabe").first()).toBeVisible();

  await page.getByRole("button", { name: "d", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Irudia eta hitza", level: 1 })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Irakurri hitzak/ })
  ).toBeVisible();

  await page.getByRole("button", { name: /Irakurri hitzak/ }).click();
  const primera = await page
    .getByTestId("palabra-lectura")
    .getAttribute("data-palabra");
  expect(primera).toBeTruthy();
  await expect(page.getByRole("button", { name: "Entzun" })).toHaveCount(0);

  for (let i = 0; i < 10; i += 1) {
    if (await page.getByText("Irudia eta hitza · Aukeratu irudia").isVisible()) break;
    await page.getByRole("button", { name: "Jarraitu" }).click();
    await page.waitForTimeout(60);
  }

  await expect(page.getByText("Irudia eta hitza · Aukeratu irudia")).toBeVisible();
  for (let i = 0; i < 6; i += 1) {
    const palabra = await page
      .getByTestId("palabra-objetivo")
      .getAttribute("data-palabra");
    expect(palabra).toBeTruthy();
    await page.getByRole("button", { name: `Irudia ${palabra}` }).click();
    await expect(page.getByText("Oso ondo!")).toBeVisible();
    await page.waitForTimeout(1100);
  }

  await expect(page.getByLabel("3 izar")).toBeVisible();
  await page.getByRole("button", { name: "Menua" }).click();
  await expect(page.getByText("Kontsonanteak")).toBeVisible();
});


test("inbertsak: selector global, presentacion y imagen + palabra", async ({ page }) => {
  await page.goto("/invitado");

  await page.getByRole("button", { name: "Ikusi Inbertsak" }).click();
  await expect(
    page.getByRole("heading", { name: "Aukeratu letra" })
  ).toBeVisible();

  await page.getByRole("button", { name: /^n:/ }).click();
  await expect(
    page.getByRole("heading", { name: "Aukeratu ariketa" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Aurkezpena/ })
  ).toBeEnabled();
  await expect(
    page.getByRole("button", { name: /Entzun eta aukeratu/ })
  ).toBeDisabled();

  await page.getByRole("button", { name: /Aurkezpena/ }).click();
  await expect(page.getByText("an / na", { exact: true })).toBeVisible();
  await expect(page.getByText(/bokala \+ kontsonantea/i)).toBeVisible();

  await page.getByRole("button", { name: "Atzera", exact: true }).click();
  await page.getByRole("button", { name: /Irudia eta hitza/ }).click();

  const palabra = await page
    .getByTestId("imagen-objetivo-inversa")
    .getAttribute("data-palabra");
  expect(palabra).toBeTruthy();
  await page.getByRole("button", { name: `Hitza ${palabra}` }).click();
  await expect(page.getByText("Oso ondo!")).toBeVisible();
});

test("vista visual: imagen y tres palabras solo con fonemas trabajados", async ({ page }) => {
  await page.goto("/invitado");

  await page.getByRole("button", { name: "p", exact: true }).click();
  await page.getByRole("button", { name: /Aukeratu hitza/ }).click();

  await expect(page.getByText("Irudia eta hitza · Aukeratu hitza")).toBeVisible();
  const palabra = await page
    .getByTestId("imagen-objetivo")
    .getAttribute("data-palabra");
  expect(palabra).toBeTruthy();
  await page.getByRole("button", { name: `Hitza ${palabra}` }).click();
  await expect(page.getByText("Oso ondo!")).toBeVisible();
});

test("bokalek: aurkitu bokala entre veinticinco letras", async ({ page }) => {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "Hasi bokalekin" }).click();
  await page.getByRole("button", { name: /Aurkitu bokala/ }).click();

  const cuadricula = page.getByRole("group", { name: "Bokalen aurkitzea" });
  await expect(cuadricula.getByRole("button")).toHaveCount(25);

  const estado = page.getByRole("status");
  await expect(estado).toContainText(/Entzun eta aurkitu [aeiou] bokala/);
  const texto = (await estado.textContent()) ?? "";
  const objetivo = texto.match(/Entzun eta aurkitu ([aeiou]) bokala/)?.[1];
  expect(objetivo).toBeTruthy();

  const copias = cuadricula.getByRole("button", {
    name: new RegExp(`^${objetivo} letra`),
  });
  await expect(copias).toHaveCount(5);
  const cajaAntes = await cuadricula.boundingBox();
  for (let i = 0; i < 5; i += 1) {
    await copias.nth(i).click();
  }
  const cajaDespues = await cuadricula.boundingBox();
  expect(cajaDespues?.width).toBeCloseTo(cajaAntes?.width ?? 0);
  expect(cajaDespues?.height).toBeCloseTo(cajaAntes?.height ?? 0);
  await expect(page.getByText("Oso ondo! 5 letra aurkitu dituzu.")).toBeVisible();

  for (let ronda = 1; ronda < 5; ronda += 1) {
    await expect(estado).toContainText(/Entzun eta aurkitu [aeiou] bokala/);
    const objetivoRonda = ((await estado.textContent()) ?? "").match(
      /Entzun eta aurkitu ([aeiou]) bokala/
    )?.[1];
    expect(objetivoRonda).toBeTruthy();
    const copiasRonda = cuadricula.getByRole("button", {
      name: new RegExp(`^${objetivoRonda} letra`),
    });
    await expect(copiasRonda).toHaveCount(5);
    for (let i = 0; i < 5; i += 1) {
      await copiasRonda.nth(i).click();
    }
    await expect(page.getByText("Oso ondo! 5 letra aurkitu dituzu.")).toBeVisible();
  }

  await expect(page.getByRole("button", { name: "Menua" })).toBeVisible({
    timeout: 5000,
  });
  await page.getByRole("button", { name: "Menua" }).click();
  await expect(
    page.getByRole("button", { name: /5\. Aurkitu bokala/ }).getByRole("img", {
      name: "3 izar",
    })
  ).toBeVisible();
});

test("bokalek: gogoratu eta osatu segida", async ({ page }) => {
  await page.goto("/invitado");
  await page.getByRole("button", { name: "Hasi bokalekin" }).click();
  await page.getByRole("button", { name: /Gogoratu bokalak/ }).click();

  await expect(page.getByRole("group", { name: "Bokalak ezkutuan" })).toBeVisible();
  await page.getByRole("button", { name: "Hasi", exact: true }).click();

  const presentacion = page.getByRole("group", { name: /^Gogoratu:/ });
  await expect(presentacion).toBeVisible();
  await expect(page.getByText("Desagertu arte", { exact: true })).toBeVisible();
  const etiqueta = (await presentacion.getAttribute("aria-label")) ?? "";
  const secuencia = etiqueta.replace("Gogoratu: ", "").trim().split(/\s+/);
  expect(secuencia).toHaveLength(2);

  await expect(
    page.getByRole("group", { name: "Osatu segida ikusi duzun ordenan" })
  ).toBeVisible({ timeout: 5000 });

  for (const vocal of secuencia) {
    await page.getByRole("button", { name: `Bokala ${vocal}` }).click();
  }
  await expect(page.getByText("Oso ondo! Segida osatu duzu.")).toBeVisible();
});