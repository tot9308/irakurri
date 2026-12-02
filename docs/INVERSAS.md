# Inversas

> Módulo independiente de sílabas inversas (VC): `an / na`, `en / ne`…
> Letras acordadas: **n, l, r y s**.
> No forma parte de los 10 pasos de la lección de la letra.
> Las trabadas quedan fuera de este módulo.

## Ubicación en la app

- **Cuarto bloque de la letra** `n`, `l`, `r` y `s`, después de `Hasi`, `Finkatu` y `Erabili`.
- **Módulo global** `Inbertsak`, accesible junto a todas las letras.
- No se añaden pasos a `PASOS`: el módulo tiene su propio progreso (`inversas:presentacion`, `inversas:entzun`, `inversas:irudia`).

## Ejercicios

1. **Aurkezpena**: se ve el par `an / na` con los articulemas y el orden de los sonidos.
2. **Entzun eta aukeratu**: suena una sílaba y se elige su escritura. Requiere audio humano completo.
3. **Irudia eta hitza**: aparece una imagen y se elige la palabra correcta entre tres.

No hay cuarto ejercicio por ahora.

## Contenido actual

Palabras con imagen y sílaba inversa real:

| Letra | Inversa | Palabra |
|---|---|---|
| `n` | `un` | `untxia` |
| `l` | — | Sin palabra con imagen todavía |
| `r` | `ar` | `armiarma` |
| `r` | `er` | `erlea` |
| `r` | `ur` | `urdina` |
| `s` | `as` | `astoa` |
| `s` | `es` | `eskua` |

Para `l` faltan palabras con imagen que contengan `al`, `el`, `il`, `ol` o `ul`.

## Audio pendiente

El ejercicio 2 no se abre hasta que existan las dos sílabas de todos los contrastes:

```text
public/audio/v2/inversas/an.mp3
public/audio/v2/inversas/na.mp3
public/audio/v2/inversas/en.mp3
public/audio/v2/inversas/ne.mp3
...
```

- Mono, 44,1 kHz, MP3 96–128 kbps, sin silencio inicial ni cola.
- Una sola voz para todo el lote.
- Nunca TTS en runtime.
- Al añadir los archivos, actualizar `DURACIONES_MS` y ejecutar `npm run audio:check`.

Las palabras del ejercicio 3 usan `public/audio/v2/palabras/{id}.mp3` cuando se graben; de momento ese ejercicio es visual.

## Criterio pedagógico

- No se generan todas las combinaciones posibles: solo las que tienen sílabas y palabras útiles en euskera.
- `rr` y los dígrafos no entran en este módulo.
- Los distractores del ejercicio 3 deben ser palabras reales con imagen; no se inventan imágenes.
