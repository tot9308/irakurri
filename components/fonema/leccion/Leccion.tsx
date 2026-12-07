"use client";

import { useEffect, useMemo, useState } from "react";
import { SelectorFormato } from "@/components/ui/SelectorFormato";
import { itemsByPhoneme } from "@/lib/catalog";
import { formatearTexto, guardarFormatoTexto, leerFormatoTexto, type FormatoTexto } from "@/lib/formato-texto";
import { construirSecuencia } from "@/lib/fonema/secuencia";
import { PASOS, type PasoId } from "@/lib/leccion/pasos";
import { marcarPasoCompletado, pasosDeFonema, registrarResultado } from "@/lib/progreso";
import type { ResultadoEjercicio } from "@/lib/leccion/resultado";
import {
  palabrasPresConAudio,
  palabrasIrakurriConAudio,
  palabrasIrakurriConAudioPermitidas,
} from "@/lib/palabras";
import { PasoAnclas } from "./PasoAnclas";
import { PasoElegirImagen } from "./PasoElegirImagen";
import { PasoElegirPalabra } from "./PasoElegirPalabra";
import { PasoElegirPseudohitza } from "./PasoElegirPseudohitza";
import { PasoElegirSilabaInicial } from "./PasoElegirSilabaInicial";
import { PasoEscucharElegir } from "./PasoEscucharElegir";
import { PasoEscucharPseudos } from "./PasoEscucharPseudos";
import { PasoGrafema } from "./PasoGrafema";
import { PasoHitzak } from "./PasoHitzak";
import { PasoPalabrasPres } from "./PasoPalabrasPres";
import { PasoRepetir } from "./PasoRepetir";
import { PasoSilabak } from "./PasoSilabak";

interface LeccionProps {
  fonema: string;
  onAtras: () => void;
  pasoInicial?: PasoId;
}

/** Progresion completa de la letra en 12 pasos, con progreso persistente. */
export function Leccion({ fonema, onAtras, pasoInicial }: LeccionProps) {
  const silabas = useMemo(() => {
    const items = itemsByPhoneme(fonema).filter((item) => item.type === "syllable");
    return construirSecuencia(
      fonema,
      items.map((item) => item.grapheme)
    );
  }, [fonema]);

  const palabrasPres = useMemo(
    () => palabrasPresConAudio(fonema),
    [fonema]
  );
  const palabrasPresConImagen = useMemo(
    () => palabrasPres.filter((palabra) => palabra.imagenKey !== undefined),
    [palabrasPres]
  );
  const palabrasIrakurri = useMemo(
    () => palabrasIrakurriConAudioPermitidas(fonema),
    [fonema]
  );
  const palabrasElegir = useMemo(
    () => palabrasIrakurri.filter((palabra) => palabra.imagenKey !== undefined),
    [palabrasIrakurri]
  );
  /**
   * `Hitzak` es lectura, no discriminacion: usa todas las palabras con audio
   * y no exige foto. Las palabras sin foto se muestran solo con texto.
   */
  const palabrasHitzak = useMemo(
    () => palabrasIrakurriConAudio(fonema),
    [fonema]
  );

  const [paso, setPaso] = useState<PasoId>("grafema");
  const [listo, setListo] = useState(false);
  const [formato, setFormato] = useState<FormatoTexto>("nahasia");

  useEffect(() => {
    setFormato(leerFormatoTexto());
  }, []);

  const cambiarFormato = (nuevo: FormatoTexto) => {
    setFormato(nuevo);
    guardarFormatoTexto(nuevo);
  };

  useEffect(() => {
    if (pasoInicial) {
      setPaso(pasoInicial);
      setListo(true);
      return;
    }
    const hechos = pasosDeFonema(fonema);
    const siguiente = PASOS.find((p) => !hechos.includes(p));
    setPaso(siguiente ?? "grafema");
    setListo(true);
  }, [fonema, pasoInicial]);

  const indice = PASOS.indexOf(paso);

  const completar = () => {
    marcarPasoCompletado(fonema, paso);
    const siguiente = PASOS[indice + 1];
    if (siguiente) setPaso(siguiente);
    else onAtras();
  };

  /** Salir desde la pantalla de resultado: cuenta el paso como hecho. */
  const salir = () => {
    marcarPasoCompletado(fonema, paso);
    onAtras();
  };

  const repetirLeccion = () => {
    marcarPasoCompletado(fonema, paso);
    setPaso(PASOS[0]);
  };

  const registrarResultadoPaso = (resultado: ResultadoEjercicio) => {
    registrarResultado(fonema, paso, resultado);
  };

  const esUltimo = indice === PASOS.length - 1;
  const progreso = indice / PASOS.length;
  const ancho =
    paso === "errepikatu" ||
    paso === "pseudo" ||
    paso === "anclas" ||
    paso === "pres" ||
    paso === "silabaInicial"
      ? "max-w-5xl"
      : "max-w-3xl";

  return (
    <div
      className={`mx-auto flex min-h-[100dvh] w-full ${ancho} flex-col gap-3 p-4 sm:p-6`}
    >
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onAtras}
          className="touch-target flex items-center gap-1 rounded-xl px-2 text-sm font-semibold text-neutral-600"
        >
          <span aria-hidden="true">←</span> Atzera
        </button>
        <h1 className="flex items-baseline gap-2 text-lg font-semibold text-neutral-700">
          <span className="font-lectura text-3xl font-bold text-primary-700">
            {formatearTexto(fonema, formato)}
          </span>
          ikasi
        </h1>
        <span className="text-sm font-semibold text-neutral-500">
          {indice + 1}/{PASOS.length}
        </span>
      </header>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
        <div
          className="h-full bg-primary-600 transition-[width] duration-300"
          style={{ width: `${progreso * 100}%` }}
        />
      </div>

      <div className="flex justify-center">
        <SelectorFormato formato={formato} onCambiar={cambiarFormato} />
      </div>

      <main className="flex flex-1 flex-col">
        {listo && (
          <div key={paso} className="flex flex-1 flex-col">
            {paso === "grafema" && <PasoGrafema fonema={fonema} onSiguiente={completar} />}
            {paso === "silabak" && (
              <PasoSilabak
                fonema={fonema}
                silabas={silabas}
                formato={formato}
                onSiguiente={completar}
              />
            )}
            {paso === "anclas" && (
              <PasoAnclas
                fonema={fonema}
                silabas={silabas}
                palabras={palabrasPres}
                formato={formato}
                onSiguiente={completar}
              />
            )}
            {paso === "pres" && (
              <PasoPalabrasPres
                fonema={fonema}
                palabras={palabrasPresConImagen}
                formato={formato}
                onSiguiente={completar}
              />
            )}
            {paso === "errepikatu" && (
              <PasoRepetir
                fonema={fonema}
                silabas={silabas}
                formato={formato}
                onSiguiente={completar}
              />
            )}
            {paso === "entzun" && (
              <PasoEscucharElegir
                fonema={fonema}
                silabas={silabas}
                formato={formato}
                esUltimo={esUltimo}
                onSiguiente={completar}
                onMenu={salir}
                onRepetir={repetirLeccion}
                onResultado={registrarResultadoPaso}
              />
            )}
            {paso === "silabaInicial" && (
              <PasoElegirSilabaInicial
                fonema={fonema}
                palabras={palabrasPresConImagen}
                silabas={silabas}
                formato={formato}
                esUltimo={esUltimo}
                onSiguiente={completar}
                onMenu={salir}
                onRepetir={repetirLeccion}
                onResultado={registrarResultadoPaso}
              />
            )}
            {paso === "pseudo" && (
              <PasoEscucharPseudos
                fonema={fonema}
                formato={formato}
                onSiguiente={completar}
              />
            )}
            {paso === "pseudoElegir" && (
              <PasoElegirPseudohitza
                fonema={fonema}
                esUltimo={esUltimo}
                formato={formato}
                onSiguiente={completar}
                onMenu={salir}
                onRepetir={repetirLeccion}
                onResultado={registrarResultadoPaso}
              />
            )}
            {paso === "hitzak" && (
              <PasoHitzak
                palabras={palabrasHitzak}
                formato={formato}
                esUltimo={esUltimo}
                onSiguiente={completar}
                onMenu={salir}
                onRepetir={repetirLeccion}
                onResultado={registrarResultadoPaso}
              />
            )}
            {paso === "irudia" && (
              <PasoElegirImagen
                palabras={palabrasElegir}
                esUltimo={esUltimo}
                formato={formato}
                onSiguiente={completar}
                onMenu={salir}
                onRepetir={repetirLeccion}
                onResultado={registrarResultadoPaso}
              />
            )}
            {paso === "irudiaHitza" && (
              <PasoElegirPalabra
                palabras={palabrasElegir}
                esUltimo={esUltimo}
                formato={formato}
                onSiguiente={completar}
                onMenu={salir}
                onRepetir={repetirLeccion}
                onResultado={registrarResultadoPaso}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
