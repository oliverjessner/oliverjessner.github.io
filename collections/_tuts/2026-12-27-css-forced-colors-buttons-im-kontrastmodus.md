---
layout: post
title: 'CSS forced-colors – Buttons im Kontrastmodus sichtbar halten'
meta_title: 'CSS forced-colors – Buttons mit Systemfarben gestalten'
date: 2026-12-27 11:27:39 +0100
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
        order: 11
description: 'Was bleibt von einem Button, wenn der Browser Schatten und Farben ersetzt? Mit forced-colors und Systemfarben bleiben seine Grenzen sichtbar'
thumbnail: /assets/images/gen/blog/css-forced-colors-buttons-im-kontrastmodus/header_thumbnail.webp
image: /assets/images/gen/blog/css-forced-colors-buttons-im-kontrastmodus/header.webp
image_alt: 'Klare Konturen – Zwei einander überlappende Formen mit klaren Rändern'
image_width: 1280
image_height: 720
faq:
    - question: 'Warum verschwindet box-shadow im Kontrastmodus?'
      answer: 'Bei erzwungenen Farben setzt der Browser den Schatten auf none. Ein echter Rahmen kann die Umrandung übernehmen.'
    - question: 'Welche Farbe hat ButtonText?'
      answer: 'Der konkrete Farbwert stammt aus der verwendeten Systempalette und kann sich von Gerät zu Gerät unterscheiden.'
    - question: 'Simuliert der Schalter die gesamte Kontrastdarstellung?'
      answer: 'Er aktiviert die Rahmenregel. Für einen vollständigen Vergleich brauchst du die entsprechende Browseremulation oder Systemeinstellung.'
socialmedia:
    - 'Ein scheinbar solider Rand verschwindet im Kontrastmodus. Der Grund steckt in box-shadow.'
    - 'Wie unterscheidest du Fokus und Auswahl, wenn die Farben wechseln? Versuch es an einem einzigen Button.'
    - 'Welche Farbe hat ButtonText? Das entscheidet die aktive Palette.'
news: false
pinned: false
ads: true
---

Ein weißer Button auf weißem Grund hat einen dunkelgrünen Rand. Der Rand besteht allerdings aus einem Schatten. Schaltet der Browser auf erzwungene Farben um, kann die Umrandung ganz verschwinden.

## Den fehlenden Rand nachstellen

Das Beispiel verwendet ein natives `button`-Element. Der Wert von `aria-pressed` hält fest, ob der Film vorgemerkt ist. Eine Unterstreichung macht den aktiven Zustand auch ohne Farbwechsel erkennbar.

```html
<button type="button" class="merken" aria-pressed="false">
    Film merken
</button>
```

```css
.merken {
    color: #122e36;
    background: white;
    border: 2px solid transparent;
    box-shadow: 0 0 0 2px #005b50;
}

.merken[aria-pressed="true"] {
    text-decoration: underline;
}

@media (forced-colors: active) {
    .merken {
        border-color: ButtonText;
        box-shadow: none;
    }
}
```

Ein Schatten mit einer Ausdehnung von zwei Pixeln sieht aus wie ein Rand. Im Modus [`forced-colors: active`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors) setzt der Browser `box-shadow` aber auf `none`. Die transparente Umrandung reserviert deshalb bereits in der normalen Ansicht Platz für einen echten Rand. Im Kontrastmodus erhält dieser die Systemfarbe `ButtonText`.

[Probiere den Button ohne Schatten aus](/assets/examples/css-snapshot-2025/forced-colors.html). Der Schalter zeigt dir die Form des Ersatzes. Um die tatsächliche Palette zu beurteilen, aktiviere einen Kontrastmodus im Betriebssystem oder emuliere `forced-colors` in den Entwicklertools.

## Systemfarben folgen der Funktion

`ButtonText` bezeichnet die Textfarbe eines Bedienelements. `ButtonFace` steht für seine Fläche. Bei gewöhnlichem Text auf dem Seitenhintergrund passen dagegen `CanvasText` und `Canvas` zusammen. Welche Farbtöne dahinterstehen, entscheidet die aktive Palette.

Der Browser berücksichtigt dafür die Bedeutung des HTML-Elements. Ein `div` mit `role="button"` bekommt bei der Farbersetzung nicht automatisch dieselbe Behandlung wie ein echtes `button`-Element.

## Was nach dem Umschalten erkennbar bleiben muss

Geh mit Tab zum Button und schalte die Vormerkung mit der Leertaste um. Du solltest den Rand, den Tastaturfokus und den aktiven Zustand auseinanderhalten können. Das Beispiel meldet jede Änderung zusätzlich als Text.

Wenn du lediglich den Wunsch nach kräftigeren Kontrasten abfragen willst, findest du dafür [prefers-contrast](https://oliverjessner.at/blog/2026-12-27-css-prefers-contrast-mehr-kontrast-im-formular/) im [Jahrgang 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
