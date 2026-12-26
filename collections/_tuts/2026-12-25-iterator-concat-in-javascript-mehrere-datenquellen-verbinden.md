---
layout: post
title: 'Iterator.concat() in JavaScript – Mehrere Datenquellen verbinden'
meta_title: 'Iterator.concat() – Datenquellen in JavaScript verbinden'
date: 2026-12-25 22:56:32 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du Arrays, Sets und Generatoren mit Iterator.concat() nacheinander ausliest und mit take() vermeidest, dass ein zweites Archiv geöffnet wird'
thumbnail: /assets/images/gen/blog/iterator-concat-in-javascript-mehrere-datenquellen-verbinden/header_thumbnail.webp
image: /assets/images/gen/blog/iterator-concat-in-javascript-mehrere-datenquellen-verbinden/header.webp
image_alt: 'Folgen verbinden – Zwei farbige Papierstreifen werden mit einem Stück Klebeband verbunden'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann ich einen einzelnen String an Iterator.concat() übergeben?'
      answer: 'Ein primitiver String wird hier mit einem TypeError abgelehnt. Übergib [titel] für einen einzelnen Titel oder Iterator.from(titel), wenn du seine Unicode-Codepunkte lesen willst.'
    - question: 'Was passiert bei einer unendlichen ersten Quelle?'
      answer: 'Solange die erste Quelle Werte liefert, kommt die zweite nicht an die Reihe. Für einen Wechsel kannst du schon die erste Quelle mit take() begrenzen.'
    - question: 'Kann ich den kombinierten Iterator zweimal auslesen?'
      answer: 'Nach einem vollständigen Durchlauf ist er erschöpft. Erzeuge für einen weiteren Durchgang einen neuen Iterator und bei Bedarf auch neue Generatoren.'
socialmedia:
    - 'Drei Schlagzeilen für die Startseite. Ob dafür das Archiv geöffnet werden muss, entscheidet sich mit Iterator.concat() erst beim Lesen.'
    - 'Eine gewöhnliche Funktion und ein Generator liefern dieselben Titel. Wann sich das Archiv öffnet, unterscheidet sich trotzdem.'
    - 'Warum hängt Array.concat() ein ganzes Set an, während Iterator.concat() seine Werte einzeln ausgibt? Ein Vergleich mit zwei Meldungslisten.'
news: false
pinned: false
ads: true
---

Die Startseite soll drei Schlagzeilen zeigen. Zuerst kommen die aktuellen Meldungen. Nur wenn davon zu wenige vorliegen, brauchst du noch Titel aus dem Archiv. Mit `Iterator.concat()` legst du diese Reihenfolge fest und kannst das Archiv im besten Fall geschlossen lassen.

## Zwei Quellen und ein gemeinsames Limit

Das Beispiel verwendet ein Array für die aktuellen Meldungen und einen Generator für das Archiv. Die Ausgabe in der ersten Zeile des Generators zeigt dir, wann sein Funktionskörper zum ersten Mal läuft.

```javascript
function* archiv() {
    console.log("Archiv geöffnet");
    yield "Nachtzug";
    yield "Pegelstände";
}

function startseite(aktuell) {
    return Iterator.concat(aktuell, archiv()).take(3).toArray();
}

console.log(startseite(["Donau", "Mur", "Inn"]));
// ["Donau", "Mur", "Inn"]

console.log(startseite(["Donau", "Mur"]));
// Archiv geöffnet
// ["Donau", "Mur", "Nachtzug"]
```

Beim ersten Aufruf deckt das Array den gesamten Bedarf. Beim zweiten fehlt eine Meldung. Dafür genügt ein einziger Abruf aus dem Archiv. [Iterator.concat()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) liest die Quellen nacheinander. Mit [take(3)](https://oliverjessner.at/blog/2026-12-25-iterator-take-in-javascript-nur-die-ersten-treffer-lesen/) begrenzt du die gesamte Ausgabe.

## Wann öffnet der Iterator die nächste Quelle?

JavaScript wertet die Argumente vor dem Aufruf aus. `archiv()` erzeugt deshalb in beiden Fällen ein Generatorobjekt. Der Code innerhalb des Generators startet erst, wenn jemand einen Wert anfordert. Eine gewöhnliche Funktion, die beim Aufruf sofort eine Datei liest und ein Array zurückgibt, würde diese Arbeit bereits vor `concat()` erledigen.

Auch die Form der Eingaben ist wichtig. Wie [im Sprachstandard beschrieben](https://262.ecma-international.org/17.0/#sec-iterator.concat), prüft die Methode beim Aufruf, ob alle Quellen iterierbare Objekte sind. Ein Objekt mit ausschließlich einer `next()`-Methode kannst du [mit Iterator.from() vorbereiten](https://oliverjessner.at/blog/2026-12-25-iterator-from-in-javascript-iteratoren-aus-datenquellen-erzeugen/).

## Wie unterscheidet sich das Ergebnis von Array.concat()?

```javascript
const aktuell = ["Donau", "Mur"];
const auswahl = new Set(["Mur", "Inn"]);

console.log(aktuell.concat(auswahl).length); // 3
console.log(Iterator.concat(aktuell, auswahl).toArray());
// ["Donau", "Mur", "Mur", "Inn"]
```

`Array.prototype.concat()` hängt das Set hier als ein einzelnes Objekt an. Der Iterator liest beide Einträge des Sets. Dass „Mur“ schon in der ersten Liste vorkam, ändert daran nichts.

Willst du jede Überschrift nur einmal zeigen, kannst du bei überschaubaren Listen [die Vereinigung zweier Sets bilden](https://oliverjessner.at/blog/2026-12-25-set-union-in-javascript-zwei-listen-ohne-duplikate-vereinen/). Sollen gleichnamige Artikel aus mehreren Ausgaben erhalten bleiben, kannst du sie stattdessen [mit getOrInsert() unter ihrem Titel sammeln](https://oliverjessner.at/blog/2026-12-25-map-getorinsert-in-javascript-standardwerte-bei-bedarf-anlegen/).

Für ein Archiv, das Daten beim Lesen asynchron nachlädt, eignet sich [ein asynchroner Generator mit Array.fromAsync()](https://oliverjessner.at/blog/2026-12-25-array-fromasync-in-javascript-asynchrone-daten-sammeln/).
