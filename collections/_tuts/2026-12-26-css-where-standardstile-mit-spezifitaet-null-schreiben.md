---
layout: post
title: 'CSS :where() – Standardstile mit Spezifität null schreiben'
meta_title: 'CSS :where() – Standards mit Spezifität null setzen'
date: 2026-12-26 23:54:51 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 8
categories:
    - css-snapshot
    - css
    - web-development
description: 'Wie du mit :where() Abstände für einen Artikel vorgibst und sie später mit einer einzigen Klasse überschreibst, ganz ohne !important'
thumbnail: /assets/images/gen/blog/css-where-standardstile-mit-spezifitaet-null-schreiben/header_thumbnail.webp
image: /assets/images/gen/blog/css-where-standardstile-mit-spezifitaet-null-schreiben/header.webp
image_alt: 'Leicht zu ändern – Eine weiße Feder liegt auf einem roten Block'
image_width: 1280
image_height: 720
faq:
    - question: 'Hat jeder Selektor mit :where() die Spezifität null?'
      answer: 'Nur :where() und seine Argumente zählen null. Eine Klasse oder ein Elementtyp außerhalb der Klammer behält sein Gewicht.'
    - question: 'Welche Spezifität hat :where(#inhalt) p?'
      answer: 'Die ID in der Klammer zählt null. Übrig bleibt der Elementselektor p mit dem Wert 0-0-1.'
    - question: 'Kann eine früher geladene Klasse einen späteren Standard überschreiben?'
      answer: 'Ja. Bei gleicher Wichtigkeit, gleichem Ursprung und gleicher Kaskadenebene kann die höhere Spezifität der Klasse den Ausschlag geben.'
socialmedia:
    - 'Die Quellenangabe klebt am Absatz oder rutscht 20 Pixel nach unten. Der Unterschied liegt darin, wo .text in einem CSS-Selektor steht.'
    - 'Was bleibt von der Spezifität einer ID innerhalb von :where() übrig? Genau null. Das ist bei Standardstilen ziemlich praktisch.'
    - 'Ein Stylesheet kommt später und die eigene Klasse gewinnt trotzdem. Mit :where() lässt sich das an zwei Absätzen ausprobieren.'
news: false
pinned: false
ads: true
---

Ein Absatz braucht Luft. Die Quellenangabe direkt darunter soll aber zum Text gehören. Wie setzt du dafür einen kleineren Abstand, wenn das allgemeine Stylesheet erst danach geladen wird?

## Einen Standard für den Artikel festlegen

Der Text und seine Quelle stehen jeweils in einem Absatz. Nur der zweite Absatz trägt die Klasse `quelle`. Über ihm sollen `0.25rem` Platz bleiben, über gewöhnlichen Absätzen `1.5rem`.

```html
<article class="text">
    <h2>Am Bahnhof</h2>
    <p>Der letzte Zug fährt heute von Gleis drei.</p>
    <p class="quelle">Quelle ist die Durchsage am Bahnsteig.</p>
</article>
```

```css
.text {
    display: grid;
}

:where(.text > *) {
    margin: 0;
}

.quelle {
    margin-block-start: .25rem;
}

:where(.text p, .text ul) {
    margin-block-start: 1.5rem;
}
```

Das Grid verhindert hier, dass die vertikalen Außenabstände benachbarter Elemente zusammenfallen. Die erste `:where()`-Regel setzt die vom Browser mitgebrachten Abstände zurück. So lässt sich der Effekt der letzten beiden Regeln einzeln ablesen.

Die Klasse `.quelle` hat die Spezifität `0-1-0`. Der gesamte Selektor `:where(.text p, .text ul)` kommt auf `0-0-0`. Damit hat die Quellenangabe auch dann ihren kleinen Abstand, wenn der Standard weiter unten in der Datei steht.

## Was außerhalb der Klammer steht, zählt

Zieh die gemeinsame Klasse aus der letzten Regel heraus.

```css
.text :where(p, ul) {
    margin-block-start: 1.5rem;
}
```

Die Regel erfasst immer noch dieselben Absätze und Listen. Jetzt trägt `.text` aber `0-1-0` bei. Damit steht es zwischen `.quelle` und der neuen Regel unentschieden. Da hier beide im gleichen Kontext stehen, gewinnt die spätere Regel.

[Schalte die Position der Klasse um](/assets/examples/css-snapshot-2024/where.html). Bei einer Root-Schriftgröße von 16 Pixeln springt der Abstand vor der Quelle von 4 auf 24 Pixel. Der erste Absatz bleibt stehen. Dort greift keine Sonderregel, die mit dem Standard konkurriert.

## Was bedeutet Spezifität null für ein Designsystem?

Für allgemeine Textstile in einer Bibliothek ist [`:where()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:where) praktisch. Du kannst einen engen Geltungsbereich wie `:where(.artikel .inhalt ul)` vorgeben und trotzdem einer einzigen Klasse den Vorrang lassen. Lege nur den Teil in die Klammer, dessen Gewicht du abgeben willst.

Spezifität entscheidet erst, wenn die vorherigen Schritte der Kaskade einen Gleichstand ergeben. Prüfe bei einem unerwarteten Ergebnis daher auch `!important` und die Reihenfolge deiner CSS-Layer.

Den umgekehrten Fall findest du in der [CSS-Reihe](https://oliverjessner.at/category/css-snapshot/) beim [Infokasten mit :is()](https://oliverjessner.at/blog/2026-12-26-css-is-selektoren-buendeln-und-spezifitaet-berechnen/). Dort beeinflusst sogar eine ID das Ergebnis, die im HTML gar nicht vorkommt.
