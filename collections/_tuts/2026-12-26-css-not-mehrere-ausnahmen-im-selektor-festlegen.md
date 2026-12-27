---
layout: post
title: 'CSS :not() – Mehrere Ausnahmen im Selektor festlegen'
meta_title: 'CSS :not() – Mehrere Klassen und Elemente ausschließen'
date: 2026-12-26 23:54:50 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 9
categories:
    - css-snapshot
    - css
    - web-development
description: 'Wie du mit :not() Ausnahmen kombinierst, ganze Teilbäume ausnimmst und den Unterschied zwischen :not(.a, .b) und :not(.a.b) erkennst'
thumbnail: /assets/images/gen/blog/css-not-mehrere-ausnahmen-im-selektor-festlegen/header_thumbnail.webp
image: /assets/images/gen/blog/css-not-mehrere-ausnahmen-im-selektor-festlegen/header.webp
image_alt: 'Mit Ausnahmen – Neben einem Papierquadrat mit rundem Ausschnitt liegt ein Kreis'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie schließe ich in CSS mehrere Klassen aus?'
      answer: 'Trenne die Klassen in :not() mit Kommas. Mit :not(.entwurf, .archiviert) bleiben nur Elemente übrig, die keine der beiden Klassen tragen.'
    - question: 'Welche Spezifität hat li:not(.a, .b)?'
      answer: 'Das stärkste Argument in der Liste trägt 0-1-0 bei. Zusammen mit li ergibt das 0-1-1.'
    - question: 'Was passiert bei einem ungültigen Argument in :not()?'
      answer: 'Ein ungültiger Eintrag macht die gesamte :not()-Funktion ungültig. Falls du eine fehlertolerante Liste brauchst, kannst du die Alternativen in :is() gruppieren.'
socialmedia:
    - 'Drei Treffer statt einem. Zwischen :not(.entwurf, .archiviert) und :not(.entwurf.archiviert) liegt ein kleines Komma mit großer Wirkung.'
    - 'Warum erwischt :not(nav) a auch Links im Menü? Manchmal reicht schon der body als passender Vorfahr.'
    - 'Zwei :not()-Aufrufe und eine Liste mit Komma können dieselben Elemente treffen. Für die Spezifität macht die Schreibweise trotzdem einen Unterschied.'
news: false
pinned: false
ads: true
---

In der Redaktionsliste sollen Entwürfe und archivierte Beiträge keine Markierung bekommen. Entfernst du ein Komma aus dem Selektor, sind plötzlich drei von vier Einträgen hervorgehoben.

## Zwei Klassen mit :not() ausschließen

Für das Beispiel gibt es einen aktuellen Beitrag, einen Entwurf, einen archivierten Beitrag und einen Entwurf im Archiv. Damit siehst du alle vier Kombinationen der beiden Klassen.

```html
<ul class="beitraege">
    <li>Fahrplan</li>
    <li class="entwurf">Interview (Entwurf)</li>
    <li class="archiviert">Rückblick (Archiv)</li>
    <li class="entwurf archiviert">Notizen (Entwurf im Archiv)</li>
</ul>
```

```css
.beitraege li:not(.entwurf, .archiviert) {
    background: #d3eee2;
    border-inline-start: .4rem solid #006356;
    font-weight: 700;
}
```

Lies den Inhalt der Klammer zuerst. `.entwurf, .archiviert` trifft zu, sobald mindestens eine der beiden Klassen am Listeneintrag steht. Die Pseudoklasse [`:not()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:not) kehrt dieses Ergebnis um. Nur der Fahrplan bekommt die Markierung.

## Was ändert sich ohne Komma?

```css
.beitraege li:not(.entwurf.archiviert) {
    background: #d3eee2;
    border-inline-start: .4rem solid #006356;
    font-weight: 700;
}
```

`.entwurf.archiviert` beschreibt ein Element, das beide Klassen gleichzeitig trägt. Das trifft ausschließlich auf die Notizen zu. Beim Interview fehlt die Archivklasse und beim Rückblick die Entwurfsklasse. Beide rutschen deshalb durch den Filter.

[Entferne das Komma im Beispiel](/assets/examples/css-snapshot-2024/not.html) und beobachte den Zähler unter der Liste. Für vier Zeilen lässt sich das Ergebnis noch gut im Kopf durchgehen.

| Beitrag | `:not(.entwurf, .archiviert)` | `:not(.entwurf.archiviert)` |
| --- | --- | --- |
| Fahrplan | markiert | markiert |
| Interview | ausgenommen | markiert |
| Rückblick | ausgenommen | markiert |
| Notizen | ausgenommen | ausgenommen |

## Warum :not(nav) a auch Links im Menü trifft

Bei verschachtelten Elementen ist entscheidend, wo die Klammer sitzt. Angenommen, du willst im Artikel alle Links unterstreichen, die außerhalb einer Navigation stehen.

```css
.artikel a:not(nav a) {
    text-decoration: underline;
}
```

Die Prüfung bezieht sich direkt auf den Link. Wenn er irgendwo innerhalb eines `nav` liegt, erfüllt er die Ausnahme `nav a`. Bei `:not(nav) a` genügt dagegen irgendein Vorfahr, der kein `nav` ist. Schon `body` kann die Bedingung für einen Link mitten im Menü erfüllen.

## Gleiche Treffer, anderes Gewicht

`:not(.entwurf):not(.archiviert)` liefert dieselben Treffer wie die Liste mit Komma. Für die [Spezifität](https://www.w3.org/TR/selectors-4/#specificity-rules) zählen bei zwei getrennten Aufrufen aber beide Klassen. Bei der Liste zählt nur das stärkste Argument.

Wie diese Rechnung funktioniert, zeigt das [Beispiel zu :is()](https://oliverjessner.at/blog/2026-12-26-css-is-selektoren-buendeln-und-spezifitaet-berechnen/) aus der [CSS-Reihe](https://oliverjessner.at/category/css-snapshot/). Wenn du eine Grenze für gleich mehrere Regeln brauchst, lohnt sich außerdem [@scope mit einer unteren Grenze](https://oliverjessner.at/blog/2026-12-26-css-scope-pseudoklasse-und-at-scope-wo-gilt-mein-selektor/).
