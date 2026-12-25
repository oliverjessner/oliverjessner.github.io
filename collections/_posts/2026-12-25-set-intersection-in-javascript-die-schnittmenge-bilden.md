---
layout: post
title: 'Set.intersection() in JavaScript – Die Schnittmenge bilden'
meta_title: 'Set.intersection() – Schnittmenge in JavaScript bilden'
date: 2026-12-25 20:20:39 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit Set.intersection() gemeinsame Einträge findest und warum die Größe der Sets bestimmt, in welcher Reihenfolge die Treffer erscheinen'
thumbnail: /assets/images/gen/blog/set-intersection-in-javascript-die-schnittmenge-bilden/header_thumbnail.webp
image: /assets/images/gen/blog/set-intersection-in-javascript-die-schnittmenge-bilden/header.webp
image_alt: 'Gemeinsame Treffer – zwei Farbflächen überlappen sich und bilden eine grüne Schnittfläche'
image_width: 1280
image_height: 720
faq:
    - question: 'Was liefert intersection() ohne Treffer?'
      answer: 'Ein leeres Set. Prüfe ergebnis.size === 0, denn auch ein leeres Set gilt in einer if-Bedingung als wahr.'
    - question: 'Ist a.intersection(b) dasselbe wie b.intersection(a)?'
      answer: 'Bei gewöhnlichen Sets enthalten beide Ergebnisse dieselben Werte. Sind die Sets gleich groß, können sich die Reihenfolgen unterscheiden.'
    - question: 'Wie finde ich gemeinsame Werte aus drei Sets?'
      answer: 'Mit a.intersection(b).intersection(c) prüfst du die erste Schnittmenge gegen das dritte Set.'
socialmedia:
    - 'Zwei Plätze am Gang werden reserviert. Warum schlägt JavaScript jetzt einen anderen Fensterplatz vor? Eine Eigenheit von Set.intersection().'
    - 'Bei zwei gleich großen Sets entscheidet die linke Seite über die Reihenfolge der Schnittmenge. Was passiert, wenn eines kleiner wird?'
    - 'Gemeinsame Sitzplätze finden und die Reihenfolge des Sitzplans behalten. Wann sich filter() mit Set.has() lohnt.'
news: false
pinned: false
ads: true
---

In welcher Reihenfolge sollen gemeinsame Treffer erscheinen? Bei einer Suche nach freien Sitzplätzen wird diese Frage schnell sichtbar. `Set.prototype.intersection()` liefert die Schnittmenge zweier Sets. Welcher Platz zuerst im Ergebnis steht, kann sich ändern, wenn jemand einen ganz anderen Platz reserviert.

## Welche Plätze sind frei und am Fenster?

Die Fensterplätze sind nach der Fahrtrichtung geordnet. Das Buchungssystem liefert freie Plätze in der Reihenfolge, in der sie wieder verfügbar wurden.

```javascript
const fenster = new Set(["1A", "2A", "3A"]);
const frei = new Set(["3A", "1A", "2B", "4B"]);

console.log([...fenster.intersection(frei)]);
// ["1A", "3A"]

frei.delete("2B");
frei.delete("4B");

console.log([...fenster.intersection(frei)]);
// ["3A", "1A"]
```

Zwei Plätze am Gang fallen weg. Die verfügbaren Fensterplätze sind noch dieselben, aber ihre Reihenfolge hat sich umgedreht. Wenn deine Oberfläche automatisch den ersten Treffer vorschlägt, springt die Empfehlung plötzlich von Platz `1A` auf `3A`.

## Warum die Größe eines Sets entscheidet

Für zwei gewöhnliche Sets durchläuft [intersection()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/intersection) das kleinere Set und prüft beim jeweils anderen, ob es den Wert enthält. Bei Gleichstand gibt das Set links vom Punkt die Reihenfolge vor.

Im ersten Aufruf stehen drei Fensterplätze vier freien Plätzen gegenüber. Im zweiten Aufruf sind nur noch zwei Plätze frei. Damit bestimmt die Reihenfolge der Freigaben das Ergebnis. Diese Regel der [ES2025-Methode](https://oliverjessner.at/category/ecmascript/) ist leicht zu übersehen, wenn du nur mit gleich großen Sets arbeitest.

## Eine feste Reihenfolge für die Anzeige

Soll immer die Sitzordnung gelten, kannst du die Fensterplätze als feste Ausgangsliste verwenden. `filter()` übernimmt nur Plätze, die noch frei sind.

```javascript
const nachSitzplan = [...fenster].filter(platz => frei.has(platz));

console.log(nachSitzplan); // ["1A", "3A"]
```

Bei einer längeren Liste kannst du auch [mit einem Iterator filtern](https://oliverjessner.at/blog/2026-12-25-iterator-filter-in-javascript-messwerte-gezielt-filtern/) und nach dem ersten passenden Platz aufhören. Brauchst du lediglich die Information, ob überhaupt ein Fensterplatz frei ist, genügt `!fenster.isDisjointFrom(frei)`. [isDisjointFrom()](https://oliverjessner.at/blog/2026-12-25-set-isdisjointfrom-ueberschneidungen-in-javascript-pruefen/) kommt ohne neues Ergebnis-Set aus.
