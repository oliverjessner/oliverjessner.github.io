---
layout: post
title: 'Uint8Array.toBase64() – Bytes und Text in JavaScript kodieren'
meta_title: 'Uint8Array.toBase64() – Base64 und Base64URL erzeugen'
date: 2026-12-25 22:56:02 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit TextEncoder und toBase64() auch Umlaute in Base64 umwandelst und für Base64URL das Alphabet und die Füllzeichen getrennt festlegst'
thumbnail: /assets/images/gen/blog/uint8array-tobase64-bytes-und-text-in-javascript-kodieren/header_thumbnail.webp
image: /assets/images/gen/blog/uint8array-tobase64-bytes-und-text-in-javascript-kodieren/header.webp
image_alt: 'Base64 schreiben – Ein Lochstreifen wird in einen roten Luftpostumschlag gepackt'
image_width: 1280
image_height: 720
faq:
    - question: 'Ist toBase64() eine statische Methode?'
      answer: 'Die Methode gehört zu den Instanzen von Uint8Array. Du rufst bytes.toBase64() auf. Zum Einlesen verwendest du die statische Methode Uint8Array.fromBase64().'
    - question: 'Wie groß wird ein Base64-String?'
      answer: 'Bei n Bytes und der üblichen Auffüllung mit Gleichheitszeichen beträgt die Länge 4 mal Math.ceil(n / 3). Bei großen Dateien entspricht das ungefähr einem Drittel mehr Zeichen als Eingabebytes.'
    - question: 'Warum verändert omitPadding das Ergebnis bei Öl nicht?'
      answer: 'Die UTF-8-Darstellung von Öl enthält genau drei Bytes. Sie füllen einen vollständigen Base64-Block. Es gibt keine Füllzeichen, die sich weglassen ließen.'
socialmedia:
    - 'btoa("Öl") wirft keinen Fehler und liefert trotzdem andere Bytes als ein UTF-8-Export. Wie TextEncoder und toBase64() zusammenarbeiten.'
    - 'Base64URL heißt nicht automatisch Base64 ohne Gleichheitszeichen. Zwei Optionen bestimmen das Ergebnis.'
    - 'Wer zwei einzeln kodierte Blöcke zusammenhängt, kann mitten im Base64-String Füllzeichen erhalten. Was an der Dreiergrenze passiert.'
news: false
pinned: false
ads: true
---

Du möchtest das Wort „Öl“ als Base64 in einer JSON-Datei speichern. Ein direkter Aufruf von `btoa("Öl")` liefert zwar einen String, aber nach dem Dekodieren als UTF-8 kommt auf der anderen Seite kein gültiges Wort an. Der entscheidende Schritt ist die Umwandlung in Bytes.

## Einen JavaScript-String als Base64 kodieren

Ein `TextEncoder` übersetzt den String zuerst in UTF-8. Die [Methode Uint8Array.prototype.toBase64()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toBase64) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) rufst du anschließend direkt auf dem Byte-Array auf.

```javascript
const encoder = new TextEncoder();
const bytes = encoder.encode("Öl");

console.log([...bytes]);       // [195, 150, 108]
console.log(bytes.toBase64()); // "w5Zs"
```

[btoa()](https://developer.mozilla.org/en-US/docs/Web/API/Window/btoa) interpretiert die einzelnen Zeichen der Eingabe als Bytewerte. Das Ö liefert dort ein einzelnes Byte mit dem Wert 214. In UTF-8 belegt es dagegen die beiden Bytes 195 und 150. Die beiden Wege kodieren also unterschiedliche Daten.

Wenn bereits ein `Uint8Array` vorliegt, etwa aus einer Datei, kannst du den Schritt mit `TextEncoder` weglassen. Eine Umwandlung der Bytes in einen JavaScript-String ist dafür unnötig.

## Base64URL mit und ohne Padding erzeugen

Die Zeichen `+` und `/` haben in URLs besondere Aufgaben. Für Schnittstellen, die Base64URL erwarten, kannst du das Alphabet beim Aufruf wechseln. Ob am Ende Gleichheitszeichen stehen, legst du gesondert fest.

```javascript
const daten = new Uint8Array([251, 255]);

console.log(daten.toBase64()); // "+/8="
console.log(daten.toBase64({ alphabet: "base64url" })); // "-_8="
console.log(daten.toBase64({
    alphabet: "base64url",
    omitPadding: true
})); // "-_8"
```

Drei Bytes ergeben vier Base64-Zeichen. Die zwei Bytes aus dem Beispiel brauchen nur drei Zeichen für die Nutzdaten. Das `=` füllt den Block auf vier Stellen auf. Der Wechsel des Alphabets behält diese Auffüllung zunächst bei.

## Warum einzeln kodierte Teile ein anderes Ergebnis liefern

Wenn eine Datei in Blöcken ankommt, liegt es nahe, jeden Block zu kodieren und die Strings zusammenzuhängen. Das funktioniert an beliebigen Bytegrenzen nicht zuverlässig.

```javascript
const anfang = bytes.subarray(0, 1);
const ende = bytes.subarray(1);

console.log(anfang.toBase64() + ende.toBase64()); // "ww==lmw="
console.log(bytes.toBase64());                    // "w5Zs"
```

Hier wird der erste Block bereits nach einem Byte abgeschlossen. Selbst das Entfernen der Füllzeichen würde die falsch gesetzte Blockgrenze nicht korrigieren. Für kleine Datenmengen kannst du die Bytes zuerst zusammenführen. Beim fortlaufenden Kodieren verarbeitest du nur vollständige Dreiergruppen und übernimmst die übrigen ein oder zwei Bytes in den nächsten Block.

Ob ein Export die gewünschten Daten enthält, siehst du beim [Dekodieren mit Uint8Array.fromBase64()](https://oliverjessner.at/blog/2026-12-25-uint8array-frombase64-base64-in-javascript-dekodieren/). Für die direkte Kontrolle einzelner Bytes kannst du auch [mit toHex() zwei Hex-Zeichen pro Byte ausgeben](https://oliverjessner.at/blog/2026-12-25-uint8array-tohex-bytes-in-javascript-als-hex-string-ausgeben/).
