---
layout: post
title: 'Math.sumPrecise() in JavaScript – Zahlen genauer addieren'
meta_title: 'Math.sumPrecise() – Zahlen in JavaScript genauer addieren'
date: 2026-12-25 22:56:50 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wann Math.sumPrecise() genauer rechnet als eine Schleife, warum 0.1 plus 0.2 ungenau bleibt und wie du Rundungsfehler in Messreihen erkennst'
thumbnail: /assets/images/gen/blog/math-sumprecise-in-javascript-zahlen-genauer-addieren/header_thumbnail.webp
image: /assets/images/gen/blog/math-sumprecise-in-javascript-zahlen-genauer-addieren/header.webp
image_alt: 'Genauer addieren – Eine Balkenwaage mit Gewichten in verschiedenen Größen'
image_width: 1280
image_height: 720
faq:
    - question: 'Was liefert Math.sumPrecise() für ein leeres Array?'
      answer: 'Das Ergebnis ist die negative Null. Mit Object.is(Math.sumPrecise([]), -0) kannst du sie von der positiven Null unterscheiden.'
    - question: 'Kann ich Zahlen als Strings oder BigInt übergeben?'
      answer: 'Jeder Eintrag muss vom Typ number sein. Ein String wie "12" oder ein BigInt wie 12n löst einen TypeError aus. Ganze BigInt-Werte kannst du direkt mit dem Plusoperator addieren.'
    - question: 'Werden ungültige Messwerte automatisch übersprungen?'
      answer: 'NaN ist vom Typ number und führt zu NaN als Ergebnis. Sollen nur endliche Messungen zählen, musst du sie vor der Addition nach deinen Regeln filtern.'
socialmedia:
    - 'Drei Werte, zwei Reihenfolgen, einmal null und einmal eins. An welcher Stelle die Eins verschwindet und was Math.sumPrecise() daran ändert.'
    - 'Auch Math.sumPrecise([0.1, 0.2]) ergibt 0.30000000000000004. Der Grund liegt schon in den Eingabewerten.'
    - 'Zwei Messreihen direkt addieren, ohne sie vorher in ein gemeinsames Array zu kopieren. Iterator.concat() und Math.sumPrecise() im Zusammenspiel.'
news: false
pinned: false
ads: true
---

Du addierst drei Zahlen. Das Ergebnis ist null. Du änderst die Reihenfolge und bekommst plötzlich eins. Mit `Math.sumPrecise()` liefert JavaScript für beide Reihenfolgen dasselbe Ergebnis. Bei der berühmten Rechnung `0.1 + 0.2` bleibt die Überraschung allerdings bestehen.

## Wie eine ganze Eins aus der Summe verschwindet

In einem Messprotokoll stehen ein großer Ausschlag, eine kleine Korrektur und ein ebenso großer Ausschlag in die Gegenrichtung. Um den Rundungsfehler sichtbar zu machen, wählen wir als großen Wert die Zweierpotenz `2 ** 53`.

```javascript
const gross = 2 ** 53;
const a = [gross, 1, -gross];
const b = [gross, -gross, 1];

const addieren = werte => werte.reduce((summe, n) => summe + n, 0);

console.log(addieren(a)); // 0
console.log(addieren(b)); // 1

console.log(Math.sumPrecise(a)); // 1
console.log(Math.sumPrecise(b)); // 1
```

Bei der ersten Variante rechnet JavaScript zunächst `gross + 1`. Die nächste größere darstellbare Zahl liegt an dieser Stelle bereits zwei Einheiten entfernt. Das Zwischenergebnis rundet auf `gross` zurück. Wenn du anschließend `gross` abziehst, bleibt null übrig.

Im zweiten Array heben sich die großen Werte sofort auf. Danach lässt sich die Eins problemlos addieren. [Math.sumPrecise()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) behandelt die übergebenen Zahlen so, als würde die Rechnung mit voller Genauigkeit erfolgen und erst die fertige Summe auf einen `Number`-Wert gerundet.

## Warum bleibt 0.1 plus 0.2 ungenau?

```javascript
const gesamt = Math.sumPrecise([0.1, 0.2]);

console.log(gesamt);         // 0.30000000000000004
console.log(gesamt === 0.3); // false
```

Die beiden Eingaben sind schon vor dem Aufruf Näherungen. Weder ein Zehntel noch zwei Zehntel lassen sich mit endlich vielen Binärstellen exakt darstellen. Die Methode addiert die tatsächlich gespeicherten Werte. Die [Rechenregel für Math.sumPrecise()](https://262.ecma-international.org/17.0/#sec-math.sumprecise) setzt erst bei diesen Werten an. Welchen Dezimalbruch du beim Schreiben des Codes im Sinn hattest, kann sie daraus nicht ableiten.

Das spielt auch bei importierten Zahlen eine Rolle. Hat ein Parser eine lange Ganzzahl bereits gerundet, lässt sie sich durch genaueres Addieren nicht wiederherstellen. Dafür musst du [schon beim Einlesen den ursprünglichen Zahlentext erhalten](https://oliverjessner.at/blog/2026-12-25-json-parse-mit-context-source-grosse-ids-in-javascript-exakt-lesen/).

## Messwerte aus mehreren Reihen addieren

Als Argument genügt eine iterierbare Quelle mit Zahlen. Mit [Iterator.concat()](https://oliverjessner.at/blog/2026-12-25-iterator-concat-in-javascript-mehrere-datenquellen-verbinden/) kannst du zwei Messreihen nacheinander an die Methode weitergeben.

```javascript
const morgens = [1.25, -0.5];
const abends = new Float64Array([2.5, 0.25]);

const messreihe = Iterator.concat(morgens, abends);
console.log(Math.sumPrecise(messreihe)); // 3.5
```

Der Aufruf verbraucht den Iterator vollständig. Willst du gleichzeitig die Anzahl der gültigen Werte und weitere Kennzahlen erfassen, ist [ein eigener Durchlauf mit reduce()](https://oliverjessner.at/blog/2026-12-25-iterator-reduce-in-javascript-werte-in-einem-durchlauf-auswerten/) flexibler. Eine gewöhnliche Addition im Callback kann dabei wieder Zwischenwerte runden.
