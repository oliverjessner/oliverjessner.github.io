---
layout: post
title: 'CSS :is() – Selektoren bündeln und Spezifität berechnen'
meta_title: 'CSS :is() – Selektoren bündeln, Spezifität verstehen'
date: 2026-12-26 23:54:52 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 7
categories:
    - css-snapshot
    - css
    - web-development
description: 'Warum kann eine ID in :is() eine Regel verstärken, obwohl das Element gar keine ID hat? Ein CSS-Beispiel zeigt, welche Farbe im Browser gewinnt'
thumbnail: /assets/images/gen/blog/css-is-selektoren-buendeln-und-spezifitaet-berechnen/header_thumbnail.webp
image: /assets/images/gen/blog/css-is-selektoren-buendeln-und-spezifitaet-berechnen/header.webp
image_alt: 'Regeln bündeln – Ein Papierband hält drei Farbstifte zusammen'
image_width: 1280
image_height: 720
faq:
    - question: 'Addiert :is() die Spezifität aller Argumente?'
      answer: 'Die Pseudoklasse übernimmt den Wert des spezifischsten gültigen Arguments. Die Selektoren außerhalb der Klammern kommen dazu.'
    - question: 'Muss die ID in :is() wirklich im HTML vorkommen?'
      answer: 'Für das Gewicht der Liste genügt der gültige ID-Selektor. Eine andere Alternative kann die eigentliche Übereinstimmung liefern.'
    - question: 'Was passiert bei einem ungültigen Selektor innerhalb von :is()?'
      answer: 'Die Argumentliste ist fehlertolerant. Ein ungültiger Eintrag wird verworfen, die übrigen gültigen Alternativen können weiterhin passen.'
socialmedia:
    - 'Keine ID im HTML und trotzdem gewinnt der ID-Selektor? Bei :is() reicht ein Blick in die Klammer.'
    - 'Zwei CSS-Regeln, eine Überschrift. Sobald du :is() ausschreibst, wechselt die Farbe. Was sich an der Spezifität ändert.'
    - 'Rot hat 1-0-1, Grün hat 0-1-1. Warum die letzte CSS-Regel in diesem Fall verliert.'
news: false
pinned: false
ads: true
---

Die Überschrift soll grün sein. Die grüne Regel steht ganz unten und das HTML enthält keine einzige ID. Trotzdem gewinnt eine rote Regel, in der `#archiv` vorkommt. Wie geht das?

## Mehrere Selektoren in :is() zusammenfassen

Wenn du die Überschriften in einem Infokasten und im Archiv gleich gestalten willst, kannst du den gemeinsamen Teil einmal schreiben. Für diesen Versuch genügt ein einziger Infokasten.

```html
<section class="kasten">
    <h2>Letzter Zug nach Wien</h2>
</section>
```

```css
:is(.kasten, #archiv) h2 {
    color: #a03520;
}

.kasten h2 {
    color: #005e58;
}
```

Die Überschrift trifft auf beide Regeln zu. `:is(.kasten, #archiv)` passt, sobald mindestens eine Alternative auf den Vorfahren zutrifft. Hier genügt die Klasse `kasten`. Für die Berechnung der Spezifität kommt jetzt eine zweite Frage ins Spiel. Welches Argument in der Klammer hat das größte Gewicht?

## Den Wert 1-0-1 berechnen

Bei der [Spezifität](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity) stehen die drei Stellen für IDs, Klassen und Elementtypen. Attribute und gewöhnliche Pseudoklassen zählen zur mittleren Stelle. Verglichen wird von links nach rechts.

- `.kasten` bringt `0-1-0` mit, `#archiv` bringt `1-0-0` mit.
- [`:is()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:is) übernimmt den höheren Wert der beiden Argumente. Das zusätzliche `h2` ergibt insgesamt `1-0-1`.
- Die zweite Regel `.kasten h2` kommt auf `0-1-1`. Schon beim Vergleich der ersten Stelle liegt Rot vorne.

Die ID muss dabei nirgendwo im HTML stehen. Ihr Platz in der Argumentliste reicht aus.

## Warum das Ausschreiben die Farbe ändert

```css
.kasten h2,
#archiv h2 {
    color: #a03520;
}

.kasten h2 {
    color: #005e58;
}
```

[Wechsle im Beispiel zwischen den beiden Fassungen](/assets/examples/css-snapshot-2024/is.html). Nun zählt für unsere Überschrift aus der ersten Regel nur der passende Zweig `.kasten h2`. Beide Deklarationen haben hier dasselbe Gewicht. Bei gleichem Ursprung, gleicher Wichtigkeit und derselben Ebene entscheidet in diesem Beispiel die Reihenfolge. Grün kommt später.

Wenn du ähnliche Regeln zusammenfasst, achte besonders auf einzelne IDs zwischen vielen Klassen. Bei `:is(.kasten, .archiv) h2` hätten beide Alternativen dasselbe Gewicht. Für eine bewusst leicht überschreibbare Grundregel gibt es [`:where()` mit Spezifität null](https://oliverjessner.at/blog/2026-12-26-css-where-standardstile-mit-spezifitaet-null-schreiben/).

Auch beim [Verschachteln mit &](https://oliverjessner.at/blog/2026-12-26-css-nesting-mit-hover-und-fokus-richtig-verschachteln/) aus der Reihe [CSS Snapshot](https://oliverjessner.at/category/css-snapshot/) lohnt sich ein Blick auf die äußere Selektorliste. Eine ID dort kann denselben Effekt haben.
