---
layout: post
title: 'CSS text-box-edge – Schrift an Versalhöhe und Grundlinie ausrichten'
meta_title: 'CSS text-box-edge – Was bedeuten cap und alphabetic?'
date: 2026-12-28 11:47:43 +0100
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
        order: 21
description: 'Wo liegen die Kanten einer Textzeile? Vergleiche cap, ex und alphabetic und sieh, warum Buchstaben über den gemessenen Bereich hinausragen'
thumbnail: /assets/images/gen/blog/css-text-box-edge-versalien-und-grundlinie/header_thumbnail.webp
image: /assets/images/gen/blog/css-text-box-edge-versalien-und-grundlinie/header.webp
image_alt: 'Auf einer Höhe – Zwei Bögen mit Höhenmarken auf einer gemeinsamen Linie'
image_width: 1280
image_height: 720
faq:
    - question: 'Was bedeutet cap in text-box-edge?'
      answer: 'cap wählt die Versalhöhe der Schrift als obere Bezugslinie.'
    - question: 'Welche Kante bezeichnet alphabetic?'
      answer: 'In der Kombination cap alphabetic dient die alphabetische Grundlinie als untere Kante.'
    - question: 'Schneidet text-box-edge Unterlängen ab?'
      answer: 'Die Eigenschaft legt Bezugslinien fest. Buchstaben dürfen darüber hinausragen. Ein übergeordnetes Element kann diesen Überstand abschneiden.'
socialmedia:
    - 'H, x, Ä und g reichen für einen Versuch mit den Schriftmetriken im Browser.'
    - 'Der Hintergrund schrumpft, die Schrift bleibt gleich groß. So unterscheiden sich cap und ex.'
    - 'Wo endet eine Textzeile? Beim kleinen g reicht die Farbe weiter als die Grundlinie.'
news: false
pinned: false
ads: true
---

Vier Zeichen stehen auf derselben Grundlinie. Die Punkte auf dem Ä liegen über der roten Linie, der Bogen des g darunter. Beide Buchstaben sind vollständig zu sehen.

## Zwei Bezugslinien für die Schrift

```html
<p class="schriftprobe">H x Ä g</p>
```

```css
.schriftprobe {
    margin: 0;
    font-size: clamp(2rem, 10vw, 5rem);
    line-height: 1.5;
    background: #ffe198;
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
}
```

[Sieh dir die vier Zeichen an](/assets/examples/css-snapshot-2026/text-box-edge.html). Der gelbe Hintergrund markiert die Textbox, zwei dünne Linien zeigen ihren oberen und unteren Rand. Mit [`text-box-trim: trim-both`](https://oliverjessner.at/blog/2026-12-28-css-text-box-trim-abstand-ueberschriften/) kürzt der Browser den Platz an beiden Enden. Welche Schriftmaße er dafür verwendet, steht in [`text-box-edge`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-edge).

Bei `cap alphabetic` bezeichnet `cap` die Versalhöhe. Am großen H mit seiner geraden Oberkante lässt sich diese Höhe gut abschätzen. `alphabetic` bezeichnet die alphabetische Grundlinie, auf der das H steht.

## Was ändert sich bei ex?

```css
.schriftprobe {
    text-box-edge: ex alphabetic;
}
```

Schalte auf die zweite Variante um. Die obere Linie wandert zur x-Höhe der Schrift. Die untere richtet sich weiterhin nach derselben Grundlinie. Die gelbe Fläche wird kleiner, die Schriftgröße bleibt gleich.

Tausche den Inhalt einmal gegen lauter kleine x aus. Die Referenz für `cap` bleibt auch dann die Versalhöhe der Schrift. Der Browser sucht dafür keinen Großbuchstaben im Absatz.

## Warum ragt etwas über die Linie?

Jede Schrift bringt eigene Maße mit. Akzente und Unterlängen können die gewählten Kanten überragen. Die Gefahr entsteht, wenn ein umgebendes Element alles abschneidet, was über seine Grenzen hinausgeht. Prüfe deshalb auch Text mit Umlauten, bevor du `overflow: hidden` verwendest.

Das spielt bei [kurzen Buttontexten](https://oliverjessner.at/blog/2026-12-28-css-text-box-button-beschriftung-zentrieren/) eine große Rolle. Weitere Schriftbeispiele findest du im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
