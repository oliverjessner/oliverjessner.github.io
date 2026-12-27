---
layout: post
title: 'CSS :has() – Gewählte Optionen im Formular hervorheben'
meta_title: 'CSS :has() – Ausgewählte Radio-Buttons hervorheben'
date: 2026-12-26 23:54:54 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 5
categories:
    - css-snapshot
    - css
    - web-development
description: 'Mit label:has(input:checked) hebst du eine ganze Option hervor. So bleiben Radio-Buttons per Tastatur bedienbar und der Fokus klar erkennbar'
thumbnail: /assets/images/gen/blog/css-has-gewaehlte-optionen-im-formular-hervorheben/header_thumbnail.webp
image: /assets/images/gen/blog/css-has-gewaehlte-optionen-im-formular-hervorheben/header.webp
image_alt: 'Auswahl zeigen – Zwei Auswahlkarten, eine davon mit markiertem Auswahlfeld'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann CSS das Label eines ausgewählten Radio-Buttons gestalten?'
      answer: 'Ja. Liegt der Radio-Button im Label, kannst du das Label direkt mit label:has(input:checked) ansprechen.'
    - question: 'Warum reagiert [checked] beim Wechsel der Versandart nicht?'
      answer: 'Das Attribut im Markup beschreibt die Voreinstellung. Die Pseudoklasse :checked bildet die aktuelle Auswahl ab.'
    - question: 'Was passiert, wenn der Radio-Button neben dem Label steht?'
      answer: 'Das Label enthält das Feld dann nicht. Steht das Eingabefeld unmittelbar vor dem Label, kannst du input:checked + label verwenden. Verbinde die beiden außerdem über id und for.'
socialmedia:
    - 'Abholen oder liefern lassen? Mit :has() reagiert die ganze Zeile auf die Wahl im Formular. Die Pfeiltasten funktionieren weiterhin.'
    - 'Die Auswahl bleibt grün, der rote Fokusrahmen wandert weiter. Ein kleines Bestellformular zeigt, warum es zwei Zustände braucht.'
    - '[checked] steht noch an der Abholung, obwohl der Postversand gewählt ist. Auf welchen Zustand sollte dein CSS hören?'
news: false
pinned: false
ads: true
---

Das Buch kannst du abholen oder per Post bestellen. Auf dem Handy ist der kleine Punkt im Radio-Button leicht zu übersehen. Mit `:has()` hebst du die komplette gewählte Zeile hervor.

## Erst die beiden Versandarten verknüpfen

Beide Radio-Buttons bekommen denselben Namen und unterschiedliche Werte. Durch den gemeinsamen Namen kann in dieser Gruppe immer nur eine Option ausgewählt sein. `checked` legt die Vorauswahl fest.

```html
<fieldset class="versand">
    <legend>Wie möchtest du dein Buch erhalten?</legend>
    <label>
        <input type="radio" name="versand" value="abholung" checked>
        Abholung im Geschäft
    </label>
    <label>
        <input type="radio" name="versand" value="post">
        Postversand für 4 Euro
    </label>
</fieldset>
```

Weil das Eingabefeld in seinem `label` liegt, kannst du auch auf den Text tippen. Mit etwas Innenabstand wird daraus eine angenehm große Trefferfläche. `fieldset` und `legend` geben der Gruppe eine gemeinsame Frage.

## Das Label anhand des Eingabefelds auswählen

```css
.versand label {
    display: flex;
    align-items: center;
    gap: .75rem;
    padding: 1rem;
    border: 2px solid #879895;
    border-radius: .5rem;
    cursor: pointer;
}

.versand label:has(> input:checked) {
    background: #d3eee2;
    border-color: #006356;
    font-weight: 700;
}

.versand label:has(> input:focus-visible) {
    outline: 3px solid #aa381f;
    outline-offset: 3px;
}
```

Der Browser prüft für jedes Label, ob es ein direktes Kind vom Typ `input` im Zustand `:checked` enthält. Trifft das zu, bekommt das Label eine grüne Fläche, einen dunkleren Rand und fette Schrift.

Das `>` ist hier Absicht. Verschiebst du das Eingabefeld später in ein zusätzliches `div`, trifft `:has(> input:checked)` nicht mehr. Mit `:has(input:checked)` erlaubst du weitere Ebenen. Ausgewählt wird in beiden Varianten das Element links von [`:has()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has).

## Was beim Wechsel per Tastatur passiert

[Öffne die Versandarten](/assets/examples/css-snapshot-2024/has.html) und drücke die Tabulatortaste, bis die Auswahl den Fokus hat. Wechsle mit der Pfeiltaste zum Postversand. Die grüne Fläche folgt der gewählten Option. Drückst du weiter auf Tab, verschwindet der rote Fokusrahmen. Die gewählte Versandart bleibt hervorgehoben.

Genau deshalb bekommen `:checked` und `:focus-visible` eigene Regeln. Die eine beantwortet die Frage, was du ausgewählt hast. Die andere zeigt dir, wo du gerade mit der Tastatur bist.

## Was bleibt ohne :has() übrig?

Schalte im Beispiel die beiden Regeln mit `:has()` aus. Der native Auswahlpunkt bleibt sichtbar, der Text bleibt anklickbar und die Pfeiltasten funktionieren weiterhin. Das Formular selbst braucht für den Wechsel kein JavaScript.

Achte bei eigenen Formularen auf den Doppelpunkt. Der Selektor `[checked]` findet das HTML-Attribut für die Voreinstellung. `:checked` folgt dem aktuellen Zustand nach jedem Wechsel.

Wie du den [Tastaturfokus auch bei Buttons sichtbar machst](https://oliverjessner.at/blog/2026-12-26-css-nesting-mit-hover-und-fokus-richtig-verschachteln/), zeige ich im Beitrag über CSS Nesting aus der [Reihe CSS Snapshot](https://oliverjessner.at/category/css-snapshot/).
