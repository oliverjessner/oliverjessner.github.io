---
layout: post
title: 'Iterator.filter() in JavaScript – Messwerte gezielt filtern'
meta_title: 'Iterator.filter() – Messwerte in JavaScript filtern'
date: 2026-12-25 20:19:49 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Iterator.filter() ungültige Messwerte aussortierst, echte Nullwerte behältst und den Index der ursprünglichen Messung mitführst'
thumbnail: /assets/images/gen/blog/iterator-filter-in-javascript-messwerte-gezielt-filtern/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-filter-in-javascript-messwerte-gezielt-filtern/header.webp
image_alt: 'Gezielt filtern – Ein Trichter hält Steine zurück, ein Tropfen fällt in den Kolben'
image_width: 1280
image_height: 720
faq:
    - question: 'Verändert filter() die ursprüngliche Messreihe?'
      answer: 'Das Eingabearray bleibt erhalten. Der Iterator, aus dem filter() liest, bewegt sich beim Abrufen der Treffer weiter.'
    - question: 'Wie entferne ich nur null und undefined?'
      answer: 'Mit wert => wert !== null && wert !== undefined behältst du auch 0, false und leere Strings. Ob diese Werte gültig sind, hängt von der Spalte ab.'
    - question: 'Kann ich mit filter() auf asynchrone Prüfungen warten?'
      answer: 'Der synchrone Helfer wartet kein Promise ab. Verwende für eine asynchrone Prüfung zum Beispiel eine for…of-Schleife mit await in einer async-Funktion.'
socialmedia:
    - 'Null Grad verschwinden aus dem Diagramm, Infinity bleibt stehen. Was filter(Boolean) bei einer Messreihe durchlässt.'
    - 'Nach dem Filtern stimmt die Zeilennummer nicht mehr? Mit einem map()-Schritt vor dem Filter bleibt die Herkunft jedes Werts erhalten.'
    - 'Zwei gültige Messungen aus sieben Einträgen. Der Iterator muss dafür in diesem Beispiel nur vier Werte lesen.'
news: false
pinned: false
ads: true
---

Eine Wetterstation meldet null Grad. Im Diagramm fehlt der Punkt, weil `filter(Boolean)` die Null zusammen mit den fehlenden Werten aussortiert hat. Mit einer passenden Prüffunktion kannst du die Messreihe bereinigen und zugleich festhalten, aus welcher Zeile jede Temperatur stammt.

## Null Grad ist ein gültiger Messwert

[Iterator.prototype.filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/filter) reicht einen Wert weiter, wenn das Ergebnis der Prüffunktion als wahr gilt. Bei `Boolean` fallen unter anderem `0`, `NaN` und `null` heraus. Der String `"4"` käme dagegen durch.

```javascript
const messungen = [null, 0, NaN, -2, "4", Infinity, 5];

console.log(messungen.values().filter(Boolean).toArray());
// [-2, "4", Infinity, 5]

console.log(messungen.values().filter(Number.isFinite).toArray());
// [0, -2, 5]
```

`Number.isFinite()` akzeptiert nur endliche Werte vom Typ `number`. Das passt zu einer Quelle, die bereits Zahlen liefert. Bei einer CSV-Datei mit Textfeldern musst du vorher klären, wie leere Felder aussehen. Ein blindes `Number("")` würde aus einer fehlenden Messung selbst eine Null machen.

## Wo ist die ursprüngliche Zeilennummer geblieben?

Jeder Iterator-Helfer aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) mit einem Index zählt seine eigenen Eingaben. Wenn du erst nach dem Filtern durchnummerierst, erhält die erste gültige Temperatur den Index null, obwohl sie aus der zweiten Zeile stammt.

```javascript
const vorschau = messungen.values()
    .map((wert, index) => ({ zeile: index + 1, wert }))
    .filter(eintrag => Number.isFinite(eintrag.wert))
    .take(2)
    .toArray();

console.log(vorschau);
// [{ zeile: 2, wert: 0 }, { zeile: 4, wert: -2 }]
```

Der erste Schritt [verknüpft mit map() den Wert und seine Position](https://oliverjessner.at/blog/2026-12-25-iterator-map-in-javascript-werte-erst-bei-bedarf-umwandeln/). So kannst du später vom Diagramm zurück zur richtigen Zeile springen. Hat die Datei noch eine Kopfzeile, muss der Versatz entsprechend größer sein.

## Wie viele Zeilen muss der Filter lesen?

Die Vorschau braucht zwei gültige Messungen. Der Iterator fragt die ersten vier Elemente ab und kann danach aufhören. Mit `take(2).filter(...)` würdest du nur die ersten zwei Eingaben untersuchen. Von ihnen bliebe hier eine einzige übrig.

Suchst du die erste fehlerhafte Zeile, kannst du auf die Ergebnisliste verzichten. Dafür eignet sich [find() mit der umgekehrten Bedingung](https://oliverjessner.at/blog/2026-12-25-iterator-find-in-javascript-den-ersten-passenden-wert-finden/).
