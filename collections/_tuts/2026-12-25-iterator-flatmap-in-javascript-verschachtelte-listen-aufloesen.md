---
layout: post
title: 'Iterator.flatMap() in JavaScript – Verschachtelte Listen auflösen'
meta_title: 'Iterator.flatMap() – Listen in JavaScript auflösen'
date: 2026-12-25 20:19:29 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit Iterator.flatMap() die Artikel mehrerer Ausgaben nacheinander liest, leere Listen überspringst und einen TypeError bei Strings vermeidest'
thumbnail: /assets/images/gen/blog/iterator-flatmap-in-javascript-verschachtelte-listen-aufloesen/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-flatmap-in-javascript-verschachtelte-listen-aufloesen/header.webp
image_alt: 'Listen entfalten – Ein gefalteter Stadtplan öffnet sich wie eine Ziehharmonika'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie tief löst flatMap() verschachtelte Listen auf?'
      answer: 'Pro Aufruf durchläuft die Methode eine innere Folge. Sind deren Elemente selbst wieder Arrays, bleiben diese als Werte erhalten.'
    - question: 'Darf die Funktion ein Set zurückgeben?'
      answer: 'Ja. Die Iterator-Variante akzeptiert neben Arrays auch andere iterierbare Objekte und Iteratoren. Ein Set liefert seine Einträge in Einfügereihenfolge.'
    - question: 'Wann erscheint der TypeError bei einer ungültigen Rückgabe?'
      answer: 'Der Fehler tritt beim Abrufen eines Werts auf, sobald die Funktion die betroffene Eingabe verarbeitet. Das Anlegen der Verarbeitungskette allein führt den Callback noch nicht aus.'
socialmedia:
    - 'Drei Artikel aus mehreren Ausgaben, eine davon leer. So liest flatMap() über die Grenzen der Listen hinweg.'
    - 'Ein Titel als String löst bei Iterator.flatMap() einen TypeError aus. Warum ["Graz"] funktioniert und "Graz" nicht.'
    - 'Mit einer inneren map()-Funktion behält jeder Artikel seine Ausgabennummer. Auch wenn du nur die ersten drei Titel liest.'
news: false
pinned: false
ads: true
---

Die Startseite eines Magazins zeigt die ersten drei Artikel aus mehreren Ausgaben. Jede Ausgabe enthält eine eigene Artikelliste. Manche Ausgaben sind leer. Mit `Iterator.prototype.flatMap()` kannst du in JavaScript über die Artikel hinweg zählen, ohne die Zuordnung zur Ausgabe zu verlieren.

## Artikel aus mehreren Listen nacheinander lesen

Die [Methode flatMap()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/flatMap) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) ruft für jede Ausgabe eine Funktion auf. Deren Ergebnis wird selbst durchlaufen. Erst wenn diese innere Folge zu Ende ist, kommt die nächste Ausgabe dran.

```javascript
const ausgaben = [
    { nr: 4, titel: ["Wien", "Graz"] },
    { nr: 3, titel: [] },
    { nr: 2, titel: ["Linz", "Melk"] }
];

const auswahl = ausgaben.values()
    .flatMap(ausgabe => ausgabe.titel)
    .take(3)
    .toArray();

console.log(auswahl); // ["Wien", "Graz", "Linz"]
```

Die zweite Ausgabe in der Liste liefert keinen Artikel. Der dritte Treffer stammt deshalb aus der letzten Liste. Mit [take(3)](https://oliverjessner.at/blog/2026-12-25-iterator-take-in-javascript-nur-die-ersten-treffer-lesen/) nach `flatMap()` beschränkst du die Zahl der einzelnen Titel. Stünde `take(3)` davor, bekämst du alle vier Artikel der drei Ausgaben.

## Die Nummer der Ausgabe mitnehmen

Für einen Link im Archiv brauchst du neben dem Titel auch die Ausgabennummer. Gib deshalb zu jeder Ausgabe einen Iterator zurück, der die passenden Paare erzeugt.

```javascript
const archiv = ausgaben.values().flatMap(ausgabe =>
    ausgabe.titel.values().map(titel => ({
        nummer: ausgabe.nr,
        titel
    }))
);

console.log(archiv.next().value); // { nummer: 4, titel: "Wien" }
console.log(archiv.next().value); // { nummer: 4, titel: "Graz" }
```

Das innere [map()](https://oliverjessner.at/blog/2026-12-25-iterator-map-in-javascript-werte-erst-bei-bedarf-umwandeln/) erstellt für jeden abgerufenen Titel genau ein Objekt. Die folgende Ausgabe kann warten, solange die erste noch Artikel liefert. Eine unendliche innere Folge würde alle späteren Ausgaben unerreichbar machen.

## Warum ein einzelner String einen TypeError auslöst

Bei älteren Ausgaben liefert eine Schnittstelle für einen einzigen Titel gelegentlich `"Graz"` statt `["Graz"]`. Ein String ist zwar iterierbar, doch die Iterator-Variante von `flatMap()` lehnt einen primitiven String als Rückgabewert ausdrücklich ab. Für diese beiden Eingabeformen kannst du den Sonderfall vor dem Durchlaufen abfangen.

```javascript
const gemischt = [["Wien", "Linz"], "Graz"];
const titel = gemischt.values()
    .flatMap(wert => typeof wert === "string" ? [wert] : wert)
    .toArray();

console.log(titel); // ["Wien", "Linz", "Graz"]
```

Die eckigen Klammern halten den Titel zusammen. Mit `Array.from(wert)` würdest du bei einem String dagegen einzelne Unicode-Codepunkte liefern.
