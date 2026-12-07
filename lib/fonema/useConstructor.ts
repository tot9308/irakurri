"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { claveSilabaDisponible } from "@/lib/audio-provider/manifest";
import { ProveedorEstatico } from "@/lib/audio-provider/proveedorEstatico";
import type { Velocidad } from "@/lib/fonema/secuencia";
import {
  bancoDeSilabas,
  claveAudioPalabra,
  palabrasParaConstruir,
  type Palabra,
} from "@/lib/palabras";
import { leerProgreso, marcarPalabraCompletada } from "@/lib/progreso";
import {
  colocar,
  estadoInicial,
  limpiarError,
  quitar,
  ritmoConstructor,
  vaciar,
  type EstadoConstructor,
} from "./constructor";

const LIMPIEZA_ERROR_MS = 800;
const SILABAS_EXTRA = ["ma", "me", "mi", "mo", "mu", "a", "e", "i", "o", "u"];

function esperar(ms: number): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

interface OpcionesConstructor {
  velocidad?: Velocidad;
}

/**
 * Orquesta el constructor de palabras: estado, audio del objetivo y correccion.
 * El objetivo nunca se muestra escrito; se escucha (grabacion de la palabra o
 * secuencia de sus silabas).
 */
export function useConstructor(
  fonema: string,
  { velocidad = 1 }: OpcionesConstructor = {}
) {
  const disponibles = useMemo(() => palabrasParaConstruir(fonema), [fonema]);
  const { pausaSilabasMs, esperaInicioMs, esperaAciertoMs } = ritmoConstructor(velocidad);
  const [indice, setIndice] = useState(0);
  const [estado, setEstado] = useState<EstadoConstructor>(estadoInicial);
  const estadoRef = useRef(estado);
  const tokenRef = useRef(0);
  const interactuoRef = useRef(false);

  const proveedorRef = useRef<ProveedorEstatico | null>(null);
  if (proveedorRef.current === null) {
    proveedorRef.current = new ProveedorEstatico();
  }
  const proveedor = proveedorRef.current;

  const palabra: Palabra | undefined = disponibles[indice];
  // El banco solo muestra silabas que pueden sonar (nada de fichas mudas).
  const banco = useMemo(() => {
    const extrasConAudio = SILABAS_EXTRA.filter(
      (silaba) => claveSilabaDisponible(fonema, silaba) !== undefined
    );
    return bancoDeSilabas(palabra?.silabas ?? [], extrasConAudio, 2);
  }, [palabra, fonema]);

  useEffect(() => {
    estadoRef.current = estado;
  }, [estado]);

  // Precarga de todo lo que puede sonar en esta pantalla.
  useEffect(() => {
    const claves = new Set<string>();
    disponibles.forEach((p) => {
      claves.add(claveAudioPalabra(p));
      p.silabas.forEach((silaba) => {
        const clave = claveSilabaDisponible(p.fonema, silaba);
        if (clave) claves.add(clave);
      });
    });
    SILABAS_EXTRA.forEach((silaba) => {
      const clave = claveSilabaDisponible(fonema, silaba);
      if (clave) claves.add(clave);
    });
    proveedor.precargar([...claves]);
  }, [disponibles, fonema, proveedor]);

  useEffect(
    () => () => {
      tokenRef.current += 1;
      proveedor.stop();
    },
    [proveedor]
  );

  // Arranca en la primera palabra pendiente del progreso local.
  useEffect(() => {
    const completadas = new Set(leerProgreso()[fonema]?.palabrasCompletadas ?? []);
    const pendiente = disponibles.findIndex((p) => !completadas.has(p.id));
    setIndice(pendiente >= 0 ? pendiente : 0);
    estadoRef.current = estadoInicial();
    setEstado(estadoRef.current);
  }, [fonema, disponibles]);

  // Un error nunca bloquea: se limpia solo tras un instante.
  useEffect(() => {
    if (estado.fase !== "error") return;
    const temporizador = setTimeout(() => {
      estadoRef.current = limpiarError(estadoRef.current);
      setEstado(estadoRef.current);
    }, LIMPIEZA_ERROR_MS);
    return () => clearTimeout(temporizador);
  }, [estado.fase]);

  const reproducirPalabra = useCallback(async () => {
    if (!palabra) return;
    const token = ++tokenRef.current;
    const clavePalabra = claveAudioPalabra(palabra);
    if (proveedor.disponible(clavePalabra)) {
      await proveedor.play(clavePalabra);
      return;
    }
    // Sin grabacion de la palabra: se oye silaba a silaba.
    for (const silaba of palabra.silabas) {
      if (token !== tokenRef.current) return;
      const clave = claveSilabaDisponible(palabra.fonema, silaba);
      if (clave) await proveedor.play(clave);
      if (token !== tokenRef.current) return;
      await esperar(pausaSilabasMs);
    }
  }, [palabra, proveedor, pausaSilabasMs]);

  const colocarSilaba = useCallback(
    (silaba: string) => {
      if (!palabra) return;
      interactuoRef.current = true;
      const siguiente = colocar(estadoRef.current, silaba, palabra.silabas);
      if (siguiente === estadoRef.current) return;
      estadoRef.current = siguiente;
      setEstado(siguiente);

      const claveSilaba = claveSilabaDisponible(fonema, silaba);
      if (claveSilaba) {
        void proveedor.play(claveSilaba);
      } else {
        // La ficha no tiene grabacion propia: suena la palabra completa.
        void proveedor.play(claveAudioPalabra(palabra));
      }

      if (siguiente.fase === "correcto") {
        marcarPalabraCompletada(fonema, palabra.id);
        setTimeout(() => {
          void reproducirPalabra();
        }, esperaAciertoMs);
      }
    },
    [fonema, palabra, proveedor, reproducirPalabra, esperaAciertoMs]
  );

  const quitarSilaba = useCallback((posicion: number) => {
    interactuoRef.current = true;
    const siguiente = quitar(estadoRef.current, posicion);
    if (siguiente === estadoRef.current) return;
    estadoRef.current = siguiente;
    setEstado(siguiente);
  }, []);

  const vaciarTodo = useCallback(() => {
    interactuoRef.current = true;
    const siguiente = vaciar(estadoRef.current);
    estadoRef.current = siguiente;
    setEstado(siguiente);
  }, []);

  const siguientePalabra = useCallback(() => {
    if (disponibles.length === 0) return;
    setIndice((actual) => (actual + 1) % disponibles.length);
    estadoRef.current = estadoInicial();
    setEstado(estadoRef.current);
  }, [disponibles.length]);

  // Al entrar (y con cada palabra nueva) se oye la palabra grabada,
  // con margen para situarse. Si el nino ya ha interactuado, no se pisa.
  useEffect(() => {
    interactuoRef.current = false;
    if (!palabra) return;
    const temporizador = setTimeout(() => {
      if (!interactuoRef.current) void reproducirPalabra();
    }, esperaInicioMs);
    return () => clearTimeout(temporizador);
  }, [palabra, reproducirPalabra, esperaInicioMs]);

  return {
    palabra,
    total: disponibles.length,
    indice,
    estado,
    banco,
    sinPalabras: disponibles.length === 0,
    colocarSilaba,
    quitarSilaba,
    vaciarTodo,
    siguientePalabra,
    reproducirPalabra,
  };
}
