---
layout: post
title: 'CSS @layer – Welche Regel gewinnt in der Kaskade?'
meta_title: 'CSS @layer – Die Reihenfolge der Kaskade festlegen'
date: 2026-12-27 11:27:49 +0100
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
        order: 1
description: 'Eine Klasse setzt sich gegen eine ID durch. Mit @layer ordnest du fremdes CSS, Komponenten und eigene Anpassungen in der richtigen Reihenfolge'
thumbnail: /assets/images/gen/blog/css-layer-reihenfolge-der-kaskade-festlegen/header_thumbnail.webp
image: /assets/images/gen/blog/css-layer-reihenfolge-der-kaskade-festlegen/header.webp
image_alt: 'Was liegt oben? – Drei versetzt übereinanderliegende Papierbögen'
image_width: 1280
image_height: 720
faq:
    - question: 'Muss ich alle Ebenen vorab nennen?'
      answer: 'Die erste Erwähnung bestimmt die Position. Eine gemeinsame Liste am Anfang macht sie unabhängig von der Reihenfolge späterer Blöcke.'
    - question: 'Was passiert bei zwei Blöcken mit demselben Namen?'
      answer: 'Auf derselben Verschachtelungsebene ergänzen sie dieselbe benannte Ebene. Deren Platz in der Kaskade bleibt erhalten.'
    - question: 'Welche normale Regel gewinnt außerhalb von @layer?'
      answer: 'Eine normale Deklaration ohne Ebene überstimmt bei gleicher Herkunft die normalen Deklarationen in Ebenen.'
socialmedia:
    - 'Eine Klasse schlägt eine ID. Die Erklärung steht in der ersten Zeile des Stylesheets.'
    - 'Warum der Kalender rot bleibt, wenn du dieselbe CSS-Datei zweimal einbindest.'
    - 'Wann dreht sich die Reihenfolge der CSS-Layer um? Probier es an einer Überschrift aus.'
news: false
pinned: false
ads: true
---

Der Veranstaltungskalender einer Bibliothek färbt jede Überschrift rot. Du willst eine davon grün setzen. Mit `@layer` reicht dafür eine Klasse, obwohl die fremde Regel sogar eine ID enthält.

## Zwei Ebenen für den Kalender

Die ID gehört zum Kalender, die Klasse zum Termin. Die Bibliothek bringt einen Selektor mit, der beides kombiniert.

```html
<section id="programm">
    <h2 class="termin">Freitag im Filmarchiv</h2>
</section>
```

```css
@layer bibliothek, seite;

@layer seite {
    .termin { color: #006356; }
}

@layer bibliothek {
    #programm .termin { color: #a03520; }
}
```

Die Überschrift ist grün. In der ersten Zeile legst du fest, dass `seite` bei normalen Deklarationen Vorrang vor `bibliothek` bekommt. Die Reihenfolge der beiden Blöcke darunter kannst du danach beliebig ändern.

[Vertausche im Beispiel die Namen in der ersten Zeile](/assets/examples/css-snapshot-2025/cascade-layers.html). Jetzt hat die Bibliothek das letzte Wort. Selbst wenn du ihre ID aus dem Selektor entfernst, bleibt es bei diesem Ergebnis.

## Wann zählt die Spezifität?

Der Browser vergleicht bei gleicher Herkunft und Wichtigkeit zuerst die Ebenen. Erst innerhalb derselben Ebene entscheidet die Spezifität. Wie viel eine ID dort ausmacht, kannst du am [Beispiel mit :is()](https://oliverjessner.at/blog/2026-12-26-css-is-selektoren-buendeln-und-spezifitaet-berechnen/) nachvollziehen.

Eine vorhandene CSS-Datei lässt sich beim Import einer Ebene zuordnen. Setze den Import an den Anfang des Stylesheets, direkt nach der Liste der Ebenen.

```css
@layer bibliothek, seite;
@import url("kalender.css") layer(bibliothek);
```

Wenn `kalender.css` zusätzlich noch über ein gewöhnliches `link`-Element geladen wird, kommen dieselben Regeln ein zweites Mal ohne Ebene ins Spiel. Normale Deklarationen außerhalb aller benannten und anonymen Ebenen haben Vorrang. Prüfe bei einer hartnäckig roten Überschrift also zuerst, woher die gewinnende Regel stammt.

## Warum !important die Reihenfolge umdreht

Bekommen beide Farbangaben `!important`, gewinnt die zuerst angelegte Ebene. Mit der ursprünglichen Reihenfolge wäre die Überschrift dann rot. [MDN beschreibt die Rangfolge von @layer](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer) für beide Fälle.

Schreibst du die Bibliothek selbst, kannst du ihre Vorgaben mit [`:where()`](https://oliverjessner.at/blog/2026-12-26-css-where-standardstile-mit-spezifitaet-null-schreiben/) leicht überschreibbar machen. Bei einer fremden Datei gibt dir der Import in eine Ebene diese Kontrolle, ohne dass du die Datei anpassen musst.

Der [CSS Snapshot 2025 des W3C](https://www.w3.org/TR/css-2025/) stuft das Modul zur Kaskade höher ein als der [Snapshot 2024](https://www.w3.org/TR/css-2024/). Das Jahr beschreibt den Stand der Spezifikationen. In der [Tutorialreihe](https://oliverjessner.at/category/css-snapshot/#jahr-2025) findest du die Beispiele nach Jahrgang sortiert.
