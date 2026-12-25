---
layout: post
title: 'Object.groupBy() in JavaScript – Arrays nach Eigenschaft gruppieren'
meta_title: 'Object.groupBy() – Arrays in JavaScript gruppieren'
date: 2026-12-25 19:15:23 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit Object.groupBy() ein Array nach einer Eigenschaft gruppierst, fehlende Werte abfängst und die Anzahl pro Gruppe ermittelst'
thumbnail: /assets/images/gen/blog/object-groupby-in-javascript-arrays-nach-eigenschaft-gruppieren/header_thumbnail.webp
image: /assets/images/gen/blog/object-groupby-in-javascript-arrays-nach-eigenschaft-gruppieren/header.webp
image_alt: 'Arrays gruppieren – eine Hand steckt eine rote Karte in einen Karteikasten mit farbigen Registern'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann ich Object.groupBy() direkt auf einem Array aufrufen?'
      answer: 'Die Methode gehört zum Konstruktor Object. Du übergibst das Array als erstes Argument. Auch andere iterierbare Werte wie ein Set sind erlaubt.'
    - question: 'Warum fehlt hasOwnProperty() im Ergebnis?'
      answer: 'Das Gruppenobjekt hat den Prototyp null. Mit Object.hasOwn(gruppen, "tech") kannst du trotzdem prüfen, ob eine Gruppe existiert.'
    - question: 'Kann ein Eintrag zu mehreren Gruppen gehören?'
      answer: 'Pro Durchlauf bestimmt der Rückgabewert genau einen Schlüssel. Für mehrere Schlagwörter pro Artikel kannst du mit flatMap() zunächst ein Paar aus Artikel und Schlagwort für jedes Schlagwort erzeugen.'
socialmedia:
    - 'Zwei Artikel aus dem Ressort Tech, einer aus der Wirtschaft und einer ohne Zuordnung. Mit Object.groupBy() wird daraus eine Ressortübersicht. Was passiert mit dem vierten Artikel?'
    - 'Warum wirft gruppen.hasOwnProperty("tech") einen TypeError? Das Ergebnis von Object.groupBy() hat keinen Prototyp. Für die Abfrage gibt es Object.hasOwn().'
    - 'Erst nach Ressorts gruppieren, dann einen Artikel verschieben. Das Ressort ändert sich am Objekt, die Gruppenzuordnung bleibt bestehen. Ein kleines JavaScript-Beispiel zeigt, warum.'
news: false
pinned: false
ads: true
---

Im Redaktionsplan stehen die Artikel nach Abgabetermin. Für die Konferenz brauchst du dieselben Einträge nach Ressort. `Object.groupBy()` erstellt dafür pro Ressort ein eigenes Array.

## Ein Array nach einer Eigenschaft gruppieren

Die statische Methode `Object.groupBy(eintraege, gruppenschluessel)` gehört seit [ECMAScript 2024](https://oliverjessner.at/category/ecmascript/) zum JavaScript-Standard. Als erstes Argument übergibst du ein Array oder einen anderen iterierbaren Wert. Als zweites folgt eine Funktion, die für jeden Eintrag den Namen seiner Gruppe liefert.

In diesem Redaktionsplan hat ein Text noch kein Ressort. Der Operator `??` gibt ihm den Schlüssel `"offen"`, wenn das Feld fehlt oder den Wert `null` hat.

```javascript
const artikel = [
    { titel: "Rechenzentren", ressort: "tech" },
    { titel: "Mieten", ressort: "wirtschaft" },
    { titel: "Glasfaser", ressort: "tech" },
    { titel: "Nachtzüge" },
];

const gruppen = Object.groupBy(
    artikel,
    eintrag => eintrag.ressort ?? "offen"
);

console.log(gruppen.tech.map(text => text.titel));
// ["Rechenzentren", "Glasfaser"]

console.log(gruppen.offen[0].titel);
// "Nachtzüge"
```

Die beiden Tech-Texte behalten ihre relative Reihenfolge. Im ursprünglichen Array steht "Mieten" weiterhin an zweiter Stelle. Du kannst also aus denselben Daten sowohl den Terminplan als auch die Ressortübersicht anzeigen.

Ein leeres Textfeld ist ein eigener Fall. Liefert dein CSV-Import für ein fehlendes Ressort den String `""` oder nur Leerzeichen, kannst du bei Textfeldern mit `eintrag.ressort?.trim() || "offen"` auch diese Einträge einsammeln.

## Wie viele Artikel hat jedes Ressort?

Für die Konferenz soll auch eine Zeile für Kultur erscheinen, obwohl dort noch niemand einen Beitrag geplant hat. `Object.groupBy()` legt nur Gruppen an, zu denen es Einträge gibt. Die Liste der erwarteten Ressorts bestimmt deshalb, welche Zeilen in der Übersicht vorkommen.

```javascript
const ressorts = ["tech", "wirtschaft", "kultur", "offen"];

for (const name of ressorts) {
    const anzahl = gruppen[name]?.length ?? 0;
    console.log(name, anzahl);
}
// tech 2
// wirtschaft 1
// kultur 0
// offen 1
```

Wenn du ausschließlich die Anzahl pro Ressort brauchst, kannst du auch direkt in einer Schleife mitzählen. Die Gruppenarrays lohnen sich hier, weil sich unter jeder Zahl die zugehörigen Artikel aufklappen lassen.

## Warum bleibt ein verschobener Artikel in der alten Gruppe?

Die Gruppen enthalten dieselben Objekte wie die Eingabeliste. Das fällt auf, sobald jemand den Glasfasertext ins Wirtschaftsressort verschiebt.

```javascript
artikel[2].ressort = "wirtschaft";

console.log(gruppen.tech[1] === artikel[2]); // true
console.log(gruppen.tech[1].ressort);        // "wirtschaft"
console.log(gruppen.tech.length);           // 2

const aktuell = Object.groupBy(artikel, a => a.ressort ?? "offen");
console.log(aktuell.tech.length);            // 1
```

Beim Aufruf hat `Object.groupBy()` die Funktion für jeden Artikel genau einmal ausgeführt. Eine geänderte Eigenschaft löst keine neue Zuordnung aus. Der passende Zeitpunkt für eine Neuberechnung ist hier das Speichern des Ressortwechsels.

## Welche Schlüssel eignen sich für Object.groupBy()?

Als Gruppennamen funktionieren Strings und Symbole. Die Zahl `1` wird zum Eigenschaftsnamen `"1"`. Liefert der Import eine Ressort-ID einmal als Zahl und einmal als Text, landen beide Einträge in derselben Gruppe.

Sollen diese IDs getrennt bleiben oder dient ein ganzes Teamobjekt als Schlüssel, eignet sich [Map.groupBy() für die Gruppierung nach Objektidentität](https://oliverjessner.at/blog/2026-12-25-map-groupby-in-javascript-objekte-als-schluessel-nutzen/). Die [Dokumentation zu Object.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy) beschreibt auch, warum das Ergebnis keinen Prototyp hat. Dadurch ist selbst `"constructor"` als Ressortname möglich.
