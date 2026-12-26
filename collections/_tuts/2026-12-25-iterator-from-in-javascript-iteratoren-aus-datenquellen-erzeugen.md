---
layout: post
title: 'Iterator.from() in JavaScript – Iteratoren aus Datenquellen erzeugen'
meta_title: 'Iterator.from() – JavaScript-Iteratoren mit Beispielen'
date: 2026-12-25 20:20:09 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'So startest du mit Iterator.from() eine Verarbeitungskette, bindest eigene Datenquellen ein und sammelst die Ergebnisse mit toArray()'
thumbnail: /assets/images/gen/blog/iterator-from-in-javascript-iteratoren-aus-datenquellen-erzeugen/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-from-in-javascript-iteratoren-aus-datenquellen-erzeugen/header.webp
image_alt: 'Vom Wert zur Folge – Ein Filmprojektor mit zwei roten Spulen und einem Filmstreifen'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann ich new Iterator() verwenden?'
      answer: 'Iterator ist eine abstrakte Basisklasse. Für konkrete Daten verwendest du Iterator.from(), eine Generatorfunktion oder eine Klasse, die Iterator erweitert und next() implementiert.'
    - question: 'Funktioniert Iterator.from() auch mit einer Map?'
      answer: 'Ja. Eine Map liefert standardmäßig Paare aus Schlüssel und Wert. Wenn du nur die Werte brauchst, kannst du map.values() direkt verwenden.'
    - question: 'Liest Iterator.from() einen asynchronen Stream?'
      answer: 'Die hier verwendeten Helfer arbeiten synchron. Für eine Quelle, deren next() ein Promise liefert, eignet sich in einer asynchronen Funktion beispielsweise for await…of.'
socialmedia:
    - 'Warum fehlt im Array plötzlich die erste Messung? next() und toArray() lesen denselben JavaScript-Iterator.'
    - 'Ein Objekt mit next() hat noch keine map()-Methode. Iterator.from() macht die Helfer aus ES2025 dafür nutzbar.'
    - 'Ein unendlicher Zähler, zwei Messwerte und kein Zwischenarray. So entsteht eine Vorschau mit Iterator.from() und take().'
news: false
pinned: false
ads: true
---

Eine Messstation liefert den nächsten Wert erst, wenn du ihn anforderst. Für eine Vorschau reichen zwei Messungen. Mit `Iterator.from()` kannst du in JavaScript dieselbe Verarbeitung für ein fertiges Array und für eine Quelle mit eigener `next()`-Methode verwenden.

## Vom Array zum Iterator und zurück

Ein Array speichert Werte, die du mehrmals durchlaufen kannst. Ein Iterator merkt sich, wo er beim Lesen gerade steht. [Iterator.from()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/from) ist eine statische Methode aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/). Du rufst sie auf dem globalen Objekt `Iterator` auf.

```javascript
const werte = [12, 14, 17];
const folge = Iterator.from(werte);

console.log(folge.next());    // { value: 12, done: false }
console.log(folge.toArray()); // [14, 17]
console.log(folge.toArray()); // []
console.log(werte);           // [12, 14, 17]
```

Beim ersten `next()` hast du bereits die 12 gelesen. [toArray()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/toArray) sammelt alle **noch verfügbaren Werte** in einem neuen Array. Beim zweiten Aufruf ist die Folge erschöpft.

Wenn du von vorne anfangen willst, kannst du aus `werte` erneut einen Iterator erzeugen. Das Array bietet dafür auch direkt `werte.values()` an.

## Eine Datenquelle mit eigener next()-Methode einbinden

Eine ältere Bibliothek liefert vielleicht nur ein Objekt mit `next()`. Der folgende Zähler simuliert eine Quelle, die bei jeder Abfrage einen weiteren Messwert berechnet.

```javascript
const station = {
    wert: 10,
    next() {
        this.wert += 2;
        return { value: this.wert, done: false };
    }
};

const vorschau = Iterator.from(station)
    .map(wert => wert + " °C")
    .take(2);

console.log(station.wert);       // 10
console.log(vorschau.toArray()); // ["12 °C", "14 °C"]
console.log(station.wert);       // 14
```

`station` selbst hat keine Methode `map()`. `Iterator.from()` stellt die Iterator-Helfer über ein zusätzliches Objekt bereit. Die beiden Aufrufe von `next()` passieren erst beim Einsammeln der Vorschau.

## Wann ist Array.from() die bessere Wahl?

Willst du alle Werte einer endlichen, iterierbaren Quelle mehrfach lesen oder nach ihrer Position sortieren, ist `Array.from(quelle)` ein direkter Weg. Für die Station fehlt aber ein Ende. Erst [take(2) begrenzt die Folge](https://oliverjessner.at/blog/2026-12-25-iterator-take-in-javascript-nur-die-ersten-treffer-lesen/), sodass du sie gefahrlos in ein Array übernehmen kannst.

Ein vorhandener JavaScript-Iterator kann von `Iterator.from()` unverändert zurückkommen. Das ist bei Generatoren wichtig. Wenn du denselben Generator zweimal übergibst, teilen sich beide Verwendungen den Lesestand. Für unabhängige Durchläufe rufst du die Generatorfunktion zweimal auf.
