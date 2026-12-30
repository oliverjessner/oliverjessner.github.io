---
layout: post
title: 'JPEG und WebP mit SSIM Blood vergleichen'
date: 2026-12-30 16:29:04 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - software-development
  - web-development
  - javascript
  - in-eigener-sache
description: 'JPEG oder WebP? Mit SSIM Blood vergleiche ich 32 Varianten eines Fotos. Ein Tausendstel entscheidet, welche Datei ich für die Website nehme'
thumbnail: /assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/header_thumbnail.webp
image: /assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/header.webp
image_alt: 'Neben dem Schriftzug SSIM Blood geht das fein gezeichnete Gefieder eines Eisvogels in grobe Pixel über.'
image_width: 1280
image_height: 720
faq:
  - question: 'Welcher SSIM-Wert ist für Bilder auf einer Website gut genug?'
    answer: 'Das hängt vom Motiv und der Größe ab, in der du das Bild zeigst. Vergleiche zunächst einige Varianten in der späteren Darstellung. Achte besonders auf feine Linien, Schrift und Gesichter. Aus diesen Beispielen kannst du einen Grenzwert für ähnliche Bilder ableiten.'
  - question: 'Kann SSIM Blood JPEG- und WebP-Dateien direkt öffnen?'
    answer: 'Die Bibliothek erwartet bereits dekodierte RGBA8-Pixel mit gleicher Breite und Höhe für alle Bilder. Das Einlesen der Dateien und die Umwandlung in andere Formate übernimmt dein Programm.'
  - question: 'Berücksichtigt SSIM Blood die Transparenz eines Bildes?'
    answer: 'SSIM Blood ignoriert den Alphakanal. Bei transparenten Motiven kannst du Original und Varianten zuerst auf denselben Hintergrund legen und die fertigen Ansichten vergleichen.'
socialmedia:
  - 'Ein PNG, 16 JPEGs und 16 WebPs. Beim Full-HD-Dashboard war selbst die kleinste neu erzeugte Datei 64 Prozent größer als das Original. Warum ich bei der Bildoptimierung das PNG mit in die Auswahl nehme.'
  - 'Bei einem SSIM-Grenzwert von 0,990 nehme ich für dasselbe Foto ein JPEG, bei 0,989 ein WebP. Die beiden Dateien liegen 4.872 Byte auseinander. Im Blog kannst du sie direkt vergleichen.'
  - 'Ein Original, 32 Varianten. Wenn ich das Original mit SSIM Blood nur einmal vorbereite, sinkt die Zeit für alle 32 Full-HD-Vergleiche in Node.js auf einem M2 Pro von 226 auf 128 Millisekunden.'
news: false
pinned: false
ads: true
---

Für den Benchmark meiner Bibliothek [SSIM Blood](https://github.com/oliverjessner/ssim-blood) habe ich ein PNG in je 16 Qualitätsstufen als JPEG und WebP gespeichert. Selbst die kleinste der 32 Dateien war 64 Prozent größer als das Original.

## Das PNG darf bleiben

Das Testbild ist ein künstlich erzeugtes Dashboard mit 1.920 × 1.080 Pixeln. Es hat viele einfarbige Flächen, ein paar Farbverläufe und feine Linien. Als PNG braucht es gerade einmal 22.435 Byte.

<figure class="post-image">
  <a href="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/ui.png">
    <img src="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/ui.png" srcset="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/ui.png 1920w" width="1920" height="1080" alt="Testgrafik eines Dashboards mit dunkler Seitenleiste, farbigen Balken und feinen Linien" loading="lazy" decoding="async">
  </a>
  <figcaption>Das PNG aus dem Benchmark. Die <a href="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/ui.15.webp">kleinste WebP-Datei</a> braucht für dasselbe Dashboard 36.800 Byte.</figcaption>
</figure>

Für die Website würde ich das PNG behalten. Allein der Blick auf die Dateigrößen erspart mir hier 32 Bildvergleiche.

Bei einem Foto bleiben oft mehrere kleinere Dateien übrig. Dann will ich wissen, wie stark sich jede davon vom Original unterscheidet. Genau das misst SSIM Blood.

## Was SSIM misst

Der [Structural Similarity Index](https://ece.uwaterloo.ca/~z70wang/research/ssim/) vergleicht kleine Ausschnitte an derselben Stelle in zwei Bildern. Wie hell ist der Ausschnitt im Mittel? Wie stark ist der Kontrast? Liegen die hellen und dunklen Stellen noch an denselben Positionen?

SSIM Blood berechnet aus den Helligkeitswerten der Pixel für jeden Ausschnitt einen Wert und bildet daraus den Durchschnitt. Vergleichst du ein Bild mit sich selbst, erhältst du 1.

Ein Wert von 0,99 bedeutet allerdings nicht, dass 99 Prozent der Pixel gleich sind. Eine unscharfe Beschriftung kann im Mittelwert fast untergehen, wenn sie nur einen kleinen Teil des Bildes einnimmt.

## Ein Tausendstel entscheidet zwischen JPEG und WebP

Für das zweite Beispiel nehme ich ein [NASA-Porträt der Astronautin Eileen Collins](https://scikit-image.org/docs/0.24.x/api/skimage.data.html#skimage.data.astronaut). Das PNG hat 512 × 512 Pixel und ist 791.555 Byte groß. Auch von diesem Foto gibt es [32 Varianten im Benchmark](https://github.com/oliverjessner/ssim-blood/blob/main/results/scores.csv).

Ich setze die Untergrenze für dieses Beispiel auf **0,990**. Von allen Dateien, die diesen Wert erreichen, nehme ich die kleinste. Hier siehst du drei der 32 Varianten. Die Zahl hinter dem Dateiformat gibt die Qualitätsstufe beim Speichern an.

<div class="post-image-grid">
  <figure>
    <a href="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.75.webp">
      <img src="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.75.webp" srcset="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.75.webp 512w" width="512" height="512" alt="Eileen Collins im orangefarbenen Raumanzug, WebP mit Qualitätsstufe 75" loading="lazy" decoding="async">
    </a>
    <figcaption><strong>WebP 75</strong><br>25.812 Byte<br>SSIM 0,98924</figcaption>
  </figure>
  <figure>
    <a href="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.60.jpeg">
      <img src="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.60.jpeg" srcset="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.60.jpeg 512w" width="512" height="512" alt="Dasselbe NASA-Porträt als JPEG mit Qualitätsstufe 60" loading="lazy" decoding="async">
    </a>
    <figcaption><strong>JPEG 60</strong><br>30.684 Byte<br>SSIM 0,99153</figcaption>
  </figure>
  <figure>
    <a href="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.80.webp">
      <img src="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.80.webp" srcset="/assets/images/gen/blog/jpeg-und-webp-mit-ssim-blood-vergleichen/photo.80.webp 512w" width="512" height="512" alt="Dasselbe NASA-Porträt als WebP mit Qualitätsstufe 80" loading="lazy" decoding="async">
    </a>
    <figcaption><strong>WebP 80</strong><br>31.724 Byte<br>SSIM 0,99188</figcaption>
  </figure>
</div>

Das **JPEG mit Qualitätsstufe 60** ist die kleinste Datei, die meine Vorgabe erfüllt. Das WebP mit Stufe 80 erreicht einen etwas höheren SSIM-Wert, braucht dafür aber 1.040 Byte mehr.

Senke ich die Grenze auf **0,989**, ist das **WebP mit Stufe 75** die kleinste passende Datei. Damit spare ich gegenüber dem JPEG 4.872 Byte. Öffne die beiden Bilder in voller Größe und schau dir die Schrift auf dem runden Aufnäher am Raumanzug an. An so einem Detail würde ich entscheiden, ob mir die kleinere Datei reicht.

**Runde erst für die Anzeige.** Das JPEG mit Stufe 50 erreicht 0,98952. Auf drei Nachkommastellen gerundet steht da 0,990. Würde ich mit diesem gerundeten Wert rechnen, bekäme ich für meine ursprüngliche Grenze von 0,990 das kleinere JPEG mit 27.040 Byte, obwohl es die Vorgabe verfehlt.

## Das Original nur einmal vorbereiten

Bei allen 32 Vergleichen bleibt das Original gleich. Mit `prepare()` berechnet SSIM Blood die mittlere Helligkeit und weitere Kennzahlen für jeden Ausschnitt des Originals einmal. `compareMany()` verwendet sie für jede Variante wieder.

Der zweite Teil des Projektnamens kommt von der Programmiersprache [Blood](https://github.com/oliverjessner/ssim-blood/tree/main/rust/blood). Darin habe ich den Rechenkern geschrieben. Du kannst ihn auch über ein natives Modul in Node.js, per WebAssembly im Browser und aus Rust verwenden.

Für das Beispiel in [JavaScript](https://oliverjessner.at/category/javascript/) verwende ich das lokal gebaute Node.js-Paket. Pro Datei übergebe ich die Dateigröße in `bytes` und das dekodierte Bild in `image`. Das Bild enthält `width`, `height` und die RGBA8-Pixel in `data`. Breite und Höhe müssen bei allen Bildern übereinstimmen.

```js
import { prepare } from '@oliverj/ssim-blood'

function chooseImage(original, variants, minSSIM) {
  const smaller = variants.filter(file => file.bytes < original.bytes)
  if (smaller.length === 0) return original

  const reference = prepare(original.image)
  try {
    const scores = reference.compareMany(smaller.map(file => file.image))
    let best = original

    for (const [i, file] of smaller.entries()) {
      if (scores[i] >= minSSIM && file.bytes < best.bytes) {
        best = file
      }
    }

    return best
  } finally {
    reference.dispose()
  }
}
```

Beim Dashboard gibt die Funktion schon nach dem Größenvergleich das PNG zurück. Beim Foto liefert `compareMany()` die Messwerte in der Reihenfolge der übergebenen Bilder. Mit `chooseImage(original, variants, 0.99)` bekomme ich das JPEG mit Stufe 60. Erreicht keine der kleineren Dateien den Grenzwert, bleibt es beim Original.

## Was bringt das bei 32 Vergleichen?

Für den [Geschwindigkeitstest auf einem Apple M2 Pro](https://github.com/oliverjessner/ssim-blood/blob/main/results/benchmark.md) habe ich alle 32 Varianten des Full-HD-Dashboards unabhängig von der Dateigröße verglichen. Als Referenz diente `ssim.js` in Version 5.0.1 mit den Standardeinstellungen. Bei allen 32 Varianten lieferten beide Bibliotheken exakt dieselben SSIM-Werte.

| Zeit für 32 Vergleiche | Node.js | Chromium |
| --- | ---: | ---: |
| ssim.js | 716 ms | 664 ms |
| SSIM Blood mit 32 Einzelaufrufen | 226 ms | 279 ms |
| SSIM Blood mit einmaliger Vorbereitung | 128 ms | 155 ms |

Die Tabelle zeigt jeweils den Median für die gesamte Serie. Die Bilder lagen bereits dekodiert im Speicher. Die letzte Zeile enthält die Zeit für `prepare()` und `compareMany()` zusammen. Im Browser ist auch das Kopieren der Pixel in den WebAssembly-Speicher eingerechnet.

Wenn du nur zwei Bilder vergleichst, reicht ein Aufruf von `ssim(a, b)`. Beim Dashboard lohnte sich `prepare()` in dieser Messreihe schon ab der zweiten Variante.

Auf GitHub findest du die [Anleitung zum lokalen Bauen der Pakete](https://github.com/oliverjessner/ssim-blood/blob/main/bench/README.md) und [Beispiele für Blood, Node.js, den Browser, Rust und Tauri](https://github.com/oliverjessner/ssim-blood/tree/main/examples).
