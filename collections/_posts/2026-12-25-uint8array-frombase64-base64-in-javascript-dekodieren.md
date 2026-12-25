---
layout: post
title: 'Uint8Array.fromBase64() – Base64 in JavaScript dekodieren'
meta_title: 'Uint8Array.fromBase64() – Base64 in JavaScript lesen'
date: 2026-12-25 22:56:08 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Uint8Array.fromBase64() Bytes und UTF-8-Text aus Base64 liest, das Base64URL-Alphabet auswählst und unvollständige Eingaben behandelst'
thumbnail: /assets/images/gen/blog/uint8array-frombase64-base64-in-javascript-dekodieren/header_thumbnail.webp
image: /assets/images/gen/blog/uint8array-frombase64-base64-in-javascript-dekodieren/header.webp
image_alt: 'Base64 lesen – Aus einem gelben Umschlag entsteht ein Segelboot aus kleinen Farbquadraten'
image_width: 1280
image_height: 720
faq:
    - question: 'Was ist der Unterschied zwischen atob() und Uint8Array.fromBase64()?'
      answer: 'atob() liefert einen binären String mit einem Zeichen pro Byte. Uint8Array.fromBase64() gibt die Bytes direkt als typisiertes Array zurück.'
    - question: 'Kann ich eine vollständige Data-URL übergeben?'
      answer: 'Übergib bei einer Base64-Data-URL nur den Teil nach dem ersten Komma. Der Vorspann mit Medientyp und base64-Markierung gehört nicht zu den kodierten Nutzdaten.'
    - question: 'Was bedeuten read und written bei setFromBase64()?'
      answer: 'read zählt die verarbeiteten Zeichen im Eingabestring. written zählt die geschriebenen Bytes im Ziel. Verwende read für den nächsten Ausschnitt der Eingabe.'
socialmedia:
    - 'Aus w5Zs werden drei Bytes und am Ende zwei Buchstaben. Warum Base64 und UTF-8 beim Dekodieren zwei getrennte Schritte brauchen.'
    - 'Base64URL ersetzt zwei Zeichen. Die Frage, ob am Ende ein Gleichheitszeichen stehen muss, klärt eine andere Einstellung.'
    - 'Ein Base64-Block kommt in zwei Teilen an. Wie du mit setFromBase64() genau den unverarbeiteten Rest für die nächste Lieferung aufhebst.'
news: false
pinned: false
ads: true
---

Ein Export enthält den Wert `"w5Zs"`. Du weißt aus der Feldbeschreibung, dass darin ein kurzes Wort in UTF-8 steckt. Mit `Uint8Array.fromBase64()` bekommst du zuerst drei Bytes. Für die Ausgabe als lesbaren Text fehlt dann noch ein Schritt.

## Base64 in UTF-8-Text umwandeln

[Uint8Array.fromBase64()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromBase64) ist eine statische Methode aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/). Sie nimmt einen Base64-String entgegen und erzeugt daraus ein neues `Uint8Array`.

```javascript
const bytes = Uint8Array.fromBase64("w5Zs");
console.log([...bytes]); // [195, 150, 108]

const decoder = new TextDecoder("utf-8", { fatal: true });
console.log(decoder.decode(bytes)); // Öl
```

Die ersten beiden Bytes bilden gemeinsam das Ö. Das dritte Byte steht für das kleine l. Mit [der Einstellung `fatal: true`](https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder/fatal) wirft der Decoder bei einer ungültigen UTF-8-Folge einen Fehler. Das ist bei einem Import hilfreich, wenn fehlerhafte Felder auffallen sollen.

Ein korrektes Base64-Format sagt noch nichts über den Inhalt aus. Enthält das Feld ein Bild, kannst du die Bytes direkt weiterverwenden. Für einen Blick auf die ersten Bytes eignet sich [die Ausgabe als Hex-String](https://oliverjessner.at/blog/2026-12-25-uint8array-tohex-bytes-in-javascript-als-hex-string-ausgeben/).

## Welches Alphabet verwendet die Quelle?

Das normale Base64-Alphabet kennt die beiden Zeichen `+` und `/`. Base64URL verwendet an deren Stelle `-` und `_`. Bei Buchstaben und Ziffern sehen beide Varianten gleich aus. Das Format der Schnittstelle sollte deshalb festlegen, welches Alphabet du verwendest.

```javascript
const standard = Uint8Array.fromBase64("+/8=");
const url = Uint8Array.fromBase64("-_8", { alphabet: "base64url" });

console.log([...standard]); // [251, 255]
console.log([...url]);      // [251, 255]
```

Die fehlende Auffüllung mit `=` akzeptiert die Methode hier, weil sie den letzten Block standardmäßig mit der Einstellung `"loose"` verarbeitet. Wenn die Quelle vollständige Blöcke verlangt, kannst du strenger prüfen.

## Fehlende Füllzeichen erkennen

```javascript
try {
    Uint8Array.fromBase64("w5Y", { lastChunkHandling: "strict" });
} catch (fehler) {
    console.log(fehler.name); // SyntaxError
}

console.log([...Uint8Array.fromBase64("w5Y=")]); // [195, 150]
```

Im strengen Modus muss der letzte Block vollständig sein. Außerdem müssen ungenutzte Bits am Ende null sein. ASCII-Leerraum wird auch in diesem Modus ignoriert.

## Einen bestehenden Puffer füllen

Bei einem Datenstrom kann ein Block über zwei Lieferungen verteilt sein. Mit [setFromBase64()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/setFromBase64) kannst du die vollständigen Blöcke in einen vorhandenen Puffer schreiben und den Rest für die nächste Lieferung aufheben.

```javascript
const stueck = "V2llbg";
const ziel = new Uint8Array(8);
const { read, written } = ziel.setFromBase64(stueck, {
    lastChunkHandling: "stop-before-partial"
});

console.log(read, written);                       // 4 3
console.log([...ziel.subarray(0, written)]);       // [87, 105, 101]
console.log(stueck.slice(read));                   // "bg"
```

Die ersten vier Zeichen ergeben drei Bytes. Kommt danach `"=="` an, wird aus dem Rest `"bg=="` und damit das letzte Byte von „Wien“. Für den umgekehrten Weg kannst du [mit toBase64() die Bytes kodieren](https://oliverjessner.at/blog/2026-12-25-uint8array-tobase64-bytes-und-text-in-javascript-kodieren/).
