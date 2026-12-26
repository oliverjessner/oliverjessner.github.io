---
layout: post
title: 'Set.difference() in JavaScript – Fehlende Einträge finden'
meta_title: 'Set.difference() – Fehlende Einträge in JavaScript finden'
date: 2026-12-25 20:20:34 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Mit Set.difference() vergleichst du zwei Dateilisten. Wie du fehlende Backups erkennst und warum die Reihenfolge der beiden Sets entscheidend ist'
thumbnail: /assets/images/gen/blog/set-difference-in-javascript-fehlende-eintraege-finden/header_thumbnail.webp
image: /assets/images/gen/blog/set-difference-in-javascript-fehlende-eintraege-finden/header.webp
image_alt: 'Was fehlt? Ein rotes Puzzle mit einer Lücke und einem losen Teil'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie erhalte ich die Differenz zweier Arrays?'
      answer: 'Wandle beide Arrays in Sets um. Mit [...new Set(a).difference(new Set(b))] bekommst du die nur in a vorkommenden Werte als Array.'
    - question: 'Welche Seite gehört vor den Punkt?'
      answer: 'Vor dem Punkt steht die Liste, aus der du Werte behalten willst. Das Argument enthält die auszuschließenden Werte.'
    - question: 'Zählt difference() doppelte Einträge mit?'
      answer: 'Ein Set enthält jeden Wert nur einmal. Für einen Vergleich der Häufigkeiten brauchst du beispielsweise eine Map mit einem Zähler pro Pfad.'
socialmedia:
    - 'Drei Dateien im Projekt, drei im Backup. Und trotzdem fehlt die neue Tonspur. Set.difference() zeigt, welche.'
    - 'Beim Vergleich zweier Listen entscheidet die Seite vor dem Punkt, ob du fehlende oder überzählige Einträge bekommst.'
    - 'Wie zwei gleichnamige Dateien in verschiedenen Ordnern einen Backup-Vergleich täuschen können. Ein Beispiel mit JavaScript und relativen Pfaden.'
news: false
pinned: false
ads: true
---

Im Projektordner liegen drei Dateien, im Backup auch. Trotzdem fehlt die aktuelle Tonspur. Ein Vergleich der Anzahl übersieht den Fehler. Mit `Set.prototype.difference()` findest du in JavaScript die Pfade, die nur auf der linken Seite vorkommen.

## Welche Datei fehlt in der Sicherung?

Für den Vergleich reichen zwei Listen mit Pfaden relativ zum jeweiligen Stammordner. Die Sicherung enthält noch eine alte Notiz, während im Projekt schon die neue Aufnahme liegt.

```javascript
const projekt = new Set(["text.md", "audio.wav", "bild.webp"]);
const backup = new Set(["text.md", "notiz.txt", "bild.webp"]);

const fehlt = projekt.difference(backup);
console.log([...fehlt]); // ["audio.wav"]

const nurImBackup = backup.difference(projekt);
console.log([...nurImBackup]); // ["notiz.txt"]
```

Lies `projekt.difference(backup)` von links nach rechts. Beginne mit allen Namen aus dem Projekt und streiche jeden Namen, der auch im Backup steht. Was übrig bleibt, landet in einem neuen Set. Die [Methode difference()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/difference) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) behält dabei die relative Reihenfolge aus dem Projekt bei.

Für eine Liste der noch zu kopierenden Dateien ist die erste Richtung entscheidend. Was du mit alten Dateien im Backup machst, hängt davon ab, ob du eine exakte Kopie oder ein Archiv führen willst.

## Warum der Dateiname allein zu wenig ist

Zwei Unterordner können jeweils eine `text.md` enthalten. Entfernt dein Vergleich die Ordnernamen, genügt eine einzige gesicherte Datei, damit beide als vorhanden erscheinen.

```javascript
const erwartet = new Set(["wien/text.md", "graz/text.md"]);
const vorhanden = new Set(["wien/text.md"]);

console.log([...erwartet.difference(vorhanden)]);
// ["graz/text.md"]
```

Lege vor dem Vergleich fest, welches Zeichen die Verzeichnisse trennt und ob deine Daten mit `./` beginnen. Vermeide pauschales Kleinschreiben, wenn das Dateisystem zwischen `Text.md` und `text.md` unterscheidet.

## Reicht ein leeres Ergebnis als Kontrolle?

Ein leeres Ergebnis bedeutet, dass jeder erwartete Pfad im Backup vorkommt. Über den Inhalt sagt das noch nichts aus. Eine ältere Aufnahme mit demselben Namen fällt durch diesen Vergleich. Dafür brauchst du zusätzlich einen Inhaltsvergleich.

Geht es nur um die Vollständigkeit der Pfadliste, kannst du [mit isSubsetOf() eine Teilmenge prüfen](https://oliverjessner.at/blog/2026-12-25-set-issubsetof-in-javascript-eine-teilmenge-pruefen/). Für einen Bericht über Änderungen in beiden Richtungen eignet sich [symmetricDifference()](https://oliverjessner.at/blog/2026-12-25-set-symmetricdifference-zwei-listen-in-javascript-vergleichen/).
