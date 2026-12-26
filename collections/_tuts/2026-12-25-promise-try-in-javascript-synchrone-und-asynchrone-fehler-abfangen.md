---
layout: post
title: 'Promise.try() in JavaScript – Synchrone und asynchrone Fehler abfangen'
meta_title: 'Promise.try() – Fehler in JavaScript einheitlich abfangen'
date: 2026-12-25 20:18:59 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Promise.try() synchrone Fehler und abgelehnte Promises gemeinsam behandelst und warum Promise.resolve(fn()) einen Fehler durchlassen kann'
thumbnail: /assets/images/gen/blog/promise-try-in-javascript-synchrone-und-asynchrone-fehler-abfangen/header_thumbnail.webp
image: /assets/images/gen/blog/promise-try-in-javascript-synchrone-und-asynchrone-fehler-abfangen/header.webp
image_alt: 'Fehler auffangen – Ein blaues Netz fängt eine rote Kugel auf'
image_width: 1280
image_height: 720
faq:
    - question: 'Braucht Promise.try() eine async-Funktion?'
      answer: 'Eine normale Funktion genügt. Ihr Rückgabewert erfüllt das Promise, ein geworfener Fehler lehnt es ab. Bei einem zurückgegebenen Promise folgt das Ergebnis dessen Zustand.'
    - question: 'Fängt Promise.try() einen Fehler aus einem späteren Timer auf?'
      answer: 'Ein separat ausgelöster Fehler in setTimeout gehört nicht mehr zum synchronen Aufruf. Die Funktion muss ein Promise zurückgeben, das bei diesem Fehler abgelehnt wird.'
    - question: 'Wie kann ich JSON schon beim Import eines Moduls laden?'
      answer: 'Eine feste JSON-Datei kannst du in unterstützten Umgebungen mit einem Importattribut vom Typ json laden. Für veränderlichen Eingabetext bleibt JSON.parse() passend.'
socialmedia:
    - 'Warum erreicht ein SyntaxError aus JSON.parse() das catch() hinter Promise.resolve() nicht? Bei Promise.try() entscheidet die Position der Klammern.'
    - 'A, B, C, D. Ein Konsolenbeispiel zeigt, welcher Teil von Promise.try() sofort läuft und welcher als Microtask folgt.'
    - 'Eine Funktion gibt einen Wert zurück, die andere ein Promise. Wie du beide Fehlerarten in derselben Promise-Kette behandelst.'
news: false
pinned: false
ads: true
---

Ein Importer liest die Einstellungen entweder aus einem Textfeld oder aus einem entfernten Dienst. `JSON.parse()` kann sofort einen Fehler werfen. Die zweite Quelle kann ein Promise zurückgeben, das erst später scheitert. Mit `Promise.try()` landen beide Fehler in derselben Behandlung.

## Was bei Promise.resolve(fn()) schiefgeht

JavaScript wertet die Argumente einer Funktion vor ihrem Aufruf aus. Das kannst du mit einem absichtlich fehlerhaften JSON-Text nachvollziehen.

```javascript
function lesen(text) {
    return JSON.parse(text);
}

try {
    Promise.resolve(lesen("{"))
        .catch(() => console.log("Promise abgelehnt"));
} catch (fehler) {
    console.log("Sofort", fehler.name);
}
// Sofort SyntaxError
```

`lesen("{")` wirft bereits beim Auswerten des Arguments. Der Aufruf von `Promise.resolve()` kommt gar nicht mehr zustande. Damit gibt es auch kein Promise, an das sich `catch()` hängen könnte.

## Die Funktion und ihre Argumente getrennt übergeben

[Promise.try()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/try) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) ruft die übergebene Funktion selbst auf. Das erste Argument ist die Funktion, alle weiteren reicht die Methode an sie weiter. Speichere den folgenden Code zusammen mit `lesen()` in einem JavaScript-Modul, damit du `await` auf oberster Ebene verwenden kannst.

```javascript
function vomDienst() {
    return Promise.reject(new Error("Dienst nicht erreichbar"));
}

async function anzeigen(quelle, ...argumente) {
    try {
        const daten = await Promise.try(quelle, ...argumente);
        console.log(daten.ort);
    } catch (fehler) {
        console.log(fehler.name);
    }
}

await anzeigen(lesen, '{"ort":"Wien"}'); // Wien
await anzeigen(lesen, "{");              // SyntaxError
await anzeigen(vomDienst);               // Error
```

Die Schreibweise `Promise.try(lesen, text)` ist entscheidend. Mit `Promise.try(lesen(text))` würdest du die Auswertung wieder vorziehen. Für eine Methode, die auf `this` zugreift, kannst du den Aufruf in eine Funktion wie `() => quelle.lesen()` verpacken.

## Wann läuft die Funktion wirklich?

```javascript
console.log("A");
const fertig = Promise.try(() => console.log("B"));
fertig.then(() => console.log("D"));
console.log("C");
// A, B, C, D
```

Der Callback von `Promise.try()` startet synchron. Erst die Reaktion in `then()` läuft als Microtask nach dem aktuellen synchronen Code. Bei `Promise.resolve().then(() => console.log("B"))` würde auch die Ausgabe von B nach hinten rücken. Eine rechenintensive Funktion belegt also weiterhin den aufrufenden Thread.

## Brauche ich Promise.try() in einer async-Funktion?

Im Beispiel mit `anzeigen()` könntest du innerhalb des `try`-Blocks auch direkt `await quelle(...argumente)` schreiben. Das fängt ebenfalls beide Fehlerarten ab. Besonders praktisch ist `Promise.try()`, wenn du aus einer normalen Funktion direkt eine Promise-Kette zurückgeben möchtest.

```javascript
function liesOrt(text) {
    return Promise.try(lesen, text)
        .then(daten => daten.ort)
        .catch(() => "Unbekannt");
}

console.log(await liesOrt("{")); // Unbekannt
```

Für eine feste Konfigurationsdatei kannst du [JSON direkt als Modul importieren](https://oliverjessner.at/blog/2026-12-25-import-attributes-in-javascript-json-als-modul-laden/). Muss ein später eintreffendes Ereignis ein Promise auflösen, kannst du [mit Promise.withResolvers() auf das Ereignis warten](https://oliverjessner.at/blog/2026-12-25-promise-withresolvers-in-javascript-auf-ereignisse-warten/).
