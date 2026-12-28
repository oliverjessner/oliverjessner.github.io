---
layout: post
title: 'CSS :default und :checked – Welche Option war voreingestellt?'
meta_title: 'CSS :default und :checked bei Radio-Buttons'
date: 2026-12-28 11:47:34 +0100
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
        order: 12
description: 'Die gewählte Option wechselt, die Voreinstellung bleibt. So unterscheiden sich :default und :checked, wenn du ein Formular zurücksetzt'
thumbnail: /assets/images/gen/blog/css-default-checked-vorauswahl-und-aktuelle-auswahl/header_thumbnail.webp
image: /assets/images/gen/blog/css-default-checked-vorauswahl-und-aktuelle-auswahl/header.webp
image_alt: 'Wie am Anfang – Ein gebogener Pfeil führt zum ersten Auswahlpunkt zurück'
image_width: 1280
image_height: 720
faq:
    - question: 'Wechselt :default beim Anklicken von Express?'
      answer: 'Die aktuelle Auswahl ändert sich. Die Voreinstellung bleibt bei Standard, solange du sie nicht im Markup oder per Skript änderst.'
    - question: 'Kann ein Radio-Button gleichzeitig :default und :checked sein?'
      answer: 'Ja, wenn die aktuelle Auswahl der Voreinstellung entspricht.'
    - question: 'Was macht ein Button mit type="reset"?'
      answer: 'Er setzt die zugehörigen Formularfelder auf ihre jeweiligen Standardwerte zurück.'
socialmedia:
    - 'Die Linie bleibt bei Standard. Gelb wandert zu Express. Zwei CSS-Zustände an einer Versandart.'
    - 'Du hast auf Express geklickt. Warum steht checked noch immer am anderen Radio-Button?'
    - 'Was macht der Reset-Button, wenn du zuvor defaultChecked verändert hast?'
news: false
pinned: false
ads: true
---

Im Versandformular ist Standard voreingestellt. Du wechselst auf Express. Wie zeigst du anschließend noch an, welche Option beim Zurücksetzen wieder ausgewählt wird?

## Dieselbe Gruppe, zwei Zustände

Beide Radio-Buttons teilen sich den Namen `porto`. Im HTML hat nur der erste das Attribut `checked`. Damit ist die Ausgangslage festgelegt.

```html
<form class="porto">
    <fieldset>
        <legend>Versandart</legend>
        <label>
            <input type="radio" name="porto" value="standard" checked>
            <span>Standard</span>
        </label>
        <label>
            <input type="radio" name="porto" value="express">
            <span>Express</span>
        </label>
    </fieldset>
    <button type="reset">Zurücksetzen</button>
</form>
```

```css
.porto input:default + span {
    text-decoration: underline;
    text-underline-offset: .25em;
}

.porto input:checked + span {
    background: #ffce52;
    font-weight: 700;
}
```

Die [Pseudoklasse :default](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:default) trifft hier auf den Radio-Button mit der Voreinstellung zu. `:checked` folgt der momentanen Auswahl. In beiden Regeln führt das Pluszeichen zur Beschriftung direkt neben dem Eingabefeld.

## Was beim Zurücksetzen passiert

[Wechsle die Versandart](/assets/examples/css-snapshot-2026/default.html). Anfangs ist Standard unterstrichen und gelb hinterlegt. Bei Express wandert nur die gelbe Fläche mit. Nach einem Klick auf "Zurücksetzen" treffen wieder beide Regeln auf den ersten Eintrag zu.

Mit JavaScript kannst du dieselbe Unterscheidung auslesen. Führe die Abfrage nach dem Wechsel auf Express aus.

```javascript
const standard = document.querySelector('input[value="standard"]');
console.log(standard.defaultChecked); // true
console.log(standard.checked);        // false
```

Das Attribut `checked` im HTML ist bei einem normalen Wechsel weiter vorhanden. Wenn du dagegen `defaultChecked` per Skript veränderst, änderst du die Voreinstellung selbst. Der nächste Reset kann deshalb ein anderes Ergebnis liefern.

## Warum der Selektor input enthält

`:default` hat auch bei anderen Steuerelementen eine Bedeutung. Ein Formular kann beispielsweise einen Standardbutton zum Absenden haben. Mit `.porto input:default` beschränkst du die Regel auf Eingabefelder.

Wie du die ganze Zeile anhand der [aktuellen Auswahl](https://oliverjessner.at/blog/2026-12-26-css-has-gewaehlte-optionen-im-formular-hervorheben/) markierst und die [Akzentfarbe der Radio-Buttons](https://oliverjessner.at/blog/2026-12-28-css-accent-color-checkboxen-und-radiobuttons/) veränderst, zeigen die Beispiele der [CSS-Reihe](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
