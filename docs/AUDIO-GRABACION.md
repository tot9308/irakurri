# Grabación de audio — lista completa

> **Objetivo:** mantener el inventario de grabación completo y dejar constancia de lo que ya existe y de lo que falta.
> **Nota de actualización:** además del lote de `m` y vocales, ya existen grabaciones de `b`, `k`, `l`, `t` y las pseudopalabras de las cinco letras. Las pseudopalabras no se graban una a una: se generan offline uniendo las sílabas grabadas con `npm run audio:generar` (lista única en `lib/leccion/pseudopalabras.json`) y una separación de 200 ms entre sílabas. El inventario detallado de abajo es histórico; la fuente vigente de duraciones es `lib/audio-provider/manifest.ts` y `npm run audio:check`.

> **Fecha de referencia:** 1 de diciembre de 2026.

**Leyenda:** ♻️ existe y está normalizado · ⬜ todavía no existe · 🧪 propuesta pendiente de validar.

## Reglas

- Las **palabras se graban completas**. Nunca se construyen uniendo sílabas.
- Una sola grabación por palabra, aunque aparezca en varias lecciones.
- Nombres en minúsculas, sin espacios ni sufijos; el nombre del archivo es la palabra o sílaba exacta.
- Formato de producción: **mono, 44,1 kHz, MP3 96–128 kbps**, sin silencio inicial ni cola.
- La voz debe ser la misma en todo el lote. Las sílabas, mejor con tono neutro y duración de 250–400 ms.
- No se incluyen `public/audio/v1/pruebas/` ni `originales/`: son material de trabajo, no de producción.

## Resumen del alcance actual

Incluye las 5 vocales y las consonantes con contenido actual: `m, k, t, l, b, p, d, n, f, g, r, rr, j`.
Las letras `s, x, z, ts, tx, tz` todavía no tienen palabras ni lecciones; se listan aparte como planificación.

| Categoría | Total | Existe | Falta |
|---|---:|---:|---:|
| Fonemas aislados (5 vocales + 13 consonantes) | 18 | 6 | 12 |
| Sílabas de consonantes (base + extras de palabras actuales) | 178 | 5 | 173 |
| Pseudopalabras (6 por consonante) | 78 | 6 | 72 |
| Palabras únicas | 113 | 8 | 105 |
| **Total de archivos únicos** | **387** | **25** | **362** |

> Los 5 audios de vocales cuentan como fonema y como sílaba compartida; en el total solo se cuentan una vez.
> Los archivos existentes son 25: 5 vocales, 1 fonema `m`, 5 sílabas de `m`, 6 pseudopalabras de `m` y 8 palabras de `m`. Las tomas actuales ya están normalizadas.

## Orden recomendado

1. **Fonemas aislados:** primero las 5 vocales y la `m`; después el resto de consonantes.
2. **Sílabas base:** las 5 de cada consonante, con la misma voz y tono.
3. **Sílabas extra:** las que necesitan las palabras actuales (`loi`, `su`, `tar`, `rrai`, etc.).
4. **Palabras:** primero las 20 de vocales y las 8 de la `m`; después el resto.
5. **Pseudopalabras:** las 6 de la `m`; después las propuestas para las demás consonantes.

## 1. Fonemas aislados

| Letra | Archivo | Estado |
|---|---|---|
| `a` | `public/audio/v2/vocales/a.mp3` | ♻️ existe |
| `e` | `public/audio/v2/vocales/e.mp3` | ♻️ existe |
| `i` | `public/audio/v2/vocales/i.mp3` | ♻️ existe |
| `o` | `public/audio/v2/vocales/o.mp3` | ♻️ existe |
| `u` | `public/audio/v2/vocales/u.mp3` | ♻️ existe |
| `m` | `public/audio/v2/m/m.mp3` | ♻️ existe |
| `k` | `public/audio/v2/k/k.mp3` | ⬜ falta |
| `t` | `public/audio/v2/t/t.mp3` | ⬜ falta |
| `l` | `public/audio/v2/l/l.mp3` | ⬜ falta |
| `b` | `public/audio/v2/b/b.mp3` | ⬜ falta |
| `p` | `public/audio/v2/p/p.mp3` | ⬜ falta |
| `d` | `public/audio/v2/d/d.mp3` | ⬜ falta |
| `n` | `public/audio/v2/n/n.mp3` | ⬜ falta |
| `f` | `public/audio/v2/f/f.mp3` | ⬜ falta |
| `g` | `public/audio/v2/g/g.mp3` | ⬜ falta |
| `r` | `public/audio/v2/r/r.mp3` | ⬜ falta |
| `rr` | `public/audio/v2/rr/rr.mp3` | ⬜ falta |
| `j` | `public/audio/v2/j/j.mp3` | ⬜ falta |

## 2. Sílabas

### Vocales compartidas

Estos archivos sirven tanto para el sonido de la vocal como para las sílabas vocálicas de las palabras (`a`, `e`, `i`, `o`, `u`).

| Vocal | Archivo | Estado |
|---|---|---|
| `a` | `public/audio/v2/vocales/a.mp3` | ♻️ existe |
| `e` | `public/audio/v2/vocales/e.mp3` | ♻️ existe |
| `i` | `public/audio/v2/vocales/i.mp3` | ♻️ existe |
| `o` | `public/audio/v2/vocales/o.mp3` | ♻️ existe |
| `u` | `public/audio/v2/vocales/u.mp3` | ♻️ existe |

### Consonantes

Las sílabas extra se deducen de las palabras que ya están en `PALABRAS`. Cuando se incorporen palabras pendientes, habrá que añadir las sílabas nuevas que necesiten.

### M

- **Fonema aislado:** `public/audio/v2/m/m.mp3` — ♻️ existe
- **Sílabas base (5):** `public/audio/v2/m/ma.mp3` — ♻️ existe, `public/audio/v2/m/me.mp3` — ♻️ existe, `public/audio/v2/m/mi.mp3` — ♻️ existe, `public/audio/v2/m/mo.mp3` — ♻️ existe, `public/audio/v2/m/mu.mp3` — ♻️ existe
- **Sílabas extra para las palabras actuales (2):** `public/audio/v2/m/loi.mp3` — ⬜ falta, `public/audio/v2/m/su.mp3` — ⬜ falta
- **Pseudopalabras (6):** `public/audio/v2/pseudohitzak/memi.mp3` — ♻️ existe, `public/audio/v2/pseudohitzak/mimu.mp3` — ♻️ existe, `public/audio/v2/pseudohitzak/mumo.mp3` — ♻️ existe, `public/audio/v2/pseudohitzak/moma.mp3` — ♻️ existe, `public/audio/v2/pseudohitzak/memu.mp3` — ♻️ existe, `public/audio/v2/pseudohitzak/mume.mp3` — ♻️ existe

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `mamua` | `public/audio/v2/m/mamua.mp3` | ♻️ existe | runtime |
| `umea` | `public/audio/v2/m/umea.mp3` | ♻️ existe | runtime |
| `mimo` | `public/audio/v2/m/mimo.mp3` | ♻️ existe | runtime |
| `ama` | `public/audio/v2/m/ama.mp3` | ♻️ existe | runtime |
| `amama` | `public/audio/v2/m/amama.mp3` | ♻️ existe | runtime |
| `momia` | `public/audio/v2/m/momia.mp3` | ♻️ existe | runtime |
| `meloi` | `public/audio/v2/m/meloi.mp3` | ♻️ existe | Compartida: también en L. runtime / vocabulario |
| `musu` | `public/audio/v2/m/musu.mp3` | ♻️ existe | runtime |

### K

- **Fonema aislado:** `public/audio/v2/k/k.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/k/ka.mp3` — ⬜ falta, `public/audio/v2/k/ke.mp3` — ⬜ falta, `public/audio/v2/k/ki.mp3` — ⬜ falta, `public/audio/v2/k/ko.mp3` — ⬜ falta, `public/audio/v2/k/ku.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (7):** `public/audio/v2/k/der.mp3` — ⬜ falta, `public/audio/v2/k/kua.mp3` — ⬜ falta, `public/audio/v2/k/la.mp3` — ⬜ falta, `public/audio/v2/k/mi.mp3` — ⬜ falta, `public/audio/v2/k/no.mp3` — ⬜ falta, `public/audio/v2/k/oi.mp3` — ⬜ falta, `public/audio/v2/k/ro.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/keki.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/kiku.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/kuko.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/koka.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/keku.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/kuke.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `kamioia` | `public/audio/v2/palabras/kamioia.mp3` | ⬜ falta | runtime / vocabulario |
| `kea` | `public/audio/v2/palabras/kea.mp3` | ⬜ falta | runtime / vocabulario |
| `kirola` | `public/audio/v2/palabras/kirola.mp3` | ⬜ falta | runtime / vocabulario |
| `komikia` | `public/audio/v2/palabras/komikia.mp3` | ⬜ falta | runtime / vocabulario |
| `kuadernoa` | `public/audio/v2/palabras/kuadernoa.mp3` | ⬜ falta | runtime / vocabulario |

### T

- **Fonema aislado:** `public/audio/v2/t/t.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/t/ta.mp3` — ⬜ falta, `public/audio/v2/t/te.mp3` — ⬜ falta, `public/audio/v2/t/ti.mp3` — ⬜ falta, `public/audio/v2/t/to.mp3` — ⬜ falta, `public/audio/v2/t/tu.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (10):** `public/audio/v2/t/ai.mp3` — ⬜ falta, `public/audio/v2/t/au.mp3` — ⬜ falta, `public/audio/v2/t/fo.mp3` — ⬜ falta, `public/audio/v2/t/la.mp3` — ⬜ falta, `public/audio/v2/t/le.mp3` — ⬜ falta, `public/audio/v2/t/ma.mp3` — ⬜ falta, `public/audio/v2/t/ne.mp3` — ⬜ falta, `public/audio/v2/t/no.mp3` — ⬜ falta, `public/audio/v2/t/ri.mp3` — ⬜ falta, `public/audio/v2/t/tar.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/teti.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/titu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/tuto.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/tota.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/tetu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/tute.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `tarta` | `public/audio/v2/palabras/tarta.mp3` | ⬜ falta | runtime / vocabulario |
| `telefonoa` | `public/audio/v2/palabras/telefonoa.mp3` | ⬜ falta | runtime / vocabulario |
| `tirita` | `public/audio/v2/palabras/tirita.mp3` | ⬜ falta | runtime / vocabulario |
| `tomatea` | `public/audio/v2/palabras/tomatea.mp3` | ⬜ falta | runtime / vocabulario |
| `tunela` | `public/audio/v2/palabras/tunela.mp3` | ⬜ falta | runtime / vocabulario |
| `autoa` | `public/audio/v2/palabras/autoa.mp3` | ⬜ falta | runtime / vocabulario |
| `aita` | `public/audio/v2/palabras/aita.mp3` | ⬜ falta | runtime / vocabulario |

### L

- **Fonema aislado:** `public/audio/v2/l/l.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/l/la.mp3` — ⬜ falta, `public/audio/v2/l/le.mp3` — ⬜ falta, `public/audio/v2/l/li.mp3` — ⬜ falta, `public/audio/v2/l/lo.mp3` — ⬜ falta, `public/audio/v2/l/lu.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (8):** `public/audio/v2/l/ho.mp3` — ⬜ falta, `public/audio/v2/l/ia.mp3` — ⬜ falta, `public/audio/v2/l/io.mp3` — ⬜ falta, `public/audio/v2/l/ka.mp3` — ⬜ falta, `public/audio/v2/l/ma.mp3` — ⬜ falta, `public/audio/v2/l/mai.mp3` — ⬜ falta, `public/audio/v2/l/mi.mp3` — ⬜ falta, `public/audio/v2/l/mo.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/leli.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/lilu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/lulo.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/lola.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/lelu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/lule.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `lamia` | `public/audio/v2/palabras/lamia.mp3` | ⬜ falta | runtime / vocabulario |
| `lehoia` | `public/audio/v2/palabras/lehoia.mp3` | ⬜ falta | runtime / vocabulario |
| `limoia` | `public/audio/v2/palabras/limoia.mp3` | ⬜ falta | runtime / vocabulario |
| `luma` | `public/audio/v2/palabras/luma.mp3` | ⬜ falta | runtime / vocabulario |
| `kaiola` | `public/audio/v2/palabras/kaiola.mp3` | ⬜ falta | runtime / vocabulario |
| `mailua` | `public/audio/v2/palabras/mailua.mp3` | ⬜ falta | runtime / vocabulario |

### B

- **Fonema aislado:** `public/audio/v2/b/b.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/b/ba.mp3` — ⬜ falta, `public/audio/v2/b/be.mp3` — ⬜ falta, `public/audio/v2/b/bi.mp3` — ⬜ falta, `public/audio/v2/b/bo.mp3` — ⬜ falta, `public/audio/v2/b/bu.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (10):** `public/audio/v2/b/gi.mp3` — ⬜ falta, `public/audio/v2/b/ia.mp3` — ⬜ falta, `public/audio/v2/b/ka.mp3` — ⬜ falta, `public/audio/v2/b/le.mp3` — ⬜ falta, `public/audio/v2/b/lo.mp3` — ⬜ falta, `public/audio/v2/b/ru.mp3` — ⬜ falta, `public/audio/v2/b/ta.mp3` — ⬜ falta, `public/audio/v2/b/te.mp3` — ⬜ falta, `public/audio/v2/b/ti.mp3` — ⬜ falta, `public/audio/v2/b/toi.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/bebi.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/bibu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/bubo.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/boba.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/bebu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/bube.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `baloia` | `public/audio/v2/palabras/baloia.mp3` | ⬜ falta | runtime / vocabulario |
| `begia` | `public/audio/v2/palabras/begia.mp3` | ⬜ falta | runtime / vocabulario |
| `bi` | `public/audio/v2/palabras/bi.mp3` | ⬜ falta | runtime / vocabulario |
| `bota` | `public/audio/v2/palabras/bota.mp3` | ⬜ falta | runtime / vocabulario |
| `burua` | `public/audio/v2/palabras/burua.mp3` | ⬜ falta | runtime / vocabulario |
| `balea` | `public/audio/v2/palabras/balea.mp3` | ⬜ falta | runtime / vocabulario |
| `bibotea` | `public/audio/v2/palabras/bibotea.mp3` | ⬜ falta | runtime / vocabulario |
| `botika` | `public/audio/v2/palabras/botika.mp3` | ⬜ falta | runtime / vocabulario |
| `botoia` | `public/audio/v2/palabras/botoia.mp3` | ⬜ falta | runtime / vocabulario |
| `bikotea` | `public/audio/v2/palabras/bikotea.mp3` | ⬜ falta | vocabulario |

### P

- **Fonema aislado:** `public/audio/v2/p/p.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/p/pa.mp3` — ⬜ falta, `public/audio/v2/p/pe.mp3` — ⬜ falta, `public/audio/v2/p/pi.mp3` — ⬜ falta, `public/audio/v2/p/po.mp3` — ⬜ falta, `public/audio/v2/p/pu.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (11):** `public/audio/v2/p/ka.mp3` — ⬜ falta, `public/audio/v2/p/ko.mp3` — ⬜ falta, `public/audio/v2/p/ku.mp3` — ⬜ falta, `public/audio/v2/p/la.mp3` — ⬜ falta, `public/audio/v2/p/li.mp3` — ⬜ falta, `public/audio/v2/p/lo.mp3` — ⬜ falta, `public/audio/v2/p/ta.mp3` — ⬜ falta, `public/audio/v2/p/ti.mp3` — ⬜ falta, `public/audio/v2/p/to.mp3` — ⬜ falta, `public/audio/v2/p/xi.mp3` — ⬜ falta, `public/audio/v2/p/zik.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/pepi.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/pipu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/pupo.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/popa.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/pepu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/pupe.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `patata` | `public/audio/v2/palabras/patata.mp3` | ⬜ falta | runtime / vocabulario |
| `pelikula` | `public/audio/v2/palabras/pelikula.mp3` | ⬜ falta | runtime / vocabulario |
| `pilota` | `public/audio/v2/palabras/pilota.mp3` | ⬜ falta | runtime / vocabulario |
| `pozik` | `public/audio/v2/palabras/pozik.mp3` | ⬜ falta | runtime / vocabulario |
| `puxika` | `public/audio/v2/palabras/puxika.mp3` | ⬜ falta | runtime / vocabulario |
| `lapikoa` | `public/audio/v2/palabras/lapikoa.mp3` | ⬜ falta | runtime / vocabulario |
| `tipula` | `public/audio/v2/palabras/tipula.mp3` | ⬜ falta | runtime / vocabulario |
| `potolo` | `public/audio/v2/palabras/potolo.mp3` | ⬜ falta | runtime / vocabulario |
| `polita` | `public/audio/v2/palabras/polita.mp3` | ⬜ falta | vocabulario |

### D

- **Fonema aislado:** `public/audio/v2/d/d.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/d/da.mp3` — ⬜ falta, `public/audio/v2/d/de.mp3` — ⬜ falta, `public/audio/v2/d/di.mp3` — ⬜ falta, `public/audio/v2/d/do.mp3` — ⬜ falta, `public/audio/v2/d/du.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (7):** `public/audio/v2/d/den.mp3` — ⬜ falta, `public/audio/v2/d/ma.mp3` — ⬜ falta, `public/audio/v2/d/mi.mp3` — ⬜ falta, `public/audio/v2/d/na.mp3` — ⬜ falta, `public/audio/v2/d/no.mp3` — ⬜ falta, `public/audio/v2/d/ru.mp3` — ⬜ falta, `public/audio/v2/d/txa.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/dedi.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/didu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/dudo.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/doda.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/dedu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/dude.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `dadoa` | `public/audio/v2/palabras/dadoa.mp3` | ⬜ falta | runtime / vocabulario |
| `denda` | `public/audio/v2/palabras/denda.mp3` | ⬜ falta | runtime / vocabulario |
| `dirua` | `public/audio/v2/palabras/dirua.mp3` | ⬜ falta | runtime / vocabulario |
| `domino` | `public/audio/v2/palabras/domino.mp3` | ⬜ falta | runtime / vocabulario |
| `dutxa` | `public/audio/v2/palabras/dutxa.mp3` | ⬜ falta | runtime / vocabulario |
| `diana` | `public/audio/v2/palabras/diana.mp3` | ⬜ falta | runtime / vocabulario |
| `diadema` | `public/audio/v2/palabras/diadema.mp3` | ⬜ falta | runtime / vocabulario |

### N

- **Fonema aislado:** `public/audio/v2/n/n.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/n/na.mp3` — ⬜ falta, `public/audio/v2/n/ne.mp3` — ⬜ falta, `public/audio/v2/n/ni.mp3` — ⬜ falta, `public/audio/v2/n/no.mp3` — ⬜ falta, `public/audio/v2/n/nu.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (10):** `public/audio/v2/n/ba.mp3` — ⬜ falta, `public/audio/v2/n/ka.mp3` — ⬜ falta, `public/audio/v2/n/kle.mp3` — ⬜ falta, `public/audio/v2/n/la.mp3` — ⬜ falta, `public/audio/v2/n/nes.mp3` — ⬜ falta, `public/audio/v2/n/pi.mp3` — ⬜ falta, `public/audio/v2/n/ra.mp3` — ⬜ falta, `public/audio/v2/n/rra.mp3` — ⬜ falta, `public/audio/v2/n/ta.mp3` — ⬜ falta, `public/audio/v2/n/tu.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/neni.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/ninu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/nuno.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/nona.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/nenu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/nune.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `natura` | `public/audio/v2/palabras/natura.mp3` | ⬜ falta | runtime / vocabulario |
| `neska` | `public/audio/v2/palabras/neska.mp3` | ⬜ falta | runtime / vocabulario |
| `ninia` | `public/audio/v2/palabras/ninia.mp3` | ⬜ falta | runtime / vocabulario |
| `nota` | `public/audio/v2/palabras/nota.mp3` | ⬜ falta | runtime / vocabulario |
| `nuklearra` | `public/audio/v2/palabras/nuklearra.mp3` | ⬜ falta | runtime / vocabulario |
| `kanoa` | `public/audio/v2/palabras/kanoa.mp3` | ⬜ falta | runtime / vocabulario |
| `pianoa` | `public/audio/v2/palabras/pianoa.mp3` | ⬜ falta | runtime / vocabulario |
| `nekatuta` | `public/audio/v2/palabras/nekatuta.mp3` | ⬜ falta | runtime / vocabulario |
| `labana` | `public/audio/v2/palabras/labana.mp3` | ⬜ falta | runtime / vocabulario |

### F

- **Fonema aislado:** `public/audio/v2/f/f.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/f/fa.mp3` — ⬜ falta, `public/audio/v2/f/fe.mp3` — ⬜ falta, `public/audio/v2/f/fi.mp3` — ⬜ falta, `public/audio/v2/f/fo.mp3` — ⬜ falta, `public/audio/v2/f/fu.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (11):** `public/audio/v2/f/bo.mp3` — ⬜ falta, `public/audio/v2/f/de.mp3` — ⬜ falta, `public/audio/v2/f/fes.mp3` — ⬜ falta, `public/audio/v2/f/fut.mp3` — ⬜ falta, `public/audio/v2/f/ka.mp3` — ⬜ falta, `public/audio/v2/f/ku.mp3` — ⬜ falta, `public/audio/v2/f/la.mp3` — ⬜ falta, `public/audio/v2/f/li.mp3` — ⬜ falta, `public/audio/v2/f/mi.mp3` — ⬜ falta, `public/audio/v2/f/ro.mp3` — ⬜ falta, `public/audio/v2/f/ta.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/fefi.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/fifu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/fufo.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/fofa.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/fefu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/fufe.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `farola` | `public/audio/v2/palabras/farola.mp3` | ⬜ falta | runtime / vocabulario |
| `festa` | `public/audio/v2/palabras/festa.mp3` | ⬜ falta | runtime / vocabulario |
| `fideo` | `public/audio/v2/palabras/fideo.mp3` | ⬜ falta | runtime / vocabulario |
| `foka` | `public/audio/v2/palabras/foka.mp3` | ⬜ falta | runtime / vocabulario |
| `futbola` | `public/audio/v2/palabras/futbola.mp3` | ⬜ falta | runtime / vocabulario |
| `familia` | `public/audio/v2/palabras/familia.mp3` | ⬜ falta | runtime / vocabulario |
| `foku` | `public/audio/v2/palabras/foku.mp3` | ⬜ falta | runtime / vocabulario |

### G

- **Fonema aislado:** `public/audio/v2/g/g.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/g/ga.mp3` — ⬜ falta, `public/audio/v2/g/ge.mp3` — ⬜ falta, `public/audio/v2/g/gi.mp3` — ⬜ falta, `public/audio/v2/g/go.mp3` — ⬜ falta, `public/audio/v2/g/gu.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (9):** `public/audio/v2/g/be.mp3` — ⬜ falta, `public/audio/v2/g/gai.mp3` — ⬜ falta, `public/audio/v2/g/la.mp3` — ⬜ falta, `public/audio/v2/g/le.mp3` — ⬜ falta, `public/audio/v2/g/na.mp3` — ⬜ falta, `public/audio/v2/g/ne.mp3` — ⬜ falta, `public/audio/v2/g/ri.mp3` — ⬜ falta, `public/audio/v2/g/ta.mp3` — ⬜ falta, `public/audio/v2/g/tu.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/gegi.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/gigu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/gugo.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/goga.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/gegu.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/guge.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `gaileta` | `public/audio/v2/palabras/gaileta.mp3` | ⬜ falta | runtime / vocabulario |
| `gela` | `public/audio/v2/palabras/gela.mp3` | ⬜ falta | runtime / vocabulario |
| `gibela` | `public/audio/v2/palabras/gibela.mp3` | ⬜ falta | runtime / vocabulario |
| `gorila` | `public/audio/v2/palabras/gorila.mp3` | ⬜ falta | runtime / vocabulario |
| `gutuna` | `public/audio/v2/palabras/gutuna.mp3` | ⬜ falta | runtime / vocabulario |
| `negua` | `public/audio/v2/palabras/negua.mp3` | ⬜ falta | runtime / vocabulario |

### R

- **Fonema aislado:** `public/audio/v2/r/r.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/r/ra.mp3` — ⬜ falta, `public/audio/v2/r/re.mp3` — ⬜ falta, `public/audio/v2/r/ri.mp3` — ⬜ falta, `public/audio/v2/r/ro.mp3` — ⬜ falta, `public/audio/v2/r/ru.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (10):** `public/audio/v2/r/de.mp3` — ⬜ falta, `public/audio/v2/r/eu.mp3` — ⬜ falta, `public/audio/v2/r/ga.mp3` — ⬜ falta, `public/audio/v2/r/gi.mp3` — ⬜ falta, `public/audio/v2/r/ha.mp3` — ⬜ falta, `public/audio/v2/r/lo.mp3` — ⬜ falta, `public/audio/v2/r/mi.mp3` — ⬜ falta, `public/audio/v2/r/na.mp3` — ⬜ falta, `public/audio/v2/r/pi.mp3` — ⬜ falta, `public/audio/v2/r/rei.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/reri.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/riru.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/ruro.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/rora.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/reru.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/rure.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `lorea` | `public/audio/v2/palabras/lorea.mp3` | ⬜ falta | runtime / vocabulario |
| `haria` | `public/audio/v2/palabras/haria.mp3` | ⬜ falta | runtime / vocabulario |
| `loroa` | `public/audio/v2/palabras/loroa.mp3` | ⬜ falta | runtime / vocabulario |
| `garuna` | `public/audio/v2/palabras/garuna.mp3` | ⬜ falta | runtime / vocabulario |
| `piramidea` | `public/audio/v2/palabras/piramidea.mp3` | ⬜ falta | runtime / vocabulario |
| `oreina` | `public/audio/v2/palabras/oreina.mp3` | ⬜ falta | runtime / vocabulario |
| `haragia` | `public/audio/v2/palabras/haragia.mp3` | ⬜ falta | runtime / vocabulario |
| `euria` | `public/audio/v2/palabras/euria.mp3` | ⬜ falta | runtime / vocabulario |

### RR

- **Fonema aislado:** `public/audio/v2/rr/rr.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/rr/rra.mp3` — ⬜ falta, `public/audio/v2/rr/rre.mp3` — ⬜ falta, `public/audio/v2/rr/rri.mp3` — ⬜ falta, `public/audio/v2/rr/rro.mp3` — ⬜ falta, `public/audio/v2/rr/rru.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (8):** `public/audio/v2/rr/bi.mp3` — ⬜ falta, `public/audio/v2/rr/bo.mp3` — ⬜ falta, `public/audio/v2/rr/ge.mp3` — ⬜ falta, `public/audio/v2/rr/ka.mp3` — ⬜ falta, `public/audio/v2/rr/na.mp3` — ⬜ falta, `public/audio/v2/rr/rrai.mp3` — ⬜ falta, `public/audio/v2/rr/rrug.mp3` — ⬜ falta, `public/audio/v2/rr/tu.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/rrerri.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/rrirru.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/rrurro.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/rrorra.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/rrerru.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/rrurre.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `erregea` | `public/audio/v2/palabras/erregea.mp3` | ⬜ falta | runtime / vocabulario |
| `iturria` | `public/audio/v2/palabras/iturria.mp3` | ⬜ falta | runtime / vocabulario |
| `borrokatu` | `public/audio/v2/palabras/borrokatu.mp3` | ⬜ falta | runtime / vocabulario |
| `errugbia` | `public/audio/v2/palabras/errugbia.mp3` | ⬜ falta | runtime / vocabulario |

### J

- **Fonema aislado:** `public/audio/v2/j/j.mp3` — ⬜ falta
- **Sílabas base (5):** `public/audio/v2/j/ja.mp3` — ⬜ falta, `public/audio/v2/j/je.mp3` — ⬜ falta, `public/audio/v2/j/ji.mp3` — ⬜ falta, `public/audio/v2/j/jo.mp3` — ⬜ falta, `public/audio/v2/j/ju.mp3` — ⬜ falta
- **Sílabas extra para las palabras actuales (10):** `public/audio/v2/j/de.mp3` — ⬜ falta, `public/audio/v2/j/do.mp3` — ⬜ falta, `public/audio/v2/j/fa.mp3` — ⬜ falta, `public/audio/v2/j/ia.mp3` — ⬜ falta, `public/audio/v2/j/jen.mp3` — ⬜ falta, `public/audio/v2/j/la.mp3` — ⬜ falta, `public/audio/v2/j/na.mp3` — ⬜ falta, `public/audio/v2/j/ra.mp3` — ⬜ falta, `public/audio/v2/j/ri.mp3` — ⬜ falta, `public/audio/v2/j/sa.mp3` — ⬜ falta
- **Pseudopalabras propuestas (6):** `public/audio/v2/pseudohitzak/jeji.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/jiju.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/jujo.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/joja.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/jeju.mp3` — ⬜ falta, `public/audio/v2/pseudohitzak/juje.mp3` — ⬜ falta
  - Propuesta basada en la pauta de la `m`; validar que no sean palabras reales antes de grabar.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `janaria` | `public/audio/v2/palabras/janaria.mp3` | ⬜ falta | runtime / vocabulario |
| `jendea` | `public/audio/v2/palabras/jendea.mp3` | ⬜ falta | runtime / vocabulario |
| `jirafa` | `public/audio/v2/palabras/jirafa.mp3` | ⬜ falta | runtime / vocabulario |
| `jolasa` | `public/audio/v2/palabras/jolasa.mp3` | ⬜ falta | runtime / vocabulario |
| `judo` | `public/audio/v2/palabras/judo.mp3` | ⬜ falta | runtime / vocabulario |
| `jaia` | `public/audio/v2/palabras/jaia.mp3` | ⬜ falta | runtime / vocabulario |
| `jarabea` | `public/audio/v2/palabras/jarabea.mp3` | ⬜ falta | vocabulario |


## 3. Palabras de las vocales

Las 20 palabras de vocales se graban completas y se comparten con las lecciones de consonantes cuando coinciden (`atea`, `arraina`, `ura`).

### A (vocal)

- **Sonido aislado:** `public/audio/v2/vocales/a.mp3` — ♻️ existe
- **Sílaba:** el archivo anterior es también la sílaba compartida.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `atea` | `public/audio/v2/palabras/atea.mp3` | ⬜ falta | vocal; compartida con T |
| `arraina` | `public/audio/v2/palabras/arraina.mp3` | ⬜ falta | vocal; compartida con RR |
| `armiarma` | `public/audio/v2/palabras/armiarma.mp3` | ⬜ falta | vocal |
| `astoa` | `public/audio/v2/palabras/astoa.mp3` | ⬜ falta | vocal |

### E (vocal)

- **Sonido aislado:** `public/audio/v2/vocales/e.mp3` — ♻️ existe
- **Sílaba:** el archivo anterior es también la sílaba compartida.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `elefantea` | `public/audio/v2/palabras/elefantea.mp3` | ⬜ falta | vocal |
| `erlea` | `public/audio/v2/palabras/erlea.mp3` | ⬜ falta | vocal |
| `etxea` | `public/audio/v2/palabras/etxea.mp3` | ⬜ falta | vocal |
| `eskua` | `public/audio/v2/palabras/eskua.mp3` | ⬜ falta | vocal |

### I (vocal)

- **Sonido aislado:** `public/audio/v2/vocales/i.mp3` — ♻️ existe
- **Sílaba:** el archivo anterior es también la sílaba compartida.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `igela` | `public/audio/v2/palabras/igela.mp3` | ⬜ falta | vocal |
| `iglu` | `public/audio/v2/palabras/iglu.mp3` | ⬜ falta | vocal |
| `izarra` | `public/audio/v2/palabras/izarra.mp3` | ⬜ falta | vocal |
| `ilargia` | `public/audio/v2/palabras/ilargia.mp3` | ⬜ falta | vocal |

### O (vocal)

- **Sonido aislado:** `public/audio/v2/vocales/o.mp3` — ♻️ existe
- **Sílaba:** el archivo anterior es también la sílaba compartida.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `oilarra` | `public/audio/v2/palabras/oilarra.mp3` | ⬜ falta | vocal |
| `otsoa` | `public/audio/v2/palabras/otsoa.mp3` | ⬜ falta | vocal |
| `ogia` | `public/audio/v2/palabras/ogia.mp3` | ⬜ falta | vocal |
| `oina` | `public/audio/v2/palabras/oina.mp3` | ⬜ falta | vocal |

### U (vocal)

- **Sonido aislado:** `public/audio/v2/vocales/u.mp3` — ♻️ existe
- **Sílaba:** el archivo anterior es también la sílaba compartida.

| Palabra | Archivo | Estado | Origen / nota |
|---|---|---|---|
| `untxia` | `public/audio/v2/palabras/untxia.mp3` | ⬜ falta | vocal |
| `urdina` | `public/audio/v2/palabras/urdina.mp3` | ⬜ falta | vocal |
| `ura` | `public/audio/v2/palabras/ura.mp3` | ⬜ falta | vocal; compartida con R |
| `usoa` | `public/audio/v2/palabras/usoa.mp3` | ⬜ falta | vocal |

## 4. Palabras compartidas

Grabar una sola vez; la misma toma se usa en todas las lecciones indicadas.

| Palabra | Se usa en | Archivo único | Estado |
|---|---|---|---|
| `atea` | A, T | `public/audio/v2/palabras/atea.mp3` | ⬜ falta |
| `arraina` | A, RR | `public/audio/v2/palabras/arraina.mp3` | ⬜ falta |
| `ura` | U, R | `public/audio/v2/palabras/ura.mp3` | ⬜ falta |
| `meloi` | M, L | `public/audio/v2/m/meloi.mp3` | ♻️ existe |

`meloi` ya tiene una toma en `public/audio/v2/m/meloi.mp3`; se reutiliza en la lección de la `l`.

## 5. Letras futuras

Todavía no tienen palabras ni lecciones definidas. Si se quiere adelantar trabajo, estos son los fonemas y las sílabas base mínimas:

| Letra | Fonema | Sílabas base |
|---|---|---|
| `s` | `s/s` | `s/sa`, `s/se`, `s/si`, `s/so`, `s/su` |
| `x` | `x/x` | `x/xa`, `x/xe`, `x/xi`, `x/xo`, `x/xu` |
| `z` | `z/z` | `z/za`, `z/ze`, `z/zi`, `z/zo`, `z/zu` |
| `ts` | `ts/ts` | `ts/tsa`, `ts/tse`, `ts/tsi`, `ts/tso`, `ts/tsu` |
| `tx` | `tx/tx` | `tx/txa`, `tx/txe`, `tx/txi`, `tx/txo`, `tx/txu` |
| `tz` | `tz/tz` | `tz/tza`, `tz/tze`, `tz/tzi`, `tz/tzo`, `tz/tzu` |

- `h`: no se trata como fonema independiente en esta progresión; no hay palabras ni sílabas que grabar por ahora.
- Los grupos de repaso `mtk`, `lbp` y `dnf` están pendientes de definir; no generan audios propios.

## 6. Después de grabar

1. Normalizar y recortar los archivos con `node scripts/normalizar-audio.mjs` (guarda copia en `originales/`).
2. Copiar cada archivo a la ruta indicada y añadir su duración real a `lib/audio-provider/manifest.ts`.
3. Añadir a `FONEMAS_CON_AUDIO_AISLADO` cada fonema aislado nuevo.
4. Ejecutar `npm run audio:check` y corregir duraciones, canales, frecuencia o silencios.
5. Actualizar las palabras/anclas de `lib/palabras.ts` y activar la lección completa cuando el audio esté validado.
6. Si se decide versionar este lote, subir `VERSION_AUDIO` a `v2` y cambiar las rutas del manifest; no mezclar tomas viejas y nuevas.

## 7. Archivos actuales ya normalizados

Estos son los 25 archivos de producción actuales, ya normalizados a mono 44,1 kHz:

- `public/audio/v2/m/ama.mp3`
- `public/audio/v2/m/amama.mp3`
- `public/audio/v2/m/m.mp3`
- `public/audio/v2/m/ma.mp3`
- `public/audio/v2/m/mamua.mp3`
- `public/audio/v2/m/me.mp3`
- `public/audio/v2/m/meloi.mp3`
- `public/audio/v2/m/mi.mp3`
- `public/audio/v2/m/mimo.mp3`
- `public/audio/v2/m/mo.mp3`
- `public/audio/v2/m/momia.mp3`
- `public/audio/v2/m/mu.mp3`
- `public/audio/v2/m/musu.mp3`
- `public/audio/v2/m/umea.mp3`
- `public/audio/v2/pseudohitzak/memi.mp3`
- `public/audio/v2/pseudohitzak/memu.mp3`
- `public/audio/v2/pseudohitzak/mimu.mp3`
- `public/audio/v2/pseudohitzak/moma.mp3`
- `public/audio/v2/pseudohitzak/mume.mp3`
- `public/audio/v2/pseudohitzak/mumo.mp3`
- `public/audio/v2/vocales/a.mp3`
- `public/audio/v2/vocales/e.mp3`
- `public/audio/v2/vocales/i.mp3`
- `public/audio/v2/vocales/o.mp3`
- `public/audio/v2/vocales/u.mp3`
