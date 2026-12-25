---
layout: post
title: 'Error.isError() in JavaScript – Echte Fehlerobjekte erkennen'
meta_title: 'Error.isError() – Fehler in JavaScript erkennen'
date: 2026-12-25 22:56:44 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du mit Error.isError() echte Fehlerobjekte erkennst, warum instanceof bei einem iframe scheitern kann und was im catch-Block ankommt'
thumbnail: /assets/images/gen/blog/error-iserror-in-javascript-echte-fehlerobjekte-erkennen/header_thumbnail.webp
image: /assets/images/gen/blog/error-iserror-in-javascript-echte-fehlerobjekte-erkennen/header.webp
image_alt: 'Echte Fehler – Eine Lupe hebt ein rotes Ausrufezeichen hervor'
image_width: 1280
image_height: 720
faq:
    - question: 'Erkennt Error.isError() auch selbst definierte Fehler?'
      answer: 'Ja. Eine Instanz einer Klasse, die Error erweitert und den Basiskonstruktor aufruft, wird als Fehler erkannt.'
    - question: 'Was liefert Error.isError() bei einer DOMException?'
      answer: 'Im Browser wird auch eine DOMException als Fehler erkannt. Über ihre Eigenschaft name kannst du etwa einen AbortError von anderen Fehlerarten unterscheiden.'
    - question: 'Kann ich damit prüfen, ob eine JSON-Fehlermeldung echt ist?'
      answer: 'Eine aus JSON gelesene Meldung ist gewöhnlich ein Datenobjekt. Prüfe bei einer API-Antwort die vereinbarten Felder und den Status der Antwort. Error.isError() erkennt das Laufzeitobjekt.'
socialmedia:
    - 'Ein TypeError aus dem iframe fällt bei instanceof Error durch. Warum zwei Fenster zwei verschiedene Error-Konstruktoren haben.'
    - 'Object.create(Error.prototype) besteht die Prüfung mit instanceof. Mit Error.isError() fällt der Nachbau auf.'
    - 'Ein catch-Block kann auch null erhalten. Wie du beim Import eine Fehlermeldung ausgibst, ohne beim Lesen von message gleich den nächsten Fehler zu erzeugen.'
news: false
pinned: false
ads: true
---

Eine Vorschau läuft in einem iframe. Dort wirft eine Funktion einen `TypeError`. Im Hauptfenster kommt der Fehler an, doch `fehler instanceof Error` liefert `false`. Wie kann ein TypeError diese Prüfung verfehlen?

## Was Error.isError() in JavaScript erkennt

[Error.isError()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/isError) aus [ECMAScript 2026](https://oliverjessner.at/category/ecmascript/) prüft, ob ein Wert intern als Fehlerobjekt gekennzeichnet ist. Eine Eigenschaft namens `message` oder der passende Prototyp allein reichen dafür nicht aus.

```javascript
const echt = new TypeError("Titel fehlt");
const meldung = { name: "TypeError", message: "Titel fehlt" };
const nachbau = Object.create(Error.prototype);

console.log(Error.isError(echt));    // true
console.log(Error.isError(meldung)); // false
console.log(Error.isError(nachbau)); // false

console.log(nachbau instanceof Error); // true
```

Beim Nachbau findet `instanceof` den erwarteten Prototyp in der Kette. Trotzdem wurde beim Anlegen kein Error-Konstruktor ausgeführt. Genau der umgekehrte Fall tritt bei einem Fehler aus einem anderen Fenster auf.

## Ein Fehler aus einem iframe

Das Beispiel kannst du in der Browserkonsole einer geladenen Seite ausprobieren. Es legt ein leeres iframe mit derselben Herkunft an, verwendet kurz dessen `TypeError`-Konstruktor und entfernt das iframe wieder.

```javascript
const rahmen = document.createElement("iframe");
document.body.append(rahmen);

try {
    const FremderFehler = rahmen.contentWindow.TypeError;
    const fehler = new FremderFehler("Vorschau fehlt");

    console.log(fehler instanceof FremderFehler); // true
    console.log(fehler instanceof Error);         // false
    console.log(Error.isError(fehler));           // true
} finally {
    rahmen.remove();
}
```

Jedes Fenster hat seine eigenen eingebauten Konstruktoren. Der Begriff dafür ist **Realm**. Der Prototyp des Hauptfensters taucht in der Kette des fremden Fehlers nicht auf. `Error.isError()` kommt bei beiden Konstruktoren zum gewünschten Ergebnis.

## Welche Werte können im catch-Block landen?

JavaScript erlaubt es, auch einen String, ein Objekt oder `null` zu werfen. Selbst ein abgelehntes Promise kann einen beliebigen Grund haben. Wenn du beim Import eine Meldung anzeigen willst, musst du deshalb zuerst klären, was du erhalten hast.

```javascript
function beschreibe(grund) {
    if (Error.isError(grund)) return grund.message;
    if (typeof grund === "string") return grund;
    return "Import fehlgeschlagen";
}

console.log(beschreibe(new Error("Spalte fehlt"))); // Spalte fehlt
console.log(beschreibe("Datei leer"));              // Datei leer
console.log(beschreibe(null));                      // Import fehlgeschlagen
```

Bei einer [asynchron geladenen Liste mit Array.fromAsync()](https://oliverjessner.at/blog/2026-12-25-array-fromasync-in-javascript-asynchrone-daten-sammeln/) kannst du diese Funktion im `catch`-Block aufrufen. Wenn der Import sowohl direkt werfen als auch ein abgelehntes Promise liefern kann, lässt sich die Behandlung [mit Promise.try() bündeln](https://oliverjessner.at/blog/2026-12-25-promise-try-in-javascript-synchrone-und-asynchrone-fehler-abfangen/).
