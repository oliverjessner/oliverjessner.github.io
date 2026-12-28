---
layout: post
title: 'CSS :focus-within – Die aktive Formulargruppe hervorheben'
meta_title: 'CSS :focus-within für den Fokus im Formular'
date: 2026-12-28 11:47:46 +0100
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
        order: 6
description: 'Zeige, welche Eingabegruppe gerade aktiv ist. Mit :focus-within bleibt der Rahmen beim Wechsel zwischen Straße und Hausnummer sichtbar'
thumbnail: /assets/images/gen/blog/css-focus-within-formulargruppen-hervorheben/header_thumbnail.webp
image: /assets/images/gen/blog/css-focus-within-formulargruppen-hervorheben/header.webp
image_alt: 'Fokus im Feld – Ein roter Rahmen markiert ein Feld in einer umrandeten Gruppe'
image_width: 1280
image_height: 720
faq:
    - question: 'Wann trifft :focus-within zu?'
      answer: 'Wenn das Element selbst oder einer seiner Nachfahren den Fokus hat.'
    - question: 'Muss die umgebende Gruppe per Tab erreichbar sein?'
      answer: 'Der Fokus auf einem enthaltenen Eingabefeld genügt. Die Gruppe braucht dafür keinen eigenen Tabstopp.'
    - question: 'Kann ich die Regel auf eine Navigation anwenden?'
      answer: 'Ja. Solange einer der enthaltenen Links den Fokus hat, trifft die Pseudoklasse auf die Navigation zu.'
socialmedia:
    - 'Von der Straße zur Hausnummer wandert der Umriss. Der Rahmen um beide bleibt.'
    - 'Warum ein zusätzlicher Tabstopp am fieldset keine gute Lösung für die Fokusmarkierung ist.'
    - 'Mit drei Eingabefeldern lässt sich der Unterschied zwischen :focus und :focus-within ausprobieren.'
news: false
pinned: false
ads: true
---

Straße und Hausnummer gehören zusammen. Beim Wechsel mit der Tabulatortaste soll der grüne Rahmen um beide Felder stehen bleiben. Das gerade aktive Feld braucht trotzdem eine eigene Markierung.

## Zwei Ebenen der Orientierung

Die Lieferadresse ist hier ein `fieldset`. Das dritte Feld liegt zum Vergleich außerhalb. So kannst du die Grenze der Gruppe mit einem weiteren Tastendruck überqueren.

```html
<fieldset class="adresse">
    <legend>Lieferadresse</legend>
    <label for="weg">Straße</label>
    <input id="weg" autocomplete="off">
    <label for="haus">Hausnummer</label>
    <input id="haus" autocomplete="off">
</fieldset>
<label for="ort">Ort</label>
<input id="ort" autocomplete="off">
```

```css
.adresse {
    border: 2px solid #53676b;
}

.adresse:focus-within {
    border-color: #005b50;
    background: #e6f6ed;
}

.adresse input:focus-visible {
    outline: 3px solid #9a3218;
    outline-offset: 3px;
}
```

[Gehe im Beispiel mit Tab durch die Felder](/assets/examples/css-snapshot-2026/focus-within.html). Sobald die Straße den Fokus bekommt, trifft [`:focus-within`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-within) auch auf das umgebende `fieldset` zu. Beim nächsten Tastendruck wechselt der rote Umriss zur Hausnummer. Der grüne Hintergrund bleibt, bis du zum Ort weiterspringst.

## Wieso :focus am fieldset nicht genügt

`:focus` passt auf das Element, das gerade den Fokus hat. Beim Tippen ist das das jeweilige Eingabefeld. Auf der Gruppe bleibt die Regel daher wirkungslos. Du kannst sie zum Vergleich mit dem Schalter einsetzen.

Ein zusätzliches `tabindex="0"` am Rahmen würde einen weiteren Tabstopp erzeugen. Das kostet einen Tastendruck und behebt den fehlenden Gruppenhinweis beim Tippen nicht. Mit `:focus-within` können sogar mehrere ineinanderliegende Gruppen auf dasselbe Feld reagieren.

## Den Fokus am einzelnen Feld erhalten

Mit der Maus kann sich die Markierung anders verhalten als bei der Tastatur. Ob `:focus-visible` zutrifft, entscheidet der Browser unter anderem anhand der Bedienung und des Elementtyps. Der Rahmen um die ganze Adresse allein verrät noch nicht, wo der nächste Buchstabe landet.

Wenn die Farbe des Fokusrahmens vom Browser kommen soll, findest du im [Jahrgang 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) den [Vergleich von auto und currentColor](https://oliverjessner.at/blog/2026-12-28-css-outline-color-auto-tastaturfokus/).
