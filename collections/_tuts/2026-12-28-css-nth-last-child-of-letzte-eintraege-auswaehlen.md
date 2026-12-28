---
layout: post
title: 'CSS :nth-last-child() mit of – Die letzten Treffer auswählen'
meta_title: 'CSS :nth-last-child() mit of von hinten zählen'
date: 2026-12-28 11:47:47 +0100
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
        order: 3
description: 'Welche zwei Plätze sind noch frei? Mit :nth-last-child(-n + 2 of .frei) markierst du die letzten passenden Elemente einer Liste'
thumbnail: /assets/images/gen/blog/css-nth-last-child-of-letzte-eintraege-auswaehlen/header_thumbnail.webp
image: /assets/images/gen/blog/css-nth-last-child-of-letzte-eintraege-auswaehlen/header.webp
image_alt: 'Von hinten zählen – Zwei gelbe Sitze am Ende einer Kinoreihe vor einem Filmprojektor'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie wähle ich nur den letzten freien Platz aus?'
      answer: 'Mit :nth-last-child(1 of .frei) trifft die Regel auf den letzten passenden Eintrag zu.'
    - question: 'Was passiert, wenn nur ein Platz frei ist?'
      answer: 'Dieser Platz ist der erste Treffer von hinten und wird markiert.'
    - question: 'Ändert eine umgekehrte Anordnung per Flexbox die Zählung?'
      answer: 'Entscheidend ist die Reihenfolge der Geschwister im Dokument. Eine rein visuelle Umordnung ändert sie nicht.'
socialmedia:
    - 'Die letzten zwei freien Plätze im Kino sind nicht unbedingt die letzten zwei Sitze.'
    - 'Sitz fünf ist weg. Welcher Platz wird jetzt gelb?'
    - 'Wie viele positive Positionen liefert -n + 2? Eine Kinoreihe macht die Rechnung sichtbar.'
news: false
pinned: false
ads: true
---

In der letzten Kinoreihe sind die Plätze eins, drei und fünf frei. Du möchtest die letzten beiden freien Plätze markieren. Platz sechs ist bereits vergeben und soll beim Zählen ausfallen.

## Die Klasse gehört in die Klammer

```html
<ol class="reihe">
    <li class="frei">frei</li>
    <li>belegt</li>
    <li class="frei">frei</li>
    <li>belegt</li>
    <li class="frei">frei</li>
    <li>belegt</li>
</ol>
```

```css
.reihe > li:nth-last-child(-n + 2 of .frei) {
    background: #ffce52;
    font-weight: 700;
}
```

Die Liste bleibt in ihrer ursprünglichen Reihenfolge. [`:nth-last-child()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-last-child) beginnt die Zählung am Ende der Geschwister. `of .frei` reduziert die Auswahl vorab auf die Plätze eins, drei und fünf.

Von hinten betrachtet ist Platz fünf der erste Treffer, Platz drei der zweite und Platz eins der dritte. Die Formel `-n + 2` ergibt für `n = 0` zuerst zwei, danach eins, dann null und negative Zahlen. Brauchbar sind die beiden positiven Positionen.

## Was bei einer Reservierung passiert

[Belege im Beispiel Platz fünf](/assets/examples/css-snapshot-2026/nth-last-child-of.html). Die gelbe Fläche wandert zu Platz eins. Platz drei bleibt markiert. Du brauchst dafür keine neue Berechnung in JavaScript. Der Schalter im Beispiel ändert lediglich die Klasse und die Beschriftung.

Schalte die Vorauswahl im Beispiel aus. Jetzt werden die Plätze fünf und sechs in jedem Fall gelb. Was passiert, wenn du die Klasse `.frei` stattdessen vor die Pseudoklasse setzt?

```css
.reihe > li.frei:nth-last-child(-n + 2) {
    background: #ffce52;
}
```

Hier prüfst du die letzten beiden Sitze der gesamten Reihe auf ihre Verfügbarkeit. Wenn fünf und sechs belegt sind, bleibt die Markierung aus, obwohl weiter vorne noch Plätze frei sind.

## Sind die Plätze nebeneinander?

Die ursprüngliche Regel sucht zwei Treffer irgendwo in der Reihe. Ihre Nachbarschaft spielt keine Rolle. Für zwei direkt aufeinanderfolgende freie Plätze wäre `.frei + .frei` ein Anfang. Damit erwischst du jeweils das zweite Element eines Paares.

Wie du dieselbe Vorauswahl vom Anfang her anwendest, zeigt der [gefilterte Fahrplan](https://oliverjessner.at/blog/2026-12-28-css-nth-child-of-sichtbare-zeilen-zaehlen/) im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
