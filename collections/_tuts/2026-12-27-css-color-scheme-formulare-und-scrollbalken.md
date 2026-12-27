---
layout: post
title: 'CSS color-scheme – Formulare im Dark Mode lesbar halten'
meta_title: 'CSS color-scheme für Formulare im Dark Mode'
date: 2026-12-27 11:27:43 +0100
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
        order: 9
description: 'Das Formular bleibt hell, obwohl deine Seite dunkel ist? So passt color-scheme die nativen Eingabefelder und Bedienelemente an'
thumbnail: /assets/images/gen/blog/css-color-scheme-formulare-und-scrollbalken/header_thumbnail.webp
image: /assets/images/gen/blog/css-color-scheme-formulare-und-scrollbalken/header.webp
image_alt: 'Hell im Dunkeln – Ein heller Lichtschalter auf dunklem Grund'
image_width: 1280
image_height: 720
faq:
    - question: 'Wo setze ich color-scheme?'
      answer: 'Für die ganze Seite eignet sich :root. Ein eigener Wert am Formular begrenzt die Wirkung auf diesen Bereich und seine Nachfahren.'
    - question: 'Was bedeutet light dark?'
      answer: 'Die Seite unterstützt beide Farbschemata. Der Browser kann die Präferenz des Nutzers berücksichtigen.'
    - question: 'Färbt color-scheme meinen eigenen Hintergrund um?'
      answer: 'Eine ausdrücklich gesetzte Hintergrundfarbe bleibt bestehen. Für eigene Flächen kannst du die Palette über eine Medienabfrage wechseln.'
socialmedia:
    - 'Ein dunkelblauer Fahrplan, ein blendend weißes Eingabefeld. Hier fehlt oft eine einzige CSS-Eigenschaft.'
    - 'Was ändert sich am Auswahlmenü, wenn du color-scheme an seinem Elternteil setzt?'
    - 'Dunkle Seite und helle Scrollleisten? Schau dir das Farbschema am Wurzelelement an.'
news: false
pinned: false
ads: true
---

Das Suchfeld im dunklen Fahrplan leuchtet weiß. Du hast dem Abschnitt schon eine dunkle Fläche und helle Schrift gegeben. Für die Bedienelemente braucht der Browser noch einen Hinweis.

## Das Farbschema eines Abschnitts festlegen

Wir lassen die Darstellung des Suchfelds und der Auswahlliste dem Browser. Das ist bei einem Menü angenehm, weil sich seine Bedienung je nach Gerät unterscheidet.

```html
<section class="suche">
    <label for="ort">Haltestelle</label>
    <input id="ort" type="search" value="Westbahnhof">
    <label for="zeit">Abfahrt</label>
    <select id="zeit">
        <option>Jetzt</option>
        <option>In 30 Minuten</option>
    </select>
</section>
```

```css
.suche {
    color-scheme: dark;
    background: #122e36;
    color: #fff8e8;
    padding: 1rem;
}

.suche input,
.suche select {
    display: block;
    font: inherit;
    width: 100%;
    height: auto;
    margin: .4rem 0 1rem;
    padding: .5rem;
}
```

Mit [`color-scheme: dark`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme) teilst du dem Browser mit, dass sich dieser Abschnitt für eine dunkle Darstellung eignet. Die Eigenschaft wird vererbt. Die Eingabefelder darin können so ihre nativen Farben anpassen. Größen und Abstände kommen weiterhin aus deinem Stylesheet.

[Schalte im Fahrplan auf helle Bedienelemente um](/assets/examples/css-snapshot-2025/color-scheme.html). Der dunkelblaue Abschnitt bleibt unverändert. Wie stark sich die Felder und das geöffnete Menü verändern, hängt von Browser und Betriebssystem ab.

## Beide Varianten für die ganze Seite anbieten

Wenn dein Design mit hellen und dunklen Farben funktioniert, kannst du beide am Wurzelelement erlauben.

```css
:root {
    color-scheme: light dark;
}
```

Der Browser kann damit das passende Schema wählen und auch die Seitendarstellung seiner Scrollleisten darauf abstimmen. Für eine frühe Angabe im Kopf der Seite gibt es zusätzlich `<meta name="color-scheme" content="light dark">`. Der Browser sieht sie bereits, bevor ein externes Stylesheet fertig geladen ist.

## Warum ein Feld trotzdem hell bleibt

Schau in den Entwicklertools nach einer eigenen Regel wie `input { background: white; }`. Die bleibt wirksam. Wenn du eine Fläche selbst festlegst, gib der Schrift eine dazu passende Farbe oder verwende die Systemfarben `Field` und `FieldText`.

Für die Farben des eigentlichen Fahrplans nutzt du [prefers-color-scheme](https://oliverjessner.at/blog/2026-12-27-css-prefers-color-scheme-helles-und-dunkles-design/). Beide Techniken gehören zum [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) und lassen sich unabhängig voneinander ausprobieren.
