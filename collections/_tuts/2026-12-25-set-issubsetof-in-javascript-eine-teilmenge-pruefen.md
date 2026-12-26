---
layout: post
title: 'Set.isSubsetOf() in JavaScript – Eine Teilmenge prüfen'
meta_title: 'Set.isSubsetOf() – Teilmengen in JavaScript prüfen'
date: 2026-12-25 20:20:24 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Set.isSubsetOf() die ausgewählten Spalten eines CSV-Exports prüfst und warum eine leere Auswahl die Teilmengenprüfung besteht'
thumbnail: /assets/images/gen/blog/set-issubsetof-in-javascript-eine-teilmenge-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/set-issubsetof-in-javascript-eine-teilmenge-pruefen/header.webp
image_alt: 'Alles dabei? Ein geöffneter Koffer enthält Schirm, Notizbuch und Kamera'
image_width: 1280
image_height: 720
faq:
    - question: 'Ist ein Set eine Teilmenge von sich selbst?'
      answer: 'Ja. Für eine echte Teilmenge muss zusätzlich die Größe der Auswahl kleiner als die Größe der anderen Menge sein.'
    - question: 'Kann ich eine Map als Argument übergeben?'
      answer: 'Ja. Die Prüfung verwendet die Schlüssel der Map. Die zugehörigen Werte haben keinen Einfluss auf das Ergebnis.'
    - question: 'Kann ich die gewünschte Spaltenreihenfolge mit isSubsetOf() prüfen?'
      answer: 'Die Methode prüft nur die Zugehörigkeit. Für eine feste Reihenfolge vergleichst du die Namen an ihren jeweiligen Positionen im Array.'
socialmedia:
    - 'Eine gespeicherte CSV-Vorlage verweist auf eine Spalte, die es nicht mehr gibt. Mit isSubsetOf() erkennst du das vor dem Export.'
    - 'Eine leere Auswahl besteht die Teilmengenprüfung. Wann du in JavaScript noch auf size achten solltest.'
    - 'Die Spalte id steht zweimal im Export. Wie ein Vergleich von Array-Länge und Set-Größe doppelte Spalten sichtbar macht.'
news: false
pinned: false
ads: true
---

Ein CSV-Export bietet fünf Spalten an. Du wählst zwei aus und speicherst die Auswahl als Vorlage. Ein paar Monate später fällt eine Spalte weg. Mit `Set.prototype.isSubsetOf()` kannst du vor dem nächsten Export prüfen, ob die Vorlage noch passt.

## Sind alle ausgewählten Spalten verfügbar?

Die Auswahl ist eine Teilmenge der verfügbaren Spalten, wenn jeder ausgewählte Name in der aktuellen Liste vorkommt. Die [Methode isSubsetOf()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSubsetOf) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) gibt dafür einen booleschen Wert zurück.

```javascript
const verfuegbar = new Set(["id", "titel", "datum", "ort", "autor"]);
const auswahl = new Set(["datum", "titel"]);

console.log(auswahl.isSubsetOf(verfuegbar)); // true

verfuegbar.delete("datum");
console.log(auswahl.isSubsetOf(verfuegbar)); // false
console.log([...auswahl.difference(verfuegbar)]); // ["datum"]
```

Die Reihenfolge der Spalten spielt für die Prüfung keine Rolle. Für die spätere CSV-Zeile kannst du deine ursprüngliche Auswahl verwenden. Dadurch steht das Datum wie gewünscht vor dem Titel.

Geht der Export schief, hilft die Meldung „Unbekannte Spalte datum“ mehr als ein allgemeiner Fehler. Den Namen bekommst du mit der [Differenz zwischen Auswahl und Angebot](https://oliverjessner.at/blog/2026-12-25-set-difference-in-javascript-fehlende-eintraege-finden/).

## Warum besteht eine leere Vorlage die Prüfung?

Eine leere Menge ist Teilmenge jeder Menge. Es gibt keinen ausgewählten Namen, der im Angebot fehlt. Ein Export ohne Spalten ist in unserem Beispiel trotzdem unbrauchbar.

```javascript
function passt(spalten, angebot) {
    const namen = new Set(spalten);
    return namen.size > 0
        && namen.size === spalten.length
        && namen.isSubsetOf(angebot);
}

console.log(passt([], verfuegbar));                // false
console.log(passt(["id", "id"], verfuegbar));      // false
console.log(passt(["titel", "ort"], verfuegbar));  // true
```

Der zweite Vergleich erkennt doppelte Namen. Beim Umwandeln in ein Set verschwindet das zweite `"id"`, im ursprünglichen Array zählt es weiter mit. Falls dein Export dieselbe Spalte mehrfach zulassen soll, kannst du diese Bedingung weglassen.

## Von welcher Seite liest sich der Vergleich besser?

Für eine einzelne Vorlage passt `auswahl.isSubsetOf(verfuegbar)` gut. Wenn du dagegen eine Liste gespeicherter Vorlagen nach passenden Kandidaten durchsuchst, kannst du vom Angebot ausgehen. `verfuegbar.isSupersetOf(auswahl)` beschreibt [dieselbe Beziehung aus Sicht der Obermenge](https://oliverjessner.at/blog/2026-12-25-set-issupersetof-in-javascript-sind-alle-zutaten-da/).
