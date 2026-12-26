---
layout: post
title: 'Iterator.drop() in JavaScript – Die ersten Einträge überspringen'
meta_title: 'Iterator.drop() – Einträge in JavaScript überspringen'
date: 2026-12-25 20:20:04 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit drop() Kopfzeilen überspringst, mit take() eine Seite ausliest und warum ein JavaScript-Iterator auf dem Weg dorthin jeden Wert abruft'
thumbnail: /assets/images/gen/blog/iterator-drop-in-javascript-die-ersten-eintraege-ueberspringen/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-drop-in-javascript-die-ersten-eintraege-ueberspringen/header.webp
image_alt: 'Zeilen überspringen – Ein Locher und abgehobene Papierstreifen'
image_width: 1280
image_height: 720
faq:
    - question: 'Was liefert drop(0)?'
      answer: 'Der neue Iterator gibt alle noch vorhandenen Werte weiter. Bereits verbrauchte Werte bleiben verbraucht.'
    - question: 'Was passiert, wenn ich zu viele Elemente überspringe?'
      answer: 'Bei einer endlichen Quelle endet der Iterator ohne Treffer. Ein anschließendes toArray() liefert ein leeres Array.'
    - question: 'Kann ich mit einer negativen Zahl vom Ende zählen?'
      answer: 'Ein negativer ganzzahliger Wert löst einen RangeError aus. Um bei einem Array die letzten drei Einträge zu erhalten, kannst du slice(-3) verwenden.'
socialmedia:
    - 'Zwei Kopfzeilen überspringen, drei Lesezugriffe sehen. Wie Iterator.drop() in JavaScript die Quelle abfragt.'
    - 'Wer mit drop() Seite 100 aufruft, muss durch die ersten 99 Seiten. Wann slice() auf einem vorhandenen Array praktischer ist.'
    - 'Erst die Kopfzeilen überspringen, dann die Messwerte umrechnen. Die Position von drop() entscheidet, welche Zeilen map() verarbeitet.'
news: false
pinned: false
ads: true
---

Eine Messdatei beginnt mit dem Namen der Station und einer Kopfzeile. Erst danach kommen die Temperaturen. Mit `drop(2)` kannst du beim Lesen beide Zeilen überspringen, ohne zuerst eine Kopie des restlichen Arrays anzulegen.

## Was passiert beim Aufruf von drop()?

[Iterator.prototype.drop()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/drop) gehört zu den Iterator-Helfern aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/). Das folgende Beispiel protokolliert jeden Zugriff auf die Quelle. So siehst du auch die Zeilen, die später im Ergebnis fehlen.

```javascript
function* datei() {
    for (const zeile of ["Graz", "Grad", "13", "16", "18"]) {
        console.log("Lese", zeile);
        yield zeile;
    }
}

const daten = datei().drop(2);
// Hier erscheint noch keine Ausgabe.

console.log(daten.next().value);
// Lese Graz
// Lese Grad
// Lese 13
// 13
```

Der Aufruf von `drop(2)` erzeugt einen neuen Iterator. Erst die Anfrage nach dem ersten Wert zieht drei Zeilen aus der Quelle. Die beiden verworfenen Zeilen kosten also weiterhin Lesezeit.

Wenn jede Messung eine aufwendige Umrechnung braucht, setze `drop()` vor [die Umwandlung mit map()](https://oliverjessner.at/blog/2026-12-25-iterator-map-in-javascript-werte-erst-bei-bedarf-umwandeln/). Dann sparst du dir die Berechnung für die Kopfzeilen.

## Mit drop() und take() eine Seite auswählen

Für die zweite Seite mit je zwei Messwerten musst du zusätzlich zur Kopfzeile und zum Stationsnamen die ersten beiden Messwerte überspringen.

```javascript
const zeilen = ["Graz", "Grad", "13", "16", "18", "22", "19"];

function seite(nummer, groesse) {
    const start = (nummer - 1) * groesse;
    return zeilen.values()
        .drop(2)
        .drop(start)
        .take(groesse)
        .toArray();
}

console.log(seite(2, 2)); // ["18", "22"]
console.log(seite(3, 2)); // ["19"]
```

Jeder Aufruf beginnt mit einem frischen `zeilen.values()`. Für andere iterierbare Quellen kannst du den Einstieg [mit Iterator.from() vereinheitlichen](https://oliverjessner.at/blog/2026-12-25-iterator-from-in-javascript-iteratoren-aus-datenquellen-erzeugen/). Das ist hier beabsichtigt, denn die Seitennummer zählt ab dem Dateianfang. [take()](https://oliverjessner.at/blog/2026-12-25-iterator-take-in-javascript-nur-die-ersten-treffer-lesen/) begrenzt die gelieferte Menge. Die letzte Seite darf kürzer sein.

## Wie teuer ist ein großer Sprung?

Für Seite 100 mit 20 Werten muss ein neuer Iterator zunächst 1.980 Datenzeilen durchlaufen. Liegt die ganze Datei bereits als Array vor, kannst du innerhalb von `seite()` mit `zeilen.slice(2 + start, 2 + start + groesse)` direkt den gewünschten Bereich kopieren. Für eine schrittweise gelesene Quelle lohnt es sich dagegen oft, die nächste Seite ab der aktuellen Position weiterzulesen.
