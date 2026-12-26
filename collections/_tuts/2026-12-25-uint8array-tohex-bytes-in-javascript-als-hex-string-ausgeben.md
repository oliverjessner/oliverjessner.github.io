---
layout: post
title: 'Uint8Array.toHex() – Bytes in JavaScript als Hex-String ausgeben'
meta_title: 'Uint8Array.toHex() – Bytes als Hex-String ausgeben'
date: 2026-12-25 22:55:50 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Mit toHex() gibst du Bytes in JavaScript als Hex-String aus. So bleiben führende Nullen erhalten und du kannst gezielt Teile eines Datenpakets lesen'
thumbnail: /assets/images/gen/blog/uint8array-tohex-bytes-in-javascript-als-hex-string-ausgeben/header_thumbnail.webp
image: /assets/images/gen/blog/uint8array-tohex-bytes-in-javascript-als-hex-string-ausgeben/header.webp
image_alt: 'Bytes anzeigen – Eine runde Lupe zeigt die einzelnen Felder eines Filmstreifens'
image_width: 1280
image_height: 720
faq:
    - question: 'Liefert toHex() bei einem leeren Uint8Array einen Fehler?'
      answer: 'Die Methode liefert einen leeren String. Seine Länge ist wie bei jeder Eingabe doppelt so groß wie die Anzahl der Bytes.'
    - question: 'Kann ich toHex() direkt auf einem ArrayBuffer aufrufen?'
      answer: 'Erzeuge zuerst eine Uint8Array-Ansicht mit new Uint8Array(buffer). Auf dieser Ansicht kannst du toHex() aufrufen.'
    - question: 'Wie wichtig sind byteOffset und byteLength bei einer bestehenden Ansicht?'
      answer: 'Wenn du nur deren Bereich lesen willst, verwende new Uint8Array(ansicht.buffer, ansicht.byteOffset, ansicht.byteLength). Ohne die Grenzen könntest du zusätzliche Bytes aus dem gemeinsamen Puffer anzeigen.'
socialmedia:
    - 'Vier Bytes hinein, drei Bytes zurück. Wie ein fehlendes Nullzeichen pro Byte aus einem gültigen Datenpaket einen anderen, ebenfalls gültigen Hex-String macht.'
    - 'Ein subarray() sieht spätere Änderungen am Puffer. Der fertige Hex-String bleibt gleich. Was das für ein Messprotokoll bedeutet.'
    - '00 0A 7F C4 wie im Datenblatt. So bringst du die Ausgabe von Uint8Array.toHex() in eine lesbare Form.'
news: false
pinned: false
ads: true
---

Ein Messgerät sendet die vier Bytes `0`, `10`, `127` und `196`. Im Datenblatt stehen sie als `00 0A 7F C4`. Wenn du jede Zahl einzeln mit `toString(16)` umwandelst, fehlen in der Ausgabe zwei Nullen. Damit verschieben sich beim Lesen die Grenzen zwischen den Bytes.

## Zwei Hex-Zeichen für jedes Byte

Mit [Uint8Array.prototype.toHex()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toHex) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) erhältst du für jedes Byte genau zwei Zeichen. Die Buchstaben a bis f erscheinen in Kleinbuchstaben. Der Rückgabewert enthält weder ein Präfix noch Trennzeichen.

```javascript
const paket = new Uint8Array([0, 10, 127, 196]);

const einzeln = Array.from(paket, byte => byte.toString(16)).join("");
console.log(einzeln);      // "0a7fc4"
console.log(paket.toHex()); // "000a7fc4"
```

Der kürzere String ist besonders tückisch. Er hat eine gerade Länge und lässt sich problemlos als drei Bytes lesen. Dass am Anfang zwei Bytes zu einem zusammengefallen sind, fällt erst beim Vergleich mit der erwarteten Paketgröße auf.

## Nur die Nutzdaten anzeigen

Das erste Byte enthält im Beispiel die Nummer des Ausgangs. Danach folgen drei Farbkanäle. Mit `subarray()` erzeugst du eine Ansicht auf diesen Ausschnitt.

```javascript
const farbe = paket.subarray(1, 4);
const vorher = farbe.toHex();

console.log("#" + vorher); // "#0a7fc4"

paket[1] = 255;
console.log(farbe.toHex()); // "ff7fc4"
console.log(vorher);        // "0a7fc4"
```

Die Ansicht teilt sich den Speicher mit `paket`. Ändert sich ein Byte, sieht der nächste Aufruf von `toHex()` den neuen Wert. Der fertige String bleibt dagegen so, wie er beim ersten Aufruf war. Für ein Protokoll kannst du ihn unmittelbar beim Empfang speichern.

Die Gegenrichtung zeigt der Beitrag über [Hex-Farben und Uint8Array.fromHex()](https://oliverjessner.at/blog/2026-12-25-uint8array-fromhex-hex-farben-in-javascript-als-rgb-lesen/). Dort siehst du auch, wie Kurzformen mit drei oder vier Zeichen behandelt werden.

## Wie bekomme ich die Schreibweise aus dem Datenblatt?

```javascript
function hexZeile(bytes) {
    const paare = bytes.toHex().match(/../g) ?? [];
    return paare.join(" ").toUpperCase();
}

console.log(hexZeile(new Uint8Array([0, 10, 127, 196])));
// "00 0A 7F C4"
console.log(hexZeile(new Uint8Array())); // ""
```

Der reguläre Ausdruck bildet Paare aus dem fertigen Hex-String. Beim leeren Puffer liefert `match()` den Wert `null`. Mit `?? []` bleibt auch dieser Fall eine leere Protokollzeile.

## Hex oder Base64 für die Übertragung?

Bei einer Inspektion ist Hex praktisch, weil jede Zweiergruppe genau einem Byte entspricht. Für längere Daten verdoppelt sich die Zeichenzahl gegenüber der Anzahl der Bytes. [Base64 benötigt für drei Bytes meist nur vier Zeichen](https://oliverjessner.at/blog/2026-12-25-uint8array-tobase64-bytes-und-text-in-javascript-kodieren/). Welches Format du versendest, hängt davon ab, was die Schnittstelle auf der Gegenseite erwartet.
