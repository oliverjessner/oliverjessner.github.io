---
layout: post
title: 'JSON.parse() mit context.source – Große IDs in JavaScript exakt lesen'
meta_title: 'JSON.parse() – Große IDs mit context.source exakt lesen'
date: 2026-12-25 22:56:20 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit dem Reviver von JSON.parse() eine lange ID als BigInt einliest und mit context.source auf die ursprünglichen Ziffern zugreifst'
thumbnail: /assets/images/gen/blog/json-parse-mit-context-source-grosse-ids-in-javascript-exakt-lesen/header_thumbnail.webp
image: /assets/images/gen/blog/json-parse-mit-context-source-grosse-ids-in-javascript-exakt-lesen/header.webp
image_alt: 'Jede Ziffer zählt – Eine Lupe vergrößert die letzte Ziffer eines Rollenzählers'
image_width: 1280
image_height: 720
faq:
    - question: 'Steht context.source auch für ganze Objekte zur Verfügung?'
      answer: 'Der ursprüngliche Text steht bei primitiven Werten zur Verfügung. Beim Durchlauf für ein ganzes Objekt oder Array solltest du dich nicht auf context.source verlassen.'
    - question: 'Wie lese ich solche IDs aus einer fetch-Antwort?'
      answer: 'Lies den Antworttext mit await response.text() und übergib ihn an JSON.parse(text, liesId). Nach response.json() ist die Umwandlung in JavaScript-Zahlen bereits erfolgt.'
    - question: 'Was passiert bei einer ID, die schon als String geliefert wird?'
      answer: 'Der gezeigte Reviver lässt sie unverändert. Verwendet die Quelle beide Typen, lege vor dem Aufbau des Index fest, ob die Schlüssel einheitlich Strings oder BigInts sein sollen.'
socialmedia:
    - 'Zwei IDs, ein Eintrag im Index. Wie JSON.parse() die letzte Ziffer verlieren kann und was context.source dagegen tut.'
    - 'BigInt(value) kann beim Einlesen großer JSON-Zahlen zu spät kommen. Der ursprüngliche Text steckt im dritten Argument des Revivers.'
    - 'Eine ID mit führenden Nullen muss den Weg durch Import und Export überstehen. Wann ein einfacher String die beste Wahl ist.'
news: false
pinned: false
ads: true
---

Zwei Artikel haben im Archiv verschiedene IDs. Nach dem Import landet trotzdem nur einer davon in der Map. Die Ursache liegt in diesem Fall bereits beim Einlesen der JSON-Datei. Mit `context.source` kannst du in JavaScript auf die ursprünglichen Ziffern zugreifen.

## Wie aus zwei IDs derselbe Schlüssel wird

Die beiden folgenden IDs unterscheiden sich nur an der letzten Stelle. Im JSON-Text stehen sie als Zahlen ohne Anführungszeichen.

```javascript
const text = '[{"id":9007199254740992},{"id":9007199254740993}]';
const normal = JSON.parse(text);

console.log(normal[0].id); // 9007199254740992
console.log(normal[1].id); // 9007199254740992
console.log(new Map(normal.map(a => [a.id, a])).size); // 1
```

JavaScript liest JSON-Zahlen standardmäßig als `Number`. Oberhalb von `Number.MAX_SAFE_INTEGER` kann dieser Typ nicht mehr jede ganze Zahl von ihrer Nachbarin unterscheiden. Ein späterer Aufruf von `BigInt(normal[1].id)` würde die schon gerundete Zahl übernehmen. Auch [eine präzisere Addition mit Math.sumPrecise()](https://oliverjessner.at/blog/2026-12-25-math-sumprecise-in-javascript-zahlen-genauer-addieren/) kann eine beim Import verlorene Ziffer nicht zurückholen.

## Den ursprünglichen Zahlentext mit context.source lesen

[JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) akzeptiert als zweites Argument eine Funktion, den sogenannten Reviver. Sie kann einzelne Werte beim Einlesen ersetzen. Seit [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) kannst du bei primitiven Werten über das dritte Argument auf den passenden Ausschnitt des JSON-Texts zugreifen.

```javascript
function liesId(key, value, context) {
    if (key !== "id" || typeof value !== "number") return value;

    if (!/^[0-9]+$/.test(context.source)) {
        throw new TypeError("Die ID muss aus Ziffern bestehen");
    }
    return BigInt(context.source);
}

const artikel = JSON.parse(text, liesId);
const index = new Map(artikel.map(eintrag => [eintrag.id, eintrag]));

console.log(artikel[1].id); // 9007199254740993n
console.log(index.size);    // 2
```

`value` enthält an dieser Stelle bereits den gerundeten Wert. `context.source` enthält dagegen die ursprüngliche Schreibweise. Der Vergleich mit dem regulären Ausdruck begrenzt die Umwandlung auf nichtnegative Ganzzahlen in Dezimalschreibweise. Ein gültiger JSON-Wert wie `1e3` ist in diesem Archiv als ID unerwünscht.

Gib bei allen anderen Feldern `value` zurück. Liefert der Reviver für eine Eigenschaft `undefined`, entfernt `JSON.parse()` sie aus dem Ergebnis.

## Wann ist ein String die bessere ID?

Wenn du mit einer Kennung nie rechnest, kannst du im Beispiel auch `return context.source` verwenden. Dann ist der Schlüssel ein String. Achte beim [Anlegen und Lesen von Map-Einträgen](https://oliverjessner.at/blog/2026-12-25-map-getorinsert-in-javascript-standardwerte-bei-bedarf-anlegen/) darauf, denselben Typ zu verwenden.

Kannst du die Schnittstelle selbst gestalten, ist eine ID als JSON-String oft noch einfacher. `"0017"` behält damit die führenden Nullen. Bei einem String enthält `context.source` auch die Anführungszeichen des JSON-Texts. Der normale Wert `value` ist dann bereits die gewünschte Kennung.

## Wie kommt die ID wieder in eine Datei?

Ein `BigInt` benötigt beim Schreiben eine bewusste Entscheidung über das Ausgabeformat. Erwartet die nächste Anwendung eine Zahl, kannst du [mit JSON.rawJSON() alle Ziffern ausgeben](https://oliverjessner.at/blog/2026-12-25-json-rawjson-in-javascript-bigint-als-json-zahl-ausgeben/). Auch die empfangende Anwendung muss diese Genauigkeit beim Lesen erhalten.
