---
layout: post
title: 'JSON.rawJSON() in JavaScript – BigInt als JSON-Zahl ausgeben'
meta_title: 'JSON.rawJSON() – BigInt in JavaScript als Zahl ausgeben'
date: 2026-12-25 22:56:14 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit JSON.rawJSON() große Ganzzahlen ohne Anführungszeichen in JSON schreibst und warum die Genauigkeit auch vom Empfänger abhängt'
thumbnail: /assets/images/gen/blog/json-rawjson-in-javascript-bigint-als-json-zahl-ausgeben/header_thumbnail.webp
image: /assets/images/gen/blog/json-rawjson-in-javascript-bigint-als-json-zahl-ausgeben/header.webp
image_alt: 'Zahlen bewahren – Aus einer Rechenmaschine läuft ein Papierstreifen in einen Umschlag'
image_width: 1280
image_height: 720
faq:
    - question: 'Warum funktioniert JSON.rawJSON("0017") nicht?'
      answer: 'Eine Zahl mit diesen führenden Nullen ist im JSON-Zahlenformat ungültig. Wenn die Nullen zur Kennung gehören, speichere den Wert als normalen String.'
    - question: 'Kann ich mit JSON.rawJSON() eine ganze JSON-Datei einsetzen?'
      answer: 'Die Funktion weist Texte für Objekte und Arrays mit einem SyntaxError zurück. Für eine komplette Struktur kannst du den Text parsen und das Ergebnis als normales Objekt weiterverarbeiten.'
    - question: 'Kann ich eine schon gerundete Zahl wiederherstellen?'
      answer: 'Aus einem gerundeten Number-Wert lassen sich die ursprünglichen Ziffern nicht ableiten. Verwende den ursprünglichen Zahlentext oder einen exakt eingelesenen BigInt-Wert.'
socialmedia:
    - 'Dreimal dieselbe Artikel-ID, dreimal ein anderer JSON-Export. Wie Number(), toString() und JSON.rawJSON() die Ausgabe verändern.'
    - 'Mit einem Replacer kann JSON.stringify() auch verschachtelte BigInts als Zahlen schreiben. Was dabei auf der Empfängerseite wichtig bleibt.'
    - 'Die JSON-Datei enthält alle Ziffern. Warum der Import die letzte trotzdem verlieren kann.'
news: false
pinned: false
ads: true
---

Ein Archiv verlangt die Artikel-ID als Zahl im JSON-Export. In JavaScript liegt die ID als `BigInt` vor, damit alle Ziffern erhalten bleiben. Beim direkten Aufruf von `JSON.stringify()` folgt ein `TypeError`. Wie bekommst du den Wert ohne Rundung und ohne Anführungszeichen in die Datei?

## Drei Wege, dieselbe ID zu exportieren

Mit [JSON.rawJSON()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/rawJSON) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) kannst du festlegen, welchen gültigen JSON-Wert `JSON.stringify()` an einer bestimmten Stelle einsetzen soll. Bei einer großen Ganzzahl macht schon die letzte Ziffer den Unterschied.

```javascript
const id = 9007199254740993n;

console.log(JSON.stringify({ id: Number(id) }));
// {"id":9007199254740992}

console.log(JSON.stringify({ id: id.toString() }));
// {"id":"9007199254740993"}

console.log(JSON.stringify({ id: JSON.rawJSON(id.toString()) }));
// {"id":9007199254740993}
```

Die Umwandlung mit `Number()` rundet bereits vor dem Export. Die zweite Variante erhält alle Ziffern, schreibt die ID allerdings als String. In der dritten Variante entfernt `id.toString()` das für JavaScript typische `n` der BigInt-Schreibweise. `JSON.rawJSON()` prüft die verbleibenden Ziffern und kennzeichnet sie für die Ausgabe als JSON-Zahl.

## Mehrere BigInts mit einem Replacer behandeln

Bei einem längeren Export können IDs an verschiedenen Stellen vorkommen. Eine Funktion als zweites Argument von [JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) kann jeden `bigint`-Wert beim Schreiben umwandeln.

```javascript
function fuerExport(key, wert) {
    if (typeof wert === "bigint") {
        return JSON.rawJSON(wert.toString());
    }
    return wert;
}

const ausgabe = { id, verweise: [17n, 9007199254740995n] };
const datei = JSON.stringify(ausgabe, fuerExport);

console.log(datei);
// {"id":9007199254740993,"verweise":[17,9007199254740995]}
```

Im ursprünglichen Objekt bleiben die Werte vom Typ `bigint`. Wenn die Schnittstelle nur für bestimmte Felder Zahlen verlangt, kannst du die Bedingung im Replacer um den Feldnamen ergänzen. Für die übrigen BigInts brauchst du dann ebenfalls eine Regel, etwa die Ausgabe als String.

## Woran erkenne ich einen vorbereiteten JSON-Wert?

```javascript
const vorbereitet = JSON.rawJSON("125");

console.log(JSON.isRawJSON(vorbereitet));       // true
console.log(JSON.isRawJSON({ rawJSON: "125" })); // false
console.log(JSON.stringify([vorbereitet]));     // [125]
```

[JSON.isRawJSON()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/isRawJSON) erkennt die spezielle Kennzeichnung. Ein normales Objekt mit dem Feld `rawJSON` besitzt sie nicht. `JSON.rawJSON()` akzeptiert nur einen einzelnen primitiven JSON-Wert. Bei einem Objekt oder Array als Eingabetext erhältst du einen `SyntaxError`.

## Was kommt beim Empfänger an?

Im Text der Datei stehen jetzt die richtigen Ziffern. Liest ein JavaScript-Programm sie mit einem gewöhnlichen `JSON.parse(datei)` ein, kann es dieselbe ID erneut runden. Für die Gegenstelle brauchst du [einen Reviver mit context.source](https://oliverjessner.at/blog/2026-12-25-json-parse-mit-context-source-grosse-ids-in-javascript-exakt-lesen/) oder einen Parser, der große Ganzzahlen direkt unterstützt.

Wenn du das Format auf beiden Seiten festlegen kannst und die ID lediglich als Kennung dient, ist der JSON-String aus dem zweiten Beispiel eine einfache Lösung.
