---
layout: post
title: 'Iterator.every() in JavaScript – Alle Zeilen prüfen'
meta_title: 'Iterator.every() – Alle Werte in JavaScript prüfen'
date: 2026-12-25 20:19:34 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Mit Iterator.every() prüfst du Zeilen bis zum ersten Fehler. Warum eine leere Datei die Prüfung besteht und wie du einen leeren Import abfängst'
thumbnail: /assets/images/gen/blog/iterator-every-in-javascript-alle-zeilen-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-every-in-javascript-alle-zeilen-pruefen/header.webp
image_alt: 'Alle geprüft? Auf einem Klemmbrett stehen drei Häkchen und ein Kreuz'
image_width: 1280
image_height: 720
faq:
    - question: 'Prüft every() immer jede Zeile?'
      answer: 'Die Methode beendet die Prüfung beim ersten negativen Ergebnis. Nur wenn alle Einträge die Bedingung erfüllen, liest sie die endliche Folge vollständig.'
    - question: 'Wie finde ich den ersten Fehler statt eines Wahrheitswerts?'
      answer: 'Mit iterator.find(zeile => !gueltig(zeile)) erhältst du den ersten fehlerhaften Eintrag. Gibt es keinen Treffer, liefert find() den Wert undefined.'
    - question: 'Wie hängen every() und some() zusammen?'
      answer: 'Bei einer endlichen Folge und einer reinen Prüffunktion entspricht „alle sind gültig“ der Aussage „es gibt keinen ungültigen Eintrag“. Für zwei getrennte Durchläufe brauchst du eine erneut lesbare Quelle.'
socialmedia:
    - 'Alle Zeilen gültig, aber die CSV-Datei war leer. Warum every() dabei true liefert.'
    - 'Ein fehlerhafter Eintrag reicht every() zum Abbruch. Was du für einen Prüfbericht mit sämtlichen Fehlern brauchst.'
    - 'Mit next() kurz nachsehen, ob der Iterator leer ist? Dann fehlt bei der Prüfung schon die erste Zeile. So geht es in einem Durchlauf.'
news: false
pinned: false
ads: true
---

Im Prüfbericht steht „Alle Zeilen gültig“. Die Importdatei enthält allerdings nur eine Überschrift. Ein Aufruf von `every()` kann dieses Ergebnis völlig korrekt liefern. Entscheidend ist, welche Frage du an den Iterator stellst.

## Eine Zeile reicht für einen Abbruch

In einer Liste mit Artikelnummern und Stückzahlen muss jede Stückzahl eine positive ganze Zahl sein. Die [Methode Iterator.prototype.every()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/every) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) prüft, ob alle gelieferten Einträge die Bedingung erfüllen.

```javascript
const posten = [
    { nr: "A", anzahl: 3 },
    { nr: "B", anzahl: 0 },
    { nr: "C", anzahl: 1.5 }
];

const gueltig = p => Number.isInteger(p.anzahl) && p.anzahl > 0;
const ok = posten.values().every(p => {
    console.log("Prüfe", p.nr);
    return gueltig(p);
});
// Prüfe A
// Prüfe B

console.log(ok); // false
```

Die zweite Zeile genügt, um die gesamte Lieferung zurückzuweisen. Dass auch der dritte Eintrag fehlerhaft ist, erfährst du auf diesem Weg nicht. Für einen vollständigen Prüfbericht kannst du [alle ungültigen Zeilen mit filter() sammeln](https://oliverjessner.at/blog/2026-12-25-iterator-filter-in-javascript-messwerte-gezielt-filtern/).

## Warum liefert eine leere Eingabe true?

```javascript
const daten = ["Artikel,Anzahl"].values().drop(1);
console.log(daten.every(gueltig)); // true
```

Nach dem [Überspringen der Kopfzeile](https://oliverjessner.at/blog/2026-12-25-iterator-drop-in-javascript-die-ersten-eintraege-ueberspringen/) bleibt keine Zeile übrig. Damit gibt es kein Gegenbeispiel. Die Prüffunktion wurde kein einziges Mal aufgerufen. Dass mindestens eine Zeile vorhanden sein soll, ist eine zusätzliche Anforderung.

## Eine nicht leere Lieferung in einem Durchgang prüfen

Bei einem Array kannst du zuerst `posten.length > 0` prüfen. Für einen Iterator ohne bekannte Länge kannst du dir im Callback merken, ob du überhaupt einen Eintrag gesehen hast.

```javascript
function lieferungPasst(quelle) {
    let gesehen = false;
    const alleGueltig = Iterator.from(quelle).every(posten => {
        gesehen = true;
        return gueltig(posten);
    });
    return gesehen && alleGueltig;
}

console.log(lieferungPasst([]));         // false
console.log(lieferungPasst(posten));     // false
console.log(lieferungPasst([posten[0]])); // true
```

Eine separate Abfrage mit `next()` vor der Prüfung würde bereits den ersten Eintrag verbrauchen. Hier durchläuft auch die erste Zeile dieselbe Prüfung wie alle weiteren.
