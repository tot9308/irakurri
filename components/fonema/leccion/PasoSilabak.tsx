"use client";

import { useCallback, useEffect, useState } from "react";
import { claveAudio, claveSilaba } from "@/lib/audio-provider/manifest";
import { useProveedorAudio } from "@/lib/audio-provider/useProveedorAudio";
import { formatearTexto, type FormatoTexto } from "@/lib/formato-texto";
import { combinacionSilaba } from "@/lib/leccion/pasos";
import { indiceGlobal } from "@/lib/leccion/etapas";
import { MarcoPaso } from "./MarcoPaso";

const PAUSA_ENTRE_SONIDOS_MS = 120;

interface PasoSilabakProps {
  fonema: string;
  silabas: readonly string[];
  onSiguiente: () => void;
  formato?: FormatoTexto;
}

/** Paso 2: sintesis explicita m + a = ma, vocal a vocal. */
export function PasoSilabak({ fonema, silabas, onSiguiente, formato = "nahasia" }: PasoSilabakProps) {
  const proveedor = useProveedorAudio();
  const [indice, setIndice] = useState(0);
  const silaba = silabas[indice] ?? "";
  const partes = combinacionSilaba(fonema, silaba);

  const reproducir = useCallback(async () => {
    if (!silaba) return;
    const claveFonema = claveAudio(fonema, fonema);
    if (proveedor.disponible(claveFonema)) await proveedor.play(claveFonema);
    await new Promise<void>((resolver) =>
      setTimeout(resolver, PAUSA_ENTRE_SONIDOS_MS)
    );
    if (partes?.vocal) {
      const claveVocal = claveSilaba(fonema, partes.vocal);
      if (proveedor.disponible(claveVocal)) await proveedor.play(claveVocal);
      await new Promise<void>((resolver) =>
        setTimeout(resolver, PAUSA_ENTRE_SONIDOS_MS)
      );
    }
    const claveSilabaCompleta = claveSilaba(fonema, silaba);
    if (proveedor.disponible(claveSilabaCompleta)) {
      await proveedor.play(claveSilabaCompleta);
    }
  }, [proveedor, fonema, silaba, partes?.vocal]);

  useEffect(() => {
    const temporizador = setTimeout(() => void reproducir(), 350);
    return () => clearTimeout(temporizador);
  }, [reproducir]);

  const avanzar = () => {
    if (indice + 1 >= silabas.length) onSiguiente();
    else setIndice(indice + 1);
  };

  return (
    <MarcoPaso
      titulo={`${indiceGlobal("silabak")} · Silabak`}
      indicacion="Kontsonantea eta bokala elkartzen dira."
      onSiguiente={avanzar}
      textoBoton={indice + 1 >= silabas.length ? "Jarraitu" : "Hurrengo silaba"}
      hechos={indice + 1}
      total={silabas.length}
    >
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        <span className="font-lectura text-[clamp(3rem,10vw,6rem)] font-bold leading-none text-neutral-800">
          {formatearTexto(partes?.consonante ?? "", formato)}
        </span>
        <span className="text-[clamp(2rem,7vw,4rem)] leading-none text-neutral-400">+</span>
        <span className="font-lectura text-[clamp(3rem,10vw,6rem)] font-bold leading-none text-neutral-800">
          {formatearTexto(partes?.vocal ?? "", formato)}
        </span>
        <span className="text-[clamp(2rem,7vw,4rem)] leading-none text-neutral-400">=</span>
        <button
          type="button"
          onClick={reproducir}
          aria-label={`Silaba ${silaba}`}
          className="ficha-entrada flex h-[clamp(96px,18vw,150px)] w-[clamp(96px,18vw,150px)] items-center justify-center rounded-3xl border-[3px] border-primary-700 bg-primary-700 font-lectura text-[clamp(2.6rem,9vw,5.5rem)] font-bold leading-none text-white active:scale-95"
        >
          {formatearTexto(silaba, formato)}
        </button>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {formatearTexto(silaba, formato)}
      </p>
    </MarcoPaso>
  );
}
