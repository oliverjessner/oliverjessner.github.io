---
layout: post
title: 'Set.isDisjointFrom() – Überschneidungen in JavaScript prüfen'
meta_title: 'Set.isDisjointFrom() – Überschneidungen in JavaScript'
date: 2026-12-25 20:20:14 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit Set.isDisjointFrom() Terminkonflikte erkennst, Zeitfenster vergleichst und bei einer Kollision die betroffenen Termine ermittelst'
thumbnail: /assets/images/gen/blog/set-isdisjointfrom-ueberschneidungen-in-javascript-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/set-isdisjointfrom-ueberschneidungen-in-javascript-pruefen/header.webp
image_alt: 'Keine Kollision – zwei Züge fahren auf getrennten Gleisen'
image_width: 1280
image_height: 720
faq:
    - question: 'Was liefert isDisjointFrom() für ein leeres Set?'
      answer: 'Ein leeres Set hat mit keiner Menge einen gemeinsamen Wert. Daher lautet das Ergebnis auch bei zwei leeren Sets true.'
    - question: 'Kann ich Date-Objekte in den Sets verwenden?'
      answer: 'Zwei getrennte Date-Objekte für denselben Zeitpunkt haben unterschiedliche Identitäten. Verwende zum Vergleich beispielsweise die Millisekunden aus getTime().'
    - question: 'Wie vergleiche ich Buchungen über mehrere Tage?'
      answer: 'Jeder Block braucht einen eindeutigen Schlüssel für den jeweiligen Raum und Zeitpunkt. Eine Uhrzeit allein würde gleiche Zeiten an verschiedenen Tagen vermischen.'
socialmedia:
    - 'Endet der Kurs um 10 Uhr und beginnt der nächste um 10 Uhr, ist der Raum frei? Eine kleine Kalenderlogik mit isDisjointFrom().'
    - 'Bei isDisjointFrom() bedeutet true im Kalender freie Bahn. Wie du bei false die doppelt belegte Viertelstunde findest.'
    - 'Ein Set aus Startzeiten übersieht Überschneidungen. Wann du mit Zeitblöcken arbeiten kannst und wann du besser Intervalle vergleichst.'
news: false
pinned: false
ads: true
---

Zwei Workshops sollen im selben Raum stattfinden. Der erste endet um 10 Uhr, der nächste beginnt um 10 Uhr. Ist das schon eine Doppelbuchung? Für einen Kalender mit festen Zeitfenstern lässt sich die Frage mit `Set.prototype.isDisjointFrom()` beantworten.

## Zeitfenster statt Uhrzeiten vergleichen

Der Kalender vergibt Termine in Viertelstunden. Jedes Element steht für den Beginn eines belegten Blocks. Ein Workshop von 9 bis 10 Uhr belegt damit vier Blöcke. Der Block um 10 Uhr gehört bereits zum nächsten Termin.

```javascript
const workshop = new Set(["09:00", "09:15", "09:30", "09:45"]);
const vortrag = new Set(["10:00", "10:15"]);
const aufbau = new Set(["09:45", "10:00"]);

console.log(workshop.isDisjointFrom(vortrag)); // true
console.log(workshop.isDisjointFrom(aufbau));  // false
```

Zwei Mengen heißen disjunkt, wenn sie kein gemeinsames Element haben. Die [Methode isDisjointFrom()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isDisjointFrom) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) liefert in diesem Fall `true`. Für die Variable `konflikt` musst du die Antwort also umdrehen.

## Den ersten Konflikt verständlich melden

```javascript
const konflikt = !workshop.isDisjointFrom(aufbau);

if (konflikt) {
    const doppelt = workshop.intersection(aufbau);
    console.log([...doppelt]); // ["09:45"]
}
```

Für eine rote Markierung im Kalender reicht schon der Wahrheitswert. Erst für eine genaue Meldung brauchst du [die Schnittmenge der belegten Blöcke](https://oliverjessner.at/blog/2026-12-25-set-intersection-in-javascript-die-schnittmenge-bilden/). Wenn die Oberfläche ohnehin alle Konflikte anzeigen soll, kannst du gleich die Schnittmenge bilden und deren Größe prüfen.

## Wo das Raster an seine Grenzen stößt

Ein Vergleich der bloßen Startzeiten würde einen Workshop von 9 bis 10 Uhr und einen Aufbau ab 9.45 Uhr als konfliktfrei einstufen. Das Set funktioniert hier, weil beide Termine in dieselben Viertelstunden zerlegt wurden.

Bei frei wählbaren Anfangs- und Endzeiten kannst du stattdessen zwei Intervalle vergleichen. Die Zahlen im Beispiel sind Minuten ab Mitternacht am selben Tag.

```javascript
function ueberschneidenSich(a, b) {
    return a.start < b.ende && b.start < a.ende;
}

const kurs = { start: 540, ende: 600 };
console.log(ueberschneidenSich(kurs, { start: 595, ende: 620 })); // true
console.log(ueberschneidenSich(kurs, { start: 600, ende: 620 })); // false
```

Beide Intervalle brauchen einen Anfang vor dem Ende. Die strikten Vergleiche erlauben den direkten Wechsel um 10 Uhr. Dauert der Umbau fünf Minuten, musst du diese Zeit im Belegungsplan mit einrechnen.
