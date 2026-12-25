---
layout: post
title: 'Float16Array in JavaScript – Messwerte mit 16 Bit speichern'
meta_title: 'Float16Array – 16-Bit-Gleitkommazahlen in JavaScript'
date: 2026-12-25 20:19:09 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie viel Speicher spart ein Float16Array und wie genau bleiben die Werte? Mit DataView liest und schreibst du 16-Bit-Zahlen im richtigen Byteformat'
thumbnail: /assets/images/gen/blog/float16array-in-javascript-messwerte-mit-16-bit-speichern/header_thumbnail.webp
image: /assets/images/gen/blog/float16array-in-javascript-messwerte-mit-16-bit-speichern/header.webp
image_alt: 'Halbe Breite – Zwei Lochstreifen mit unterschiedlicher Breite'
image_width: 1280
image_height: 720
faq:
    - question: 'Welchen Typ hat ein ausgelesener Wert?'
      answer: 'Beim Zugriff auf ein Element erhältst du eine gewöhnliche JavaScript-Zahl vom Typ number. Die Rundung auf 16 Bit findet beim Speichern statt.'
    - question: 'Kann ich Float16Array direkt aus einem Float32Array erzeugen?'
      answer: 'Ja. new Float16Array(quelle) kopiert die Zahlen in eine neue Ansicht und rundet sie. Übergebe dafür die Ansicht selbst. Mit quelle.buffer würdest du die vorhandenen Bytes neu interpretieren.'
    - question: 'Kann ein Float16Array auch NaN enthalten?'
      answer: 'Ja. Das Gleitkommaformat kennt NaN und positive sowie negative Unendlichkeit. Prüfe eingelesene Messwerte bei Bedarf mit Number.isFinite().'
socialmedia:
    - 'Eine Million Messwerte, zwei Millionen Byte weniger. Welche Details beim Wechsel von Float32Array zu Float16Array verloren gehen können.'
    - 'In 16 Bit passt die Zahl 2049 als ganze Zahl exakt. Als Gleitkommazahl wird daraus 2048. Ein Vergleich zweier Typed Arrays.'
    - 'Eine Stationsnummer, zwei Bytes Temperatur. Wie DataView einen Float16-Wert ab dem zweiten Byte eines Datenpakets liest.'
news: false
pinned: false
ads: true
---

Eine Million Messwerte benötigen in einem `Float32Array` vier Millionen Byte für die Zahlen. In einem `Float16Array` sind es noch zwei Millionen. Ob sich das lohnt, entscheidet die kleinste Abweichung, die du in deinen Daten noch erkennen musst.

## Wie viel Speicher spart ein Float16Array?

[Float16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float16Array) gehört seit [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) zu den typisierten Arrays in JavaScript. Jeder Eintrag belegt zwei Byte. `byteLength` zeigt die Größe des Datenbereichs der jeweiligen Ansicht in Byte.

```javascript
const werte = [0.1, 1.5, 2049];
const klein = new Float16Array(werte);
const gross = new Float32Array(werte);

console.log(klein.byteLength, gross.byteLength); // 6 12
console.log([...klein]); // [0.0999755859375, 1.5, 2048]
console.log(klein.BYTES_PER_ELEMENT); // 2
```

Die Zahl `1.5` lässt sich exakt speichern. Bei `0.1` weicht das Ergebnis leicht ab. Bei `2049` geht bereits eine ganze Einheit verloren. Wenn du zwei Messungen mit den Werten 2048 und 2049 auseinanderhalten musst, wäre die kleinere Darstellung ungeeignet.

Die Halbierung bezieht sich auf die gespeicherten Zahlen im Vergleich zu `Float32Array`. Der Speicherbedarf des gesamten Programms hängt unter anderem davon ab, ob du das ursprüngliche Array weiterhin behältst.

## Wie unterscheiden sich Float16Array und Uint16Array?

Beide belegen zwei Byte pro Element. Ein `Uint16Array` speichert vorzeichenlose ganze Zahlen. Ein `Float16Array` kann auch negative Werte und Bruchteile abbilden. Bei großen Beträgen wachsen allerdings die Abstände zwischen den darstellbaren Zahlen.

```javascript
const temperatur = new Float16Array([-2.5, 12.75]);
const zaehler = new Uint16Array([12.75, 2049]);

console.log([...temperatur]); // [-2.5, 12.75]
console.log([...zaehler]);    // [12, 2049]
```

Für einen Zähler mit festem Wertebereich kann der Ganzzahltyp deshalb genauer sein. Mit [Math.f16round()](https://oliverjessner.at/blog/2026-12-25-math-f16round-in-javascript-auf-16-bit-runden/) kannst du den Fehler der Gleitkommadarstellung vorab für einzelne Werte berechnen.

## Ein Binärformat mit DataView lesen und schreiben

Ein Messgerät könnte zuerst ein Byte für die Stationsnummer senden und anschließend eine Temperatur als 16-Bit-Gleitkommazahl. Das Datenblatt legt für die Temperatur die Reihenfolge Little Endian fest. Die niederwertigen acht Bits kommen also zuerst.

```javascript
const paket = new ArrayBuffer(3);
const sicht = new DataView(paket);

sicht.setUint8(0, 7);
sicht.setFloat16(1, 1.5, true);

console.log([...new Uint8Array(paket)]); // [7, 0, 62]
console.log(sicht.getFloat16(1, true));  // 1.5
```

Bei [setFloat16()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/setFloat16) und [getFloat16()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView/getFloat16) zählt der erste Parameter **Bytes** ab dem Beginn der Ansicht. Beide Methoden verwenden ohne das letzte `true` die Reihenfolge Big Endian.

Die Temperatur beginnt hier am ungeraden Byte-Offset 1. Eine `Float16Array`-Ansicht müsste an einem Vielfachen von zwei beginnen und würde die Byte-Reihenfolge der Plattform verwenden. `DataView` löst beide Probleme in diesem Paket.
