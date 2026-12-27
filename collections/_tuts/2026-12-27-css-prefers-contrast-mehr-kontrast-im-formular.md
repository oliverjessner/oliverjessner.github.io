---
layout: post
title: 'CSS prefers-contrast – Mehr Kontrast im Formular'
meta_title: 'CSS prefers-contrast – Kontrast im Formular erhöhen'
date: 2026-12-27 11:27:40 +0100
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
        order: 10
description: 'Wie du Eingabefelder und Hinweise mit prefers-contrast: more deutlicher machst und die Einstellung von forced-colors unterscheidest'
thumbnail: /assets/images/gen/blog/css-prefers-contrast-mehr-kontrast-im-formular/header_thumbnail.webp
image: /assets/images/gen/blog/css-prefers-contrast-mehr-kontrast-im-formular/header.webp
image_alt: 'Mehr Kontrast – Eine Scheibe mit unterschiedlich kräftigen Streifen'
image_width: 1280
image_height: 720
faq:
    - question: 'Wann greift prefers-contrast: more?'
      answer: 'Wenn der Browser eine Präferenz für höheren Kontrast meldet.'
    - question: 'Misst prefers-contrast die Farben meiner Website?'
      answer: 'Die Abfrage liefert eine Präferenz. Das tatsächliche Verhältnis zwischen Text und Hintergrund musst du separat prüfen.'
    - question: 'Ist custom immer dasselbe wie more?'
      answer: 'Eine eigene Palette kann sich einer eindeutigen Zuordnung zu mehr oder weniger Kontrast entziehen. Dafür gibt es custom.'
socialmedia:
    - 'Sechs Zeichen ohne Leerzeichen. Wie deutlich ist diese Eingabehilfe auf deinem Bildschirm?'
    - 'prefers-contrast kennt vier Werte. Ein negatives Ergebnis für more ist erst der Anfang.'
    - 'Was passiert mit dem Feldrand, wenn die Schriftfarbe wechselt? Probier currentColor am Buchungsformular aus.'
news: false
pinned: false
ads: true
---

Der Buchungscode hat sechs Zeichen. Der Hinweis dazu steht klein und grau unter dem Feld. Wenn jemand mehr Kontrast bevorzugt, kannst du genau diese Stelle und den Feldrand deutlicher gestalten.

## Den Hinweis mit dem Feld verbinden

Das Format ist wichtig, bevor du mit der Eingabe beginnst. Deshalb steht es dauerhaft am Feld. Über `aria-describedby` bleibt der Hinweis auch programmatisch mit der Eingabe verbunden.

```html
<div class="buchung">
    <label for="code">Buchungscode</label>
    <input id="code" aria-describedby="format">
    <small id="format">Sechs Zeichen, ohne Leerzeichen</small>
</div>
```

```css
.buchung input {
    display: block;
    width: 100%;
    height: auto;
    font: inherit;
    border: 2px solid #53676b;
    padding: .6rem;
}

.buchung small {
    color: #43565b;
}

@media (prefers-contrast: more) {
    .buchung input {
        border: 3px solid currentColor;
    }

    .buchung small {
        color: inherit;
        font-weight: 700;
    }
}
```

Die Grundansicht hat bereits einen sichtbaren Rand und dunklen Text. Beim Wunsch nach mehr Kontrast übernimmt der Hinweis die Textfarbe des umgebenden Abschnitts. Der Rand nutzt mit `currentColor` die aktuelle Schriftfarbe des Eingabefelds.

[Schalte die stärkere Variante ein](/assets/examples/css-snapshot-2025/prefers-contrast.html). Gib ein paar Zeichen ein und drücke anschließend Tab. Der Hinweis bleibt an seinem Platz. Ein eigener Fokusumriss zeigt zusätzlich, welches Element du gerade bedienst.

## Vier mögliche Rückmeldungen verstehen

Die [Medienabfrage prefers-contrast](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast) kennt vier Werte.

- `more` steht für den Wunsch nach stärkerem Kontrast.
- `less` signalisiert eine Vorliebe für geringeren Kontrast.
- `custom` steht für eine eigene Palette, die sich keiner der beiden Richtungen eindeutig zuordnen lässt.
- `no-preference` meldet keine besondere Präferenz.

Ein einzelnes negatives Ergebnis für `more` sagt dir also wenig. Das Beispiel zeigt deshalb die Antworten auf alle vier Abfragen. Bleibt jede ohne Treffer, kannst du auch eine fehlende Unterstützung in Betracht ziehen.

## Wieso ich hier keinen Zahlenwert abfrage

CSS kennt bei dieser Abfrage weder die Helligkeit des Raumes noch das Kontrastverhältnis zwischen Rand und Hintergrund. Prüfe deshalb zuerst die Grundansicht und danach die Varianten. Bei einem eigenen Farbschema kommt noch eine zweite Frage hinzu. Setzt der Browser die Farben selbst?

Genau diesen Fall behandelt [forced-colors](https://oliverjessner.at/blog/2026-12-27-css-forced-colors-buttons-im-kontrastmodus/) im [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
