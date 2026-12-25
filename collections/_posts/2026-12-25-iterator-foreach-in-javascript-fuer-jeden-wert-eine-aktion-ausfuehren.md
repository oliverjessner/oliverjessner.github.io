---
layout: post
title: 'Iterator.forEach() in JavaScript – Für jeden Wert eine Aktion ausführen'
meta_title: 'Iterator.forEach() – Aktionen pro Wert in JavaScript'
date: 2026-12-25 20:19:24 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Iterator.forEach() Etiketten druckst, warum return die Schleife nicht beendet und wann sich for…of für asynchrone Aufgaben eignet'
thumbnail: /assets/images/gen/blog/iterator-foreach-in-javascript-fuer-jeden-wert-eine-aktion-ausfuehren/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-foreach-in-javascript-fuer-jeden-wert-eine-aktion-ausfuehren/header.webp
image_alt: 'Einzeln ausführen – Ein roter Stempel hinterlässt Sterne auf einzelnen Karten'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie drucke ich nur zwei Etiketten?'
      answer: 'Setze take(2) nach den Filter und vor forEach(). So zählen nur die bezahlten Pakete für die Begrenzung.'
    - question: 'Kann ich nach forEach() noch map() aufrufen?'
      answer: 'forEach() liefert undefined. Stelle alle Verarbeitungsschritte vor den Aufruf oder erzeuge für einen weiteren Durchgang einen neuen Iterator.'
    - question: 'Worin unterscheidet sich die Methode von Array.forEach()?'
      answer: 'Beim Iterator erhält die Funktion den aktuellen Wert und den Index. Array.forEach() übergibt zusätzlich das Eingabearray und unterstützt ein separates thisArg.'
socialmedia:
    - 'Fünf Pakete, drei Etiketten. Welchen Index liefert forEach() nach einem Filter?'
    - 'Ein return im forEach()-Callback stoppt den Druckauftrag für Paket C. Paket D kommt trotzdem dran.'
    - 'Warum await vor einem forEach()-Aufruf nicht auf deine Druckaufträge wartet und wie du sie nacheinander sendest.'
news: false
pinned: false
ads: true
---

Fünf Pakete stehen auf dem Tisch. Für jedes frankierte Paket soll ein Etikett in die Druckwarteschlange. Wenn du für jeden Eintrag eine Aktion ausführen willst, kannst du in JavaScript `Iterator.prototype.forEach()` verwenden. Bei einem echten Druckauftrag lohnt sich aber ein Blick auf den Rückgabewert.

## Pakete auswählen und Etiketten ausgeben

Der folgende Drucker schreibt jede Zeile in die Konsole. Dadurch kannst du das Beispiel ohne angeschlossenes Gerät ausprobieren.

```javascript
const pakete = [
    { id: "A", bezahlt: true },
    { id: "B", bezahlt: false },
    { id: "C", bezahlt: true },
    { id: "D", bezahlt: false },
    { id: "E", bezahlt: true }
];

const ergebnis = pakete.values()
    .filter(paket => paket.bezahlt)
    .forEach((paket, index) => {
        console.log(index + 1, paket.id);
    });
// 1 A
// 2 C
// 3 E

console.log(ergebnis); // undefined
```

[forEach()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/forEach) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) startet die Verarbeitung sofort. Der Index zählt die Pakete, die [der vorgeschaltete Filter](https://oliverjessner.at/blog/2026-12-25-iterator-filter-in-javascript-messwerte-gezielt-filtern/) durchlässt. Die Nummer drei auf dem letzten Etikett entspricht deshalb dem fünften Eintrag der ursprünglichen Liste.

Willst du die Etiketten als Texte speichern, kannst du sie stattdessen [mit map() erzeugen](https://oliverjessner.at/blog/2026-12-25-iterator-map-in-javascript-werte-erst-bei-bedarf-umwandeln/) und mit `toArray()` einsammeln. `forEach()` verwirft die Rückgaben des Callbacks.

## Warum return den Druck nicht stoppt

```javascript
pakete.values().forEach(paket => {
    if (paket.id === "C") return;
    console.log(paket.id);
});
// A, B, D, E
```

`return` verlässt nur diesen einen Funktionsaufruf. Für einen Stopp vor Paket C brauchst du eine Schleife mit `break`. Auch bei einem asynchronen Drucker ist die Schleife oft die bessere Wahl.

## Den nächsten Auftrag erst nach der Bestätigung senden

```javascript
async function druckeNacheinander(liste, drucken) {
    for (const paket of liste) {
        if (!paket.bezahlt) continue;
        await drucken(paket.id);
    }
}

druckeNacheinander(pakete, async id => console.log("Druck", id))
    .catch(console.error);
// Druck A, Druck C, Druck E
```

Die Schleife wartet auf das Promise des jeweiligen Auftrags. Lehnt der Drucker einen Auftrag ab, endet die Funktion mit einem Fehler und die späteren Pakete bleiben zunächst liegen. Bei `forEach(async paket => …)` würde die Schleife die weiteren Aufträge bereits starten, ohne die Bestätigung abzuwarten.
