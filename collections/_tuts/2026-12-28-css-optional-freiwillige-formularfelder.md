---
layout: post
title: 'CSS :optional – Freiwillige Eingaben richtig markieren'
meta_title: 'CSS :optional – Freiwillige Formularfelder gestalten'
date: 2026-12-28 11:47:38 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - css-snapshot
    - css
    - web-development
cluster:
    css-snapshot:
        section: jahr-2026
        order: 10
description: 'Woran erkennt CSS eine freiwillige Angabe? Probiere den Wechsel zwischen Abholung und Versand aus und beobachte die Anforderungen an das Feld'
thumbnail: /assets/images/gen/blog/css-optional-freiwillige-formularfelder/header_thumbnail.webp
image: /assets/images/gen/blog/css-optional-freiwillige-formularfelder/header.webp
image_alt: 'Freie Wahl – Zwei farbige Wege verzweigen sich'
image_width: 1280
image_height: 720
faq:
    - question: 'Was wählt :optional aus?'
      answer: 'Bei den unterstützten Formularfeldern trifft der Selektor zu, wenn die Eingabe nicht vorgeschrieben ist.'
    - question: 'Kann ein freiwilliges Feld ungültig sein?'
      answer: 'Ja. Sobald ein Wert vorhanden ist, können Regeln wie pattern oder ein vorgeschriebenes Format greifen.'
    - question: 'Prüft inputmode die Ziffern?'
      answer: 'inputmode gibt einen Hinweis zur gewünschten Tastatur. Das Muster im Beispiel prüft die vier Ziffern.'
socialmedia:
    - 'Die Postleitzahl ist freiwillig und trotzdem ungültig. Probier den Wert 123 aus.'
    - 'Ein Häkchen ändert die Versandart. Welche drei Stellen müssen im Formular darauf reagieren?'
    - 'Eine führende Null gehört zur Postleitzahl. Deshalb bekommt das Feld hier eine Zifferntastatur und bleibt ein Textfeld.'
news: false
pinned: false
ads: true
---

Bei Abholung darf die Postleitzahl für die regionale Zuordnung leer bleiben. Für den Postversand brauchst du sie. Mit `:optional` zeigst du an, welche Regel im Moment gilt.

## Ein einziges Feld für zwei Fälle

Die Checkbox steht für den Versand. Solange sie leer ist, kann der Kunde die Postleitzahl auslassen. Unser Formular erwartet bei einer Angabe genau vier Ziffern.

```html
<label><input id="versand" type="checkbox"> Postversand statt Abholung</label>
<p>
    <label for="plz">Postleitzahl (<span id="art">freiwillig</span>)</label>
    <input id="plz" inputmode="numeric" pattern="[0-9]{4}" autocomplete="off">
</p>
```

```css
#plz:optional {
    border: 2px dashed #53676b;
}

#plz:required {
    border: 2px solid #005b50;
}
```

[`:optional`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:optional) passt hier auf das Eingabefeld ohne `required`. Die gestrichelte Linie unterstützt die Beschriftung. Wir beschränken den Selektor auf `#plz`, damit die freiwillige Checkbox keinen neuen Rahmen bekommt.

## Beim Umschalten das Attribut ändern

```javascript
const versand = document.querySelector("#versand");
const plz = document.querySelector("#plz");
const art = document.querySelector("#art");

function aendern() {
    plz.required = versand.checked;
    art.textContent = plz.required ? "Pflichtfeld" : "freiwillig";
}

versand.addEventListener("change", aendern);
aendern();
```

Die Eigenschaft `required` steuert die tatsächliche Anforderung. CSS folgt dem neuen Zustand. Gleichzeitig passt die Funktion den Text im Label an. Der Aufruf direkt nach dem Registrieren des Ereignisses berücksichtigt auch eine bereits ausgewählte Versandart.

## Freiwillig und trotzdem ungültig

[Probier die drei Fälle aus](/assets/examples/css-snapshot-2026/optional.html). Ohne Versand und ohne Postleitzahl ist die Eingabe zulässig. Setze das Häkchen, dann fehlt die Pflichtangabe. Entferne das Häkchen wieder und gib `123` ein. Jetzt darf das Feld zwar leer bleiben, der eingetragene Wert verletzt aber das vorgegebene Muster.

Für Postleitzahlen eignet sich hier ein Textfeld mit `inputmode="numeric"`. Die Bildschirmtastatur kann Ziffern anbieten und eine führende Null bleibt erhalten. Das Muster übernimmt die Prüfung.

Ob eine Eingabe freiwillig ist, sagt also wenig über ihre [Gültigkeit](https://oliverjessner.at/blog/2026-12-28-css-valid-formular-und-einzelfeld-pruefen/) aus. Den Gegenfall mit [`:required`](https://oliverjessner.at/blog/2026-12-28-css-required-pflichtfelder-kennzeichnen/) kannst du im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) separat ausprobieren.
