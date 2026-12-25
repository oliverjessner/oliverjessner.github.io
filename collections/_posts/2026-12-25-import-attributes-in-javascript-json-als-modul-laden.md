---
layout: post
title: 'Import Attributes in JavaScript – JSON als Modul laden'
meta_title: 'JavaScript Import Attributes – JSON als Modul laden'
date: 2026-12-25 20:18:54 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du JSON mit Import Attributes statisch und dynamisch in JavaScript lädst und warum beim Import im Browser auch der MIME-Typ stimmen muss'
thumbnail: /assets/images/gen/blog/import-attributes-in-javascript-json-als-modul-laden/header_thumbnail.webp
image: /assets/images/gen/blog/import-attributes-in-javascript-json-als-modul-laden/header.webp
image_alt: 'Daten importieren – Eine Papierseite mit geschweiften Klammern liegt im Posteingang'
image_width: 1280
image_height: 720
faq:
    - question: 'Was ist der Unterschied zwischen with und assert beim JSON-Import?'
      answer: 'Ältere Beispiele verwenden die frühere Syntax für Import Assertions mit assert. Die standardisierte Syntax für Import Attributes verwendet with. Prüfe bei alten Laufzeitumgebungen, welche Form sie verstehen.'
    - question: 'Kann ich eine einzelne Stadt mit einem benannten Import laden?'
      answer: 'Ein JSON-Modul stellt einen Standardexport bereit. Importiere das Objekt und greife anschließend auf die gewünschte Eigenschaft zu.'
    - question: 'Was passiert bei ungültigem JSON?'
      answer: 'Ein statischer Import kann bereits das Laden des abhängigen Moduls verhindern. Bei import() kannst du die Ablehnung mit try und await oder mit catch() behandeln.'
socialmedia:
    - 'Die JSON-Datei öffnet sich im Browser, beim Import gibt es einen Fehler. Ein Blick auf den Content-Type kann die Ursache zeigen.'
    - 'Einmal steht with direkt hinter dem Pfad, einmal im zweiten Argument. So unterscheiden sich statische und dynamische JSON-Importe.'
    - 'Warum steckt Graz bei import() plötzlich unter default? Zwei kleine Dateien zeigen, wie ein JSON-Modul seine Daten bereitstellt.'
news: false
pinned: false
ads: true
---

Eine kleine Website zeigt für jede Stadt den passenden Namen und die Vorwahl an. Die Daten liegen lokal in `orte.json`. Mit Import Attributes kannst du diese Datei in JavaScript als JSON-Modul laden. Im Browser entscheidet auch die Antwort des Servers, ob der Import gelingt.

## Eine JSON-Datei statisch importieren

Lege zwei Dateien im selben Ordner an. Die erste heißt `orte.json` und enthält die folgenden Daten. Die Vorwahl bleibt ein String, damit ihre führende Null erhalten bleibt.

```json
{
    "wien": { "name": "Wien", "vorwahl": "01" },
    "graz": { "name": "Graz", "vorwahl": "0316" }
}
```

Die zweite Datei heißt `app.mjs`. Das Schlüsselwort `with` leitet die [Importattribute](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with) aus [ECMAScript 2025](https://oliverjessner.at/category/ecmascript/) ein. Mit `type: "json"` gibst du an, welche Art von Modul du erwartest.

```javascript
import orte from "./orte.json" with { type: "json" };

console.log(orte.graz.name);    // Graz
console.log(orte.graz.vorwahl); // 0316
```

Starte das Beispiel mit `node app.mjs` in einer Version von Node.js, die [JSON-Module mit Importattributen](https://nodejs.org/api/esm.html#import-attributes) unterstützt. Für JSON verlangt Node.js die Typangabe. Das Modul stellt seinen Inhalt als Standardexport bereit. Du kannst direkt auf `orte.graz` zugreifen. Ein weiterer Aufruf von `JSON.parse()` wäre hier überflüssig.

## JSON erst bei Bedarf mit import() laden

Wenn die Daten erst beim Öffnen einer Detailansicht gebraucht werden, kannst du die Datei dynamisch importieren. Ersetze den Inhalt von `app.mjs` für diese Variante durch das nächste Beispiel.

```javascript
async function vorwahl(stadt) {
    const modul = await import("./orte.json", {
        with: { type: "json" }
    });

    return modul.default[stadt]?.vorwahl ?? null;
}

console.log(await vorwahl("wien")); // 01
console.log(await vorwahl("linz")); // null
```

Beim [dynamischen Import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) steht `with` als Eigenschaft im zweiten Argument. Das Promise liefert ein Modulobjekt. Dessen Eigenschaft `default` enthält die Daten. Eine unbekannte Stadt ergibt hier `null`. Scheitert dagegen das Laden der Datei, wird das Promise abgelehnt.

## Warum der Import im Browser trotzdem scheitern kann

Binde `app.mjs` im Browser mit `<script type="module" src="./app.mjs"></script>` ein und rufe die Seite über einen Webserver auf. Öffne bei einem Fehler den Netzwerkbereich der Entwicklertools und suche nach `orte.json`.

1. Prüfe, ob die angeforderte URL stimmt. Der relative Pfad bezieht sich auf das importierende Modul.
2. Sieh dir die Antwort an. Manche Server liefern für unbekannte Pfade die Startseite mit Status 200 aus.
3. Kontrolliere den Header `Content-Type`. Für die Beispieldatei passt `application/json`. Die Endung `.json` allein genügt dem Browser nicht.

Das Attribut beschreibt den erwarteten Modultyp. Es prüft keine einzelnen Felder. Wenn ein Ort zwingend eine Vorwahl braucht, kannst du die Einträge nach dem Import [mit every() auf Vollständigkeit prüfen](https://oliverjessner.at/blog/2026-12-25-iterator-every-in-javascript-alle-zeilen-pruefen/). Für häufig wechselnde Daten, die bei jeder Anfrage neu geladen werden sollen, gibt dir `fetch()` mehr Kontrolle über die Abfrage. Wenn eine Funktion wahlweise einen eingegebenen JSON-Text oder eine externe Quelle verarbeitet, kannst du [beide Fehlerarten mit Promise.try() behandeln](https://oliverjessner.at/blog/2026-12-25-promise-try-in-javascript-synchrone-und-asynchrone-fehler-abfangen/).
