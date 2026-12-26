---
layout: post
title: 'isWellFormed() in JavaScript – UTF-16-Strings prüfen'
meta_title: 'isWellFormed() – Ungültiges UTF-16 in JavaScript erkennen'
date: 2026-12-25 19:13:23 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie ein abgeschnittenes Emoji einen URIError auslöst und wie du mit isWellFormed() einzelne Surrogate in JavaScript-Strings erkennst'
thumbnail: /assets/images/gen/blog/iswellformed-in-javascript-utf-16-strings-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/iswellformed-in-javascript-utf-16-strings-pruefen/header.webp
image_alt: 'Unicode prüfen – eine Lupe vergrößert ein einzelnes rotes Puzzleteil neben zwei verbundenen Teilen'
image_width: 1280
image_height: 720
faq:
    - question: 'Was prüft String.prototype.isWellFormed() genau?'
      answer: 'Die Methode prüft, ob alle Surrogate im String gültige UTF-16-Paare bilden. Bereits eine einzelne verwaiste Hälfte reicht für den Rückgabewert false.'
    - question: 'Ist ein leeres Textfeld wohlgeformt?'
      answer: 'Ja. Ein leerer String enthält kein einzelnes Surrogat. Ob das Feld ausgefüllt sein muss, prüfst du getrennt.'
    - question: 'Warum liefert isWellFormed() bei einem sichtbaren Ersatzzeichen true?'
      answer: 'Das Ersatzzeichen U+FFFD ist selbst ein gültiger Codepunkt. Die Methode kann nicht feststellen, ob eine vorherige Verarbeitung damit bereits fehlerhafte Daten ersetzt hat.'
socialmedia:
    - 'Der Ortsname "Wien" lässt sich als URL-Parameter übertragen, "Wien🚆" ebenfalls. Erst die gekürzte Version wirft einen URIError. Der Grund liegt in der fünften UTF-16-Codeeinheit.'
    - 'Ein Zug-Emoji hat in JavaScript die Länge zwei. Wie du mit isWellFormed() erkennst, ob slice() ein Surrogatpaar getrennt hat.'
    - 'Ein Text kann für JavaScript wohlgeformt sein und trotzdem mitten in einem sichtbaren Zeichen enden. Der Unterschied wird schon an einem zerlegten ü deutlich.'
news: false
pinned: false
ads: true
---

Ein Suchfeld erlaubt fünf Zeichen. Nach dem Kürzen von "Wien🚆" wirft `encodeURIComponent()` plötzlich einen `URIError`. Mit `isWellFormed()` kannst du den Fehler bereits vor dem Erstellen der URL erkennen.

## Warum ausgerechnet die fünfte Stelle ein Problem ist

Die Eigenschaft `length` eines JavaScript-Strings zählt UTF-16-Codeeinheiten. Die vier Buchstaben in "Wien" belegen jeweils eine. Für das Zug-Emoji braucht UTF-16 zwei, die zusammen ein sogenanntes Surrogatpaar bilden.

```javascript
const suche = "Wien🚆";
const kurz = suche.slice(0, 5);

console.log(suche.length);            // 6
console.log(suche.isWellFormed());    // true
console.log(kurz.isWellFormed());     // false
console.log(kurz.charCodeAt(4).toString(16)); // "d83d"
```

`slice(0, 5)` behält nur die erste Hälfte des Paars, das hohe Surrogat `\uD83D`. Das niedrige Surrogat `\uDE86` fehlt. JavaScript kann diesen String speichern und weiterreichen. Erst [beim Kodieren für die URL](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent) scheitert die Verarbeitung.

## Einen URIError vor dem Kodieren abfangen

`String.prototype.isWellFormed()` liefert einen booleschen Wert. In einem Formular kannst du damit die Übertragung stoppen und den betroffenen Wert zur Korrektur markieren. Im Beispiel bleibt ein leeres Suchfeld ausdrücklich erlaubt.

```javascript
function suchparameter(text) {
    if (!text.isWellFormed()) {
        return { fehler: "Der Suchtext enthält ein unvollständiges Zeichen." };
    }
    return { parameter: "q=" + encodeURIComponent(text) };
}

console.log(suchparameter("Wien🚆").parameter);
// "q=Wien%F0%9F%9A%86"

console.log(suchparameter("Wien\uD83D").fehler);
// "Der Suchtext enthält ein unvollständiges Zeichen."
```

Die Methode [isWellFormed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/isWellFormed) gehört seit [ECMAScript 2024](https://oliverjessner.at/category/ecmascript/) zum Sprachstandard. Sie liefert bei einem Fehler nur `false`. Um die Position zu finden, musst du den Text genauer untersuchen.

## Texte kürzen, ohne ein Emoji zu teilen

Entsteht der Fehler im eigenen Code, lässt er sich beim Kürzen vermeiden. `Array.from(text)` zerlegt einen String in Unicode-Codepunkte und lässt ein gültiges Surrogatpaar zusammen. Das reicht für den Zug. Ein sichtbares Zeichen kann aber auch mehrere Codepunkte umfassen.

Ein Beispiel ist der Buchstabe "ü", wenn er aus einem "u" und einem nachfolgenden Trema zusammengesetzt ist. Ein Schnitt nach dem "u" ergibt einen wohlgeformten String, in dem die beiden Punkte fehlen.

```javascript
const wort = "u\u0308ber";
const erstes = wort.slice(0, 1);

console.log(erstes);                // "u"
console.log(erstes.isWellFormed()); // true
```

Für ein Limit in sichtbaren Zeichen kannst du mit [Intl.Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter) die Grenzen der Schriftzeichen bestimmen. Die Einstellung `"grapheme"` hält auch den Buchstaben und sein Trema zusammen.

```javascript
const zeichen = new Intl.Segmenter("de", { granularity: "grapheme" });

function kuerzen(text, limit) {
    return Array.from(zeichen.segment(text), teil => teil.segment)
        .slice(0, limit)
        .join("");
}

console.log(kuerzen("Wien🚆", 5));    // "Wien🚆"
console.log(kuerzen("u\u0308ber", 1)); // "ü"
```

Für das Suchfeld ist die einfachste Lösung häufig, nur die Vorschau zu kürzen und den vollständigen Suchbegriff zu übertragen. Kommt ein beschädigter Text schon aus einer fremden Datenquelle, kannst du [einzelne Surrogate mit toWellFormed() ersetzen](https://oliverjessner.at/blog/2026-12-25-towellformed-in-javascript-einzelne-surrogate-ersetzen/). Das ist eine bewusste Änderung am Inhalt.
