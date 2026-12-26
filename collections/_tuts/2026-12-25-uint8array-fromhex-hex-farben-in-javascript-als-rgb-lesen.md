---
layout: post
title: 'Uint8Array.fromHex() – Hex-Farben in JavaScript als RGB lesen'
meta_title: 'Uint8Array.fromHex() – Hex-Farben in RGB umwandeln'
date: 2026-12-25 22:55:56 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du in JavaScript Hex-Farben mit Uint8Array.fromHex() in RGB zerlegst, Kurzformen erweiterst und unzulässige Eingaben zuverlässig abfängst'
thumbnail: /assets/images/gen/blog/uint8array-fromhex-hex-farben-in-javascript-als-rgb-lesen/header_thumbnail.webp
image: /assets/images/gen/blog/uint8array-fromhex-hex-farben-in-javascript-als-rgb-lesen/header.webp
image_alt: 'Hexwerte lesen – Ein aufgeklappter Farbfächer zeigt rote, blaue und gelbe Farbmuster'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann ich einen Hex-String mit Leerzeichen an fromHex() übergeben?'
      answer: 'Leerzeichen sind im Hex-String nicht zulässig. Wenn dein Datenformat bestimmte Trennzeichen erlaubt, prüfe die Struktur vorab und entferne nur die vorgesehenen Trennzeichen.'
    - question: 'Welche Reihenfolge haben achtstellige Hex-Farben in CSS?'
      answer: 'Die Paare stehen für Rot, Grün, Blau und Alpha. Bei #0099cc80 ist 80 der hexadezimale Alphawert und entspricht dezimal 128.'
    - question: 'Was passiert, wenn der Zielpuffer für setFromHex() zu klein ist?'
      answer: 'Die Methode schreibt nur so viele vollständige Bytes, wie hineinpassen. Mit read kannst du feststellen, wo der verbleibende Teil des Eingabestrings beginnt.'
socialmedia:
    - 'Die CSS-Farbe #09c8 besteht aus vier Kanälen. Uint8Array.fromHex("09c8") liefert aber nur zwei Bytes. Ein kleiner Schritt fehlt.'
    - 'Von #0A7FC4 zu den RGB-Werten 10, 127 und 196. So liest JavaScript eine Hex-Farbe byteweise ein.'
    - 'Sechs Zeichen gelesen, drei Bytes geschrieben. Was read und written beim direkten Schreiben in einen Farbpuffer bedeuten.'
news: false
pinned: false
ads: true
---

Der Farbwähler liefert `#0A7FC4`. Für die Vorschau auf einem LED-Streifen brauchst du drei Werte zwischen 0 und 255. Mit `Uint8Array.fromHex()` kannst du die sechs Hex-Zeichen direkt in die drei Farbkanäle Rot, Grün und Blau aufteilen.

## Eine sechsstellige Hex-Farbe in RGB umwandeln

[Uint8Array.fromHex()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromHex) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) liest immer zwei Hex-Zeichen als ein Byte. Groß- und Kleinschreibung sind dabei gleichwertig. Das Rautezeichen gehört zur CSS-Schreibweise und muss vor dem Aufruf weg.

```javascript
const farbe = "#0A7FC4";
const rgb = Uint8Array.fromHex(farbe.slice(1));
const [rot, gruen, blau] = rgb;

console.log(rot, gruen, blau); // 10 127 196
console.log(rgb.length);       // 3
```

`0A` entspricht der Zahl 10, `7F` der Zahl 127 und `C4` der Zahl 196. Die führende Null hat hier eine Aufgabe. Sie sorgt dafür, dass der erste Farbkanal genau wie die anderen zwei Stellen belegt.

## Was passiert bei #09c und #09c8?

Für eine [Hex-Farbe in CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hex-color) darfst du auch Kurzformen verwenden. Dabei wird jede Ziffer verdoppelt. Aus `#09c` wird `#0099cc`. Eine vierte Ziffer gibt den Alphakanal für die Deckkraft an.

```javascript
function farbkanaele(css) {
    if (!/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(css)) {
        throw new TypeError("Ungültige Hex-Farbe");
    }

    const hex = css.slice(1);
    const lang = hex.length <= 4
        ? [...hex].map(ziffer => ziffer + ziffer).join("")
        : hex;
    const [r, g, b, a = 255] = Uint8Array.fromHex(lang);
    return { r, g, b, a };
}

console.log(farbkanaele("#09c"));      // { r: 0, g: 153, b: 204, a: 255 }
console.log(farbkanaele("#09c8"));     // { r: 0, g: 153, b: 204, a: 136 }
console.log(farbkanaele("#0099cc00")); // { r: 0, g: 153, b: 204, a: 0 }
```

Gerade bei vier Zeichen wäre ein direkter Aufruf irreführend. `Uint8Array.fromHex("09c8")` ist gültig und liefert zwei Bytes. Die vier Farbkanäle entstehen erst durch das Verdoppeln der Ziffern. Für eine Deckkraft zwischen null und eins teilst du `a` durch 255.

## Ungültige Eingaben und ein vorhandener Puffer

`fromHex()` wirft einen `SyntaxError` bei einer ungeraden Zeichenzahl oder Zeichen außerhalb des Hex-Alphabets. Dazu zählen Leerzeichen und das Präfix `0x`. Eine gerade Anzahl allein garantiert umgekehrt noch keine gültige Farbe. Deshalb prüft die Funktion weiter oben die erlaubten Längen ausdrücklich.

Falls dein Gerät schon einen Puffer für drei Farbkanäle besitzt, kannst du mit [setFromHex()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/setFromHex) direkt hineinschreiben.

```javascript
const ziel = new Uint8Array(3);
const ergebnis = ziel.setFromHex("0099cc");

console.log(ergebnis.read, ergebnis.written); // 6 3
console.log([...ziel]);                      // [0, 153, 204]
```

`read` zählt Zeichen, `written` zählt Bytes. Für die Ausgabe im Farbwähler kannst du [mit toHex() wieder einen String erzeugen](https://oliverjessner.at/blog/2026-12-25-uint8array-tohex-bytes-in-javascript-als-hex-string-ausgeben/) und die Raute voranstellen.
