---
layout: post
title: 'Map.groupBy() in JavaScript – Objekte als Schlüssel nutzen'
meta_title: 'Map.groupBy() in JavaScript – Gruppieren nach Objekten'
date: 2026-12-25 19:14:23 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Warum Objekte mit gleichen Werten in verschiedenen Gruppen landen und wie du mit Map.groupBy() nach Referenz oder einer gemeinsamen ID gruppierst'
thumbnail: /assets/images/gen/blog/map-groupby-in-javascript-objekte-als-schluessel-nutzen/header_thumbnail.webp
image: /assets/images/gen/blog/map-groupby-in-javascript-objekte-als-schluessel-nutzen/header.webp
image_alt: 'Objekte als Schlüssel – zwei Messingschlüssel mit unterschiedlichen Zacken auf farbigen Anhängern'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann Map.groupBy() nach mehreren Eigenschaften gruppieren?'
      answer: 'Ja. Für ein Paar aus zwei Strings kannst du zum Beispiel JSON.stringify([ort, ressort]) als gemeinsamen Schlüssel verwenden. Ein frisch erzeugtes Array als Schlüssel würde für jeden Eintrag eine eigene Gruppe bilden.'
    - question: 'In welcher Reihenfolge liefert die Map ihre Gruppen?'
      answer: 'Beim Durchlaufen der Map erscheinen die Schlüssel in der Reihenfolge ihres ersten Auftretens. Innerhalb jeder Gruppe bleibt die Reihenfolge der Eingabe erhalten.'
    - question: 'Was passiert, wenn sich der Name eines Teams ändert?'
      answer: 'Eine Änderung am Namen desselben Objekts lässt den Schlüssel gültig. Ersetzt du das Team durch ein neues Objekt, brauchst du zum Nachschlagen weiterhin die ursprüngliche Referenz.'
socialmedia:
    - 'Zwei Teams mit dem Namen "Daten", zwei Gruppen. Warum Map.groupBy() das richtig macht und ein JSON-Import die Zuordnung trotzdem verändern kann.'
    - 'Ein einziger Durchlauf durch JSON.stringify() und JSON.parse() macht aus zwei Gruppen drei. Das Beispiel zeigt, wann eine Team-ID als Schlüssel sinnvoller ist.'
    - 'Wenn Map.get() trotz identischer Felder undefined liefert, lohnt sich ein Blick auf die Objektreferenz. So gruppierst du Aufträge mit Map.groupBy() in JavaScript.'
news: false
pinned: false
ads: true
---

Drei Aufträge, zwei Teams, derselbe Teamname. Mit `Map.groupBy()` kannst du in JavaScript die Teams selbst als Schlüssel verwenden. Nach einem JSON-Import kann daraus überraschend eine dritte Gruppe werden.

## Aufträge nach Team gruppieren

Die Redaktionen in Wien und Graz haben jeweils ein Team namens "Daten". Eine Gruppierung nach `team.name` würde beide zusammenfassen. Solange die Aufträge auf dieselben Teamobjekte verweisen, lässt sich direkt nach `team` gruppieren.

```javascript
const wien = { id: 7, name: "Daten" };
const graz = { id: 9, name: "Daten" };

const auftraege = [
    { thema: "Mieten", team: wien },
    { thema: "Pegelstände", team: graz },
    { thema: "Fahrpläne", team: wien },
];

const proTeam = Map.groupBy(auftraege, auftrag => auftrag.team);

console.log(proTeam.size); // 2
console.log(proTeam.get(wien).map(auftrag => auftrag.thema));
// ["Mieten", "Fahrpläne"]
```

`Map.groupBy()` ist eine statische Methode aus [ECMAScript 2024](https://oliverjessner.at/category/ecmascript/). Die übergebene Funktion liefert pro Auftrag einen Schlüssel. Unter diesem Schlüssel legt die zurückgegebene `Map` ein Array mit den passenden Aufträgen ab.

## Warum liefert get() trotz gleicher ID undefined?

Die beiden Wiener Aufträge verweisen auf **dasselbe Objekt**. Ein neu erzeugtes Objekt mit identischer ID und gleichem Namen hat eine eigene Identität.

```javascript
const kopie = { id: 7, name: "Daten" };

console.log(kopie === wien);     // false
console.log(proTeam.get(kopie)); // undefined

wien.name = "Daten und Grafik";
console.log(proTeam.get(wien).length); // 2
```

Das ist praktisch, wenn in einer Oberfläche bereits ein Team ausgewählt ist. Du kannst dieses Objekt direkt an `get()` übergeben. Ändert jemand die Beschriftung, findest du die zugehörigen Aufträge weiterhin. Auch die [Dokumentation zu Map.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy) erläutert dieses Verhalten.

## Wie aus zwei Gruppen nach dem JSON-Import drei werden

In einer JSON-Datei stehen die Teamdaten bei jedem Auftrag erneut. Beim Einlesen erzeugt `JSON.parse()` für jedes dieser Vorkommen ein eigenes Objekt. Du kannst das mit den Aufträgen aus dem ersten Beispiel nachvollziehen.

```javascript
const importiert = JSON.parse(JSON.stringify(auftraege));

console.log(importiert[0].team === importiert[2].team); // false

const nachObjekt = Map.groupBy(importiert, a => a.team);
console.log(nachObjekt.size); // 3

const nachId = Map.groupBy(importiert, a => a.team.id);
console.log(nachId.size);          // 2
console.log(nachId.get(7).length); // 2
```

Bei Daten aus einer API ist die stabile, eindeutige ID meist der bessere Schlüssel. Achte dabei auf den Datentyp. `nachId.get("7")` liefert hier `undefined`, weil die Map die Zahl `7` und den String `"7"` unterscheidet.

## Wann reicht ein einfaches Objekt?

Soll eine Liste nach festen Textwerten wie "offen" oder "erledigt" aufgeteilt werden, lässt sich [ein Array mit Object.groupBy() nach einem Feld gruppieren](https://oliverjessner.at/blog/2026-12-25-object-groupby-in-javascript-arrays-nach-eigenschaft-gruppieren/). Das Ergebnis kannst du bei solchen Textschlüsseln direkt als JSON übertragen.

Bei einer Map mit Objekt-Schlüsseln lohnt sich vor dem Export eine Entscheidung. Welche Information identifiziert das Team auch beim nächsten Einlesen? Im Redaktionsplan genügt die ID. Du kannst sie beim nächsten Import auch dann noch zuordnen, wenn das Team inzwischen anders heißt.
