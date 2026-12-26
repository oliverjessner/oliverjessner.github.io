---
layout: post
title: 'Atomics.waitAsync() – Auf einen JavaScript-Worker warten'
meta_title: 'Atomics.waitAsync() in JavaScript mit Node.js-Worker'
date: 2026-12-25 19:10:23 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie Atomics.waitAsync() auf ein Signal im SharedArrayBuffer wartet, was die Rückgabewerte bedeuten und wann ein Worker notify() aufrufen muss'
thumbnail: /assets/images/gen/blog/atomics-waitasync-auf-einen-javascript-worker-warten/header_thumbnail.webp
image: /assets/images/gen/blog/atomics-waitasync-auf-einen-javascript-worker-warten/header.webp
image_alt: 'Warten ohne Blockade – ein Zug passiert ein Bahnsignal bei freier Fahrt'
image_width: 1280
image_height: 720
faq:
    - question: 'Was ist der Unterschied zwischen Atomics.wait() und Atomics.waitAsync()?'
      answer: 'Atomics.wait() kann den aufrufenden Thread blockieren. Atomics.waitAsync() gibt sofort ein Objekt zurück. Muss der Aufrufer warten, steckt in value ein Promise.'
    - question: 'Welche Arrays unterstützt Atomics.waitAsync()?'
      answer: 'Erlaubt sind Int32Array und BigInt64Array mit einem SharedArrayBuffer als Speicher. Bei BigInt64Array muss der erwartete Wert ein BigInt sein, zum Beispiel 0n.'
    - question: 'Kann ich das Beispiel in der Browserkonsole ausführen?'
      answer: 'Der Worker im Beispiel verwendet Node.js. Für Web Worker ist im Browser zusätzlich ein sicherer, ursprungsübergreifend isolierter Kontext für gemeinsam genutzten Speicher erforderlich.'
socialmedia:
    - 'Der Worker ist fertig, der Hauptthread wartet trotzdem. Wer mit Atomics.store() nur den Wert ändert, weckt noch niemanden auf. Dafür gibt es Atomics.notify().'
    - 'Atomics.waitAsync() liefert manchmal einen String im Feld value und manchmal ein Promise. In beiden Fällen kannst du mit await auf denselben Ausdruck zugreifen.'
    - 'Was passiert, wenn der Worker schon fertig ist, bevor der Hauptthread wartet? Ein Node.js-Beispiel zeigt, warum "not-equal" ein gutes Ergebnis sein kann.'
news: false
pinned: false
ads: true
---

Ein Worker schreibt sein Ergebnis in einen gemeinsamen Speicher. Mit `Atomics.waitAsync()` kann der Hauptthread auf das Signal warten und währenddessen andere Aufgaben erledigen. Was passiert, wenn der Worker schneller ist?

## Was prüft Atomics.waitAsync()?

Die Methode aus [ECMAScript 2024](https://oliverjessner.at/category/ecmascript/) vergleicht den Wert an einer Speicherstelle mit einem erwarteten Wert. Weichen die Werte voneinander ab, entfällt die Wartezeit. Im folgenden Beispiel bedeutet `0`, dass die Berechnung noch läuft, und `1`, dass das Ergebnis bereitsteht.

```javascript
const status = new Int32Array(new SharedArrayBuffer(4));
Atomics.store(status, 0, 1);

const antwort = Atomics.waitAsync(status, 0, 0, 1000);

console.log(antwort.async); // false
console.log(antwort.value); // "not-equal"
```

Der erste Parameter ist ein `Int32Array` oder `BigInt64Array` auf einem `SharedArrayBuffer`. Es folgen der Index, der erwartete Wert und das optionale Zeitlimit in Millisekunden. Hier steht an Index `0` bereits eine `1`. Im Feld `value` steht deshalb sofort `"not-equal"`. Das Programm spart sich die Wartezeit und kann das Ergebnis lesen.

## Warum steht das Promise im Feld value?

Der [Rückgabewert von Atomics.waitAsync()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/waitAsync) ist immer ein Objekt. Die Eigenschaft `async` zeigt an, ob `value` bereits ein String ist oder ein Promise enthält.

| Situation | `async` | Ergebnis von `await antwort.value` |
| --- | --- | --- |
| Der gespeicherte Wert weicht ab | `false` | `"not-equal"` |
| Wert stimmt überein, Zeitlimit `0` ms | `false` | `"timed-out"` |
| Ein anderer Thread weckt den Wartenden | `true` | `"ok"` |
| Die Wartezeit läuft ab | `true` | `"timed-out"` |

`await antwort` würde das Objekt selbst liefern. Mit `await antwort.value` erhältst du in allen vier Fällen den Status als String. **"ok" bestätigt das Aufwecken.** Ob der Worker ein Ergebnis geschrieben hat, erkennst du am Inhalt des Speichers.

## Ein vollständiges Beispiel mit einem Node.js-Worker

Speichere den folgenden Code als `messung.mjs` und starte ihn mit `node messung.mjs` in einer Node.js-Version mit `Atomics.waitAsync()`. Die Datei enthält beide Seiten. [Node.js startet für den Worker dieselbe Datei](https://nodejs.org/api/worker_threads.html) und stellt ihm den gemeinsamen Speicher über `workerData` bereit.

```javascript
import { Worker, isMainThread, workerData } from "node:worker_threads";

if (isMainThread) {
    const speicher = new SharedArrayBuffer(2 * Int32Array.BYTES_PER_ELEMENT);
    const felder = new Int32Array(speicher);
    const worker = new Worker(new URL(import.meta.url), {
        workerData: speicher
    });

    try {
        const antwort = Atomics.waitAsync(felder, 0, 0, 5000);
        const grund = await antwort.value;

        if (Atomics.load(felder, 0) === 1) {
            console.log("Summe", Atomics.load(felder, 1)); // Summe 42
        } else {
            console.log("Kein Ergebnis", grund);
        }
    } finally {
        await worker.terminate();
    }
} else {
    const felder = new Int32Array(workerData);
    const summe = [8, 13, 21].reduce((a, b) => a + b, 0);

    Atomics.store(felder, 1, summe);
    Atomics.store(felder, 0, 1);
    Atomics.notify(felder, 0, 1);
}
```

Der Speicher besteht aus zwei Ganzzahlen. Der Worker schreibt die Summe zuerst an Index `1`. Erst danach setzt er das Statusfeld an Index `0` auf "fertig" und weckt mit [Atomics.notify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/notify) höchstens einen Wartenden an diesem Index.

## Was passiert, wenn die Benachrichtigung zu früh kommt?

Hat sich der Hauptthread bereits zum Warten angemeldet, erreicht ihn `notify()`. War der Worker schneller, ist die Benachrichtigung zwar vorbei, aber die `1` steht noch im Statusfeld. Genau deshalb funktioniert derselbe Code auch mit `"not-equal"`.

Ein häufiger Fehler ist, nur `store()` aufzurufen. Damit ändert der Worker zwar den Wert, weckt aber niemanden auf. Auch die umgekehrte Reihenfolge ist riskant. Ruft der Worker `notify()` vor dem Schreiben auf, kann der Hauptthread aufwachen und noch den alten Zustand lesen.

Für drei Zahlen wäre ein eigener Worker aufwendig. Das Beispiel zeigt die Abstimmung bei bereits gemeinsam genutzten Daten. Wenn ein Worker nur einmal eine Nachricht zurückschicken soll, ist `postMessage()` einfacher. Auf ein solches Ereignis kannst du [mit Promise.withResolvers() warten](https://oliverjessner.at/blog/2026-12-25-promise-withresolvers-in-javascript-auf-ereignisse-warten/).

Im Browser gelten für [SharedArrayBuffer zusätzliche Voraussetzungen](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer). Prüfe dort vorab `globalThis.isSecureContext` und `globalThis.crossOriginIsolated`.
