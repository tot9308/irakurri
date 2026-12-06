"use client";

import { useCallback, useEffect, useState } from "react";
import { ConstructorPalabras } from "@/components/fonema/ConstructorPalabras";
import { LeccionInversas } from "@/components/fonema/inversas/LeccionInversas";
import { Leccion } from "@/components/fonema/leccion/Leccion";
import { LeccionVisual } from "@/components/fonema/leccion/LeccionVisual";
import { LeccionRepaso } from "@/components/fonema/repaso/LeccionRepaso";
import { SecuenciaLetra } from "@/components/fonema/SecuenciaLetra";
import { SelectorEjercicio } from "@/components/fonema/SelectorEjercicio";
import { LeccionVocales } from "@/components/fonema/vocales/LeccionVocales";
import { Button } from "@/components/ui/Button";
import { Estrellas } from "@/components/ui/Estrellas";
import { fonemasConAudio } from "@/lib/audio-provider/manifest";
import type { LetraInversa } from "@/lib/inversas";
import { LETRAS_INVERSAS, tieneInversas } from "@/lib/inversas";
import type { VistaInversa } from "@/lib/leccion/inversas";
import { PASOS_PUNTUABLES, type PasoId } from "@/lib/leccion/pasos";
import { ACTIVIDADES_VOCALES_PUNTUABLES } from "@/lib/leccion/vocales";
import { fonemasConImagen, palabrasDeRepaso, palabrasParaConstruir, REPASOS } from "@/lib/palabras";
import {
  fonemasCompletados,
  leerProgreso,
  promedioEstrellasDeFonema,
  resultadosDeFonema,
  tieneResultadosCompletos,
  type ResultadoProgreso,
} from "@/lib/progreso";
import { PALABRAS_VOCALES, palabrasVocalesConAudio } from "@/lib/vocales";

// Solo aparecen los fonemas con audio grabado en public/audio/v2.
const FONEMAS_CON_AUDIO = fonemasConAudio();
// Vista previa visual para letras que aun no tienen audio.
const FONEMAS_VISUALES = fonemasConImagen().filter(
  (fonema) => !FONEMAS_CON_AUDIO.includes(fonema)
);
const REPASOS_DISPONIBLES = REPASOS.filter(
  (repaso) => palabrasDeRepaso(repaso.id).filter((palabra) => palabra.imagenKey).length >= 3
);

type Paso = "fonema" | "menu" | "leccion" | "secuencia" | "palabras" | "bokalek" | "visual" | "inversas" | "repaso";
type OrigenInversas = "fonema" | "menu" | "visual";

export default function InvitadoPage() {
  const [paso, setPaso] = useState<Paso>("fonema");
  const [fonema, setFonema] = useState("");
  const [fonemaVisual, setFonemaVisual] = useState("");
  const [completados, setCompletados] = useState<Record<string, boolean>>({});
  const [resumen, setResumen] = useState<{
    pasos: string[];
    palabras: number;
    resultados: Record<string, ResultadoProgreso>;
  }>({
    pasos: [],
    palabras: 0,
    resultados: {},
  });
  const [medias, setMedias] = useState<Record<string, number>>({});
  const [pasoInicial, setPasoInicial] = useState<PasoId | undefined>(undefined);
  const [inversasLetra, setInversasLetra] = useState<LetraInversa | undefined>(
    undefined
  );
  const [inversasVista, setInversasVista] = useState<VistaInversa | undefined>(
    undefined
  );
  const [origenInversas, setOrigenInversas] =
    useState<OrigenInversas>("fonema");
  const [repasoId, setRepasoId] = useState("");

  const mediaVocales = medias.vocales ?? 0;

  const refrescarProgreso = useCallback(() => {
    setCompletados(fonemasCompletados());
    const registro = leerProgreso()[fonema];
    setResumen({
      pasos: registro?.pasosCompletados ?? [],
      palabras: registro?.palabrasCompletadas.length ?? 0,
      resultados: registro?.resultados ?? {},
    });

    const palabrasVocales = palabrasVocalesConAudio();
    const inicialDisponible = palabrasVocales.length === PALABRAS_VOCALES.length;
    const actividadesVocales = ACTIVIDADES_VOCALES_PUNTUABLES.filter(
      (actividad) => actividad !== "inicial" || inicialDisponible
    );
    const mediaCompleta = (clave: string, actividades: readonly string[]) =>
      tieneResultadosCompletos(resultadosDeFonema(clave), actividades)
        ? promedioEstrellasDeFonema(clave)
        : 0;

    setMedias(
      Object.fromEntries([
        ["vocales", mediaCompleta("vocales", actividadesVocales)],
        ...FONEMAS_CON_AUDIO.map((clave) => [
          clave,
          mediaCompleta(clave, PASOS_PUNTUABLES),
        ]),
      ])
    );
  }, [fonema]);

  // Se relee al volver de un ejercicio para refrescar el progreso.
  useEffect(() => {
    if (paso === "fonema" || paso === "menu") refrescarProgreso();
  }, [paso, refrescarProgreso]);

  if (paso === "bokalek") {
    return <LeccionVocales onAtras={() => setPaso("fonema")} />;
  }

  if (paso === "inversas") {
    return (
      <LeccionInversas
        letra={inversasLetra}
        vistaInicial={inversasVista}
        onAtras={() => {
          setInversasVista(undefined);
          setPaso(origenInversas);
        }}
      />
    );
  }

  if (paso === "visual") {
    return (
      <LeccionVisual
        fonema={fonemaVisual}
        onAtras={() => setPaso("fonema")}
        onInversas={() => {
          if (!tieneInversas(fonemaVisual)) return;
          setInversasLetra(fonemaVisual);
          setInversasVista(undefined);
          setOrigenInversas("visual");
          setPaso("inversas");
        }}
      />
    );
  }

  if (paso === "repaso") {
    return (
      <LeccionRepaso
        repasoId={repasoId}
        onAtras={() => setPaso("fonema")}
      />
    );
  }

  if (paso === "leccion") {
    return (
      <Leccion
        fonema={fonema}
        pasoInicial={pasoInicial}
        onAtras={() => {
          setPasoInicial(undefined);
          setPaso("menu");
        }}
      />
    );
  }

  if (paso === "secuencia") {
    return (
      <SecuenciaLetra
        fonema={fonema}
        onAtras={() => setPaso("menu")}
        onSiguiente={() => {
          setPasoInicial("errepikatu");
          setPaso("leccion");
        }}
      />
    );
  }

  if (paso === "palabras") {
    return <ConstructorPalabras fonema={fonema} onAtras={() => setPaso("menu")} />;
  }

  if (paso === "menu") {
    return (
      <SelectorEjercicio
        fonema={fonema}
        pasosCompletados={resumen.pasos}
        secuenciaCompletada={completados[fonema] === true}
        palabrasHechas={resumen.palabras}
        totalPalabras={palabrasParaConstruir(fonema).length}
        resultados={resumen.resultados}
        onLeccion={(pasoLeccion) => {
          setPasoInicial(pasoLeccion);
          setPaso("leccion");
        }}
        onSecuencia={() => setPaso("secuencia")}
        onPalabras={() => setPaso("palabras")}
        onInversas={(vista) => {
          setInversasLetra(fonema as LetraInversa);
          setInversasVista(vista);
          setOrigenInversas("menu");
          setPaso("inversas");
        }}
        onAtras={() => setPaso("fonema")}
      />
    );
  }

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-3xl flex-col justify-center gap-4 p-6">
      <section className="card border-amber-200 bg-amber-50">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
              Lehenengo
            </p>
            <h2 className="text-2xl font-bold text-amber-900">Bokalak</h2>
            <p className="font-lectura text-2xl font-bold tracking-[0.25em] text-amber-800">
              a e i o u
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              Minuskula eta maiuskula, soinua eta trazoa.
            </p>
            {mediaVocales > 0 && (
              <div className="mt-2">
                <Estrellas valor={mediaVocales} className="h-5 w-5" />
              </div>
            )}
          </div>
          <Button size="lg" onClick={() => setPaso("bokalek")}>
            Hasi bokalekin
          </Button>
        </div>
      </section>

      <section className="card">
        <h1 className="mb-2 text-3xl font-bold">Kontsonanteak</h1>
        <p className="mb-8 text-neutral-600">
          Audio osoa duten letrak: <strong>{FONEMAS_CON_AUDIO.join(", ")}</strong>. Sakatu hasteko.
        </p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {FONEMAS_CON_AUDIO.map((p) => {
            const media = medias[p] ?? 0;
            return (
              <div key={p} className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setFonema(p);
                    setPaso("menu");
                  }}
                  className="touch-target-lg w-full rounded-2xl border-2 border-neutral-300 bg-white font-lectura text-3xl font-bold text-neutral-800 transition-colors hover:border-primary-400 hover:bg-primary-50 active:scale-95"
                >
                  {p}
                </button>
                <span
                  aria-hidden={!completados[p]}
                  className={`h-4 text-[11px] font-semibold ${
                    completados[p] ? "text-emerald-700" : "invisible"
                  }`}
                >
                  Eginda
                </span>
                {media > 0 && <Estrellas valor={media} className="h-4 w-4" />}
              </div>
            );
          })}
        </div>
      </section>

      {FONEMAS_VISUALES.length > 0 && (
        <section className="card border-sky-200 bg-sky-50">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
            Audioa gabe
          </p>
          <h2 className="text-2xl font-bold text-sky-900">Irudia eta hitza</h2>
          <p className="mb-5 mt-1 text-sm text-neutral-600">
            Oraindik audioa ez duten letrak. Irakurri hitzak eta aukeratu irudia.
          </p>
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-7">
            {FONEMAS_VISUALES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setFonemaVisual(p);
                  setPaso("visual");
                }}
                className="touch-target-lg w-full rounded-2xl border-2 border-sky-300 bg-white font-lectura text-3xl font-bold text-sky-900 transition-colors hover:border-sky-400 hover:bg-sky-100 active:scale-95"
              >
                {p}
              </button>
            ))}
          </div>
        </section>
      )}

      {REPASOS_DISPONIBLES.length > 0 && (
        <section className="card border-violet-200 bg-violet-50">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
            Errepasoa
          </p>
          <h2 className="text-2xl font-bold text-violet-900">Hiru letrako multzoak</h2>
          <p className="mb-5 mt-1 text-sm text-neutral-600">
            Irakurri eta lotu aurretik landutako hitzak.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {REPASOS_DISPONIBLES.map((repaso) => (
              <Button
                key={repaso.id}
                variant="secondary"
                onClick={() => {
                  setRepasoId(repaso.id);
                  setPaso("repaso");
                }}
              >
                {repaso.etiqueta}
              </Button>
            ))}
          </div>
        </section>
      )}

      <section className="card border-violet-200 bg-violet-50">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
          Modulo berezia
        </p>
        <h2 className="text-2xl font-bold text-violet-900">Inbertsak</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Bokala lehenengo, kontsonantea gero: <strong>an / na</strong>. Letrak:{" "}
          {LETRAS_INVERSAS.join(", ")}.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {LETRAS_INVERSAS.map((letra) => (
            <Button
              key={letra}
              variant="secondary"
              onClick={() => {
                setInversasLetra(letra);
                setInversasVista(undefined);
                setOrigenInversas("fonema");
                setPaso("inversas");
              }}
            >
              {letra}
            </Button>
          ))}
          <Button
            onClick={() => {
              setInversasLetra(undefined);
              setInversasVista(undefined);
              setOrigenInversas("fonema");
              setPaso("inversas");
            }}
          >
            Ikusi Inbertsak
          </Button>
        </div>
      </section>
    </div>
  );
}
