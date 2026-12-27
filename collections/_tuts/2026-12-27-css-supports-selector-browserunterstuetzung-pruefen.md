---
layout: post
title: 'CSS @supports selector() – Einen Selektor vorab prüfen'
meta_title: 'CSS @supports selector() – Unterstützung prüfen'
date: 2026-12-27 11:27:44 +0100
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
        section: jahr-2025
        order: 2
description: 'So testest du mit @supports selector(), ob der Browser eine CSS-Regel versteht, und hältst das Formular auch ohne :has() bedienbar'
thumbnail: /assets/images/gen/blog/css-supports-selector-browserunterstuetzung-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/css-supports-selector-browserunterstuetzung-pruefen/header.webp
image_alt: 'Passt die Form? – Ein Dreieck vor der passenden Aussparung'
image_width: 1280
image_height: 720
faq:
    - question: 'Prüft selector(), ob ein Element existiert?'
      answer: 'Die Bedingung fragt nach der Unterstützung des Selektors. Sie kann auch auf einer leeren Seite zutreffen.'
    - question: 'Wie teste ich eine unbekannte Pseudoklasse?'
      answer: 'Gib sie in einer eigenen selector()-Abfrage an. Ohne Unterstützung bleibt der zugehörige Block inaktiv.'
    - question: 'Was passiert in einem Browser ohne @supports?'
      answer: 'Er überspringt den Block. Deshalb stehen die bedienbaren Grundstile außerhalb der Abfrage.'
socialmedia:
    - 'Die Checkbox ist leer, CSS.supports meldet trotzdem true. Beide Ergebnisse passen zusammen.'
    - 'Eine erfundene Pseudoklasse zeigt, welche Stile ein Browser bei @supports auslässt.'
    - 'Wann ist @supports selector() sinnvoll? Bei einer einzigen Hervorhebung kannst du dir die Abfrage oft sparen.'
news: false
pinned: false
ads: true
---

Ein Häkchen am Formular funktioniert überall. Die farbige Markierung der ganzen Zeile braucht dagegen `:has()`. Mit `@supports selector()` kannst du genau diese Schreibweise abfragen.

## Eine Checkbox mit zwei Darstellungen

Das Label enthält die Checkbox und ihren Text. Die Grundregel umrahmt die gesamte Zeile. Damit ist die anklickbare Fläche auch dann erkennbar, wenn die zweite Regel wegfällt.

```html
<label class="abo">
    <input type="checkbox">
    Fahrplanänderungen per E-Mail erhalten
</label>
```

```css
.abo {
    display: block;
    padding: 1rem;
    border: 2px solid #53676b;
}

@supports selector(label:has(> input:checked)) {
    .abo:has(> input:checked) {
        border-color: #006356;
        background: #d3eee2;
    }
}
```

Die Bedingung in [`@supports`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@supports) prüft, ob der Browser den angegebenen Selektor unterstützt. Sie ist schon erfüllt, bevor jemand das Häkchen setzt. Erst die Regel im Block prüft, ob die Checkbox im aktuellen Dokument ausgewählt ist.

[Probiere den Unterschied im Formular aus](/assets/examples/css-snapshot-2025/supports-selector.html). Ersetze über den Schalter die Abfrage durch `selector(label:unbekannt)`. Das Häkchen funktioniert weiterhin. Die farbige Fläche fällt weg, weil der Browser den ganzen Block auslässt.

## Brauche ich dafür überhaupt @supports?

Für diese einzelne Hervorhebung kannst du die innere Regel auch allein stehen lassen. Ein Browser, der den Selektor nicht versteht, verwirft sie ohnehin. Interessant wird die Abfrage, wenn auch andere Regeln von derselben Fähigkeit abhängen.

Wenn du etwa den Abstand aller Optionen verkleinern willst, sobald farbige Flächen die Gruppen trennen, lege die Abstandsregel in denselben Block. So gehen die beiden Änderungen gemeinsam in Kraft.

## Dieselbe Frage in JavaScript stellen

`selector()` kann auch die Schreibweise einer bestimmten Variante prüfen. Mit `@supports selector(li:not(.entwurf, .archiviert))` fragst du gezielt nach der [Liste mit mehreren Ausnahmen](https://oliverjessner.at/blog/2026-12-26-css-not-mehrere-ausnahmen-im-selektor-festlegen/). Die einfachere Form `:not(.entwurf)` würde diese Frage offenlassen.

```javascript
const kannAuswahl = CSS.supports("selector(label:has(> input:checked))");
```

Ein `true` sagt dir noch nichts über die vorhandenen Eingabefelder. Dafür brauchst du eine DOM-Abfrage wie `document.querySelector(".abo:has(> input:checked)")`.

Die [Versandarten mit :has()](https://oliverjessner.at/blog/2026-12-26-css-has-gewaehlte-optionen-im-formular-hervorheben/) zeigen die Markierung im vollständigen Formular. Im [Jahrgang 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) findest du außerdem die [Abfrage für Schrifttechniken](https://oliverjessner.at/blog/2026-12-27-css-font-tech-variable-schriften-pruefen/).
