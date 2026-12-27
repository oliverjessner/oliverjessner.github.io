---
layout: post
title: 'CSS Nesting mit & – Hover und Fokus richtig verschachteln'
meta_title: 'CSS Nesting mit & – :hover und :focus-visible einsetzen'
date: 2026-12-26 23:54:55 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 4
categories:
    - css-snapshot
    - css
    - web-development
description: 'Was das Leerzeichen in & :hover ändert, wie du Fokus und Hover in CSS verschachtelst und woran eine Sass-Gewohnheit im Browser scheitert'
thumbnail: /assets/images/gen/blog/css-nesting-mit-hover-und-fokus-richtig-verschachteln/header_thumbnail.webp
image: /assets/images/gen/blog/css-nesting-mit-hover-und-fokus-richtig-verschachteln/header.webp
image_alt: 'Ein Leerzeichen zählt – Ein roter Abstandhalter trennt ein kaufmännisches Und von einem Kreis'
image_width: 1280
image_height: 720
faq:
    - question: 'Was ist der Unterschied zwischen &:hover und & :hover?'
      answer: 'Ohne Leerzeichen gilt der Zustand für das Element der äußeren Regel. Mit Leerzeichen suchst du einen passenden Nachfahren unter dem Mauszeiger.'
    - question: 'Funktioniert &:focus-visible auch ohne JavaScript?'
      answer: 'Ja. Auf einem fokussierbaren Element wertet der Browser die Pseudoklasse selbst aus. JavaScript verwaltet im Beispiel nur das Lesezeichen.'
    - question: 'Kann ich mit &__text eine BEM-Klasse in CSS bilden?'
      answer: 'Natives CSS setzt solche Namensbestandteile nicht zusammen. Schreibe die Klasse vollständig aus.'
socialmedia:
    - 'Der Button ist groß, aber nur die Schrift wird gelb. Der Grund liegt zwischen & und :hover.'
    - 'In CSS Nesting ändert ein Leerzeichen, welches Element auf die Maus reagiert. Beide Varianten lassen sich am selben Button vergleichen.'
    - 'Mit der Maus geht alles. Wo sehe ich beim Drücken der Tabulatortaste, auf welchem Button ich bin? Ein kleines Beispiel mit &:focus-visible.'
news: false
pinned: false
ads: true
---

Der Button ist groß genug. Gelb wird er aber erst, wenn der Mauszeiger genau über der Schrift steht. In einer verschachtelten CSS-Regel reicht ein einziges Leerzeichen für diesen Effekt.

## Ein Button mit einem span

Im Markup liegt der Text in einem eigenen Element. Das ist praktisch, wenn später ein Symbol dazukommt. Der freie Platz links und rechts gehört dem Button.

```html
<button type="button" class="merken" aria-pressed="false">
    <span>Artikel merken</span>
</button>
```

So sieht die verschachtelte Regel aus, die nur den Textbereich gelb färbt.

```css
.merken {
    & :hover {
        background: #ffce52;
    }
}
```

Lies die innere Zeile als `.merken :hover`. Das Leerzeichen ist ein Nachfahrenkombinator. Der Browser sucht also innerhalb des Buttons ein Element unter dem Mauszeiger. Über dem Innenabstand gibt es keinen passenden Nachfahren. Über dem Text trifft die Regel das `span`.

## Hover und Tastaturfokus am Button selbst gestalten

Setze die Pseudoklasse direkt hinter den [Nesting-Selektor `&`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Nesting_selector). Dadurch entsteht für diesen Button der Selektor `.merken:hover`.

```css
.merken {
    padding: 1rem 2rem;
    color: #122e36;
    background: #d3eee2;

    &:hover {
        background: #ffce52;
    }

    &:focus-visible {
        outline: 3px solid #aa381f;
        outline-offset: 4px;
    }
}
```

[Probiere beide Schreibweisen am selben Button aus](/assets/examples/css-snapshot-2024/nesting.html). Fahr mit der Maus vom Rand zur Mitte. Wechsle dann mit der Tabulatortaste zum Button. Der rote Umriss zeigt dir, welches Element beim Drücken der Leertaste reagiert.

Mit [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible) überlässt du dem Browser die Entscheidung, wann ein sichtbarer Fokus sinnvoll ist. Bei Tastaturbedienung ist das üblicherweise der Fall. Der Abstand von vier Pixeln lässt zwischen Button und Umriss etwas Luft.

Auf dem Touchscreen kann der Hover-Effekt ganz ausbleiben oder nach dem Tippen stehen bleiben. Ob ein Artikel gemerkt ist, hält das Beispiel deshalb separat mit `aria-pressed` fest. Der Klick wechselt den Wert und die Beschriftung unter dem Button bestätigt die Aktion.

## Wo die Sass-Gewohnheit scheitert

Vielleicht würdest du dem Text gern die Klasse `.merken__text` geben und im Block `&__text` schreiben. [Natives CSS Nesting](https://www.w3.org/TR/css-nesting-1/) kann an `&` keinen beliebigen Namen anhängen. Schreib den Klassennamen aus oder wähle das direkte Kindelement mit `& > span`.

Mehr zur Syntax findest du in meiner [Einführung in CSS Nesting](https://oliverjessner.at/blog/2023-12-21-css-nesting/). Wie du einen sichtbaren Zustand auch ohne eigenen Klick-Handler gestalten kannst, zeigt das [Formular mit :has()](https://oliverjessner.at/blog/2026-12-26-css-has-gewaehlte-optionen-im-formular-hervorheben/) aus der [CSS-Reihe](https://oliverjessner.at/category/css-snapshot/).
