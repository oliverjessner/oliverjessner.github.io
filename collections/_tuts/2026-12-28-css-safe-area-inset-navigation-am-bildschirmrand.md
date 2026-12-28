---
layout: post
title: 'CSS safe-area-inset – Navigation am Bildschirmrand schützen'
meta_title: 'CSS safe-area-inset mit env() und viewport-fit'
date: 2026-12-28 11:47:40 +0100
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
        order: 24
description: 'So bleibt eine Navigationsleiste auf dem Handy bedienbar. Berücksichtige Aussparungen, den unteren Bildschirmrand und das Querformat mit env()'
thumbnail: /assets/images/gen/blog/css-safe-area-inset-navigation-am-bildschirmrand/header_thumbnail.webp
image: /assets/images/gen/blog/css-safe-area-inset-navigation-am-bildschirmrand/header.webp
image_alt: 'Platz am Rand – Ein Browserfenster mit Abstand zu Aussparung und unterem Bildschirmrand'
image_width: 1280
image_height: 720
faq:
    - question: 'Wozu dient viewport-fit=cover?'
      answer: 'Es erlaubt dem Browser, den Viewport bis in die Randbereiche des Displays auszudehnen. Beachte dann die sicheren Abstände für wichtige Inhalte.'
    - question: 'Wie simuliere ich einen unteren Rand am Desktop?'
      answer: 'Ersetze in der Berechnung den von env() gelieferten Abstand vorübergehend durch eine feste Länge, zum Beispiel 32px.'
    - question: 'Warum berücksichtige ich auch links und rechts?'
      answer: 'Im Querformat können Aussparungen an den seitlichen Kanten liegen. Die Werte sind für jede physische Kante separat verfügbar.'
socialmedia:
    - 'Bis zum Displayrand gestalten und die Links trotzdem im sicheren Bereich halten. Eine kleine Navigation zum Ausprobieren.'
    - 'Aus zwölf Pixeln werden 44. Simuliere den unteren Bildschirmrand direkt im Desktop-Browser.'
    - 'Dreh das Handy ins Querformat. Wo landen die äußeren Links deiner Navigation?'
news: false
pinned: false
ads: true
---

Die grüne Fläche der Navigation darf bis zum Displayrand reichen. Die Links sollen darüber bleiben, auch wenn am unteren Rand ein Balken für die Gestensteuerung liegt.

## Der Viewport darf die ganze Fläche nutzen

```html
<meta name="viewport"
      content="width=device-width, initial-scale=1, viewport-fit=cover">
```

Ergänze `viewport-fit=cover` im vorhandenen Viewport-Eintrag deiner Seite. Wo der Browser die Einstellung unterstützt, kann der Inhalt bis in die Randbereiche reichen. Prüfe anschließend auch die Kopfzeile und die Seitenränder im Querformat.

```html
<nav class="menue" aria-label="Reiseführer">
    <a href="#start">Start</a>
    <a href="#weg">Weg</a>
    <a href="#ziel">Ziel</a>
</nav>
```

## Welche Seite braucht wie viel Abstand?

```css
.menue {
    --luft: 12px;
    position: sticky;
    bottom: 0;
    background: #005b50;
    padding: var(--luft);
    padding-left: max(var(--luft), env(safe-area-inset-left, 0px));
    padding-right: max(var(--luft), env(safe-area-inset-right, 0px));
    padding-bottom: calc(var(--luft) + env(safe-area-inset-bottom, 0px));
}
```

Die [Variablen für den sicheren Bereich](https://www.w3.org/TR/css-env-1/) liefern Abstände zu den physischen Bildschirmkanten. Links und rechts reichen mir jeweils mindestens zwölf Pixel. Unten möchte ich über dem reservierten Bereich noch zwölf Pixel Abstand haben. Daher verwende ich hier `calc()` und an den Seiten `max()`.

[Scrolle durch den Reiseführer](/assets/examples/css-snapshot-2026/safe-area-inset.html). Die Leiste bleibt am unteren Rand des kleinen Scrollbereichs stehen. Die Werte aus [`env()`](https://oliverjessner.at/blog/2026-12-28-css-env-funktion-fallback-oder-null-pixel/) beziehen sich auch dort auf den Viewport des Geräts. Für diese Vorschau übertrage ich sie auf den eingerahmten Ausschnitt.

## Was passiert auf dem Desktop?

Bei einem gemeldeten Abstand von null bleiben zwölf Pixel Innenabstand. Schalte die Simulation dazu. Aus 32 Pixeln für den unteren Rand und zwölf Pixeln für den Link werden 44 Pixel. Die Anzeige trennt den echten Gerätewert vom simulierten Beispiel.

Für die Frage, was bei einer eingeblendeten Tastatur sichtbar bleibt, lohnt sich ein Blick auf den [Visual Viewport](https://oliverjessner.at/blog/2026-12-27-css-visual-viewport-bildschirmtastatur-und-zoom/). Weitere Layoutbeispiele gibt es im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
