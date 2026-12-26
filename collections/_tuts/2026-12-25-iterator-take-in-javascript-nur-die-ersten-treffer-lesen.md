---
layout: post
title: 'Iterator.take() in JavaScript – Nur die ersten Treffer lesen'
meta_title: 'Iterator.take() – Die ersten Treffer in JavaScript lesen'
date: 2026-12-25 20:19:59 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'So begrenzt du einen unendlichen JavaScript-Generator mit take() und bestimmst mit der Reihenfolge von filter() und take(), welche Werte ankommen'
thumbnail: /assets/images/gen/blog/iterator-take-in-javascript-nur-die-ersten-treffer-lesen/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-take-in-javascript-nur-die-ersten-treffer-lesen/header.webp
image_alt: 'Nur die ersten – ein roter Automat gibt einen kurzen Streifen Eintrittskarten aus'
image_width: 1280
image_height: 720
faq:
    - question: 'Was macht take(0)?'
      answer: 'Es kommt kein Wert im Ergebnis an. Beim Abruf erkennt der Helfer die erreichte Grenze und versucht, den zugrunde liegenden Iterator zu schließen.'
    - question: 'Füllt take() fehlende Werte auf?'
      answer: 'Nein. Sind nur zwei Werte vorhanden, enthält das Ergebnis von take(5).toArray() genau diese zwei Werte.'
    - question: 'Wie kann ich eine feste Zahl von Werten lesen und den Generator offenhalten?'
      answer: 'Rufe next() direkt in einer begrenzten Schleife auf und prüfe jedes Mal done. So bleibt der Generator bei einer Pause an seiner aktuellen Stelle stehen.'
socialmedia:
    - 'take(3).filter() oder filter().take(3)? Bei einer Folge ab 101 erhältst du einmal eine gerade Zahl und einmal drei.'
    - 'Ein Generator ohne Ende lässt sich mit take() begrenzen. Warum ein Filter davor trotzdem endlos laufen kann.'
    - 'Nach zwei Nummern ist der Generator plötzlich geschlossen. Was beim vollständigen Lesen von take(2) passiert.'
news: false
pinned: false
ads: true
---

Ein Generator kann endlos Nummern vergeben. Für die Vorschau am Schalter brauchst du nur die nächsten drei. Mit `take(3)` bekommt die Ausgabe eine feste Grenze, auch wenn die Quelle selbst keine hat.

## Einen unendlichen Generator begrenzen

[Iterator.prototype.take()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/take) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) liefert einen neuen Iterator mit höchstens so vielen Elementen, wie du anforderst. Die Generatorfunktion läuft erst los, sobald du Werte abrufst.

```javascript
function* nummern(start) {
    let n = start;
    while (true) {
        yield n++;
    }
}

const vorschau = nummern(101).take(3);
console.log(vorschau.toArray()); // [101, 102, 103]
```

`toArray()` liest den begrenzten Iterator bis zum Ende. Ein direktes `nummern(101).toArray()` hätte keinen Endpunkt und würde immer mehr Speicher belegen. Hier muss die Begrenzung **vor dem Einsammeln** stehen.

## Die ersten drei Nummern oder die ersten drei Treffer?

Ein zweiter Schalter übernimmt nur gerade Nummern. Du kannst dieselben zwei Methoden verwenden und je nach Reihenfolge eine andere Frage beantworten.

```javascript
const gerade = n => n % 2 === 0;

const ausDrei = nummern(101).take(3).filter(gerade);
const dreiTreffer = nummern(101).filter(gerade).take(3);

console.log(ausDrei.toArray());     // [102]
console.log(dreiTreffer.toArray()); // [102, 104, 106]
```

Die erste Variante liest genau drei Nummern. Davon bleibt eine übrig. Bei der zweiten Variante fordert `take(3)` vom [vorgeschalteten Filter](https://oliverjessner.at/blog/2026-12-25-iterator-filter-in-javascript-messwerte-gezielt-filtern/) so lange weitere Treffer an, bis drei gerade Nummern angekommen sind. Dafür muss der Generator sechs Nummern ausgeben.

Findet der Filter in einer unendlichen Quelle nie einen Treffer, wartet diese zweite Variante vergeblich. Wenn auch die Zahl der Versuche begrenzt sein soll, setze ein weiteres `take()` vor den Filter.

## Kann ich dieselbe Quelle danach weiterlesen?

```javascript
const quelle = nummern(200);
console.log(quelle.take(2).toArray()); // [200, 201]
console.log(quelle.next().done);       // true
```

Beim vollständigen Durchlaufen erreicht der Helfer seine Grenze und schließt den Generator über dessen `return()`-Methode. Für ein echtes Nummernsystem darf die Vorschau deshalb nicht den Generator verbrauchen, der die Tickets vergibt. Erzeuge sie aus einer Kopie des aktuellen Zählerstands.
