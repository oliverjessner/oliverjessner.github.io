---
layout: post
title: 'CSS text-box-trim – Platz über und unter Überschriften kürzen'
meta_title: 'CSS text-box-trim bei mehrzeiligen Überschriften'
date: 2026-12-28 11:47:44 +0100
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
        order: 20
description: 'Mit text-box-trim entfernst du zusätzlichen Raum an der ersten oder letzten Zeile. Vergleiche trim-start, trim-end und trim-both'
thumbnail: /assets/images/gen/blog/css-text-box-trim-abstand-ueberschriften/header_thumbnail.webp
image: /assets/images/gen/blog/css-text-box-trim-abstand-ueberschriften/header.webp
image_alt: 'Oben und unten – Rote Streifen begrenzen eine dunkelblaue Fläche'
image_width: 1280
image_height: 720
faq:
    - question: 'Wieso bleibt trotz margin: 0 Platz über dem Text?'
      answer: 'Die Zeilenbox kann über die sichtbaren Buchstaben hinausragen. margin entfernt nur den Außenabstand.'
    - question: 'Was macht trim-both bei einem mehrzeiligen Titel?'
      answer: 'Es kürzt den Anfang der ersten und das Ende der letzten Zeile entsprechend den eingestellten Schriftmetriken.'
    - question: 'Ersetzt text-box-trim die Zeilenhöhe?'
      answer: 'Nein. Den Abstand innerhalb eines mehrzeiligen Textes stellst du weiterhin mit line-height ein.'
socialmedia:
    - 'Margin ist schon null. Woher kommt der gelbe Streifen über der Überschrift?'
    - 'Viermal Wien bei Nacht, vier verschiedene Ränder. So wirkt text-box-trim auf die erste und letzte Zeile.'
    - 'Zwei Zeilen sollen Luft behalten, oben und unten ist es zu viel. Probiere trim-both aus.'
news: false
pinned: false
ads: true
---

Der Außenabstand der Überschrift steht auf null. Trotzdem bleibt zwischen den Großbuchstaben und dem oberen Rand der Fläche ein gelber Streifen. Wo kommt er her?

## Die Zeilenbox sichtbar machen

```html
<h2 class="titel beide">WIEN<br>BEI NACHT</h2>
```

[Gib dem Titel einen gelben Hintergrund](/assets/examples/css-snapshot-2026/text-box-trim.html). Die Farbe zeigt dir, welcher Platz im Element steckt. `margin: 0` beseitigt den Abstand außerhalb der Überschrift. Wie viel Raum die Schrift in einer Zeile erhält, hängt unter anderem von `line-height` und der verwendeten Schrift ab.

```css
.titel {
    margin: 0;
    line-height: 1.65;
    text-box-edge: cap alphabetic;
    text-box-trim: none;
}

.titel.oben { text-box-trim: trim-start; }
.titel.unten { text-box-trim: trim-end; }
.titel.beide { text-box-trim: trim-both; }
```

## Welche Zeile wird gekürzt?

Vergleiche die vier Varianten im Beispiel. Bei der üblichen horizontalen Schreibrichtung lässt `none` die Fläche unverändert. `trim-start` rückt den oberen Rand an die Großbuchstaben von WIEN. `trim-end` zieht den unteren Rand an die Grundlinie von BEI NACHT. `trim-both` kombiniert die beiden Einstellungen.

Die Kanten habe ich über [`text-box-edge`](https://oliverjessner.at/blog/2026-12-28-css-text-box-edge-versalien-und-grundlinie/) vorgegeben. So bleibt beim Wechsel von [`text-box-trim`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-trim) genau eine Frage offen. An welchem Ende der Überschrift soll der Browser den Platz kürzen?

## Zwei Zeilen brauchen weiter Abstand

Schalte die Zeilenhöhe von 1,65 auf 1,2. Jetzt kommen sich auch die beiden Textzeilen näher. Das ist der entscheidende Unterschied zur Kürzung an den äußeren Kanten.

Für eine Karte mit wechselnden Titellängen würde ich die Zeilenhöhe zuerst an einem dreizeiligen Beispiel einstellen. Dann lassen sich die äußeren Abstände unabhängig davon korrigieren. In Browsern ohne Unterstützung bleibt der zusätzliche Platz erhalten.

Bei einer einzelnen [Buttonbeschriftung](https://oliverjessner.at/blog/2026-12-28-css-text-box-button-beschriftung-zentrieren/) kannst du beide Eigenschaften zusammenfassen. Alle Beispiele gehören zum [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
