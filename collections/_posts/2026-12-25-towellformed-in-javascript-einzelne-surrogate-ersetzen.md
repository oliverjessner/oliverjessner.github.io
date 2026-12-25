---
layout: post
title: 'toWellFormed() in JavaScript – Einzelne Surrogate ersetzen'
meta_title: 'toWellFormed() – Unicode in JavaScript-Strings bereinigen'
date: 2026-12-25 19:12:23 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie toWellFormed() einzelne Surrogate durch U+FFFD ersetzt und warum du zusammengehörige Textteile vor dem Bereinigen zusammenfügen solltest'
thumbnail: /assets/images/gen/blog/towellformed-in-javascript-einzelne-surrogate-ersetzen/header_thumbnail.webp
image: /assets/images/gen/blog/towellformed-in-javascript-einzelne-surrogate-ersetzen/header.webp
image_alt: 'Surrogate ersetzen – ein gelber Stempel druckt das Unicode-Ersatzzeichen auf rotes Papier'
image_width: 1280
image_height: 720
faq:
    - question: 'Verändert toWellFormed() den ursprünglichen String?'
      answer: 'Strings in JavaScript sind unveränderlich. Du bekommst den bereinigten Wert als Rückgabe und kannst den Ausgangstext getrennt aufbewahren.'
    - question: 'Kann toWellFormed() ein beschädigtes Emoji wiederherstellen?'
      answer: 'Nein. Die Methode setzt für jede einzelne Surrogathälfte das Ersatzzeichen U+FFFD ein. Welche Hälfte fehlt, lässt sich aus dem verbliebenen Teil allein nicht ableiten.'
    - question: 'Muss ich vorher isWellFormed() aufrufen?'
      answer: 'Nur wenn du je nach Ergebnis unterschiedlich reagieren möchtest. Ein bereits wohlgeformter Text behält bei toWellFormed() seinen Inhalt.'
socialmedia:
    - 'Zwei Textteile ergeben zusammen ein Zug-Emoji. Wer toWellFormed() zu früh aufruft, bekommt stattdessen zwei Ersatzzeichen. Ein Beispiel für eine tückische Grenze beim Import.'
    - 'Zwei unterschiedliche Strings, derselbe bereinigte Wert. Warum toWellFormed() für die Anzeige praktisch ist und bei der Bildung von IDs Probleme machen kann.'
    - 'Was macht JavaScript mit einem einzelnen Surrogat im Text? Ein kurzes Beispiel mit toWellFormed(), U+FFFD und einem Link zu einer Suchseite.'
news: false
pinned: false
ads: true
---

Ein Import liefert eine Bildunterschrift mit einem halben Emoji. `toWellFormed()` ersetzt die übrig gebliebene Hälfte durch U+FFFD. Ein zu früher Aufruf kann aber auch ein intaktes Emoji zerstören.

## Was ersetzt toWellFormed() in einem JavaScript-String?

Bestimmte Zeichen belegen in UTF-16 zwei aufeinanderfolgende Einheiten, ein hohes und ein niedriges Surrogat. Bleibt beim Kürzen eine Hälfte übrig, kann `encodeURIComponent()` den Text nicht mehr für einen Link kodieren.

Für eine Vorschau darf an dieser Stelle ein Ersatzzeichen stehen. Die [String-Methode toWellFormed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toWellFormed) aus [ECMAScript 2024](https://oliverjessner.at/category/ecmascript/) ersetzt jedes einzelne Surrogat und lässt vollständige Paare intakt.

```javascript
const original = "Zug \uD83D";
const anzeige = original.toWellFormed();

console.log(anzeige === "Zug \uFFFD"); // true
console.log(encodeURIComponent(anzeige));
// "Zug%20%EF%BF%BD"

console.log(original.isWellFormed()); // false
console.log(anzeige.isWellFormed());  // true
```

Viele Schriftarten stellen das Ersatzzeichen als Raute mit einem Fragezeichen dar. Das kann im Browser genauso aussehen wie die beschädigte Eingabe. Ein Blick auf `anzeige.codePointAt(4).toString(16)` zeigt, was jetzt tatsächlich im Text steht. Das Ergebnis ist `"fffd"`.

## Warum der Aufruf vor dem Zusammenfügen Zeichen zerstören kann

Ein Export zerlegt eine lange Bildunterschrift in zwei JavaScript-Strings. Die Grenze verläuft genau zwischen den beiden Hälften des Zug-Emojis. Für sich betrachtet enthält jedes Stück ein einzelnes Surrogat. Zusammen ergeben sie ein gültiges Zeichen.

```javascript
const teile = ["Wien \uD83D", "\uDE86 Graz"];

const zuFrueh = teile.map(teil => teil.toWellFormed()).join("");
const zusammen = teile.join("").toWellFormed();

console.log(zuFrueh === "Wien \uFFFD\uFFFD Graz"); // true
console.log(zusammen); // "Wien 🚆 Graz"
```

Die Reihenfolge der beiden Schritte entscheidet, ob das Emoji erhalten bleibt. Füge deshalb die Teile **desselben Textfelds** zuerst zusammen. Zwei eigenständige Datensätze brauchen jeweils eine eigene Prüfung. Sonst könnten sich die letzte Einheit der einen Zeile und die erste der nächsten versehentlich zu einem Zeichen verbinden.

Kommen die Daten als UTF-8-Bytes an, setzt die Lösung früher an. Ein [TextDecoder im Streaming-Modus](https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder/decode) kann unvollständige Bytefolgen bis zum nächsten Paket aufbewahren. Bereits beim Dekodieren verlorene Informationen kann `toWellFormed()` nicht zurückholen.

## Wann ist es besser, die Eingabe abzulehnen?

Zwei beschädigte Kennungen können nach der Ersetzung identisch aussehen. Bei der Zuordnung zu einem Datensatz ist das ein Problem.

```javascript
const idA = "AB-\uD800";
const idB = "AB-\uD801";

console.log(idA === idB);                               // false
console.log(idA.toWellFormed() === idB.toWellFormed()); // true
```

Für eine Bildvorschau genügt es oft, den betroffenen Text lesbar auszugeben. Bei IDs oder Archivdaten solltest du [mit isWellFormed() auf einzelne Surrogate prüfen](https://oliverjessner.at/blog/2026-12-25-iswellformed-in-javascript-utf-16-strings-pruefen/) und fehlerhafte Einträge mit ihrer Zeilennummer zur Korrektur zurückstellen. So bleibt nachvollziehbar, welche Eingabe du erneut aus der Quelle holen musst.
