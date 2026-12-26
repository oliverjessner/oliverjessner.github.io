---
layout: post
title: 'Set.symmetricDifference() – Zwei Listen in JavaScript vergleichen'
meta_title: 'Set.symmetricDifference() – Unterschiede in JavaScript'
date: 2026-12-25 20:20:29 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit Set.symmetricDifference() alle Unterschiede zwischen zwei Dateilisten findest und gelöschte von neu hinzugekommenen Dateien trennst'
thumbnail: /assets/images/gen/blog/set-symmetricdifference-zwei-listen-in-javascript-vergleichen/header_thumbnail.webp
image: /assets/images/gen/blog/set-symmetricdifference-zwei-listen-in-javascript-vergleichen/header.webp
image_alt: 'Was ist anders? Zwei gerahmte Dias zeigen dasselbe Bergmotiv mit kleinen Unterschieden'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie prüfe ich, ob zwei Sets dieselben Werte enthalten?'
      answer: 'Bei gewöhnlichen Sets ist a.symmetricDifference(b).size === 0 genau dann wahr, wenn beide dieselben Werte enthalten. Die Einfügereihenfolge spielt dafür keine Rolle.'
    - question: 'Was unterscheidet symmetricDifference() von union()?'
      answer: 'union() behält auch gemeinsame Werte einmal. symmetricDifference() entfernt alle gemeinsamen Werte aus dem Ergebnis.'
    - question: 'Erkennt die Methode eine geänderte Datei mit gleichem Namen?'
      answer: 'Bei einer Liste aus Pfaden bleibt der Name auf beiden Seiten gleich. Um inhaltliche Änderungen zu erkennen, musst du die Datei zusätzlich untersuchen.'
socialmedia:
    - 'Welche Dateien sind neu, welche verschwunden? Set.symmetricDifference() liefert beide Arten von Änderungen in einem Set.'
    - 'Die symmetrische Differenz ist symmetrisch. Ihre Ausgabereihenfolge ist es nicht. Zwei Zeilen JavaScript machen den Unterschied sichtbar.'
    - 'Eine Umbenennung ergibt in einem Verzeichnisvergleich schnell zwei Änderungen. Was sich aus Dateinamen wirklich ableiten lässt.'
news: false
pinned: false
ads: true
---

Zwischen zwei Sicherungen ist `audio.wav` dazugekommen und `notiz.txt` verschwunden. Für die Übersicht im Änderungsprotokoll brauchst du zunächst beide Namen. `Set.prototype.symmetricDifference()` liefert alle Werte, die in genau einer der beiden Listen stehen.

## Was hat sich zwischen zwei Ständen geändert?

Die beiden Verzeichnisse enthalten jeweils drei Dateien. Zwei davon haben in beiden Verzeichnissen denselben Namen.

```javascript
const vorher = new Set(["text.md", "notiz.txt", "bild.webp"]);
const nachher = new Set(["text.md", "audio.wav", "bild.webp"]);

const geaendert = vorher.symmetricDifference(nachher);

console.log([...geaendert]); // ["notiz.txt", "audio.wav"]
console.log(geaendert.size); // 2
```

Die [symmetrische Differenz](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/symmetricDifference) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) lässt alle gemeinsamen Pfade weg. Willst du dagegen ein Verzeichnis aller bekannten Pfade anlegen, kannst du [beide Listen mit union() vereinen](https://oliverjessner.at/blog/2026-12-25-set-union-in-javascript-zwei-listen-ohne-duplikate-vereinen/).

Die Bezeichnung „symmetrisch“ bezieht sich auf die enthaltenen Werte. Auch `nachher.symmetricDifference(vorher)` enthält die beiden Dateinamen.

Bei der Ausgabe gibt es einen Unterschied. Zuerst kommen die exklusiven Werte der linken Seite, dann die der rechten. Drehst du den Aufruf um, steht `audio.wav` an erster Stelle.

## Aus zwei Dateinamen ein Änderungsprotokoll erstellen

Das Ergebnis trägt keine Information darüber, auf welcher Seite der Name stand. Solange du die beiden Ausgangslisten hast, genügt pro Pfad eine Abfrage.

```javascript
const protokoll = [...geaendert].map(pfad => ({
    pfad,
    status: nachher.has(pfad) ? "neu" : "entfernt"
}));

console.log(protokoll);
// [
//   { pfad: "notiz.txt", status: "entfernt" },
//   { pfad: "audio.wav", status: "neu" }
// ]
```

Dieser Schluss funktioniert, weil ein gemeinsamer Pfad nie in `geaendert` vorkommt. Ist ein Treffer in `nachher` enthalten, muss er im alten Stand gefehlt haben.

## Was passiert bei umbenannten Dateien?

Benennt jemand `notiz.txt` in `idee.txt` um, erscheinen im Protokoll zwei Einträge. Nur anhand der Namen lässt sich der Zusammenhang nicht feststellen. Um eine Umbenennung zu erkennen, kannst du einen zweiten Vergleich mit stabilen Datei-IDs anschließen, sofern die Quelle solche IDs mitliefert.

Für eine Oberfläche mit zwei getrennten Spalten ist es einfacher, die [Differenz mit difference() in beiden Richtungen](https://oliverjessner.at/blog/2026-12-25-set-difference-in-javascript-fehlende-eintraege-finden/) zu bilden. Dann stehen Zugänge und Abgänge von Anfang an getrennt zur Verfügung.
