---
layout: post
title: 'CSS text-decoration-thickness – Wie dick ist die Linie?'
meta_title: 'CSS text-decoration-thickness – Linienstärke anpassen'
date: 2026-12-27 11:27:31 +0100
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
        order: 17
description: 'Welche Stärke passt zur Unterstreichung eines Links? Vergleiche Pixel, em, Prozent und from-font an einer Überschrift und im Fließtext'
thumbnail: /assets/images/gen/blog/css-text-decoration-thickness-strichstaerke-von-links/header_thumbnail.webp
image: /assets/images/gen/blog/css-text-decoration-thickness-strichstaerke-von-links/header.webp
image_alt: 'Dünn oder dick? – Rote Farbrollen ziehen zwei unterschiedlich dicke Linien'
image_width: 1280
image_height: 720
faq:
    - question: 'Zeichnet text-decoration-thickness selbst eine Linie?'
      answer: 'Die Eigenschaft legt die Dicke einer vorhandenen Textdekoration fest. Zum Unterstreichen brauchst du zusätzlich underline.'
    - question: 'Was bedeutet eine Linienstärke von 10 Prozent?'
      answer: 'Die Sollstärke beträgt ein Zehntel der Schriftgröße des Elements, das die Dekoration zeichnet.'
    - question: 'Kann ich auch die Dicke einer durchgestrichenen Zahl ändern?'
      answer: 'Ja. Die Eigenschaft gilt ebenfalls für line-through und overline.'
socialmedia:
    - 'Zwei Pixel unter 16 und 32 Pixel großer Schrift. Welche Linie wirkt kräftiger?'
    - 'Wie dick wird die Linie bei 10 Prozent? Mit der Schriftgröße lässt sich die Strichstärke direkt ausrechnen.'
    - 'Eine große Zahl im unterstrichenen Absatz macht die Linie nicht automatisch dicker.'
news: false
pinned: false
ads: true
---

Zwei Pixel unter einem Link im Fließtext wirken kräftig. Unter der doppelt so großen Überschrift sieht dieselbe Linie plötzlich dünn aus. Mit `text-decoration-thickness` bestimmst du, ob sie mitwächst.

## Derselbe Link in zwei Größen

Beide Links führen zum Beginn der Vorstellung. Der erste hat eine Schriftgröße von 16 Pixeln, der zweite 32 Pixel. Damit lässt sich der Unterschied leicht nachrechnen.

```html
<div class="programm">
    <p><a href="#zeit">Programm am Freitag</a></p>
    <p class="gross"><a href="#zeit">Programm am Freitag</a></p>
    <p id="zeit">Beginn um 19 Uhr</p>
</div>
```

```css
.programm { font-size: 16px; }
.programm .gross { font-size: 32px; }

.programm a {
    text-decoration-line: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: .2em;
}
```

[Wähle in der Schriftprobe zuerst 2px und anschließend 10 Prozent](/assets/examples/css-snapshot-2025/text-decoration-thickness.html). Bei der festen Länge bleibt die Linie in beiden Zeilen gleich dick. Im Verhältnis zur Schrift ist sie beim größeren Link nur halb so kräftig.

## Wie sich em und Prozent auswirken

| Eingestellte Stärke | Bei 16 px | Bei 32 px |
| --- | --- | --- |
| `2px` | 2 px | 2 px |
| `0.1em` | 1,6 px | 3,2 px |
| `10%` | 1,6 px | 3,2 px |

Die Werte sind rechnerische CSS-Pixel. Wie der Browser die Linie auf die Gerätepixel legt, hängt auch von der Auflösung und dem Zoom ab.

Wichtig für den Versuch ist der Ort der Regel. Jeder Link bekommt seine eigene Unterstreichung. Unterstreichst du dagegen einen ganzen Absatz mit einem größeren `span` darin, gehört die durchlaufende Linie zum Absatz. Der größere Schriftgrad im Inneren verdoppelt ihre Dicke dann nicht automatisch.

## Was die Schrift selbst vorgibt

Bei [`from-font`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-thickness) kann die Schriftdatei eine bevorzugte Linienstärke mitbringen. Fehlt diese Angabe, verhält sich der Wert wie `auto`. Wechsle zwischen beiden und schau dir auch den kleinen Link an. Gleiche Linien sind ein mögliches Ergebnis.

Wenn die Stärke passt, die Linie aber zu dicht unter dem Wort sitzt, ändere als Nächstes [text-underline-offset](https://oliverjessner.at/blog/2026-12-27-css-text-underline-offset-abstand-zur-unterstreichung/). In der [Reihe CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) kannst du beide Eigenschaften einzeln ausprobieren.
