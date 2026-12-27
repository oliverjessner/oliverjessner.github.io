---
layout: post
title: 'CSS dynamic-range – Was sagt die Abfrage über HDR aus?'
meta_title: 'CSS dynamic-range – HDR im Browser richtig abfragen'
date: 2026-12-27 11:27:35 +0100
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
        order: 14
description: 'Was melden dynamic-range: high und standard auf demselben Bildschirm? Prüfe beide Werte und trenne Helligkeitsumfang und Farbraum'
thumbnail: /assets/images/gen/blog/css-dynamic-range-high-hdr-display-erkennen/header_thumbnail.webp
image: /assets/images/gen/blog/css-dynamic-range-high-hdr-display-erkennen/header.webp
image_alt: 'Mehr Licht – Helle Strahlen aus einer dunkelblauen Blende'
image_width: 1280
image_height: 720
faq:
    - question: 'Schließt dynamic-range: high den Wert standard aus?'
      answer: 'Eine visuelle Ausgabe, die high erfüllt, erfüllt auch standard. Dadurch können beide Regeln greifen.'
    - question: 'Erkennt CSS, ob mein Foto HDR enthält?'
      answer: 'Die Abfrage bezieht sich auf die Ausgabe. Die Eigenschaften des Bildes musst du getrennt prüfen.'
    - question: 'Ist color-gamut: p3 ein HDR-Test?'
      answer: 'P3 betrifft den Farbumfang. Für den Dynamikumfang gibt es dynamic-range.'
socialmedia:
    - 'Ein Bildschirm meldet standard und high zugleich. Das ist bei dynamic-range erlaubt.'
    - 'Zieh das Browserfenster auf einen zweiten Monitor. Ändert sich die Antwort auf die HDR-Abfrage?'
    - 'Warum eine spätere CSS-Regel ausgerechnet auf dem HDR-Bildschirm den Hinweis entfernen kann.'
news: false
pinned: false
ads: true
---

Zwei Medienabfragen liefern auf demselben Bildschirm ein positives Ergebnis. Der Browser meldet gleichzeitig `dynamic-range: standard` und `dynamic-range: high`. Was bedeutet das für eine Fotogalerie?

## Weshalb beide Werte passen können

Bei einer visuellen Ausgabe ist `standard` die Grundstufe. Ein Gerät, das die Anforderungen an `high` erfüllt, trifft auch auf `standard` zu. Die beiden Werte bilden daher keinen Schalter mit zwei entgegengesetzten Stellungen.

[Sieh dir die Werte für dein Fenster an](/assets/examples/css-snapshot-2025/dynamic-range.html). Falls du zwei unterschiedliche Monitore verwendest, zieh das Fenster vollständig auf den anderen Bildschirm. Die Vorschau kann den Hinweis zusätzlich einblenden. Die Antworten der Medienabfragen darunter bleiben unabhängig vom Schalter.

## Einen Hinweis in der Galerie ergänzen

```html
<article>
    <h2>Abendlicht im Gebirge</h2>
    <p>Fotoausstellung im Juni</p>
    <p class="hdr-hinweis">Eine HDR-Fassung ist vorgesehen.</p>
</article>
```

```css
.hdr-hinweis {
    display: none;
}

@media (dynamic-range: high) {
    .hdr-hinweis {
        display: block;
    }
}
```

Mit dieser Reihenfolge bleibt die Beschreibung der Ausstellung immer sichtbar. Ein Treffer für `high` blendet eine zusätzliche Zeile ein. Würdest du weiter unten bei `standard` wieder `display: none` setzen, könnte die spätere Regel den Hinweis gerade auf dem geeigneten Bildschirm entfernen.

[`dynamic-range`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/dynamic-range) berücksichtigt Fähigkeiten der Ausgabe wie Helligkeit, Kontrastumfang und Farbtiefe. Die Abfrage sagt dir weder, ob eine konkrete Datei HDR-Daten enthält, noch ob der Bildschirm diese gerade mit voller Helligkeit zeigt. Ein reiner CSS-Schalter kann aus einem herkömmlichen Foto keine HDR-Aufnahme machen.

## Warum daneben color-gamut steht

Der Farbumfang beschreibt, welche Farben die Ausgabekette darstellen kann. Dafür gibt es die getrennte Abfrage `color-gamut`. Ein Treffer für `p3` beantwortet eine andere Frage als die nach dem Helligkeitsumfang.

Auch die Wahl einer dunklen Bedienoberfläche ist davon unabhängig. Die [helle und dunkle Nachtausgabe](https://oliverjessner.at/blog/2026-12-27-css-prefers-color-scheme-helles-und-dunkles-design/) in der Reihe [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) richtet sich nach der gemeldeten Vorliebe für ein Farbschema.
