---
layout: post
title: 'RegExp.escape() in JavaScript – Sonderzeichen wörtlich suchen'
meta_title: 'RegExp.escape() – Sonderzeichen in JavaScript maskieren'
date: 2026-12-25 20:19:14 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Mit RegExp.escape() suchst du nach C++ oder v1.2 in einem regulären Ausdruck. Wann du Eingaben maskieren solltest und wann includes() genügt'
thumbnail: /assets/images/gen/blog/regexp-escape-in-javascript-sonderzeichen-woertlich-suchen/header_thumbnail.webp
image: /assets/images/gen/blog/regexp-escape-in-javascript-sonderzeichen-woertlich-suchen/header.webp
image_alt: 'Wörtlich suchen – Eine Lupe vergrößert ein rotes Pluszeichen'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann ich RegExp.escape() auf ein fertiges RegExp-Objekt anwenden?'
      answer: 'Die Methode erwartet einen String. Für einen anderen Typ wirft sie einen TypeError. Ein fertiges Suchmuster enthält außerdem Regeln, die du in der Regel erhalten möchtest.'
    - question: 'Welche Sonderzeichen braucht ein normaler String-Vergleich?'
      answer: 'Bei includes() und === haben Pluszeichen, Punkte und Klammern keine besondere RegExp-Bedeutung. Übergebe dort den ursprünglichen Suchbegriff.'
    - question: 'Darf derselbe Gruppenname in zwei Alternativen stehen?'
      answer: 'Ja, wenn die benannten Gruppen in getrennten Alternativen stehen und im selben Durchlauf nur eine davon passen kann. So kannst du etwa bei zwei zulässigen Datumsformaten das Jahr unter demselben Namen auslesen.'
socialmedia:
    - 'Die Suche nach v1.2 findet v1x2. Die Suche nach C++ bricht ab. Wann RegExp.escape() die richtige Lösung ist.'
    - 'Warum beginnt ein maskiertes Wort mit einer Hexadezimalzahl? Das erste Zeichen von RegExp.escape() hat eine besondere Aufgabe.'
    - 'VERSION darf großgeschrieben sein, v1.2 muss exakt passen. Mit einem lokalen RegExp-Flag lässt sich beides in einem Muster kombinieren.'
news: false
pinned: false
ads: true
---

Du suchst im Archiv nach `v1.2` und bekommst auch Treffer für `v1x2`. Bei `C++` bricht die Suche sogar mit einem `SyntaxError` ab. Beide Fehler haben dieselbe Ursache. Der Suchtext ist ungeprüft Teil eines regulären Ausdrucks geworden.

## Einen Suchbegriff als Text in ein Muster einsetzen

Der Punkt in einem regulären Ausdruck steht standardmäßig für ein beliebiges Zeichen außer einem Zeilenumbruch. Das Pluszeichen wiederholt den vorangehenden Teil. Sollen beide Zeichen ihre wörtliche Bedeutung behalten, kannst du den Suchbegriff mit [RegExp.escape()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) maskieren.

```javascript
const begriff = "v1.2";
const ungenau = new RegExp(begriff);
const genau = new RegExp(RegExp.escape(begriff));

console.log(ungenau.test("v1x2")); // true
console.log(genau.test("v1x2"));   // false
console.log(genau.test("v1.2"));   // true
```

Für eine einfache Suche nach einem Teilstring wäre `text.includes(begriff)` kürzer. Ein regulärer Ausdruck lohnt sich, wenn ein Teil der Suche eine feste Regel hat und ein anderer Teil aus einer Eingabe kommt.

## Einen Archivtag mit frei gewähltem Namen suchen

Im Archiv steht vor einem Tag ein Doppelkreuz. Dahinter muss ein Leerraumzeichen folgen oder der Text enden. So soll `#C++` passen, `#C++17` dagegen nicht.

```javascript
function tagMuster(name) {
    return new RegExp("(?:^|\\s)#" + RegExp.escape(name) + "(?=\\s|$)", "u");
}

const sprache = tagMuster("C++");

console.log(sprache.test("Kurs #C++ Grundlagen")); // true
console.log(sprache.test("Kurs #C++17"));          // false
console.log(sprache.test("#C++"));                 // true
```

Maskiere **nur den variablen Teil**. Die beiden Grenzen gehören zur Suchregel. Würdest du das gesamte Muster an `RegExp.escape()` übergeben, suchte es auch nach den Klammern und anderen Zeichen der Regel. Die beiden Backslashes in `\\s` sind hier nötig, weil der Konstruktor das Muster als JavaScript-String bekommt.

Um den ersten passenden Beitrag in einem Archiv zu finden, erstellst du `sprache` einmal vor der Suche. Dann kannst du [mit find() bis zum ersten Treffer lesen](https://oliverjessner.at/blog/2026-12-25-iterator-find-in-javascript-den-ersten-passenden-wert-finden/) und für jeden Beitrag `sprache.test(beitrag.text)` aufrufen.

## Warum beginnt die Ausgabe mit einem Backslash?

```javascript
console.log(RegExp.escape("v1.2")); // \x761\.2
```

Die Folge `\x76` bezeichnet den Buchstaben v. Beginnt die Eingabe mit einem ASCII-Buchstaben oder einer Ziffer, maskiert die Methode auch dieses erste Zeichen. Beim Zusammensetzen kann so etwa eine führende Ziffer keinen direkt davorstehenden numerischen Rückverweis verlängern. Eine selbst gebaute Ersetzung für Punkt und Plus würde solche Fälle leicht übersehen.

## Nur einen Teil des Musters unabhängig von der Schreibweise prüfen

Bei einem Versionshinweis darf das Wort „Version“ beliebig geschrieben sein. Die Kennung dahinter muss exakt passen. Mit einem [lokalen RegExp-Modifikator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Modifier) kannst du das Flag `i` auf eine Gruppe beschränken.

```javascript
const kennung = RegExp.escape("v1.2");
const version = new RegExp("^(?i:version) " + kennung + "$");

console.log(version.test("VERSION v1.2")); // true
console.log(version.test("Version V1.2")); // false
```

Du kannst auch die Flags `m` und `s` lokal steuern. Die Unterstützung für diese Syntax und für `RegExp.escape()` solltest du in deiner Zielumgebung getrennt prüfen.
