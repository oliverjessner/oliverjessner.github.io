---
layout: post
title: 'Iterator.map() in JavaScript – Werte erst bei Bedarf umwandeln'
meta_title: 'Iterator.map() – JavaScript-Werte bei Bedarf umwandeln'
date: 2026-12-25 20:19:54 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wann läuft die Funktion in Iterator.map()? Ein Vergleich mit Array.map() zeigt, wie viele Messwerte JavaScript für eine Vorschau umrechnet'
thumbnail: /assets/images/gen/blog/iterator-map-in-javascript-werte-erst-bei-bedarf-umwandeln/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-map-in-javascript-werte-erst-bei-bedarf-umwandeln/header.webp
image_alt: 'Werte umwandeln – Eine kleine Druckpresse druckt ein Sonnensymbol auf Papier'
image_width: 1280
image_height: 720
faq:
    - question: 'Was übergibt Iterator.map() an die Funktion?'
      answer: 'Der erste Parameter ist der aktuelle Wert, der zweite der bei null beginnende Index dieses Verarbeitungsschritts. Die Funktion erhält kein drittes Argument mit dem gesamten Array.'
    - question: 'Wann wird ein Fehler in der Umrechnung ausgelöst?'
      answer: 'Ein Fehler im Funktionskörper tritt beim Abruf des betroffenen Werts auf. Fange ihn daher dort ab, wo du den Iterator ausliest.'
    - question: 'Kann ich eine async-Funktion an map() übergeben?'
      answer: 'Ja, aber der synchrone Iterator liefert dann Promises. Für eine begrenzte Menge kannst du die Ergebnisse zum Beispiel mit Promise.all() abwarten.'
socialmedia:
    - 'Vier Temperaturen, zwei Werte fürs Vorschaubild. Ein Zähler zeigt, wann Array.map() und Iterator.map() die Umrechnung ausführen.'
    - 'Der Iterator ist angelegt, dann ändert sich ein Messwert. Welche Temperatur steht später in der Vorschau?'
    - 'Wenn du nur zwei Werte eines Arrays brauchst, geht auch slice(0, 2).map(). Interessant wird der Iterator, sobald ein Filter dazukommt.'
news: false
pinned: false
ads: true
---

Für ein Vorschaubild brauchst du die ersten zwei Temperaturwerte in Grad Celsius. Die Wetterstation liefert eine längere Reihe in Fahrenheit. Wann rechnet JavaScript die übrigen Werte um? Bei `Iterator.prototype.map()` hängt das davon ab, wie viele Werte du tatsächlich abrufst.

## Array.map() und Iterator.map() im direkten Vergleich

Ein Zähler macht sichtbar, wie oft die Umrechnung läuft. Beide Varianten starten mit demselben Array und geben dieselben Temperaturen aus.

```javascript
const fahrenheit = [32, 50, 68, 86];
let aufrufe = 0;

function celsius(f) {
    aufrufe++;
    return (f - 32) * 5 / 9;
}

const sofort = fahrenheit.map(celsius).slice(0, 2);
console.log(sofort, aufrufe); // [0, 10] 4

aufrufe = 0;
const spaeter = fahrenheit.values().map(celsius).take(2);
console.log(aufrufe);                     // 0
console.log(spaeter.toArray(), aufrufe);  // [0, 10] 2
```

Beim Array hat `map()` schon vier Werte umgerechnet, wenn `slice()` zum Zug kommt. `values()` liefert dagegen einen Iterator. Dessen [map()-Methode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/map) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) merkt sich die Funktion und ruft sie für jeden angeforderten Wert auf. Die Begrenzung mit [take(2)](https://oliverjessner.at/blog/2026-12-25-iterator-take-in-javascript-nur-die-ersten-treffer-lesen/) spart in diesem Beispiel zwei Umrechnungen.

## Zu welchem Zeitpunkt wird der Wert gelesen?

Die Verzögerung hat eine Folge, die bei veränderlichen Daten überrascht. Zwischen dem Anlegen des Iterators und dem Auslesen kann die Station einen Wert korrigieren.

```javascript
const messungen = [32, 50];
const anzeige = messungen.values().map(celsius);

messungen[1] = 68;
console.log(anzeige.toArray()); // [0, 20]
```

Der Array-Iterator liest die zweite Position erst nach der Korrektur. Brauchst du den Stand der Vorschau zum Zeitpunkt ihrer Erstellung, kannst du bei diesen Zahlen mit `messungen.slice()` eine Kopie anlegen. Bei Objekten würde eine solche Kopie weiterhin auf dieselben Objekte verweisen.

## Wann lohnt sich der Iterator?

Für genau zwei Werte am Anfang eines vorhandenen Arrays wäre `fahrenheit.slice(0, 2).map(celsius)` ebenfalls gut lesbar. Interessanter wird der Iterator, wenn vor der Umrechnung noch [fehlerhafte Werte herausgefiltert werden](https://oliverjessner.at/blog/2026-12-25-iterator-filter-in-javascript-messwerte-gezielt-filtern/). Dann weißt du vorab nicht, an welcher Position die zweite brauchbare Messung steht.

Beim Durchlaufen der gesamten Folge sparst du mit `map()` allein keine Umrechnungen. Du kannst aber mehrere Verarbeitungsschritte verketten, ohne nach jedem Schritt ein neues Array mit allen Zwischenergebnissen zu speichern.

Liefert eine Station pro Abfrage eine ganze Liste von Temperaturen, kannst du die [Messreihen mit flatMap() zusammenführen](https://oliverjessner.at/blog/2026-12-25-iterator-flatmap-in-javascript-verschachtelte-listen-aufloesen/). Sollen die berechneten Werte gleich auf einem Display erscheinen, kannst du am Ende der Kette [mit forEach() für jeden Wert eine Aktion ausführen](https://oliverjessner.at/blog/2026-12-25-iterator-foreach-in-javascript-fuer-jeden-wert-eine-aktion-ausfuehren/).
