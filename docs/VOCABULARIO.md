# Vocabulario pendiente

> Documento de contenido. No se ha cargado en el runtime, el manifest ni la UI.
> Las palabras nuevas usan **una sola grabacion compartida** por palabra.
> Lista completa de grabación (incluye lo ya grabado y lo pendiente): `docs/AUDIO-GRABACION.md`.

## Lista actual por categorías (`pres` / `irakurri`)

Esta es la lista vigente acordada con el equipo. `pres` presenta la sílaba en palabras reales; `irakurri` alimenta el bloque `Erabili`. Una palabra puede aparecer en las dos listas.

```text
A: atea, arraina, armiarma, astoa
E: elefantea, erlea, etxea, eskua
I: igela, iglu, izarra, ilargia
O: oilarra, otsoa, ogia, oina
U: untxia, urdina, ura, usoa

M pres: mamua, meloi, mimo, momia, musu
M irakurri: mamua, umea, mimo, ama, amama, momia

T pres: tarta, telefonoa, tirita, tomatea, tutua
T irakurri: autoa, aita, mateo, atea, tomatea, tutua

K pres: kamioia, kea, kirola, komikia, kuadernoa
K irakurri: kometa, katua, katea, kotoia, kamioia, kea, komikia

L pres: lamia, lehoia, limoia, lo, luma
L irakurri: kaiola, meloia, mailua, lamia, lehoia, limoia, lo, luma

B pres: baloia, begia, bi, bota, burua
B irakurri: balea, bibotea, botika, bikotea, botoia, baloia, bi, bota

P pres: patata, pelikula, pilota, pozik, puxika
P irakurri: lapikoa, tipula, potolo, polita, patata, pelikula, pilota

D pres: dadoa, denda, dirua, domino, dutxa
D irakurri: diana, diadema, dadoa, domino

N pres: natura, neska, ninia, nota, nuklearra
N irakurri: kanoa, pianoa, nekatuta, labana, ninia, nota

F pres: farola, festa, fideo, foka, futbola
F irakurri: familia, foku, foka, fideo

G pres: gaileta, gela, gibela, gorila, gutuna
G irakurri: gaileta, gela, gibela, gutuna, negua

R pres: ura, lorea, haria, loroa, garuna
R irakurri: piramidea, oreina, haragia, euria, ura, lorea, haria, loroa, garuna

RR pres: arraina, erregea, iturria, borrokatu, errugbia
RR irakurri: arraina, erregea, iturria, borrokatu

J pres: janaria, jendea, jirafa, jolasa, judo
J irakurri: jaia, jarabea, janaria, judo, jirafa

SXZ pres: sagua, semaforoa, xilofonoa, soka, zubia
SXZ irakurri: sagua, semaforoa, xilofonoa, soka, zubia, xakea, pailazoa, sabela, zarata

TSTXTZ pres: bihotza, txerria, tximeleta, otsoa, itsulapikoa
TSTXTZ irakurri: bihotza, txerria, tximeleta, otsoa, itsulapikoa, motxila, txoria, zuhaitza, itsasoa

AR pres: ardia, erdia, irteera, ordua, urmaela
AR irakurri: ardia, erdia, irteera, ordua, urmaela
AL pres: aldaketa
AL irakurri: —
AN pres: landarea, ondo, interesgarria
AN irakurri: —
AS/AZ pres: azkena, eskua, izkina, ostadarra, uztaila
AS/AZ irakurri: azkena, eskua, izkina, ostadarra, uztaila

Trabadak R pres: zebra, trena, printzesa, mikrofonoa, deabrua
Trabadak R irakurri: zebra, trena, printzesa, mikrofonoa, deabrua, brokolia, dragoia
Trabadak L pres: platera, atleta, klipa, blokea, kluba
Trabadak L irakurri: platera, atleta, klipa, blokea, kluba, flamenkoa
```

Notas de normalización: `xilifonoa` se usa como `xilofonoa` y `itsulapiko` como `itsulapikoa`, que son los nombres reales de los archivos gráficos. `meloia` mantiene su forma de lista; la imagen disponible es `meloi`.

Repasos de tres letras: `mtk` (m+t+k), `lbp` (l+b+p), `dnf` (d+n+f) y `grj` (g+r+j), construidos con las listas `irakurri` de sus letras. `sxz` y `tstxtz` son además grupos de lectura propios.


## Convenciones

| Recurso | Ruta prevista |
|---|---|
| Audio de palabra | `public/audio/v2/palabras/{id}.mp3` |
| Imagen | `public/img/v1/palabras/{id}.png` |

- Las palabras de la `m` ya existentes mantienen su ruta `public/audio/v2/m/...`.
- No se genera audio ni imagen desde este documento.
- `ancla = true` significa que la palabra puede usarse en el paso `Hitza`; en `r` y `rr` la letra puede estar en medio.
- `repaso` no se usa como ancla.

## Resumen

> Las tablas y el resumen siguientes son el inventario histórico de `docs/VOCABULARIO.md`; la lista vigente por categorías está arriba.

- Entradas: **109**.
- Palabras únicas: **106**.
- Duplicadas entre lecciones: **arraina, atea, ura**.
- Letras con contenido: **a, e, i, o, u, t, k, l, b, p, d, n, f, g, r, rr, j**.
- Imágenes en `public/img/v1/palabras/`: **110 archivos**. Faltan `bikotea`, `jarabea` y `polita`.
- En runtime (`PALABRAS`) hay **93 palabras con `imagenKey`**; las que no tienen foto todavía no se ofrecen en la vista visual.
- El vocabulario de **todos los ejercicios de palabras** se filtra con `lib/fonologia.ts`: solo aparecen si todos sus grafemas/fonemas están en la progresión hasta la letra actual. `rr`, `ts`, `tx` y `tz` cuentan como una unidad. La presentación de la letra y los articulemas quedan fuera del filtro.
- `h`: sin palabras por ahora.
- Grupos `mtk`, `lbp` y `dnf`: pendientes de concretar.

## Tablas por letra

### A

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `atea` | base | si | si | `palabras/atea` | `palabras/atea` |
| `arraina` | base | si | si | `palabras/arraina` | `palabras/arraina` |
| `armiarma` | base | si | si | `palabras/armiarma` | `palabras/armiarma` |
| `astoa` | base | si | si | `palabras/astoa` | `palabras/astoa` |

### E

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `elefantea` | base | si | si | `palabras/elefantea` | `palabras/elefantea` |
| `erlea` | base | si | si | `palabras/erlea` | `palabras/erlea` |
| `etxea` | base | si | si | `palabras/etxea` | `palabras/etxea` |
| `eskua` | base | si | si | `palabras/eskua` | `palabras/eskua` |

### I

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `igela` | base | si | si | `palabras/igela` | `palabras/igela` |
| `iglu` | base | si | si | `palabras/iglu` | `palabras/iglu` |
| `izarra` | base | si | si | `palabras/izarra` | `palabras/izarra` |
| `ilargia` | base | si | si | `palabras/ilargia` | `palabras/ilargia` |

### O

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `oilarra` | base | si | si | `palabras/oilarra` | `palabras/oilarra` |
| `otsoa` | base | si | si | `palabras/otsoa` | `palabras/otsoa` |
| `ogia` | base | si | si | `palabras/ogia` | `palabras/ogia` |
| `oina` | base | si | si | `palabras/oina` | `palabras/oina` |

### U

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `untxia` | base | si | si | `palabras/untxia` | `palabras/untxia` |
| `urdina` | base | si | si | `palabras/urdina` | `palabras/urdina` |
| `ura` | base | si | si | `palabras/ura` | `palabras/ura` |
| `usoa` | base | si | si | `palabras/usoa` | `palabras/usoa` |

### T

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `tarta` | base | si | si | `palabras/tarta` | `palabras/tarta` |
| `telefonoa` | base | si | si | `palabras/telefonoa` | `palabras/telefonoa` |
| `tirita` | base | si | si | `palabras/tirita` | `palabras/tirita` |
| `tomatea` | base | si | si | `palabras/tomatea` | `palabras/tomatea` |
| `tunela` | base | si | si | `palabras/tunela` | `palabras/tunela` |
| `autoa` | repaso | no | no | `palabras/autoa` | `palabras/autoa` |
| `aita` | repaso | no | no | `palabras/aita` | `palabras/aita` |
| `atea` | repaso | no | no | `palabras/atea` | `palabras/atea` |

### K

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `kamioia` | base | si | si | `palabras/kamioia` | `palabras/kamioia` |
| `kea` | base | si | si | `palabras/kea` | `palabras/kea` |
| `kirola` | base | si | si | `palabras/kirola` | `palabras/kirola` |
| `komikia` | base | si | si | `palabras/komikia` | `palabras/komikia` |
| `kuadernoa` | base | si | si | `palabras/kuadernoa` | `palabras/kuadernoa` |

### L

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `lamia` | base | si | si | `palabras/lamia` | `palabras/lamia` |
| `lehoia` | base | si | si | `palabras/lehoia` | `palabras/lehoia` |
| `limoia` | base | si | si | `palabras/limoia` | `palabras/limoia` |
| `luma` | base | si | si | `palabras/luma` | `palabras/luma` |
| `kaiola` | repaso | no | no | `palabras/kaiola` | `palabras/kaiola` |
| `meloi` | repaso | no | no | `palabras/meloi` | `palabras/meloi` |
| `mailua` | repaso | no | no | `palabras/mailua` | `palabras/mailua` |

### B

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `baloia` | base | si | si | `palabras/baloia` | `palabras/baloia` |
| `begia` | base | si | si | `palabras/begia` | `palabras/begia` |
| `bi` | base | si | si | `palabras/bi` | `palabras/bi` |
| `bota` | base | si | si | `palabras/bota` | `palabras/bota` |
| `burua` | base | si | si | `palabras/burua` | `palabras/burua` |
| `balea` | base | si | si | `palabras/balea` | `palabras/balea` |
| `bibotea` | base | si | si | `palabras/bibotea` | `palabras/bibotea` |
| `botika` | base | si | si | `palabras/botika` | `palabras/botika` |
| `bikotea` | base | si | si | `palabras/bikotea` | `palabras/bikotea` |
| `botoia` | base | si | si | `palabras/botoia` | `palabras/botoia` |

### P

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `patata` | base | si | si | `palabras/patata` | `palabras/patata` |
| `pelikula` | base | si | si | `palabras/pelikula` | `palabras/pelikula` |
| `pilota` | base | si | si | `palabras/pilota` | `palabras/pilota` |
| `pozik` | base | si | si | `palabras/pozik` | `palabras/pozik` |
| `puxika` | base | si | si | `palabras/puxika` | `palabras/puxika` |
| `lapikoa` | repaso | no | no | `palabras/lapikoa` | `palabras/lapikoa` |
| `tipula` | repaso | no | no | `palabras/tipula` | `palabras/tipula` |
| `potolo` | repaso | si | no | `palabras/potolo` | `palabras/potolo` |
| `polita` | repaso | si | no | `palabras/polita` | `palabras/polita` |

### D

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `dadoa` | base | si | si | `palabras/dadoa` | `palabras/dadoa` |
| `denda` | base | si | si | `palabras/denda` | `palabras/denda` |
| `dirua` | base | si | si | `palabras/dirua` | `palabras/dirua` |
| `domino` | base | si | si | `palabras/domino` | `palabras/domino` |
| `dutxa` | base | si | si | `palabras/dutxa` | `palabras/dutxa` |
| `diana` | base | si | si | `palabras/diana` | `palabras/diana` |
| `diadema` | base | si | si | `palabras/diadema` | `palabras/diadema` |

### N

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `natura` | base | si | si | `palabras/natura` | `palabras/natura` |
| `neska` | base | si | si | `palabras/neska` | `palabras/neska` |
| `ninia` | base | si | si | `palabras/ninia` | `palabras/ninia` |
| `nota` | base | si | si | `palabras/nota` | `palabras/nota` |
| `nuklearra` | base | si | si | `palabras/nuklearra` | `palabras/nuklearra` |
| `kanoa` | repaso | no | no | `palabras/kanoa` | `palabras/kanoa` |
| `pianoa` | repaso | no | no | `palabras/pianoa` | `palabras/pianoa` |
| `nekatuta` | repaso | si | no | `palabras/nekatuta` | `palabras/nekatuta` |
| `labana` | repaso | no | no | `palabras/labana` | `palabras/labana` |

### F

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `farola` | base | si | si | `palabras/farola` | `palabras/farola` |
| `festa` | base | si | si | `palabras/festa` | `palabras/festa` |
| `fideo` | base | si | si | `palabras/fideo` | `palabras/fideo` |
| `foka` | base | si | si | `palabras/foka` | `palabras/foka` |
| `futbola` | base | si | si | `palabras/futbola` | `palabras/futbola` |
| `familia` | base | si | si | `palabras/familia` | `palabras/familia` |
| `foku` | base | si | si | `palabras/foku` | `palabras/foku` |

### G

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `gaileta` | base | si | si | `palabras/gaileta` | `palabras/gaileta` |
| `gela` | base | si | si | `palabras/gela` | `palabras/gela` |
| `gibela` | base | si | si | `palabras/gibela` | `palabras/gibela` |
| `gorila` | base | si | si | `palabras/gorila` | `palabras/gorila` |
| `gutuna` | base | si | si | `palabras/gutuna` | `palabras/gutuna` |
| `negua` | repaso | no | no | `palabras/negua` | `palabras/negua` |

### R

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `ura` | base | no | si | `palabras/ura` | `palabras/ura` |
| `lorea` | base | no | si | `palabras/lorea` | `palabras/lorea` |
| `haria` | base | no | si | `palabras/haria` | `palabras/haria` |
| `loroa` | base | no | si | `palabras/loroa` | `palabras/loroa` |
| `garuna` | base | no | si | `palabras/garuna` | `palabras/garuna` |
| `piramidea` | base | no | si | `palabras/piramidea` | `palabras/piramidea` |
| `oreina` | base | no | si | `palabras/oreina` | `palabras/oreina` |
| `haragia` | base | no | si | `palabras/haragia` | `palabras/haragia` |
| `euria` | base | no | si | `palabras/euria` | `palabras/euria` |

### RR

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `arraina` | base | no | si | `palabras/arraina` | `palabras/arraina` |
| `erregea` | base | no | si | `palabras/erregea` | `palabras/erregea` |
| `iturria` | base | no | si | `palabras/iturria` | `palabras/iturria` |
| `borrokatu` | base | no | si | `palabras/borrokatu` | `palabras/borrokatu` |
| `errugbia` | base | no | si | `palabras/errugbia` | `palabras/errugbia` |

### J

| Palabra | Tipo | Inicio | Ancla | Audio | Imagen |
|---|---|---|---|---|---|
| `janaria` | base | si | si | `palabras/janaria` | `palabras/janaria` |
| `jendea` | base | si | si | `palabras/jendea` | `palabras/jendea` |
| `jirafa` | base | si | si | `palabras/jirafa` | `palabras/jirafa` |
| `jolasa` | base | si | si | `palabras/jolasa` | `palabras/jolasa` |
| `judo` | base | si | si | `palabras/judo` | `palabras/judo` |
| `jaia` | base | si | si | `palabras/jaia` | `palabras/jaia` |
| `jarabea` | base | si | si | `palabras/jarabea` | `palabras/jarabea` |

## Duplicadas

| Palabra | Lecciones |
|---|---|
| `arraina` | a, rr |
| `atea` | a, t |
| `ura` | u, r |

## Pendiente antes de activar

1. Grabar una vez cada palabra y medirla con `ffprobe`.
2. Crear las imágenes que faltan: `bikotea`, `jarabea` y `polita`.
3. Anadir las claves al manifest cuando existan los archivos.
4. Validar la silabificacion de las palabras que vayan al constructor.
5. Adaptar `Hitza` para `r` y `rr` buscando la letra en cualquier posicion.
6. Concretar los grupos de repaso `mtk`, `lbp` y `dnf`.
