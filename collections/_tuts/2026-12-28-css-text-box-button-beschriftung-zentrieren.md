---
layout: post
title: 'CSS text-box – Die Beschriftung eines Buttons zentrieren'
meta_title: 'CSS text-box – Schrift im Button optisch zentrieren'
date: 2026-12-28 11:47:42 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - css-snapshot
    - css
    - web-development
cluster:
    css-snapshot:
        section: jahr-2026
        order: 22
description: 'Wie du mit der Kurzschreibweise text-box die Schrift in einem Button ausrichtest und dabei genug Platz für Umlaute und Unterlängen lässt'
thumbnail: /assets/images/gen/blog/css-text-box-button-beschriftung-zentrieren/header_thumbnail.webp
image: /assets/images/gen/blog/css-text-box-button-beschriftung-zentrieren/header.webp
image_alt: 'Genau mittig – Ein gelber Kreis in der Mitte eines abgerundeten Rechtecks'
image_width: 1280
image_height: 720
faq:
    - question: 'Wofür steht die Kurzschreibweise text-box?'
      answer: 'Sie fasst text-box-trim und text-box-edge in einer Deklaration zusammen.'
    - question: 'Wie setze ich die Kürzung zurück?'
      answer: 'text-box: normal setzt text-box-trim auf none und text-box-edge auf auto.'
    - question: 'Warum einen span im Button verwenden?'
      answer: 'Damit kannst du die Textbox der Beschriftung unabhängig vom Innenabstand der Schaltfläche gestalten.'
socialmedia:
    - 'Gleich viel Padding, aber OK sitzt schief? Ein farbiger Hintergrund macht die Textbox sichtbar.'
    - 'Ein Klick macht aus OK Äpfel. Daran siehst du, wie viel Platz die Umlaute und das p brauchen.'
    - 'Was bedeutet text-box: cap alphabetic, wenn du trim-both weglässt?'
news: false
pinned: false
ads: true
---

Oben und unten hat der Button gleich viel Innenabstand. Trotzdem wirkt das OK leicht verschoben. Bevor du mit einzelnen Pixeln nachhilfst, schau dir an, welche Fläche im Button zentriert ist.

## Die Beschriftung bekommt eine eigene Box

```html
<button type="button" class="korb">
    <span>OK</span>
</button>
```

[Schalte im Beispiel auf `normal`](/assets/examples/css-snapshot-2026/text-box.html). Die helle Fläche hinter den Buchstaben umfasst jetzt die ganze Zeile. Selbst in einem Wort wie OK bleibt dabei Platz für Teile der Schrift, die unter die Grundlinie reichen können.

```css
.korb {
    padding: .9em 1.25em;
    font: bold 1.5rem/1.5 system-ui;
}

.korb > span {
    display: block;
    text-box: trim-both cap alphabetic;
}
```

Die Taste behält ihr `padding`. An ihrem inneren `span` legt [`text-box`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box) mit einer Deklaration zwei Eigenschaften fest.

- [`text-box-trim: trim-both`](https://oliverjessner.at/blog/2026-12-28-css-text-box-trim-abstand-ueberschriften/) kürzt beide Seiten der Zeile in Blockrichtung.
- [`text-box-edge: cap alphabetic`](https://oliverjessner.at/blog/2026-12-28-css-text-box-edge-versalien-und-grundlinie/) wählt die Versalhöhe und die alphabetische Grundlinie als Bezug.

## Was passiert bei kürzerer Schreibweise?

```css
.korb > span {
    text-box: cap alphabetic;
}
```

Wenn du nur die beiden Kanten angibst, nimmt die Kurzschreibweise `trim-both` an. Mit `text-box: normal` setzt du dagegen die Kürzung auf `none` und die Kanten auf `auto` zurück.

## Aus OK werden Äpfel

Klicke auf den grünen Button. Die Punkte auf dem Ä und die Unterlänge des p ragen jetzt über die helle Fläche hinaus. Deshalb lasse ich ausreichend Platz zur Kante des Buttons und vermeide eine fest vorgegebene Höhe.

Die optische Mitte hängt auch von der Schrift und dem konkreten Wort ab. Probiere einen längeren Text und vergrößere die Seite, bevor du die Regel in deine Buttons übernimmst.

Weitere Versuche zur Typografie findest du im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
