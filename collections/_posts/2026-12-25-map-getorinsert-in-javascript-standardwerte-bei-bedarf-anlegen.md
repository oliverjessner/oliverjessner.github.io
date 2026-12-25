---
layout: post
title: 'Map.getOrInsert() in JavaScript – Standardwerte bei Bedarf anlegen'
meta_title: 'Map.getOrInsert() – Standardwerte in JavaScript setzen'
date: 2026-12-25 22:56:26 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - software-development
description: 'Wie du mit getOrInsert() Werte in einer Map sammelst, vorhandene Einträge behältst und mit getOrInsertComputed() unnötige Berechnungen vermeidest'
thumbnail: /assets/images/gen/blog/map-getorinsert-in-javascript-standardwerte-bei-bedarf-anlegen/header_thumbnail.webp
image: /assets/images/gen/blog/map-getorinsert-in-javascript-standardwerte-bei-bedarf-anlegen/header.webp
image_alt: 'Einmal anlegen – Ein Schlüsselbrett mit farbigen Anhängern und einem freien Fach'
image_width: 1280
image_height: 720
faq:
    - question: 'Ersetzt getOrInsert() den Wert bei einem Treffer?'
      answer: 'Ein bestehender Wert bleibt erhalten. Zum Ersetzen verwendest du set(). Bei einem gespeicherten Array kannst du direkt das zurückgegebene Array verändern.'
    - question: 'Warum landen Artikel verschiedener Ausgaben im selben Array?'
      answer: 'Das passiert, wenn du für mehrere neue Schlüssel dasselbe Array als Standardwert übergibst. Erzeuge für jeden fehlenden Schlüssel ein neues Array, zum Beispiel mit getOrInsertComputed(nummer, () => []).'
    - question: 'Kann ich in einer WeakMap eine Ausgabennummer als Schlüssel verwenden?'
      answer: 'Eine Zahl ist als WeakMap-Schlüssel ungeeignet. Verwende für numerische Ausgabennummern eine Map. Für eine WeakMap eignen sich unter anderem die jeweiligen Ausgabeobjekte.'
socialmedia:
    - 'Die erste Meldung legt eine Liste an. Die nächste landet im selben Array. Wie Map.getOrInsert() beim Aufbau eines Archivs hilft.'
    - 'Ein einmaliger Eintrag, zwei Funktionsaufrufe? Der Unterschied zwischen getOrInsert() und getOrInsertComputed() wird bei der Initialisierung sichtbar.'
    - 'Eine Map enthält den Wert undefined. Warum getOrInsert() dann keinen Standardwert einsetzt und der Operator ?? schon.'
news: false
pinned: false
ads: true
---

Für jede Ausgabe eines Magazins soll eine eigene Artikelliste entstehen. Trifft der erste Titel ein, brauchst du ein leeres Array. Beim zweiten Titel derselben Ausgabe willst du genau dieses Array wiederfinden. Mit `getOrInsert()` erledigst du beide Fälle in einer Zeile.

## Einen Eintrag lesen oder neu anlegen

Die [Methode Map.prototype.getOrInsert()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) prüft, ob der Schlüssel vorhanden ist. Bei einem Treffer bekommst du den gespeicherten Wert zurück. Fehlt der Schlüssel, legt die Methode den übergebenen Standardwert ab und gibt ihn zurück.

```javascript
const ausgaben = new Map();

function eintragen(nummer, titel) {
    ausgaben.getOrInsert(nummer, []).push(titel);
}

eintragen(12, "Nachtzug");
eintragen(13, "Fahrplan");
eintragen(12, "Pegelstände");

console.log(ausgaben.get(12)); // ["Nachtzug", "Pegelstände"]
console.log(ausgaben.get(13)); // ["Fahrplan"]
```

Die zweite Meldung für Ausgabe 12 landet im bereits gespeicherten Array. Der Aufruf von `push()` verändert dieses Array. `getOrInsert()` selbst überschreibt keinen vorhandenen Eintrag.

Das ist praktisch, wenn die Artikel nach und nach eintreffen. Liegt die vollständige Liste bereits vor, kannst du sie auch [in einem Durchlauf mit Map.groupBy() gruppieren](https://oliverjessner.at/blog/2026-12-25-map-groupby-in-javascript-objekte-als-schluessel-nutzen/).

## Wann lohnt sich getOrInsertComputed()?

Das Arrayliteral `[]` im ersten Beispiel wird bei jedem Aufruf ausgewertet. Für eine aufwendigere Initialisierung kannst du [getOrInsertComputed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsertComputed) eine Funktion übergeben. Sie bekommt den fehlenden Schlüssel als Argument.

```javascript
const verzeichnis = new Map();
let angelegt = 0;

function neueAusgabe(nummer) {
    angelegt++;
    return { nummer, titel: [], stand: "Entwurf" };
}

const erste = verzeichnis.getOrInsertComputed(12, neueAusgabe);
const zweite = verzeichnis.getOrInsertComputed(12, neueAusgabe);

console.log(erste === zweite); // true
console.log(angelegt);         // 1
```

Bei `verzeichnis.getOrInsert(12, neueAusgabe(12))` würde die Funktion auch für den zweiten Aufruf laufen. Ob du den Funktionsnamen oder das Ergebnis des Funktionsaufrufs übergibst, macht hier den Unterschied.

## Zählt undefined als vorhandener Wert?

```javascript
const plan = new Map([["Titelbild", undefined]]);

console.log(plan.getOrInsert("Titelbild", "Standardbild")); // undefined
console.log(plan.has("Titelbild"));                         // true
console.log(plan.get("Titelbild") ?? "Standardbild");       // "Standardbild"
```

Die Map kann zwischen einem fehlenden Eintrag und einem ausdrücklich gespeicherten `undefined` unterscheiden. Der Operator `??` setzt für `null` und `undefined` einen Ersatzwert ein und lässt die Map unverändert.

## Was gilt für WeakMap?

Auch eine WeakMap bietet [getOrInsert()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/getOrInsert) und [getOrInsertComputed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/getOrInsertComputed). Als Schlüssel kannst du beispielsweise ein konkretes Artikelobjekt verwenden und dafür die zuletzt geöffnete Ansicht speichern.

```javascript
const ansichten = new WeakMap();
const artikel = { titel: "Nachtzug" };

const zustand = ansichten.getOrInsert(artikel, { seite: 1 });
zustand.seite++;

console.log(ansichten.get(artikel).seite); // 2
```

Ein erneut eingelesenes Objekt mit demselben Titel wäre ein anderer Schlüssel. Wenn du später [mehrere Ausgaben im Archiv zusammenführst](https://oliverjessner.at/blog/2026-12-25-iterator-concat-in-javascript-mehrere-datenquellen-verbinden/), bietet sich für die dauerhafte Zuordnung eine Map mit stabilen Artikel-IDs an.
