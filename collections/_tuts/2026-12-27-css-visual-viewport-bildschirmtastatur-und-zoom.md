---
layout: post
title: 'Visual Viewport – Was bleibt über der Tastatur sichtbar?'
meta_title: 'Visual Viewport bei Bildschirmtastatur und Zoom messen'
date: 2026-12-27 11:27:47 +0100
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
        section: jahr-2025
        order: 5
description: 'Warum verdeckt die Handytastatur manchmal den Senden-Button? Vergleiche innerHeight und visualViewport.height beim Tippen und Zoomen'
thumbnail: /assets/images/gen/blog/css-visual-viewport-bildschirmtastatur-und-zoom/header_thumbnail.webp
image: /assets/images/gen/blog/css-visual-viewport-bildschirmtastatur-und-zoom/header.webp
image_alt: 'Was bleibt sichtbar? – Ein Diarahmen gibt einen Teil einer Landschaft frei'
image_width: 1280
image_height: 720
faq:
    - question: 'Was liefert visualViewport.height?'
      answer: 'Die Höhe des aktuell sichtbaren Ausschnitts in CSS-Pixeln. Sie kann beim Zoomen kleiner werden.'
    - question: 'Kann ich damit die Bildschirmtastatur sicher erkennen?'
      answer: 'Aus einer veränderten Höhe allein lässt sich der Grund nicht bestimmen. Zoom und die Browseroberfläche können die Werte ebenfalls beeinflussen.'
    - question: 'Was passiert ohne VisualViewport-API?'
      answer: 'Das Beispiel zeigt weiterhin innerHeight und kennzeichnet die fehlende zweite Messung.'
socialmedia:
    - 'Die Tastatur ist offen, innerHeight bleibt gleich. Was misst der Browser hier eigentlich?'
    - 'Warum du die Tastaturhöhe nicht einfach aus zwei Höhen berechnen kannst. Ein Versuch mit zwei Fingern.'
    - 'Wann ragt der Senden-Button aus dem sichtbaren Bereich? Diese Messung hilft bei der Fehlersuche am Handy.'
news: false
pinned: false
ads: true
---

Der Senden-Button klebt am unteren Rand. Beim Tippen rutscht er hinter die Bildschirmtastatur, obwohl `window.innerHeight` denselben Wert wie vorher meldet. Wo steckt der fehlende Platz?

## Zwei Höhen für dieselbe Seite

Der Browser berechnet das Layout in einem Bereich, den du mit `window.innerHeight` ausmessen kannst. Der aktuell sichtbare Ausschnitt kann kleiner sein. Seine Maße bekommst du über [`window.visualViewport`](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport). Beide Angaben stehen in CSS-Pixeln.

```html
<label for="nachricht">Deine Nachricht</label>
<input id="nachricht" type="text" placeholder="Hier tippen">
<pre id="masse"></pre>
```

```javascript
const ausschnitt = window.visualViewport;
const feld = document.querySelector("#masse");

function messen() {
    const zeilen = ["Layout: " + window.innerHeight + " px"];
    if (ausschnitt) {
        zeilen.push("Sichtbar: " + Math.round(ausschnitt.height) + " px");
        zeilen.push("Versatz: " + Math.round(ausschnitt.offsetTop) + " px");
        zeilen.push("Zoom: " + ausschnitt.scale.toFixed(2));
    } else {
        zeilen.push("Visual Viewport nicht verfügbar");
    }
    feld.textContent = zeilen.join("\n");
}

window.addEventListener("resize", messen);
ausschnitt?.addEventListener("resize", messen);
ausschnitt?.addEventListener("scroll", messen);
messen();
```

[Öffne das Messfeld am Handy](/assets/examples/css-snapshot-2025/visual-viewport.html) und notiere beide Höhen vor dem Tippen. Je nach Browser und Konfiguration wird beim Öffnen der Tastatur nur der sichtbare Bereich kleiner, beide Bereiche schrumpfen oder die Tastatur überlagert den Inhalt. Auf einem Desktop ohne Bildschirmtastatur können die beiden Zahlen durchgehend gleich bleiben.

## Warum die Differenz keine Tastaturhöhe ist

Schließe die Tastatur. Zieh jetzt mit zwei Fingern die Seite größer. Der sichtbare Ausschnitt umfasst weniger CSS-Pixel, die Differenz zwischen den Höhen kann wieder wachsen. Diesmal verrät dir `scale`, dass du gezoomt hast.

`offsetTop` misst den oberen Versatz des sichtbaren Ausschnitts innerhalb des Layout-Viewports. Verschiebst du die vergrößerte Seite, kann sich dieser Wert ändern, obwohl die Höhe gleich bleibt. Deshalb beobachtet das Beispiel auch `scroll` am Visual Viewport.

## Einen verdeckten Button eingrenzen

Nimm in deiner eigenen Seite die Unterkante des Buttons und vergleiche sie im selben Koordinatensystem mit der sichtbaren Unterkante.

```javascript
const taste = document.querySelector("button[type=submit]");
if (taste && ausschnitt) {
    const unten = ausschnitt.offsetTop + ausschnitt.height;
    console.log(taste.getBoundingClientRect().bottom > unten);
}
```

Ein `true` zeigt, dass der Button unten herausragt. Bei einer darübergelegten Tastatur kann die Prüfung trotzdem `false` ergeben. Plane deshalb ausreichend Scrollraum ein und teste den Weg zum Absenden direkt am Gerät.

Der [CSSOM-View-Entwurf](https://www.w3.org/TR/cssom-view-1/) gehört zum [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025). Für eine [Web-App im eigenen Fenster](https://oliverjessner.at/blog/2026-12-27-css-display-mode-web-app-im-eigenen-fenster/) lohnt sich dieselbe Messung noch einmal.
