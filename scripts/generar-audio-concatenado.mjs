#!/usr/bin/env node
/**
 * Genera audio concatenado (offline) uniendo silabas ya grabadas con un
 * silencio corto entre ellas y recortando el silencio inicial de cada una:
 *
 *  - Pseudopalabras de cualquier fonema -> public/audio/v2/pseudohitzak/{pseudo}.mp3
 *
 * Las palabras NUNCA se generan: se graban completas y se colocan a mano.
 * Este script solo une silabas para pseudopalabras. La lista de pseudopalabras
 * se lee de lib/leccion/pseudopalabras.json, la misma que usa el runtime.
 *
 * Nunca sobrescribe una grabacion existente salvo con --forzar.
 * El resultado es audio estatico: no hay TTS ni sintesis en runtime.
 *
 * Uso: npm run audio:generar [-- --forzar] [--solo=pseudohitzak] [--gap=200]
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = fileURLToPath(new URL("..", import.meta.url));
const DIR_AUDIO = join(RAIZ, "public", "audio", "v2");
const VOCALES = new Set(["a", "e", "i", "o", "u"]);
/** Fuente unica compartida con el runtime. */
const PSEUDOPALABRAS = JSON.parse(
  readFileSync(join(RAIZ, "lib", "leccion", "pseudopalabras.json"), "utf8")
);
const FORZAR = process.argv.includes("--forzar");
const SOLO = process.argv
  .find((arg) => arg.startsWith("--solo="))
  ?.split("=")[1];
const GENERAR_PSEUDOS = !SOLO || SOLO === "pseudohitzak";
if (!GENERAR_PSEUDOS) {
  console.error("--solo solo admite 'pseudohitzak'; las palabras se graban, no se generan");
  process.exit(1);
}
/** Silencio de separacion entre silabas en ms. */
const SEPARACION_MS = Number(
  process.argv.find((arg) => arg.startsWith("--gap="))?.split("=")[1] ?? 200
);

const rutaSilaba = (fonema, silaba) =>
  VOCALES.has(silaba)
    ? join(DIR_AUDIO, "vocales", `${silaba}.mp3`)
    : join(DIR_AUDIO, fonema, `${silaba}.mp3`);

/** "bebi" -> ["be", "bi"] */
const silabasDePseudopalabra = (pseudopalabra) =>
  Array.from({ length: Math.ceil(pseudopalabra.length / 2) }, (_, indice) =>
    pseudopalabra.slice(indice * 2, indice * 2 + 2)
  );

/** Recorta silencio al principio Y al final para controlar la separacion. */
const RECORTAR =
  "silenceremove=start_periods=1:start_threshold=-45dB," +
  "areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse";

function generar(fonema, silabas, salida) {
  if (silabas.length < 2) {
    console.error(`  ! ${fonema}: pseudopalabra demasiado corta (${silabas.join("")})`);
    return false;
  }
  const entradas = silabas.map((silaba) => rutaSilaba(fonema, silaba));
  const faltan = entradas.filter((ruta) => !existsSync(ruta));
  if (faltan.length > 0) {
    console.error(`  ! Faltan audios: ${faltan.map((r) => r.replace(RAIZ, "")).join(", ")}`);
    return false;
  }
  if (existsSync(salida) && !FORZAR) {
    console.log(`  = ${salida.replace(RAIZ, "")} (ya existe, se salta)`);
    return true;
  }

  const filtros = entradas.map(
    (_, indice) => `[${indice}:a]${RECORTAR}[a${indice}]`
  );
  const trozos = [];
  for (let i = 0; i < entradas.length; i += 1) {
    const esUltima = i === entradas.length - 1;
    if (esUltima) {
      trozos.push(`[a${i}]`);
    } else {
      filtros.push(
        `[a${i}]apad=pad_dur=${(SEPARACION_MS / 1000).toFixed(3)}[a${i}p]`
      );
      trozos.push(`[a${i}p]`);
    }
  }
  filtros.push(`${trozos.join("")}concat=n=${entradas.length}:v=0:a=1[a]`);

  mkdirSync(dirname(salida), { recursive: true });
  const argumentos = [
    "-y",
    ...entradas.flatMap((ruta) => ["-i", ruta]),
    "-filter_complex",
    filtros.join(";"),
    "-map",
    "[a]",
    "-ar",
    "44100",
    "-ac",
    "1",
    "-b:a",
    "128k",
    salida,
  ];

  const resultado = spawnSync("ffmpeg", argumentos, { encoding: "utf8" });
  if (resultado.status !== 0) {
    console.error(`  ! ffmpeg fallo: ${resultado.stderr}`);
    return false;
  }

  const medida = spawnSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", salida],
    { encoding: "utf8" }
  );
  const ms = Math.round(Number(medida.stdout) * 1000);
  console.log(`  + ${salida.replace(RAIZ, "")} -> ${ms} ms`);
  return true;
}

if (GENERAR_PSEUDOS) {
  console.log("\nPseudohitzak:");
  Object.entries(PSEUDOPALABRAS).forEach(([fonema, pseudopalabras]) => {
    if (!Array.isArray(pseudopalabras) || pseudopalabras.length === 0) {
      console.log(`  - ${fonema}: sin lista de pseudohitzak`);
      return;
    }
    pseudopalabras.forEach((pseudopalabra) =>
      generar(
        fonema,
        silabasDePseudopalabra(pseudopalabra),
        join(DIR_AUDIO, "pseudohitzak", `${pseudopalabra}.mp3`)
      )
    );
  });
}

console.log("\nRecuerda actualizar DURACIONES_MS con las duraciones nuevas.\n");
