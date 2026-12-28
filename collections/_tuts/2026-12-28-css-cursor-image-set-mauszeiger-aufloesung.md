---
layout: post
title: 'CSS cursor und image-set() – Mauszeiger für zwei Auflösungen'
meta_title: 'CSS cursor mit image-set() und passendem Klickpunkt'
date: 2026-12-28 11:47:25 +0100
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
        order: 25
description: 'Biete einen eigenen Mauszeiger für zwei Pixeldichten an. Mit image-set(), Hotspot und Schlüsselwort bleibt der Klickpunkt nachvollziehbar'
thumbnail: /assets/images/gen/blog/css-cursor-image-set-mauszeiger-aufloesung/header_thumbnail.webp
image: /assets/images/gen/blog/css-cursor-image-set-mauszeiger-aufloesung/header.webp
image_alt: 'Punktgenau – Ein Mauszeiger zielt auf die Mitte einer Zielscheibe'
image_width: 1280
image_height: 720
faq:
    - question: 'Wofür stehen die Zahlen nach dem Cursorbild?'
      answer: 'Sie beschreiben den aktiven Punkt als horizontalen und vertikalen Abstand von der linken oberen Bildecke.'
    - question: 'Gibt es eine CSS-Funktion namens url-set()?'
      answer: 'Der Datentyp url-set bezeichnet eine eingeschränkte Form von image-set() für Bildadressen. Im Stylesheet schreibst du image-set().'
    - question: 'Wozu steht crosshair hinter den Bildern?'
      answer: 'Am Ende der Liste muss ein Schlüsselwort stehen. Mit crosshair erhältst du ein Fadenkreuz, falls der Browser keines der Bilder verwenden kann.'
socialmedia:
    - 'Der Klick liegt zwölf Pixel neben dem Fadenkreuz? Schau dir den Hotspot deines Mauszeigers an.'
    - 'Zwei SVGs, zwei Pixeldichten und ein Klickpunkt. Teste den eigenen Mauszeiger am Raster.'
    - 'Wieso steht in der CSS-Spezifikation url-set und im Stylesheet image-set()?'
news: false
pinned: false
ads: true
---

Auf einer Karte soll der Klick genau in der Mitte des Fadenkreuzes landen. Bleibt der aktive Punkt links oben, sitzt jede Markierung ein Stück neben dem Ziel.

## Ein Fadenkreuz mit einem definierten Klickpunkt

```html
<button type="button" class="karte" aria-label="Punkt auf dem Raster setzen">
    <span class="punkt" hidden></span>
</button>
```

```css
.karte {
    cursor: url("ziel.svg") 12 12, crosshair;
    cursor: image-set(
        url("ziel.svg") 1x,
        url("ziel-2x.svg") 2x
    ) 12 12, crosshair;
}
```

[Klicke auf eine Kreuzung im Raster](/assets/examples/css-snapshot-2026/cursor-image-set.html). Die beiden Zahlen hinter dem Bild legen den sogenannten Hotspot fest. Gezählt wird von links oben, zuerst waagrecht und dann senkrecht. Für eine 24 mal 24 Pixel große Fläche liegt der Mittelpunkt bei `12 12`. Die Zahlen schreibst du ohne `px`.

Die beiden SVG-Dateien haben eine feste Breite und Höhe. Für eine eigene Kopie kannst du [ziel.svg](/assets/examples/css-snapshot-2026/ziel.svg) und [ziel-2x.svg](/assets/examples/css-snapshot-2026/ziel-2x.svg) neben das Stylesheet legen.

## Was bedeutet url-set in der Spezifikation?

[CSS UI Level 4](https://www.w3.org/TR/css-ui-4/#cursor) nennt die erlaubte Auswahl `<url-set>`. Im Stylesheet verwendest du dafür `image-set()` mit Bildadressen. Die Angaben `1x` und `2x` beschreiben die Pixeldichte. Der Browser kann für die doppelte Dichte die Variante mit 48 mal 48 Pixeln wählen.

Erkennt der Browser diese Schreibweise für [`cursor`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cursor) nicht, bleibt die erste Deklaration gültig. Kann er kein angebotenes Bild verwenden, liefert das abschließende Schlüsselwort `crosshair` ein systemeigenes Fadenkreuz.

Bleibt der gewohnte Pfeil sichtbar, schau im Netzwerk-Tab nach, ob der Browser überhaupt die [richtige CSS-Datei erhält](https://oliverjessner.at/blog/2026-12-28-css-mime-type-text-css-stylesheet-wird-nicht-geladen/). Relative Bildpfade in einer externen CSS-Datei beziehen sich auf den Speicherort des Stylesheets.

## Und ohne Maus?

Der gesetzte Punkt bleibt im Raster sichtbar, selbst wenn du nur auf den Bildschirm tippst. Mit der Tastatur markierst du im Beispiel die Mitte. Für die freie Platzierung per Tastatur bräuchtest du zusätzlich eine Möglichkeit, den Punkt zu verschieben.

Wie sich die Position im Browser messen lässt, zeigt die [gedrehte Karte](https://oliverjessner.at/blog/2026-12-28-css-geometry-interfaces-domrect-dompoint-dommatrix/) im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
