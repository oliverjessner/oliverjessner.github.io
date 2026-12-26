---
layout: post
title: 'Iterator.some() in JavaScript – Genügt ein Treffer?'
meta_title: 'Iterator.some() – Auf einen Treffer in JavaScript prüfen'
date: 2026-12-25 20:19:39 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Iterator.some() eine Warnung auslöst, sobald ein Grenzwert überschritten ist, und warum eine asynchrone Prüfung das Ergebnis verfälscht'
thumbnail: /assets/images/gen/blog/iterator-some-in-javascript-genuegt-ein-treffer/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-some-in-javascript-genuegt-ein-treffer/header.webp
image_alt: 'Einer genügt – Eine einzelne Glühbirne leuchtet zwischen dunklen Lampen'
image_width: 1280
image_height: 720
faq:
    - question: 'Was liefert some() bei einer leeren Folge?'
      answer: 'Das Ergebnis ist false. Wenn eine fehlende Messreihe selbst einen Alarm auslösen soll, prüfe die Verfügbarkeit der Daten separat.'
    - question: 'Welche Prüfung schließt den Grenzwert mit ein?'
      answer: 'Für eine Warnung ab acht Grad schreibst du wert => wert >= 8. Der Operator > lässt den Grenzwert selbst noch zu.'
    - question: 'Funktioniert some() mit einer unendlichen Folge?'
      answer: 'Der Aufruf endet beim ersten Treffer. Wenn kein passender Wert auftaucht, läuft die synchrone Suche weiter. Mit take() kannst du die Anzahl der geprüften Werte begrenzen.'
socialmedia:
    - 'Die Warnung springt bei neun Grad an. Warum sieht der JavaScript-Iterator die zwölf Grad danach gar nicht mehr?'
    - 'Alle Temperaturen sind im grünen Bereich und some() liefert trotzdem true. Ein async-Callback genügt dafür.'
    - 'Ein await vor some() behebt das Problem mit asynchronen Prüfungen nicht. Wo das await tatsächlich hingehört.'
news: false
pinned: false
ads: true
---

Die Temperatur in einem Kühlraum darf höchstens acht Grad betragen. Für die Warnleuchte reicht eine einzige Überschreitung. `Iterator.prototype.some()` kann die Prüfung genau in diesem Moment beenden.

## Ab welchem Messwert springt die Warnung an?

Im Beispiel gibt ein Generator vier gespeicherte Messungen aus. Der Logeintrag vor `yield` zeigt, welche davon JavaScript tatsächlich abruft.

```javascript
function* temperaturen() {
    for (const wert of [6, 8, 9, 12]) {
        console.log("Prüfe", wert);
        yield wert;
    }
}

const warnung = temperaturen().some(wert => wert > 8);
// Prüfe 6
// Prüfe 8
// Prüfe 9

console.log(warnung); // true
```

Die acht Grad sind noch erlaubt. Mit der Neun steht die Antwort fest. Die [Methode some()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/some) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) beendet den Generator und gibt `true` zurück. Die zwölf Grad spielen keine Rolle mehr.

Für die Frage nach der höchsten Temperatur wäre das zu früh. Du kannst aus `warnung` weder die erste Überschreitung noch das Maximum ablesen. Den ersten zu hohen Wert erhältst du mit [find()](https://oliverjessner.at/blog/2026-12-25-iterator-find-in-javascript-den-ersten-passenden-wert-finden/), das Maximum mit einem vollständigen Durchlauf über [reduce()](https://oliverjessner.at/blog/2026-12-25-iterator-reduce-in-javascript-werte-in-einem-durchlauf-auswerten/).

## Warum some() mit async zu früh anschlägt

Angenommen, eine asynchrone Funktion übernimmt den Vergleich mit dem Grenzwert. Alle Temperaturen sind in Ordnung. Dieses Beispiel löst trotzdem eine Warnung aus.

```javascript
const normal = [4, 5, 6];
const zuWarm = async wert => wert > 8;

console.log(normal.values().some(zuWarm)); // true
```

Schon der erste Aufruf von `zuWarm(4)` liefert ein Promise. Dieses Objekt gilt in der Bedingung als wahr, auch wenn es später den Wert `false` liefert. Ein `await` vor dem gesamten `some()`-Aufruf würde nur auf das schon feststehende `true` angewendet.

## Den asynchronen Test abwarten

```javascript
async function pruefe(werte, test) {
    for (const wert of werte) {
        if (await test(wert)) return true;
    }
    return false;
}

pruefe(normal, zuWarm).then(console.log); // false
```

Die Schleife wartet jede Antwort ab und kann beim ersten Treffer abbrechen. Wenn nur der Grenzwert asynchron geladen wird und für alle Messungen gleich bleibt, kannst du ihn auch einmal vorab laden. Danach reicht wieder die synchrone Prüfung mit `some()`.
