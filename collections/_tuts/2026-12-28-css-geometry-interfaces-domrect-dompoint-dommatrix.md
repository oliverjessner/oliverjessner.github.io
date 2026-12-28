---
layout: post
title: 'CSS und JavaScript – Eine gedrehte Karte mit DOMRect messen'
meta_title: 'DOMRect und DOMMatrix bei gedrehten CSS-Elementen'
date: 2026-12-28 11:47:24 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - css-snapshot
    - css
    - web-development
    - javascript
cluster:
    css-snapshot:
        section: jahr-2026
        order: 26
description: 'Warum wird eine Karte beim Drehen scheinbar breiter? Miss sie mit getBoundingClientRect() und berechne ihre Ecken mit DOMPoint und DOMMatrix'
thumbnail: /assets/images/gen/blog/css-geometry-interfaces-domrect-dompoint-dommatrix/header_thumbnail.webp
image: /assets/images/gen/blog/css-geometry-interfaces-domrect-dompoint-dommatrix/header.webp
image_alt: 'Schräg gemessen – Ein schräges Rechteck im geraden Messrahmen'
image_width: 1280
image_height: 720
faq:
    - question: 'Warum bleibt offsetWidth beim Drehen gleich?'
      answer: 'Die Eigenschaft liefert die gerundete Layoutbreite des Elements. Die CSS-Transformation ändert diese Breite nicht.'
    - question: 'Was misst getBoundingClientRect() bei einer gedrehten Karte?'
      answer: 'Es misst das umschließende, an den Achsen des Viewports ausgerichtete Rechteck einschließlich der Transformation.'
    - question: 'Was liefert DOMQuad.getBounds()?'
      answer: 'Die Methode liefert das kleinste achsenparallele Rechteck, das die vier Punkte des Vierecks umfasst.'
socialmedia:
    - '160 Pixel im CSS, knapp 170 Pixel in JavaScript. Dreh die Karte um 45 Grad und vergleiche die Messungen.'
    - 'Eine Karte, vier Ecken und ein Rahmen, der sich beim Drehen verändert.'
    - 'Wieso schrumpft die Breite der Karte auf 80 Pixel, obwohl im Stylesheet 160 stehen?'
news: false
pinned: false
ads: true
---

Die Karte hat eine Breite von 160 Pixeln. Nach einer Drehung um 45 Grad meldet JavaScript knapp 170 Pixel. Ein Blick auf die vier Ecken erklärt, woher die zusätzlichen Pixel kommen.

## Zwei Breiten für dieselbe Karte

```html
<div class="karte">Wien</div>
<div class="rahmen" aria-hidden="true"></div>
```

```css
.karte {
    box-sizing: border-box;
    width: 160px;
    height: 80px;
    transform: rotate(var(--winkel, 45deg));
}
```

```javascript
const karte = document.querySelector(".karte");
console.log(karte.offsetWidth);
console.log(karte.getBoundingClientRect().width);
```

[Drehe die Karte mit dem Schieberegler](/assets/examples/css-snapshot-2026/geometry-interfaces.html). `offsetWidth` bleibt bei 160. Die Transformation lässt den Platz der Karte im Layout unverändert.

[`getBoundingClientRect()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect) liefert dir dagegen ein `DOMRect`, das die gedrehte Fläche umschließt. Seine Kanten bleiben parallel zu denen des Browserfensters. Bei 90 Grad ist das gemessene Rechteck deshalb nur noch 80 Pixel breit und 160 Pixel hoch.

## Die vier Ecken selbst drehen

```javascript
function rahmen(breite, hoehe, grad) {
    const x = breite / 2;
    const y = hoehe / 2;
    const drehung = new DOMMatrix().rotate(grad);
    const ecken = [
        new DOMPoint(-x, -y), new DOMPoint(x, -y),
        new DOMPoint(x, y), new DOMPoint(-x, y)
    ].map(punkt => punkt.matrixTransform(drehung));

    return new DOMQuad(...ecken).getBounds();
}

const grenzen = rahmen(160, 80, 45);
console.log(grenzen.width, grenzen.height);
```

Der Ursprung der Rechnung liegt im Mittelpunkt der Karte. Nach links und rechts sind es je 80 Pixel, nach oben und unten je 40 Pixel. Mit `DOMPoint` legst du die vier Ecken fest. Die Matrix dreht jede davon um denselben Winkel.

Aus den vier gedrehten Punkten bildet `DOMQuad` ein Viereck. `getBounds()` ermittelt seine äußeren Grenzen. Bei 45 Grad ergeben sich für Breite und Höhe jeweils rund 169,7 Pixel.

## Wo liegt der Ursprung?

Vergleiche hier nur Breite und Höhe. Das gemessene Rechteck liefert Positionen relativ zum Viewport. Für die Rechnung hast du dagegen den Kartenmittelpunkt als Nullpunkt gewählt. Diesen Unterschied brauchst du etwa beim [Markieren eines Mausklicks](https://oliverjessner.at/blog/2026-12-28-css-cursor-image-set-mauszeiger-aufloesung/).

Die [Geometry Interfaces](https://www.w3.org/TR/geometry-1/) findest du zusammen mit den anderen Themen im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
