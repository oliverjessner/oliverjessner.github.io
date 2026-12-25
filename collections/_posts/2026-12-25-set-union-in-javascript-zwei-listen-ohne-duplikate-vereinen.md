---
layout: post
title: 'Set.union() in JavaScript – Zwei Listen ohne Duplikate vereinen'
meta_title: 'Set.union() in JavaScript – Listen ohne Duplikate'
date: 2026-12-25 20:20:44 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit Set.union() zwei Gästelisten zusammenführst, doppelte Ticketnummern entfernst und die Reihenfolge der Einträge beibehältst'
thumbnail: /assets/images/gen/blog/set-union-in-javascript-zwei-listen-ohne-duplikate-vereinen/header_thumbnail.webp
image: /assets/images/gen/blog/set-union-in-javascript-zwei-listen-ohne-duplikate-vereinen/header.webp
image_alt: 'Listen vereinen – ein Strom farbiger Eintrittskarten mündet in einen Fächer aus drei Tickets'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann ich union() direkt auf einem Array aufrufen?'
      answer: 'Arrays haben keine union()-Methode. Mit new Set(a).union(new Set(b)) kannst du zwei Arrays vereinigen.'
    - question: 'Verändert union() eines der beiden Sets?'
      answer: 'Beide Eingaben bleiben erhalten. Die Methode gibt ein neues Set zurück. Enthaltene Objekte behalten ihre Referenzen.'
    - question: 'Wie verbinde ich drei Sets?'
      answer: 'Du kannst a.union(b).union(c) schreiben. Jeder Aufruf erzeugt ein neues Set. Bei vielen kleinen Quellen kannst du stattdessen die Werte mit add() in einem gemeinsamen Set sammeln.'
socialmedia:
    - 'Onlineverkauf und Abendkasse zusammenzählen? Zwei doppelt erfasste Tickets verfälschen das Ergebnis. Set.union() bringt beide Listen zusammen.'
    - '104 und "104" passen beide in dasselbe JavaScript-Set. Was beim Import von Ticketnummern schiefgehen kann.'
    - 'Warum stehen die Ticketnummern nach union() in dieser Reihenfolge? Entscheidend ist, wo die Nummer zuerst auftaucht.'
news: false
pinned: false
ads: true
---

Für ein Konzert gibt es einen Onlineverkauf und eine Abendkasse. Die Abendkasse erfasst auch vorab reservierte Tickets. Addierst du die Länge beider Listen, zählst du einige Plätze doppelt. Mit `Set.prototype.union()` erhältst du jede Ticketnummer genau einmal.

## Zwei Arrays in JavaScript zusammenführen

Ein `Set` nimmt jeden Wert nur einmal auf. Das hilft schon beim Einlesen der Onlinebuchungen, denn die Nummer `104` steht zweimal in der Datei. Die [Methode union()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/union) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) bildet anschließend die Vereinigung der beiden Sets.

```javascript
const online = new Set([104, 101, 104, 108]);
const kasse = new Set([108, 102, 101, 107]);

const einlass = online.union(kasse);

console.log([...einlass]); // [104, 101, 108, 102, 107]
console.log(einlass.size); // 5
console.log(online.size);  // 3
```

Die ersten drei Nummern stammen aus dem Onlineverkauf. Beim Durchlaufen der Abendkasse sind `108` und `101` bereits bekannt. Nur `102` und `107` kommen hinten dazu. **Der erste Fund bestimmt die Position.** Für eine numerisch sortierte Liste kannst du mit `[...einlass].sort((a, b) => a - b)` ein Array sortieren.

## Warum bleibt eine Nummer zweimal in der Liste?

Beim Export aus einer Tabellenkalkulation stehen die Nummern oft als Text in der Datei. Ein Set unterscheidet `104` und `"104"`. Wenn führende Nullen zum Ticketcode gehören, solltest du die Codes bereits beim Import als Text lesen.

```javascript
const codes = liste => new Set(
    liste.map(wert => String(wert).trim()).filter(code => code !== "")
);

const links = codes([104, "0104"]);
const rechts = codes([" 104 ", "105"]);

console.log([...links.union(rechts)]); // ["104", "0104", "105"]
```

Die Funktion erwartet Zahlen und Strings. Sie kann eine Null, die die Tabellenkalkulation beim Einlesen bereits entfernt hat, nicht rekonstruieren.

## Was passiert bei vollständigen Buchungen?

Zwei getrennt eingelesene Objekte mit derselben Ticketnummer gelten als verschiedene Werte. Bilde für den Einlass deshalb zuerst ein Set aus `buchungen.map(b => b.nummer)`. Brauchst du auch alle Buchungen hinter einer Nummer, kannst du sie [mit Object.groupBy() gruppieren](https://oliverjessner.at/blog/2026-12-25-object-groupby-in-javascript-arrays-nach-eigenschaft-gruppieren/).

Für die Abrechnung ist noch eine zweite Zahl interessant. Mit [online.intersection(kasse)](https://oliverjessner.at/blog/2026-12-25-set-intersection-in-javascript-die-schnittmenge-bilden/) findest du genau die beiden Nummern, die in beiden Listen stehen.
