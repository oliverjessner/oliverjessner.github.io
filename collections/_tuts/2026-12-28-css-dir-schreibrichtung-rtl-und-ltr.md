---
layout: post
title: 'CSS :dir() – Schreibrichtung unabhängig vom Attribut erkennen'
meta_title: 'CSS :dir() für Schreibrichtung, RTL und LTR'
date: 2026-12-28 11:47:28 +0100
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
        order: 5
description: 'Wie reagiert ein Navigationspfeil auf Arabisch und Deutsch? Vergleiche :dir(rtl), [dir="rtl"] und logische Abstände bei vererbter Richtung'
thumbnail: /assets/images/gen/blog/css-dir-schreibrichtung-rtl-und-ltr/header_thumbnail.webp
image: /assets/images/gen/blog/css-dir-schreibrichtung-rtl-und-ltr/header.webp
image_alt: 'Welche Richtung? – Zwei Pfeile zeigen in entgegengesetzte Richtungen'
image_width: 1280
image_height: 720
faq:
    - question: 'Berücksichtigt :dir() die Richtung eines Vorfahren?'
      answer: 'Ja, wenn das Element diese Richtung über HTML übernimmt.'
    - question: 'Genügt lang="ar" für eine Richtung von rechts nach links?'
      answer: 'Das Sprachkürzel benennt die Sprache. Setze für die Richtung zusätzlich dir="rtl".'
    - question: 'Warum wird nur der Pfeil gespiegelt?'
      answer: 'Eine Transformation am gesamten Absatz würde auch die Buchstaben spiegeln. Das span begrenzt den Effekt auf das Symbol.'
socialmedia:
    - 'Der Absatz liest sich von rechts nach links. Warum greift der Attributselektor trotzdem nicht?'
    - 'Ein grüner Rand wechselt automatisch die Seite. Beim Pfeil hilft :dir(rtl).'
    - 'Was findet :dir() bei dir="auto"? Die Antwort hängt auch vom Inhalt ab.'
news: false
pinned: false
ads: true
---

Der Absatz steht im arabischen Teil der Seite. Der Text beginnt rechts, der Rand sitzt richtig und der Pfeil zeigt immer noch nach rechts. Warum findet ihn `[dir="rtl"]` nicht?

## Die Richtung kommt vom Abschnitt

In beiden Absätzen fehlt das Attribut `dir`. Die jeweilige Schreibrichtung legt der umgebende Abschnitt fest. Der Pfeil ist eine Ergänzung zum Wort "Weiter" und wird für die Sprachausgabe ausgeblendet.

```html
<section dir="ltr">
    <p class="weiter">Weiter <span aria-hidden="true">→</span></p>
</section>
<section lang="ar" dir="rtl">
    <p class="weiter">التالي <span aria-hidden="true">→</span></p>
</section>
```

```css
.weiter {
    border-inline-start: .3rem solid #006356;
    padding-inline-start: .75rem;
}

.weiter span {
    display: inline-block;
    margin-inline-start: .5rem;
}

.weiter:dir(rtl) span {
    transform: scaleX(-1);
}
```

[Vergleiche Pseudoklasse und Attributselektor](/assets/examples/css-snapshot-2026/dir.html). `.weiter[dir="rtl"]` verlangt das Attribut direkt am Absatz. Dagegen berücksichtigt [`:dir(rtl)`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:dir) die vom HTML-Dokument bestimmte Richtung. Der zweite Absatz kann die Bedingung also auch über seinen Vorfahren erfüllen.

## Was CSS bereits automatisch umdreht

Der grüne Rand steht am Anfang der Inline-Achse. Bei horizontaler Schrift liegt dieser Anfang im deutschen Absatz links und im arabischen rechts. `padding-inline-start` verlegt den Innenabstand mit. Dafür brauchst du keine zweite Regel.

Der Pfeil hat eine eigene Form. Wir spiegeln deshalb das `span` horizontal und lassen den Text unverändert. Mit `display: inline-block` bekommt der Pfeil eine eigene transformierbare Box.

## Was passiert bei dir="auto"?

Bei Inhalten mit unbekannter Sprache kannst du `dir="auto"` verwenden. Dann zieht HTML für gewöhnlichen Text das erste Zeichen mit starker Richtung heran. Ein Attributselektor findet weiterhin nur den Wert `auto`. Die Pseudoklasse kann schon auf die ermittelte Richtung reagieren.

Eine reine CSS-Angabe wie `direction: rtl` ändert die HTML-Richtung für diesen Selektor nicht. Lege sie daher im Markup fest. Wie logische Abstände bei [Listennummern](https://oliverjessner.at/blog/2026-12-28-css-marker-listenzeichen-und-nummern-gestalten/) helfen, zeigt ein weiteres Beispiel aus dem [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
