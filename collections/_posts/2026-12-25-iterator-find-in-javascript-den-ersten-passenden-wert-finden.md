---
layout: post
title: 'Iterator.find() in JavaScript – Den ersten passenden Wert finden'
meta_title: 'Iterator.find() – Ersten Treffer in JavaScript finden'
date: 2026-12-25 20:19:44 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit Iterator.find() den ersten Fehler im Protokoll findest, was danach mit dem Generator passiert und wie du fehlende Treffer erkennst'
thumbnail: /assets/images/gen/blog/iterator-find-in-javascript-den-ersten-passenden-wert-finden/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-find-in-javascript-den-ersten-passenden-wert-finden/header.webp
image_alt: 'Erster Treffer – Eine Lupe hebt einen roten Knopf hervor'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann find() den Wert 0 zurückgeben?'
      answer: 'Ja. Prüfe bei Zahlen ausdrücklich auf undefined, da eine Abfrage mit if (treffer) die Null übergehen würde.'
    - question: 'Worin unterscheidet sich find() von filter()?'
      answer: 'find() startet die Suche sofort und liefert einen einzelnen Wert. filter() gibt einen neuen Iterator zurück, der beim Lesen alle passenden Werte liefern kann.'
    - question: 'Wird jeder Iterator nach einem Treffer unbrauchbar?'
      answer: 'Der Helfer versucht, ihn über return() zu schließen. Ein gewöhnlicher Array-Iterator hat keine solche Methode und kann nach dem Treffer noch weitere Werte liefern.'
socialmedia:
    - 'Warum erreicht der Generator nach find() die nächste Protokollzeile nicht mehr? Ein finally-Block macht das Schließen sichtbar.'
    - 'Der gesuchte Wert ist undefined. Wie erkennst du dann, ob find() ihn gefunden hat?'
    - 'Den ersten Fehler im Protokoll lesen oder alle sammeln? Wann sich find(), some() und filter() unterscheiden.'
news: false
pinned: false
ads: true
---

Ein Import schreibt nach jedem Schritt eine Meldung. Du willst die erste Zeile mit einem Fehler sehen, um genau dort mit der Fehlersuche zu beginnen. Mit `Iterator.prototype.find()` endet die Suche beim ersten Treffer. Bei einem Generator hat das Folgen für die nächste Abfrage.

## Die erste Fehlermeldung im Protokoll finden

Der Generator liefert die Meldungen nacheinander. Sein `finally`-Block zeigt, wann die Verarbeitung der Quelle endet.

```javascript
function* protokoll() {
    try {
        yield { zeile: 1, typ: "info", text: "Import gestartet" };
        yield { zeile: 2, typ: "fehler", text: "Datum fehlt" };
        yield { zeile: 3, typ: "fehler", text: "Preis fehlt" };
    } finally {
        console.log("Protokoll geschlossen");
    }
}

const quelle = protokoll();
const fehler = quelle.find(eintrag => eintrag.typ === "fehler");
// Protokoll geschlossen

console.log(fehler.text);        // "Datum fehlt"
console.log(quelle.next().done); // true
```

[find()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/find) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) gibt das gefundene Element zurück. Bei einem vorzeitigen Treffer ruft der Helfer die `return()`-Methode der Quelle auf, sofern sie vorhanden ist. Beim Generator führt das noch vor der Ausgabe des Fehlertexts durch den `finally`-Block.

Wenn du alle Fehler brauchst, kannst du einen neuen Durchlauf mit `protokoll().filter(e => e.typ === "fehler").toArray()` starten. Eine nur einmal lesbare Quelle solltest du gleich [mit filter() auswerten](https://oliverjessner.at/blog/2026-12-25-iterator-filter-in-javascript-messwerte-gezielt-filtern/).

## Was bedeutet undefined als Ergebnis?

Bleibt ein Treffer aus, gibt `find()` den Wert `undefined` zurück. Im Protokoll sind alle Einträge Objekte. Du kannst gefahrlos mit `fehler?.text ?? "Kein Fehler"` eine Meldung für beide Fälle bilden.

In einer Liste mit fehlenden Werten kann `undefined` allerdings genau das gesuchte Element sein. Dann hilft es, die Position gleich mitzuliefern.

```javascript
const daten = ["Wien", undefined, "Linz"];
const luecke = daten.values()
    .map((wert, index) => ({ wert, index }))
    .find(eintrag => eintrag.wert === undefined);

console.log(luecke?.index); // 1
```

Jetzt ist ein Treffer immer ein Objekt, selbst wenn dessen `wert` fehlt. Für eine Suche im Meldungstext genügt oft `eintrag.text.includes(suchwort)`. Wenn du das Suchwort in einen regulären Ausdruck einbaust, kannst du [Sonderzeichen mit RegExp.escape() maskieren](https://oliverjessner.at/blog/2026-12-25-regexp-escape-in-javascript-sonderzeichen-woertlich-suchen/).

Für eine einfache Warnlampe ohne Zeilennummer reicht [some() zur Prüfung auf mindestens einen Treffer](https://oliverjessner.at/blog/2026-12-25-iterator-some-in-javascript-genuegt-ein-treffer/).
