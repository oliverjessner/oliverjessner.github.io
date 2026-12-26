---
layout: post
title: 'Set.isSupersetOf() in JavaScript – Sind alle Zutaten da?'
meta_title: 'Set.isSupersetOf() – Obermengen in JavaScript prüfen'
date: 2026-12-25 20:20:19 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Welche Rezepte passen zu deinem Vorrat? Wie du mit Set.isSupersetOf() alle Zutaten prüfst und wann du zusätzlich die Mengen vergleichen musst'
thumbnail: /assets/images/gen/blog/set-issupersetof-in-javascript-sind-alle-zutaten-da/header_thumbnail.webp
image: /assets/images/gen/blog/set-issupersetof-in-javascript-sind-alle-zutaten-da/header.webp
image_alt: 'Reicht der Vorrat? Eine Papiertüte mit Olivenöl und Spaghetti steht neben Tomaten'
image_width: 1280
image_height: 720
faq:
    - question: 'Muss eine Obermenge größer sein?'
      answer: 'Gleich große Sets mit denselben Werten erfüllen die Bedingung ebenfalls. Für eine echte Obermenge prüfst du zusätzlich vorrat.size > zutaten.size.'
    - question: 'Was passiert bei einer leeren Zutatenliste?'
      answer: 'Jedes Set enthält alle Elemente einer leeren Menge. Wenn eine fehlende Zutatenliste ein Datenfehler ist, prüfe sie vor dem Filtern.'
    - question: 'Unterscheidet ein Set Tomate und Tomaten?'
      answer: 'Ja. Lege eindeutige Zutaten-IDs fest, wenn verschiedene Schreibweisen oder Bezeichnungen denselben Eintrag meinen.'
socialmedia:
    - 'Aus vier Zutaten drei Rezepte filtern. Set.isSupersetOf() beantwortet die Frage, was mit dem Vorrat möglich ist.'
    - 'Die Spaghetti sind da, aber reichen 70 Gramm für eine Portion? Wo ein Set an seine Grenzen kommt und eine Map hilft.'
    - 'Obermenge oder Teilmenge? Bei der Rezeptsuche entscheidet die Leserichtung, welche Set-Methode verständlicher ist.'
news: false
pinned: false
ads: true
---

Spaghetti, Tomaten, Olivenöl und Salz sind im Haus. Welche Rezepte kommen damit infrage? Mit `Set.prototype.isSupersetOf()` kannst du eine Rezeptsammlung nach Gerichten durchsuchen, für die alle Zutaten vorhanden sind.

## Ein Vorrat, mehrere Rezepte

In der Mengenlehre ist der Vorrat eine Obermenge der Zutatenliste, sobald er jede benötigte Zutat enthält. Zusätzliche Lebensmittel stören den Vergleich nicht. So lässt sich [isSupersetOf()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSupersetOf) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) direkt in einem Array-Filter verwenden.

```javascript
const vorrat = new Set(["Spaghetti", "Tomaten", "Olivenöl", "Salz"]);
const rezepte = [
    { name: "Tomatensalat", zutaten: new Set(["Tomaten", "Olivenöl"]) },
    { name: "Pesto", zutaten: new Set(["Basilikum", "Olivenöl"]) },
    { name: "Pasta", zutaten: new Set(["Spaghetti", "Tomaten", "Salz"]) }
];

const passend = rezepte.filter(r => vorrat.isSupersetOf(r.zutaten));
console.log(passend.map(r => r.name)); // ["Tomatensalat", "Pasta"]
```

`filter()` ruft die Prüfung einmal pro Rezept auf. Für Pesto fehlt Basilikum. Welche Zutat den Ausschlag gegeben hat, lässt sich mit `rezepte[1].zutaten.difference(vorrat)` herausfinden.

## Was ist mit dem letzten Rest Spaghetti?

Für das Set ist eine fast leere Packung genauso gut wie eine volle. Die Anzahl der Vorkommen hilft hier auch nicht weiter. Selbst `new Set(["Tomaten", "Tomaten"]).size` ergibt `1`.

Wenn für eine Portion 100 Gramm Spaghetti nötig sind, kannst du stattdessen pro Zutat das verfügbare Gewicht in einer Map ablegen. In diesem Beispiel sind alle Mengen in Gramm angegeben.

```javascript
const bestand = new Map([["Spaghetti", 70], ["Tomaten", 180]]);
const bedarf = new Map([["Spaghetti", 100], ["Tomaten", 150]]);

const reichenDieMengen = bestandProZutat =>
    bedarf.entries().every(([name, gramm]) =>
        (bestandProZutat.get(name) ?? 0) >= gramm
    );

console.log(reichenDieMengen(bestand)); // false
```

Der [Iterator-Helfer every()](https://oliverjessner.at/blog/2026-12-25-iterator-every-in-javascript-alle-zeilen-pruefen/) prüft für jede Zutat, ob die Menge reicht. Schon die erste Zeile scheitert an den fehlenden 30 Gramm Spaghetti.

## Wann genügt die Obermenge?

Für einen schnellen Filter nach vorhandenen Zutaten reicht ein Set. Sobald du mit Portionsgrößen rechnest, brauchst du die Mengen und vergleichbare Einheiten. Wenn du bereits mit der Zutatenliste beginnst, lässt sich die erste Frage auch [als Teilmengenprüfung mit isSubsetOf()](https://oliverjessner.at/blog/2026-12-25-set-issubsetof-in-javascript-eine-teilmenge-pruefen/) formulieren.
