---
layout: post
title: 'CSS outline-color: auto – Woher kommt die Fokusfarbe?'
meta_title: 'CSS outline-color: auto und sichtbarer Tastaturfokus'
date: 2026-12-28 11:47:26 +0100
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
        order: 7
description: 'Vergleiche eine feste Fokusfarbe, currentColor und auto. Wie beeinflusst outline-style den Ring, wenn du mit Tab durch die Seite gehst?'
thumbnail: /assets/images/gen/blog/css-outline-color-auto-tastaturfokus/header_thumbnail.webp
image: /assets/images/gen/blog/css-outline-color-auto-tastaturfokus/header.webp
image_alt: 'Ein klarer Rand – Eine Taste mit abgesetzter roter Kontur'
image_width: 1280
image_height: 720
faq:
    - question: 'Was bedeutet currentColor am Umriss?'
      answer: 'Der Umriss verwendet die aktuelle Textfarbe des Elements.'
    - question: 'Warum setze ich zuerst eine feste Farbe?'
      answer: 'Ein Browser, der auto als Wert für outline-color verwirft, kann auf die vorherige gültige Angabe zurückgreifen.'
    - question: 'Verschiebt ein outline die Nachbarelemente?'
      answer: 'Der Umriss nimmt im normalen Layout keinen Platz ein. Plane trotzdem ausreichend sichtbaren Abstand ein.'
socialmedia:
    - 'Ein roter Ausgangswert und ein grüner Fokusrahmen. Warum der Stil des Umrisses die Farbe beeinflusst.'
    - 'outline: auto und outline-color: auto haben unterschiedliche Aufgaben.'
    - 'Mit Tab zum Button und mit Umschalt-Tab zurück. Drei Fokusfarben zum Vergleichen.'
news: false
pinned: false
ads: true
---

Der Button hat grüne Schrift. Beim Tabben ist der Umriss ebenfalls grün, obwohl im Stylesheet `outline-color: auto` steht. Woher nimmt der Browser diese Farbe?

## Eine feste Farbe als Ausgangspunkt

```html
<button class="probe" type="button">Fokus prüfen</button>
```

```css
.probe {
    color: #005b50;
    background: white;
    border: 2px solid currentColor;
}

.probe:focus-visible {
    outline: 3px solid #a43519;
    outline-color: auto;
    outline-offset: 4px;
}
```

Steuere den Button mit der Tastatur an. Der erste Rahmen gehört zum Button selbst. Der Fokusumriss liegt mit vier Pixeln Abstand außen. Er beansprucht keinen zusätzlichen Platz im Layout.

In der Kurzschreibweise `outline` ist zunächst Rot festgelegt. Erkennt der Browser die nachfolgende Angabe für [`outline-color`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline-color), kann sie diese Farbe ersetzen. Wird sie verworfen, bleibt die rote Vorgabe erhalten.

## auto hat zwei verschiedene Rollen

Bei einem durchgezogenen Umriss wie `solid` ergibt `outline-color: auto` nach [CSS Basic User Interface](https://www.w3.org/TR/css-ui-4/#outline-color) den Wert `currentColor`. Der bezieht sich hier auf die grüne Textfarbe des Buttons.

Bei `outline-style: auto` darf der Browser einen plattformeigenen Fokusindikator zeichnen. In dieser Kombination steht die automatische Farbe für die Akzentfarbe. Ein einzelnes `outline: auto` legt in der Kurzschreibweise den Stil fest. Wenn du nur die Farbe untersuchen willst, schreib die Eigenschaft aus.

## Die drei Varianten durchgehen

[Wähle in der Probe eine Farbe](/assets/examples/css-snapshot-2026/outline-color.html) und gehe mit Tab zum Button. Wiederhole den Versuch mit automatischem Stil. Unter dem Button steht der berechnete CSS-Wert. Bei einem nativen Fokusindikator kann die tatsächliche Zeichnung davon abweichen.

Falls ein Klick mit der Maus keinen Ring zeigt, erreiche den Button noch einmal mit Tab. `:focus-visible` berücksichtigt die Art der Bedienung. Überspringt die Tabulatortaste einen vermeintlichen Link ganz, prüfe zuerst, [ob er ein href hat](https://oliverjessner.at/blog/2026-12-28-css-any-link-links-mit-href-auswaehlen/).

Was mit dem Rahmen der ganzen Gruppe passiert, zeigt [`:focus-within`](https://oliverjessner.at/blog/2026-12-28-css-focus-within-formulargruppen-hervorheben/). Den [Jahrgang 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) ergänzt ein eigener Versuch zur [Akzentfarbe](https://oliverjessner.at/blog/2026-12-28-css-accent-color-checkboxen-und-radiobuttons/).
