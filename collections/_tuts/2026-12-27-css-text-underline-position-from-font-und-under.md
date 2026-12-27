---
layout: post
title: 'CSS text-underline-position – Wo sitzt die Linie?'
meta_title: 'CSS text-underline-position – under und from-font'
date: 2026-12-27 11:27:30 +0100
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
        order: 19
description: 'Warum berührt die Unterstreichung das g? Vergleiche auto, under und from-font und finde heraus, wann ein zusätzlicher Abstand sinnvoll ist'
thumbnail: /assets/images/gen/blog/css-text-underline-position-from-font-und-under/header_thumbnail.webp
image: /assets/images/gen/blog/css-text-underline-position-from-font-und-under/header.webp
image_alt: 'Unter der Zeile – Ein dunkler Haken reicht bis knapp über eine rote Linie'
image_width: 1280
image_height: 720
faq:
    - question: 'Was bewirkt text-underline-position: under?'
      answer: 'Die Linie verläuft unter dem Text und liegt damit in der Regel tiefer als bei einer Unterstreichung direkt an der Grundlinie.'
    - question: 'Wieso sieht from-font wie auto aus?'
      answer: 'Die Schrift kann ohne passende Metrik ausgeliefert sein. Auch die automatische Position kann bereits der Empfehlung der Schrift folgen.'
    - question: 'Kann ich Position und Abstand kombinieren?'
      answer: 'Ja. Mit text-underline-position bestimmst du die Ausgangslage und mit text-underline-offset verschiebst du die Linie zusätzlich.'
socialmedia:
    - 'Yoga im Stadtpark ist eine gute Schriftprobe. Schau beim Unterstreichen auf das g und das p.'
    - 'Zwei Schriften und drei Positionen für die Linie. Wo bleibt Platz für die Unterlängen?'
    - 'Warum ein Browser from-font akzeptieren kann, ohne dass sich sichtbar etwas ändert.'
news: false
pinned: false
ads: true
---

Das g in "Yoga" und das p in "Stadtpark" ragen nach unten. Soll die Linie dicht an der Grundlinie liegen oder unter den Buchstaben durchlaufen? CSS bietet dafür mehrere Ausgangspositionen.

## Zwei Schriften mit derselben Regel vergleichen

Die beiden Links haben dieselbe Größe und Linienstärke. Im zweiten Absatz wechseln wir zu einer Serifenschrift. Auf Geräten ohne Georgia kommt die Serifenschrift des Browsers zum Zug.

```html
<div class="probe">
    <p><a href="#ort">Yoga im Stadtpark</a></p>
    <p class="serifen"><a href="#ort">Yoga im Stadtpark</a></p>
    <p id="ort">Bei der großen Wiese</p>
</div>
```

```css
.probe a {
    font-size: 1.6rem;
    text-decoration: underline 2px;
    text-underline-position: auto;
}

.serifen {
    font-family: Georgia, serif;
}
```

[Wähle zuerst auto und dann under](/assets/examples/css-snapshot-2025/text-underline-position.html). Bei `auto` entscheidet der Browser, wo er die Linie setzt. Bei `under` legt er sie unter den Text. In vielen Schriften bleibt damit genug Platz für die unteren Bögen von g und p.

Auch `under` kann bei ungewöhnlich weit nach unten reichenden Zeichen an Grenzen stoßen. Prüfe deshalb mit der Schrift und den Wörtern, die tatsächlich auf deiner Seite vorkommen.

## Was from-font aus der Datei liest

Für [`text-underline-position: from-font`](https://www.w3.org/TR/css-text-decor-4/) ist entscheidend, ob die erste verfügbare Schrift eine bevorzugte Position für die Unterstreichung angibt. Wenn diese Angabe fehlt, verwendet der Browser das Verhalten von `auto`.

Im Beispiel liest du unter den Links, ob der Browser den gewählten Wert akzeptiert. Ein positives Ergebnis und zwei identische Ansichten passen zusammen. Der Browser kann schon bei `auto` dieselben Schriftinformationen berücksichtigt haben. Versteht er den Wert gar nicht, verwirft er die Deklaration.

## Erst die Lage wählen, dann den Abstand

Wenn dir `under` gefällt und die Linie noch etwas tiefer sitzen soll, kannst du die Position mit einem kleinen Versatz kombinieren.

```css
.probe a {
    text-underline-position: under;
    text-underline-offset: .05em;
}
```

Beim [Vergleich der Abstände](https://oliverjessner.at/blog/2026-12-27-css-text-underline-offset-abstand-zur-unterstreichung/) kannst du den Versatz getrennt ausprobieren. Der Wert `from-font` begegnet dir im [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) außerdem bei der [Linienstärke](https://oliverjessner.at/blog/2026-12-27-css-text-decoration-thickness-strichstaerke-von-links/). Dort liest der Browser eine andere Angabe aus der Schriftdatei.
