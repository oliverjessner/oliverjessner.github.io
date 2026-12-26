---
layout: post
title: 'Iterator.reduce() in JavaScript – Werte in einem Durchlauf auswerten'
meta_title: 'Iterator.reduce() – Werte in JavaScript auswerten'
date: 2026-12-25 20:19:19 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Berechne Summe und Mittelwert mit Iterator.reduce() in einem Durchlauf. So wählst du den Startwert und behandelst eine leere Datenquelle'
thumbnail: /assets/images/gen/blog/iterator-reduce-in-javascript-werte-in-einem-durchlauf-auswerten/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-reduce-in-javascript-werte-in-einem-durchlauf-auswerten/header.webp
image_alt: 'Werte bündeln – Ein Rechenrahmen mit farbigen Kugeln'
image_width: 1280
image_height: 720
faq:
    - question: 'Erzeugt reduce() ein Array mit allen Messwerten?'
      answer: 'Die Methode gibt den letzten Zwischenstand zurück. In diesem Beispiel müssen dafür nur Summe und Anzahl über die Schritte hinweg erhalten bleiben.'
    - question: 'Warum ist der Mittelwert der Beispielwerte 10?'
      answer: '12, 0 und 18 ergeben zusammen 30. Die drei gültigen Messungen zählen gleich viel. Der fehlende Wert null geht nicht in die Anzahl ein.'
    - question: 'Ab welchem Index beginnt der Callback?'
      answer: 'Mit Startwert erhält der erste Aufruf den Index 0. Ohne Startwert beginnt die Funktion beim zweiten Element mit Index 1, sofern es eines gibt.'
socialmedia:
    - 'Eine Null verändert die Summe nicht, den Durchschnitt aber sehr wohl. Mit Iterator.reduce() kannst du beides in einem Durchgang berechnen.'
    - 'Der Filter hat alle Messungen entfernt. Jetzt entscheidet der Startwert darüber, ob reduce() einen TypeError wirft.'
    - 'Keine Messwerte und ein Mittelwert von null sehen in vielen Diagrammen gleich aus. Wie du die Fälle schon bei der Berechnung trennst.'
news: false
pinned: false
ads: true
---

Eine Messstation liefert alle paar Sekunden einen neuen Wert. Am Ende des Messzeitraums möchtest du den Mittelwert sehen. Wenn du die Folge nur einmal lesen kannst, musst du Summe und Anzahl gemeinsam erfassen. Genau dafür eignet sich `Iterator.prototype.reduce()`.

## Mit welchem Wert beginnt die Rechnung?

Die [Methode reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/reduce) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) übergibt der Funktion bei jedem Schritt den bisherigen Zwischenstand und den nächsten Wert. Was die Funktion zurückgibt, geht in den folgenden Schritt.

```javascript
const messungen = [12, 0, 18];
const summe = messungen.values().reduce((stand, wert) => stand + wert, 0);

console.log(summe); // 30
```

Die letzte Null im Aufruf ist der Startwert. Nach der ersten Messung liegt der Zwischenstand bei 12. Die zweite Messung verändert die Summe nicht, zählt für den Durchschnitt aber genauso viel wie die anderen beiden.

Bei einem Array kannst du direkt durch `messungen.length` teilen. Ein Generator kennt seine Länge oft erst am Ende. Ein zweiter Durchgang auf demselben Generator würde dann keine Werte mehr liefern.

## Summe und Anzahl gleichzeitig berechnen

Das Beispiel lässt ungültige Einträge weg. Eine Null bleibt durch [den Filter mit Number.isFinite()](https://oliverjessner.at/blog/2026-12-25-iterator-filter-in-javascript-messwerte-gezielt-filtern/) erhalten.

```javascript
function statistik(quelle) {
    const stand = Iterator.from(quelle)
        .filter(Number.isFinite)
        .reduce((bisher, wert) => ({
            summe: bisher.summe + wert,
            anzahl: bisher.anzahl + 1
        }), { summe: 0, anzahl: 0 });

    return stand.anzahl === 0 ? null : stand.summe / stand.anzahl;
}

console.log(statistik([12, null, 0, 18])); // 10
console.log(statistik([null, NaN]));       // null
console.log(statistik([0, 0]));            // 0
```

`null` bedeutet hier, dass keine verwertbare Messung vorlag. Ein Mittelwert von null ist dagegen ein berechnetes Ergebnis. Diese Unterscheidung ist für ein Diagramm wichtig, das bei fehlenden Werten eine Lücke lassen soll.

## Was passiert ohne Startwert?

Ohne zweites Argument übernimmt `reduce()` den ersten verfügbaren Wert als Zwischenstand. Bei nur einem Element kommt die Funktion gar nicht zum Einsatz. Bei einer leeren Folge wirft die Methode einen `TypeError`.

Das kann auch bei einer gefüllten Datei passieren, wenn der Filter alle Zeilen verwirft. Der Startwert im Beispiel gibt dem Zwischenstand von Anfang an die passende Form.

Eine laufende Station braucht außerdem ein Ende für die Auswertung. Für die ersten 60 gültigen Messungen kannst du zwischen Filter und `reduce()` [take(60) einfügen](https://oliverjessner.at/blog/2026-12-25-iterator-take-in-javascript-nur-die-ersten-treffer-lesen/). Das entspricht nur bei konstanten Abständen und lückenlosen Daten einem festen Zeitraum.
