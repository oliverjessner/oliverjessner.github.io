---
layout: post
title: 'CSS :nth-child() mit of – Nur sichtbare Zeilen zählen'
meta_title: 'CSS :nth-child() mit of für gefilterte Tabellen'
date: 2026-12-28 11:47:48 +0100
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
        order: 2
description: 'Wie bleibt das Streifenmuster einer Tabelle beim Filtern erhalten? Mit :nth-child(even of …) zählst du nur die Zeilen, die zum Selektor passen'
thumbnail: /assets/images/gen/blog/css-nth-child-of-sichtbare-zeilen-zaehlen/header_thumbnail.webp
image: /assets/images/gen/blog/css-nth-child-of-sichtbare-zeilen-zaehlen/header.webp
image_alt: 'Jede zweite Zeile – Abwechselnd gefärbte Papierstreifen mit einer herausgezogenen Zeile'
image_width: 1280
image_height: 720
faq:
    - question: 'Zählt :nth-child() ausgeblendete Zeilen mit?'
      answer: 'Ja. Solange sie im selben Elternteil stehen, behalten sie ihren Platz in dessen Kinderliste.'
    - question: 'Was macht of in :nth-child()?'
      answer: 'Der Selektor nach of legt fest, welche Geschwister in die Zählung eingehen.'
    - question: 'Kann CSS dabei automatisch display: none ausschließen?'
      answer: 'Die Regel braucht ein Merkmal wie eine Klasse oder das hidden-Attribut. Den berechneten Wert von display liest sie nicht aus.'
socialmedia:
    - 'Wels fällt aus und das Streifenmuster im Fahrplan kippt. Ein kleines of bringt Linz auf Platz zwei.'
    - 'Wo steht :not([hidden])? Davon hängt ab, welche Tabellenzeile grün wird.'
    - 'Fünf Abfahrten, eine ausgeblendete Zeile und zwei Arten zu zählen.'
news: false
pinned: false
ads: true
---

Eine Abfahrt entfällt. Du blendest die Zeile aus und im gestreiften Fahrplan stehen plötzlich zwei weiße Zeilen hintereinander. Der Grund liegt in der Reihenfolge, in der CSS filtert und zählt.

## Die ausgeblendete Zeile zählt mit

```html
<table class="abfahrten">
    <caption>Abfahrten ab Wien</caption>
    <thead><tr><th>Zeit</th><th>Ziel</th></tr></thead>
    <tbody>
        <tr><td>08:10</td><td>Graz</td></tr>
        <tr hidden><td>08:20</td><td>Wels (entfällt)</td></tr>
        <tr><td>08:30</td><td>Linz</td></tr>
        <tr><td>08:40</td><td>Salzburg</td></tr>
        <tr><td>08:50</td><td>Innsbruck</td></tr>
    </tbody>
</table>
```

`tbody tr:nth-child(even)` wählt das zweite und vierte Kind aus. In unserem Fahrplan sind das Wels und Salzburg. Das Attribut `hidden` nimmt Wels aus der Darstellung. Im Dokument ist die Zeile weiterhin das zweite Kind.

Die Liste der Kandidaten kannst du direkt in [`:nth-child()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-child) einschränken.

```css
.abfahrten tbody > tr:nth-child(even of :not([hidden])) {
    background: #d3eee2;
}
```

Hinter `of` steht die Bedingung für die Vorauswahl. Übrig bleiben Graz, Linz, Salzburg und Innsbruck. Jetzt trifft `even` auf Linz und Innsbruck zu.

## Warum die Position von :not() entscheidend ist

Die folgende Schreibweise sieht fast gleich aus.

```css
tr:not([hidden]):nth-child(even) {
    background: #d3eee2;
}
```

Hier wird die Position weiterhin unter allen Geschwistern bestimmt. Anschließend muss die Zeile zusätzlich die Bedingung erfüllen, kein `hidden` zu tragen. Linz bleibt an Position drei und erhält keine Farbe.

[Wechsle die Zählweise im Fahrplan](/assets/examples/css-snapshot-2026/nth-child-of.html). Hol Wels zurück in die Tabelle. Jetzt liefern beide Varianten dieselben Streifen.

## Was bedeutet sichtbar in diesem Beispiel?

Die Regel kennt nur das Attribut. Nutzt dein Filter eine Klasse wie `.ausgeblendet`, setze `of :not(.ausgeblendet)` ein. Eine beliebige Änderung von `display` erkennt dieser Selektor nicht. Die Zählung beginnt außerdem bei jedem neuen `tbody` von vorn.

Ergänzt du in einer Zelle eine [aktuelle Abfahrtsprognose](https://oliverjessner.at/blog/2026-12-28-css-defined-web-components-vor-dem-laden/), bleibt die Zeilennummer gleich. Gezählt werden hier nur die direkten Kinder von `tbody`.

Für die Gegenrichtung gibt es [`:nth-last-child()` mit einer Vorauswahl](https://oliverjessner.at/blog/2026-12-28-css-nth-last-child-of-letzte-eintraege-auswaehlen/). Wie du [mehrere Klassen ausschließt](https://oliverjessner.at/blog/2026-12-26-css-not-mehrere-ausnahmen-im-selektor-festlegen/), findest du neben den [Beispielen zu CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) in der gleichen Reihe.
