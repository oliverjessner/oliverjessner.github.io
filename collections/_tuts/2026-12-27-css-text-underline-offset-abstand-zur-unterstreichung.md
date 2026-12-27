---
layout: post
title: 'CSS text-underline-offset – Abstand zur Linie einstellen'
meta_title: 'CSS text-underline-offset für gut lesbare Links'
date: 2026-12-27 11:27:45 +0100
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
        order: 18
description: 'Wie viel Platz braucht eine Linie unter dem Link? Vergleiche Pixel, em und Prozent bei zwei Schriftgrößen und achte auf die Unterlängen'
thumbnail: /assets/images/gen/blog/css-text-underline-offset-abstand-zur-unterstreichung/header_thumbnail.webp
image: /assets/images/gen/blog/css-text-underline-offset-abstand-zur-unterstreichung/header.webp
image_alt: 'Luft zur Linie – Zwei gelbe Abstandspfeile über einer roten Linie'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie vergrößere ich den Abstand unter einem Link?'
      answer: 'Setze am Link beispielsweise text-underline-offset: 0.15em und prüfe das Ergebnis mit deiner Schrift.'
    - question: 'Verschiebt die Eigenschaft auch einen Strich durch den Text?'
      answer: 'text-underline-offset betrifft ausschließlich die Unterstreichung.'
    - question: 'Warum sind Prozent und em bei der Vererbung verschieden?'
      answer: 'Prozentwerte bleiben für die erbenden Elemente relativ. Eine Länge in em wird vor der Vererbung anhand der Schriftgröße aufgelöst.'
socialmedia:
    - 'Zwei g in einem Wort machen es leicht, den Abstand einer Unterstreichung zu beurteilen.'
    - '2 Pixel oder 0.15em? Vergleiche die Linien an zwei unterschiedlich großen Links.'
    - 'Weshalb du einen unterstrichenen Link auch einmal auf zwei Zeilen umbrechen lassen solltest.'
news: false
pinned: false
ads: true
---

Im Wort "Zugang" reichen gleich zwei g unter die Grundlinie. Wenn der Link unterstrichen ist, bleiben dort manchmal nur kleine Stücke der Linie übrig. Ein wenig Abstand kann das Schriftbild beruhigen.

## Den Abstand am Link ändern

Für die Probe bleibt die Linie zwei Pixel dick. Die Schriftgröße verdoppeln wir in der zweiten Zeile. Damit siehst du, wie sich die Einheit auf den Abstand auswirkt.

```html
<div class="plan">
    <p><a href="#treffpunkt">Zugang zum Steg</a></p>
    <p class="gross"><a href="#treffpunkt">Zugang zum Steg</a></p>
    <p id="treffpunkt">Treffpunkt am Südufer</p>
</div>
```

```css
.plan { font-size: 16px; }
.plan .gross { font-size: 32px; }

.plan a {
    text-decoration: underline 2px;
    text-underline-offset: 0.15em;
}
```

Mit [`text-underline-offset`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-underline-offset) verschiebst du die Unterstreichung gegenüber ihrer Ausgangslage. Der eingestellte Wert beschreibt keine garantierte Lücke bis zum tiefsten Punkt eines Buchstabens. Wo dieser Punkt liegt, hängt von der Schrift ab.

## Warum der größere Link mehr Abstand bekommt

Bei `0.15em` und einer Schriftgröße von 16 Pixeln beträgt der Versatz 2,4 CSS-Pixel. Bei 32 Pixeln sind es 4,8. [Wechsle im Beispiel zu 2px](/assets/examples/css-snapshot-2025/text-underline-offset.html). Jetzt bleibt der absolute Versatz gleich, auch wenn die Schrift größer wird.

`15%` liefert in dieser Versuchsanordnung dieselben Zahlen wie `0.15em`. Bei der Vererbung macht die Wahl einen Unterschied. Ein Prozentwert bleibt relativ, während eine in `em` berechnete Länge als aufgelöster Wert an die Kinder weitergegeben wird. Setze die Regel einmal auf `.plan` und lass die Links ihren Abstand erben.

## Was bei einem Zeilenumbruch auffällt

Zieh das Browserfenster so schmal, dass der große Link umbricht. Bei `0.35em` kann die Linie der nächsten Zeile nahekommen. Prüfe deshalb auch den Zeilenabstand, bevor du den Wert für alle Links übernimmst.

Soll die Linie grundsätzlich unter den Unterlängen verlaufen, probiere [text-underline-position: under](https://oliverjessner.at/blog/2026-12-27-css-text-underline-position-from-font-und-under/). Die [Strichstärke](https://oliverjessner.at/blog/2026-12-27-css-text-decoration-thickness-strichstaerke-von-links/) bleibt davon unabhängig. Alle drei Versuche findest du im [Jahrgang 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
