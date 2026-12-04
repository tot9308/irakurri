# Audio de las vocales

> Regla: las palabras se **graban completas**. No se generan uniendo sílabas y no se reconstruyen
> ni se cambia su contenido; solo se normalizan (mono 44,1 kHz y recorte de silencios).
> El nombre del archivo es la fuente de verdad de lo que contiene.
>
> Lista completa de grabación: `docs/AUDIO-GRABACION.md`.

## Carpeta

```
public/audio/v2/palabras/
```

Carpeta compartida por todas las palabras, también las de vocales. Un `.mp3` por palabra,
con el nombre exacto en minúsculas. Sin espacios ni sufijos.

## Palabras previstas

Ninguna de estas 20 palabras tiene todavía grabación completa en `public/audio/v2/palabras/`.

| Vocal | Archivos |
|---|---|
| a | `atea.mp3`, `arraina.mp3`, `armiarma.mp3`, `astoa.mp3` |
| e | `elefantea.mp3`, `erlea.mp3`, `etxea.mp3`, `eskua.mp3` |
| i | `igela.mp3`, `iglu.mp3`, `izarra.mp3`, `ilargia.mp3` |
| o | `oilarra.mp3`, `otsoa.mp3`, `ogia.mp3`, `oina.mp3` |
| u | `untxia.mp3`, `urdina.mp3`, `ura.mp3`, `usoa.mp3` |

La cuarta palabra de la `i` es `ilargia`.

## Sonidos de las letras

Ya existen:

```
public/audio/v2/vocales/a.mp3
public/audio/v2/vocales/e.mp3
public/audio/v2/vocales/i.mp3
public/audio/v2/vocales/o.mp3
public/audio/v2/vocales/u.mp3
```

Son grabaciones humanas entregadas el 1/12/2026, en mono 44,1 kHz y normalizadas. Sustituyen al TTS anterior; los recortes antiguos quedan en `vocales/originales/`.

## Actividades que usan estos audios

- `Aurkitu bokala` reutiliza `vocales/{a,e,i,o,u}.mp3`; no crea archivos nuevos.
- `Memorizatu bokalak` es visual y no usa audio.

## Después de grabarlas

1. Se mide cada archivo con `ffprobe` (solo lectura, sin tocarlo).
2. Se añaden las duraciones a `lib/audio-provider/manifest.ts` con la clave
   `palabras/{palabra}`.
3. `npm run audio:check` comprueba claves, archivos, duración y formato.
4. No se usa `npm run audio:generar` para palabras: ese script solo crea pseudopalabras.
