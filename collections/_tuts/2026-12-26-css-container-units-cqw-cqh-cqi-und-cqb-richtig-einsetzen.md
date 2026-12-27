---
layout: post
title: 'CSS Container Units – cqw, cqh, cqi und cqb richtig einsetzen'
meta_title: 'CSS Container Units – cqw, cqh, cqi und cqb erklärt'
date: 2026-12-26 23:54:53 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 6
categories:
    - css-snapshot
    - css
    - web-development
description: 'Wann misst 1cqi etwas anderes als 1cqw? So berechnest du Container-Einheiten, begrenzt Schrift mit clamp() und erkennst den Viewport-Fallback'
thumbnail: /assets/images/gen/blog/css-container-units-cqw-cqh-cqi-und-cqb-richtig-einsetzen/header_thumbnail.webp
image: /assets/images/gen/blog/css-container-units-cqw-cqh-cqi-und-cqb-richtig-einsetzen/header.webp
image_alt: 'Größe mit Maß – Ein Maßband liegt um eine gefaltete Schachtel'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie rechne ich 1cqw in Pixel um?'
      answer: 'Teile die Breite des passenden Containers durch 100. Bei 400 CSS-Pixeln Breite entspricht 1cqw genau 4 CSS-Pixeln.'
    - question: 'Wann unterscheiden sich cqi und cqw?'
      answer: 'Bei vertikaler Schrift verläuft die Inline-Achse entlang der Höhe. cqi folgt dieser Achse, cqw bleibt an die physische Breite gebunden.'
    - question: 'Warum fällt ein Container mit container-type: size zusammen?'
      answer: 'Bei der Größenberechnung wird der Inhalt auf beiden Achsen ausgeklammert. Eine Höhe, ein Seitenverhältnis oder die Vorgaben des äußeren Layouts können die benötigte Größe liefern.'
socialmedia:
    - 'Das Kinoplakat bleibt 400 Pixel breit. Ein Wechsel der Schreibrichtung macht aus 4 Pixeln plötzlich 1,6. So misst CSS die Einheit cqi.'
    - 'cqw, cqh, cqi, cqb, cqmin und cqmax an einem einzigen Plakat. Schieb den Regler und lies die Pixelwerte direkt im Browser ab.'
    - 'Warum hängt die Schrift plötzlich vom Fenster ab, obwohl die Karte einen eigenen Container hat? Der entscheidende Hinweis steckt in der Achse.'
news: false
pinned: false
ads: true
---

Auf einem 400 Pixel breiten Kinoplakat entspricht `1cqi` genau vier Pixeln. Nach dem Wechsel zur vertikalen Schrift sind es nur noch 1,6 Pixel. Die Breite ist dabei gleich geblieben.

## Sechs CSS-Einheiten an einem Plakat

Nimm eine Box mit 400 Pixeln Breite und 160 Pixeln Höhe. Mit `container-type: size` stehen beide Achsen für die Messung zur Verfügung. In horizontaler Schreibrichtung ergeben sich folgende Werte.

| Einheit | Ein Prozent der jeweiligen Größe | Ergebnis |
| --- | --- | --- |
| `1cqw` | Breite | 4 px |
| `1cqh` | Höhe | 1,6 px |
| `1cqi` | Inline-Größe | 4 px |
| `1cqb` | Blockgröße | 1,6 px |
| `1cqmin` | kleinere der beiden logischen Größen | 1,6 px |
| `1cqmax` | größere der beiden logischen Größen | 4 px |

Die Inline-Achse verläuft entlang der Textzeile. Bei `writing-mode: vertical-rl` läuft die Zeile von oben nach unten. Damit bezieht sich `cqi` auf die Höhe und `cqb` auf die Breite. Die physischen Einheiten `cqw` und `cqh` behalten ihre Zuordnung.

## Eine Überschrift mit clamp() skalieren

```html
<div class="plakat">
    <h2>Kino</h2>
</div>
```

```css
.plakat {
    container-type: size;
    width: 400px;
    max-width: 100%;
    height: 160px;
}

.plakat h2 {
    font-size: 1.25rem;
    font-size: clamp(1.25rem, 1rem + 4cqi, 2.5rem);
}
```

[Verändere die Plakatbreite und die Schreibrichtung](/assets/examples/css-snapshot-2024/container-units.html). Unter dem Plakat siehst du die Werte, die der Browser für alle sechs Einheiten berechnet.

Bei einer Root-Schriftgröße von 16 Pixeln ergeben `1rem + 4cqi` in der breiten, horizontalen Variante 16 plus 16, also 32 Pixel. Nach dem Drehen ergeben sich 16 plus 6,4, also 22,4 Pixel. `clamp()` begrenzt den Wert in diesem Beispiel auf mindestens 20 und höchstens 40 Pixel.

Die erste `font-size`-Angabe bleibt für Browser stehen, die den zweiten Ausdruck nicht verstehen. Bei `container-type: size` braucht auch die Höhe eine Vorgabe, wenn die Box sonst nur durch ihren Inhalt hoch würde. Deshalb bekommt das Plakat hier eine feste Höhe.

## Wenn cqh plötzlich das Fenster misst

Ein Container mit `container-type: inline-size` stellt bei horizontaler Schrift nur die Breite bereit. Für `cqh` sucht der Browser weiter oben nach einem geeigneten Vorfahren. Zwei Einheiten in derselben Regel können sich dadurch auf unterschiedliche Boxen beziehen.

Fehlt auf einer Achse ein geeigneter Container, gilt laut [CSS-Spezifikation](https://www.w3.org/TR/css-conditional-5/#container-lengths) die kleine Viewport-Größe der jeweiligen Achse. Dann entspricht `1cqh` genau `1svh`. Entfernst du auf dem Plakat den Container ganz, rechnet der Browser für `4cqi` mit `4svi` weiter. Die erste Schriftgrößenangabe kommt dabei gar nicht zum Zug.

Für einen festen Umschaltpunkt statt einer fließenden Größe findest du in der [CSS-Reihe](https://oliverjessner.at/category/css-snapshot/) auch die [Fehlersuche bei @container](https://oliverjessner.at/blog/2026-12-26-css-container-queries-warum-greift-at-container-nicht/).
