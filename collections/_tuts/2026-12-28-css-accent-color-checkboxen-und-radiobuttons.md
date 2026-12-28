---
layout: post
title: 'CSS accent-color – Checkboxen und Radio-Buttons einfärben'
meta_title: 'CSS accent-color für Checkboxen und Radio-Buttons'
date: 2026-12-28 11:47:45 +0100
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
        order: 8
description: 'Gib Checkboxen, Radio-Buttons, Schiebereglern und Fortschrittsanzeigen eine Akzentfarbe, ohne die nativen Bedienelemente nachzubauen'
thumbnail: /assets/images/gen/blog/css-accent-color-checkboxen-und-radiobuttons/header_thumbnail.webp
image: /assets/images/gen/blog/css-accent-color-checkboxen-und-radiobuttons/header.webp
image_alt: 'Ein Farbtupfer – Ein gelbes Häkchen neben einer runden roten Auswahlmarke'
image_width: 1280
image_height: 720
faq:
    - question: 'Wo kann ich accent-color setzen?'
      answer: 'Ein gemeinsamer Vorfahr genügt für alle enthaltenen Steuerelemente, die den Wert erben.'
    - question: 'Welche Elemente reagieren darauf?'
      answer: 'Typische Beispiele sind Checkboxen, Radio-Buttons, Schieberegler und Fortschrittsbalken. Die Darstellung hängt vom Browser ab.'
    - question: 'Wie stelle ich die Standardfarbe wieder her?'
      answer: 'Mit accent-color: auto überlässt du die Auswahl dem Browser.'
socialmedia:
    - 'Ein Farbwert für Checkbox, Radio-Button, Regler und Fortschrittsanzeige.'
    - 'Welche Teile einer Checkbox kannst du mit accent-color tatsächlich einfärben?'
    - 'Nimm den Haken weg und achte darauf, wo die Akzentfarbe noch sichtbar ist.'
news: false
pinned: false
ads: true
---

Das Häkchen, die gewählte Tonspur und der Regler sollen denselben Rotton verwenden. Für die Akzentfarbe dieser Bedienelemente genügt eine einzige CSS-Regel am umgebenden Formularbereich.

## Vier native Bedienelemente vergleichen

```html
<fieldset class="auswahlfeld">
    <legend>Hörprobe</legend>
    <label><input type="checkbox" checked> Untertitel</label>
    <p>
        <label><input name="spur" type="radio" checked> Original</label>
        <label><input name="spur" type="radio"> Deutsch</label>
    </p>
    <label for="pegel">Pegel</label>
    <input id="pegel" type="range" min="0" max="100" value="60">
    <label for="stand">Anzeige</label>
    <progress id="stand" max="100" value="60">60 %</progress>
</fieldset>
```

```css
.auswahlfeld {
    accent-color: #a43519;
}
```

Die Eigenschaft [`accent-color`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/accent-color) wird vererbt. Die Checkbox, die beiden Radio-Buttons, der Schieberegler und der Fortschrittsbalken können den Wert daher vom `fieldset` übernehmen. JavaScript verbindet im Beispiel lediglich den Zahlenwert des Reglers mit dem Balken.

[Wechsle von Rot zur automatischen Farbe](/assets/examples/css-snapshot-2026/accent-color.html). Entferne das Häkchen und schalte die Tonspur um. Der Browser verwendet die Farbe dort, wo die native Darstellung einen Akzent vorsieht. An einer leeren Checkbox kann er ganz fehlen.

## Warum das Häkchen plötzlich weiß ist

Mit der Akzentfarbe gibst du einen Farbton vor. Welche Farbe das Zeichen auf der Fläche hat, entscheidet der Browser. Er kann die übrigen Farben anpassen, damit sich die Markierung vom Hintergrund abhebt.

Bei einem abweichenden Design im Dunkelmodus lohnt sich zusätzlich ein Blick auf [color-scheme](https://oliverjessner.at/blog/2026-12-27-css-color-scheme-formulare-und-scrollbalken/). Die Eigenschaft betrifft die Darstellung der nativen Steuerelemente insgesamt.

## Wo die einfache Regel endet

Hast du in einem bestehenden Formular `appearance: none` gesetzt und den eigenen Haken über ein Pseudoelement gezeichnet, schau zuerst dort nach. Eine selbst gezeichnete Fläche bekommt durch `accent-color` keine automatische Füllung. Auch die Hintergrundfarbe eines gewöhnlichen Buttons musst du separat festlegen.

Eine ganze Zeile lässt sich mit [`:has(input:checked)`](https://oliverjessner.at/blog/2026-12-26-css-has-gewaehlte-optionen-im-formular-hervorheben/) hervorheben. Die [CSS-Beispiele für 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) zeigen außerdem, wie [Voreinstellung und aktuelle Auswahl](https://oliverjessner.at/blog/2026-12-28-css-default-checked-vorauswahl-und-aktuelle-auswahl/) auseinandergehen können.
