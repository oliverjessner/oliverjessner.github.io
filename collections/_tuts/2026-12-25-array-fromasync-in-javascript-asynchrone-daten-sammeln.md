---
layout: post
title: 'Array.fromAsync() in JavaScript – Asynchrone Daten sammeln'
meta_title: 'Array.fromAsync() – Asynchrone Daten in JavaScript laden'
date: 2026-12-25 22:56:38 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Array.fromAsync() Seiten aus einem asynchronen Generator sammelst und wann sich Promise.all() für parallele Abfragen eignet'
thumbnail: /assets/images/gen/blog/array-fromasync-in-javascript-asynchrone-daten-sammeln/header_thumbnail.webp
image: /assets/images/gen/blog/array-fromasync-in-javascript-asynchrone-daten-sammeln/header.webp
image_alt: 'Seite für Seite – Lose Blätter landen nacheinander in einer Papierablage'
image_width: 1280
image_height: 720
faq:
    - question: 'Warum ist mein Ergebnis ein Promise statt eines Arrays?'
      answer: 'Array.fromAsync() arbeitet asynchron. Erst await oder ein then()-Callback gibt dir Zugriff auf das fertig aufgebaute Array.'
    - question: 'Kann ich ein normales Array mit Promises übergeben?'
      answer: 'Ja. Bei einer synchron iterierbaren Eingabe wartet die Methode auf die einzelnen Werte. Bereits erzeugte Promises können währenddessen gleichzeitig aktiv sein.'
    - question: 'Wie erhalte ich die ersten zehn Titel?'
      answer: 'Durchlaufe den asynchronen Generator mit for await…of und beende die Schleife mit break, sobald du zehn Titel gesammelt hast. So vermeidest du weitere Seitenabrufe.'
socialmedia:
    - 'Seite eins verrät erst, wo Seite zwei liegt. Ein asynchroner Generator und Array.fromAsync() sammeln die Titel beider Seiten in einer Liste.'
    - 'Array.fromAsync(ids, lade) und Promise.all(ids.map(lade)) können dieselben Daten liefern. Wann die einzelnen Anfragen starten, unterscheidet sich aber.'
    - 'Warum hilft Array.fromAsync() nicht beim Drosseln bereits gestarteter Anfragen? Der entscheidende Schritt liegt beim Aufruf der Ladefunktion.'
news: false
pinned: false
ads: true
---

Ein Archiv liefert seine Artikel seitenweise. Erst die Antwort auf Seite eins verrät, wie du die nächste Seite abrufst. Mit `Array.fromAsync()` kannst du diese Abfolge in einem Generator beschreiben und alle gefundenen Titel in einem Array sammeln.

## Einen asynchronen Generator auslesen

Das folgende Beispiel simuliert zwei Antworten, damit du es ohne Netzwerkzugriff ausprobieren kannst. Speichere die Codeblöcke der Reihe nach in einer Datei mit der Endung `.mjs`. So kannst du `await` auf oberster Ebene verwenden.

```javascript
const seiten = new Map([
    ["start", { titel: ["Donau", "Mur"], weiter: "b7" }],
    ["b7", { titel: ["Inn"], weiter: null }]
]);

async function lade(cursor) {
    const seite = seiten.get(cursor);
    if (!seite) throw new Error("Unbekannte Seite");
    return seite;
}

async function* archiv(cursor) {
    while (cursor !== null) {
        const seite = await lade(cursor);
        yield* seite.titel;
        cursor = seite.weiter;
    }
}

const titel = await Array.fromAsync(archiv("start"));
console.log(titel); // ["Donau", "Mur", "Inn"]
```

`yield*` gibt die Titel einer Seite einzeln weiter. Nach „Mur“ ruft der Generator die Seite hinter der Kennung `"b7"` ab. [Array.fromAsync()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fromAsync) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) liefert ein Promise, das sich am Ende der Quelle mit dem fertigen Array erfüllt.

## Beim Sammeln direkt umwandeln

Als zweites Argument kannst du eine Funktion übergeben. Sie erhält den Wert und den bei null beginnenden Index. Liefert sie ein Promise, wartet `Array.fromAsync()` auf dessen Ergebnis, bevor es den nächsten Titel verarbeitet.

```javascript
const liste = await Array.fromAsync(
    archiv("start"),
    (text, index) => (index + 1) + ". " + text
);

console.log(liste); // ["1. Donau", "2. Mur", "3. Inn"]
```

Die Nummerierung läuft über die Seitengrenze hinweg. Der zweite Aufruf von `archiv("start")` erzeugt dafür einen frischen Generator.

## Wann passt Promise.all() besser?

Angenommen, beide Kennungen sind von Anfang an bekannt und du kannst die Seiten unabhängig voneinander laden. Dann entscheidet die Position von `lade` darüber, wann die Arbeit beginnt.

```javascript
const kennungen = ["start", "b7"];

const einzeln = await Array.fromAsync(kennungen, lade);
const gemeinsam = await Promise.all(kennungen.map(lade));

console.log(einzeln.length, gemeinsam.length); // 2 2
```

In der ersten Variante beginnt der nächste Aufruf erst, wenn der vorige abgeschlossen ist. In der zweiten ruft `map()` die Funktion für beide Kennungen sofort auf. `Promise.all()` wartet anschließend auf beide Ergebnisse. Wenn du ein Array bereits gestarteter Anfragen an `Array.fromAsync()` übergibst, kannst du den Startzeitpunkt dadurch nicht mehr beeinflussen.

## Was passiert bei Fehlern und langen Archiven?

Scheitert ein Abruf, wird das Promise abgelehnt. Im `catch`-Block kannst du [mit Error.isError() den Fehlergrund prüfen](https://oliverjessner.at/blog/2026-12-25-error-iserror-in-javascript-echte-fehlerobjekte-erkennen/). Für eine sehr lange Quelle ist eine `for await…of`-Schleife sinnvoll, wenn du die Titel einzeln anzeigen oder früh abbrechen möchtest. `Array.fromAsync()` sammelt die gesamte Folge im Speicher.

Liegen mehrere lokale Listen bereits synchron vor, kannst du sie auch [mit Iterator.concat() nacheinander durchlaufen](https://oliverjessner.at/blog/2026-12-25-iterator-concat-in-javascript-mehrere-datenquellen-verbinden/).
