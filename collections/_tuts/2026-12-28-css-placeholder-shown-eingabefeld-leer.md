---
layout: post
title: 'CSS :placeholder-shown – Wann ist das Feld leer?'
meta_title: 'CSS :placeholder-shown – Sichtbaren Platzhalter erkennen'
date: 2026-12-28 11:47:35 +0100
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
        order: 11
description: 'Mit :placeholder-shown passt du die Anzeige neben einem Suchfeld an. Teste Leerzeichen, vorbelegte Werte und ein Feld ohne Platzhalter'
thumbnail: /assets/images/gen/blog/css-placeholder-shown-eingabefeld-leer/header_thumbnail.webp
image: /assets/images/gen/blog/css-placeholder-shown-eingabefeld-leer/header.webp
image_alt: 'Noch frei? – Eine leere Karte mit angedeutetem Eingabefeld'
image_width: 1280
image_height: 720
faq:
    - question: 'Was unterscheidet :placeholder-shown und ::placeholder?'
      answer: 'Die Pseudoklasse wählt das Feld im passenden Zustand aus. Das Pseudoelement gestaltet den Platzhaltertext.'
    - question: 'Trifft :placeholder-shown ohne placeholder-Attribut zu?'
      answer: 'Im gezeigten Textfeld fehlt dann der anzuzeigende Platzhalter. Die Pseudoklasse trifft nicht zu.'
    - question: 'Kann der Platzhalter das Label ersetzen?'
      answer: 'Sobald du tippst, verschwindet der Platzhalter. Behalte eine dauerhaft sichtbare Beschriftung für die Aufgabe des Feldes bei.'
socialmedia:
    - 'Ein Leerzeichen und ein leeres Textfeld sehen fast gleich aus. CSS erkennt einen Unterschied.'
    - 'Zwei Doppelpunkte oder einer? So erreichst du Platzhalter und Eingabefeld getrennt.'
    - 'Warum :not(:placeholder-shown) kein zuverlässiger Test auf einen Suchbegriff ist.'
news: false
pinned: false
ads: true
---

Ein einziges Leerzeichen genügt und der Hinweis unter der Buchsuche verschwindet. Entfernst du stattdessen den Platzhalter aus dem HTML, bleibt der Hinweis auch bei null Zeichen verborgen.

## Einen Tipp an den Platzhalter koppeln

Das Label über dem Feld nennt die Aufgabe. Der Platzhalter liefert ein konkretes Beispiel. Solange dieses Beispiel sichtbar ist, zeigen wir darunter noch einen Suchhinweis.

```html
<label for="suche">Buchtitel</label>
<input id="suche" type="text" placeholder="Zum Beispiel Solaris">
<p class="hilfe">Du kannst auch nach einem Wort suchen.</p>
```

```css
.hilfe {
    display: none;
}

#suche:placeholder-shown + .hilfe {
    display: block;
}
```

[`:placeholder-shown`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:placeholder-shown) wählt das Eingabefeld aus, während es seinen Platzhalter anzeigt. Das Pluszeichen führt von dort zum nächsten Geschwisterelement. Für die Textfarbe des Platzhalters selbst gibt es ein eigenes Pseudoelement.

```css
#suche::placeholder {
    color: #53676b;
}
```

## Drei Fälle mit fast derselben Ansicht

[Probier die Buchsuche aus](/assets/examples/css-snapshot-2026/placeholder-shown.html). Beim leeren Textfeld steht "Zum Beispiel Solaris" im Feld. Tippe ein Leerzeichen. Das Feld sieht jetzt leer aus, der Zähler darunter zeigt aber eins. Die Eingabe verdrängt den Platzhalter.

Lösche das Zeichen und entferne anschließend den Platzhalter mit dem Schalter. Der Wert hat wieder die Länge null. Trotzdem greift die Pseudoklasse nicht, weil der Browser keinen Platzhalter mehr anzeigen kann.

## Wann du den Wert selbst brauchst

Bei `value="Solaris"` enthält das Feld bereits beim Laden einen Suchbegriff. Willst du wissen, ob nach dem Entfernen von Leerraum noch ein Suchwort bleibt, kannst du in JavaScript `suche.value.trim().length > 0` prüfen.

Die Bedingung `:not(:placeholder-shown)` reicht dafür nicht. Auch ein Feld ohne Platzhalter erfüllt sie. Den [Pflichtstatus eines Feldes](https://oliverjessner.at/blog/2026-12-28-css-required-pflichtfelder-kennzeichnen/) und die [Gültigkeit der Eingabe](https://oliverjessner.at/blog/2026-12-28-css-valid-formular-und-einzelfeld-pruefen/) behandelst du im [Jahrgang 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) separat.
