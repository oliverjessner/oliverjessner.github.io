---
layout: post
title: 'CSS :any-link – Welche Elemente sind tatsächlich Links?'
meta_title: 'CSS :any-link – Links mit und ohne href unterscheiden'
date: 2026-12-28 11:47:27 +0100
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
        order: 4
description: 'Vergleiche a, a[href] und :any-link. Welche Elemente lassen sich per Tastatur erreichen und was passiert bei einem leeren href?'
thumbnail: /assets/images/gen/blog/css-any-link-links-mit-href-auswaehlen/header_thumbnail.webp
image: /assets/images/gen/blog/css-any-link-links-mit-href-auswaehlen/header.webp
image_alt: 'Was verbindet? – Zwei verbundene Kettenglieder und ein loser Ring'
image_width: 1280
image_height: 720
faq:
    - question: 'Ist ein a-Element ohne href ein Link?'
      answer: 'Ohne href stellt es in HTML einen Platzhalter dar und ist normalerweise kein Tabstopp.'
    - question: 'Gilt :any-link auch für besuchte Seiten?'
      answer: 'Ja. Besuchte und unbesuchte Hyperlinks sind eingeschlossen.'
    - question: 'Wie verhindert man einen Klick auf einen leeren Link?'
      answer: 'Lass das href weg, bis ein sinnvolles Ziel vorliegt. Für eine Aktion eignet sich ein Button.'
socialmedia:
    - 'Drei a-Elemente, aber nur zwei Links. Ein kurzer Versuch mit der Tabulatortaste.'
    - 'Was passiert bei href=""? Im Beispiel zeigt dir der Browser die vollständige Zieladresse.'
    - 'Warum a[href] und :any-link in einer einfachen Navigation gleich aussehen.'
news: false
pinned: false
ads: true
---

Im Inhaltsverzeichnis sieht die Unterkunft wie ein Link aus. Mit der Tabulatortaste springst du aber gleich zum nächsten Eintrag. Ein Blick auf die drei a-Elemente erklärt den Unterschied.

## Fehlende und leere Adressen vergleichen

```html
<nav class="inhalt" aria-label="Kapitel">
    <a href="#anfang">Anreise</a>
    <a>Unterkunft</a>
    <a href="">Aktuelle Seite</a>
</nav>
<p id="anfang">Anreise mit der Bahn</p>
```

```css
.inhalt :any-link {
    color: #005b50;
    font-weight: 700;
    text-decoration: underline;
}
```

`a` erfasst alle drei Elemente. Mit [`:any-link`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:any-link) sprichst du diejenigen an, die einen Hyperlink darstellen. In der Navigation sind das die Anreise und die aktuelle Seite. Bei der Unterkunft fehlt das Attribut `href` vollständig.

[Wechsle im Inhaltsverzeichnis zwischen den Regeln](/assets/examples/css-snapshot-2026/any-link.html). Mit dem breiteren Selektor sieht auch die Unterkunft anklickbar aus. An der Tastaturbedienung hat sich dadurch nichts geändert.

## Was ein leeres href bewirkt

Ein leeres Attribut ist vorhanden. Der Browser löst die leere Adresse relativ zur Basisadresse des Dokuments auf. Ohne abweichendes `base`-Element führt das gewöhnlich zur aktuellen Seite und kann sie neu laden. Die Demo hält den Klick an, damit du das Ziel lesen kannst.

Soll die Unterkunft erst nach der Veröffentlichung des Kapitels zum Link werden, kannst du sie bis dahin als normalen Text darstellen. Für eine Aktion wie "Kapitel aufklappen" eignet sich dagegen ein [Button oder ein natives details-Element](https://oliverjessner.at/blog/2026-12-28-css-open-details-aufgeklappte-elemente/).

## Wann a[href] dasselbe Ergebnis liefert

In dieser HTML-Navigation trifft `a[href]` dieselben beiden Elemente. `:any-link` kann auch verlinkte Bereiche einer Image-Map erfassen. Zudem schließt der Selektor besuchte und unbesuchte Links ein. Eine Regel für `:link` allein würde besuchte Ziele ausnehmen.

Den sichtbaren Fokus kannst du separat mit [outline-color](https://oliverjessner.at/blog/2026-12-28-css-outline-color-auto-tastaturfokus/) gestalten. Weitere Beispiele für Zustände findest du im [Jahrgang 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
