---
layout: post
title: 'Math.f16round() in JavaScript – Auf 16 Bit runden'
meta_title: 'Math.f16round() – In JavaScript auf 16 Bit runden'
date: 2026-12-25 20:19:04 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Warum Math.f16round() aus 2049 die Zahl 2048 macht, wie du Rundungsfehler misst und worin der Unterschied zu Math.fround() und Math.round() liegt'
thumbnail: /assets/images/gen/blog/math-f16round-in-javascript-auf-16-bit-runden/header_thumbnail.webp
image: /assets/images/gen/blog/math-f16round-in-javascript-auf-16-bit-runden/header.webp
image_alt: 'Zahlen runden – Der rote Zeiger eines Messgeräts steht zwischen zwei Teilstrichen'
image_width: 1280
image_height: 720
faq:
    - question: 'Spart Math.f16round() allein Arbeitsspeicher?'
      answer: 'Der Rückgabewert ist weiterhin eine JavaScript-Zahl. Eine feste Speicherung mit zwei Byte pro Element bekommst du beispielsweise mit Float16Array.'
    - question: 'Wie groß ist die größte endliche positive Zahl im Format binary16?'
      answer: 'Der größte endliche Wert ist 65504. Zahlen knapp darüber können noch auf diesen Wert gerundet werden. Bei ausreichend großen Eingaben entsteht Infinity.'
    - question: 'Warum entspricht 0.1 nach der Rundung nicht mehr dem Ausgangswert?'
      answer: 'Ein Zehntel hat im Binärsystem eine unendliche Stellenfolge. Beim Runden auf die begrenzte Genauigkeit von binary16 ergibt sich 0.0999755859375.'
socialmedia:
    - 'Math.f16round(2049) ergibt 2048. Math.f16round(2051) ergibt 2052. Warum rundet JavaScript die eine Zahl ab und die andere auf?'
    - 'Wie viel Genauigkeit verträgt der Wechsel zu Float16? Mit Math.f16round() lässt sich die Abweichung vor dem Speichern messen.'
    - 'Eine Zahl, drei verschiedene Ergebnisse. Was Math.round(), Math.fround() und Math.f16round() mit 1.337 machen.'
news: false
pinned: false
ads: true
---

Was ergibt `Math.f16round(2049)`? Die Zahl hat keine Nachkommastellen und trotzdem kommt 2048 heraus. Der Grund liegt in den Abständen zwischen den Zahlen, die sich mit 16 Bit als Gleitkommawert speichern lassen.

## Was rundet Math.f16round()?

[Math.f16round()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/f16round) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) ermittelt den nächstgelegenen Wert im Gleitkommaformat binary16 und gibt ihn als gewöhnliche JavaScript-Zahl zurück. Damit kannst du vor dem Speichern in einem [Float16Array](https://oliverjessner.at/blog/2026-12-25-float16array-in-javascript-messwerte-mit-16-bit-speichern/) sehen, wie stark sich ein Wert verändert.

```javascript
for (const wert of [1.5, 0.1, 2048, 2049, 2050, 2051]) {
    console.log(wert, Math.f16round(wert));
}
// 1.5   1.5
// 0.1   0.0999755859375
// 2048  2048
// 2049  2048
// 2050  2050
// 2051  2052
```

Bis einschließlich 2048 lassen sich alle nichtnegativen ganzen Zahlen exakt darstellen. Ab 2048 liegen die darstellbaren Zahlen zunächst zwei Einheiten auseinander. Damit liegt 2049 genau in der Mitte zwischen 2048 und 2050.

Bei gleichem Abstand entscheidet das letzte gespeicherte Bit der Mantisse. Die Variante mit einer Null an dieser Stelle gewinnt. Diese Regel heißt „ties to even“. In Zweierschritten gerechnet hat 2048 den geraden Schrittindex 1024, 2050 den ungeraden Index 1025. Deshalb rundet die Methode 2049 ab und 2051 auf.

## Math.round(), Math.fround() und Math.f16round() im Vergleich

```javascript
const wert = 1.337;

console.log(Math.round(wert));    // 1
console.log(Math.fround(wert));   // 1.3370000123977661
console.log(Math.f16round(wert)); // 1.3369140625
```

`Math.round()` liefert eine ganze Zahl. `Math.fround()` bildet die Genauigkeit eines 32-Bit-Gleitkommawerts ab. Bei `Math.f16round()` sinkt die Genauigkeit auf 16 Bit. Für eine Preisangabe mit zwei Nachkommastellen ist [die Formatierung von Dezimalzahlen](https://oliverjessner.at/blog/2026-01-20-javascript-runden-aufrunden-und-nachkommastellen-im-griff/) das passendere Thema.

## Eine Fehlertoleranz für Messungen prüfen

Ein Sensor soll höchstens ein Hundertstel seiner Maßeinheit durch die Speicherung verlieren. Du kannst die absolute Abweichung berechnen und vor dem Umstieg die vorhandenen Messreihen prüfen.

```javascript
function passt(wert, toleranz) {
    const gerundet = Math.f16round(wert);
    return Number.isFinite(gerundet)
        && Math.abs(gerundet - wert) <= toleranz;
}

console.log(passt(0.1, 0.01));   // true
console.log(passt(2049, 0.01));  // false
console.log(passt(70000, 0.01)); // false
```

Die letzte Zahl wird im Zielformat zu `Infinity`. Die Prüfung auf einen endlichen Wert fängt diesen Überlauf ab. Ziehe für die Entscheidung auch die größten erwarteten Messwerte heran. Eine Reihe kleiner Testwerte kann die wachsenden Abstände im oberen Bereich leicht verdecken.
