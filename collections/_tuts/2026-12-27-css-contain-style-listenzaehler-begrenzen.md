---
layout: post
title: 'CSS contain: style – Zähler auf eine Komponente begrenzen'
meta_title: 'CSS contain: style – Zähler einer Liste begrenzen'
date: 2026-12-27 11:27:41 +0100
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
        order: 3
description: 'Eine Randnotiz bringt die Nummerierung deiner Kapitel durcheinander. Wie contain: style die Zähler trennt und welche Stile weiter gelten'
thumbnail: /assets/images/gen/blog/css-contain-style-listenzaehler-begrenzen/header_thumbnail.webp
image: /assets/images/gen/blog/css-contain-style-listenzaehler-begrenzen/header.webp
image_alt: 'Getrennt zählen – Zwei Reihen gelber Zählperlen, getrennt durch eine rote Leiste'
image_width: 1280
image_height: 720
faq:
    - question: 'Wofür steht contain: style?'
      answer: 'Die Eigenschaft begrenzt unter anderem die Wirkung von Zähleränderungen auf den jeweiligen Teilbaum.'
    - question: 'Hält contain: style globale CSS-Regeln fern?'
      answer: 'Globale Selektoren und die normale Vererbung gelten weiterhin.'
    - question: 'Warum beginnt die Zahl im Kasten wieder bei eins?'
      answer: 'Das erste counter-increment im abgegrenzten Teilbaum erzeugt für diesen Namen eine lokale Zählung mit Ausgangswert null.'
socialmedia:
    - 'Ein Absatz im Infokasten macht aus Kapitel zwei plötzlich Kapitel drei. Wie CSS die Nummerierung trennt.'
    - 'Die Farbe bleibt, die Nummer wechselt. Das erklärt den Namen contain: style besser als eine Definition.'
    - '1, 1, 2 oder 1, 2, 3? Ein kleiner Versuch mit einem CSS-Zähler.'
news: false
pinned: false
ads: true
---

Nach Kapitel eins folgt eine Randnotiz und das nächste Kapitel trägt plötzlich die Nummer drei. Alle drei Texte erhöhen denselben CSS-Zähler. Wie bekommt die Notiz eine eigene Zählung?

## Wo die zusätzliche Nummer herkommt

In diesem Buch liefert eine eingebettete Komponente einen eigenen Titel. Die Klasse `titel` benutzt du bereits für die Kapitel. Damit erwischt die Regel für die Nummerierung auch den Absatz im Kasten.

```html
<div class="buch">
    <h2 class="titel">Anreise</h2>
    <aside class="notiz">
        <p class="titel">Den Schlüssel abholen</p>
    </aside>
    <h2 class="titel">Aufenthalt</h2>
</div>
```

```css
.buch {
    counter-reset: kapitel;
    color: #005b50;
}

.titel {
    counter-increment: kapitel;
}

.titel::before {
    content: counter(kapitel) ". ";
}

.notiz {
    contain: style;
}
```

`counter-reset` legt den Zähler am Buch an. Jede Überschrift erhöht ihn um eins. Das Pseudoelement vor der Überschrift gibt den aktuellen Wert aus.

Entscheidend ist `contain: style` am umgebenden `aside`. Wenn der Absatz darin `kapitel` erhöht, beginnt in diesem Teilbaum eine eigene Zählung. Der äußere Zähler steht danach weiterhin auf eins. Die nächste Überschrift macht daraus zwei.

## Was an der Grenze passiert

[Schalte den eigenen Zählerbereich ab](/assets/examples/css-snapshot-2025/contain-style.html). Die Folge wechselt von `1, 1, 2` auf `1, 2, 3`. Die Farbe der Schrift bleibt in beiden Varianten grün. Auch der Selektor `.titel` erreicht die Notiz weiterhin.

Der Name [Style Containment](https://www.w3.org/TR/css-contain-2/) kann in die Irre führen. Er bezieht sich hier auf Effekte wie das Ändern von Zählern. Die Eigenschaft schirmt die Komponente weder gegen Selektoren noch gegen geerbte Textfarben ab. Eine reine Ausgabe mit `counter()` kann sogar einen äußeren Zähler ablesen, solange im Inneren kein eigener gleichnamiger Zähler angelegt wurde.

## Wann ein direkter Selektor reicht

Soll die Randnotiz überhaupt keine Zahl bekommen, grenze beide Regeln auf `.buch > .titel` und `.buch > .titel::before` ein. Für einen Bereich mit mehreren Ausnahmen bietet sich [@scope](https://oliverjessner.at/blog/2026-12-26-css-scope-pseudoklasse-und-at-scope-wo-gilt-mein-selektor/) an.

Wie sich die Darstellung kompletter Abschnitte verschieben lässt, zeigt [content-visibility](https://oliverjessner.at/blog/2026-12-27-css-content-visibility-auto-lange-seiten/) in der Reihe [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
