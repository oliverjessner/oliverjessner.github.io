---
layout: post
title: 'CSS content-visibility – Lange Seiten abschnittsweise rendern'
meta_title: 'CSS content-visibility und contain-intrinsic-size'
date: 2026-12-27 11:27:42 +0100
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
        order: 4
description: 'Mit content-visibility: auto kann der Browser Arbeit außerhalb des Bildschirms aufschieben. So reservierst du Platz für längere Abschnitte'
thumbnail: /assets/images/gen/blog/css-content-visibility-auto-lange-seiten/header_thumbnail.webp
image: /assets/images/gen/blog/css-content-visibility-auto-lange-seiten/header.webp
image_alt: 'Erst beim Scrollen – Ein gefalteter Papierstreifen mit einer farbigen ersten Seite'
image_width: 1280
image_height: 720
faq:
    - question: 'Verkleinert content-visibility die HTML-Datei?'
      answer: 'Die Elemente bleiben im Dokument. Der Browser darf einen Teil der Darstellungsarbeit aufschieben.'
    - question: 'Warum meldet der Zähler auch beim Scrollen null?'
      answer: 'Der Browser entscheidet über das Überspringen. Außerdem muss er die entsprechenden Ereignisse bereitstellen, damit sich die Entscheidungen mitzählen lassen.'
    - question: 'Ersetzt content-visibility das verzögerte Laden von Bildern?'
      answer: 'Die Eigenschaft steuert die Darstellung eines Teilbaums. Den Ladezeitpunkt der Bilder behandelst du separat, etwa mit loading="lazy".'
socialmedia:
    - '80 Filmrollen in der Seite. Wie viele davon überspringt dein Browser gerade?'
    - 'Der Scrollbalken wird beim Lesen immer kürzer. Vielleicht unterschätzt dein Platzhalter die Höhe der Karten.'
    - 'Wo steckt die Abendvorstellung? Die Seitensuche zeigt den Unterschied zwischen auto und hidden.'
news: false
pinned: false
ads: true
---

Das Filmarchiv enthält 80 Einträge. Wenn du es öffnest, siehst du die ersten beiden. Mit `content-visibility: auto` darf der Browser einen Teil der Arbeit für die weiteren Einträge auf später verschieben.

## An welcher Stelle die Regel hilft

Jede Filmrolle besitzt einen eigenen Abschnitt. Dieser Abschnitt ist eine gute Grenze, weil der Browser seine Nachbarn unabhängig davon darstellen kann.

```html
<div class="archiv" role="region" aria-label="Filmarchiv" tabindex="0">
    <article class="eintrag">
        <h2>Filmrolle 1</h2>
        <p>Ein Zug erreicht den Bahnhof.</p>
    </article>
</div>
```

```css
.eintrag {
    content-visibility: auto;
    contain-intrinsic-size: auto 12rem;
}
```

Der Browser entscheidet selbst, welche Inhalte für die Anzeige relevant sind. Dazu können auch Einträge gehören, die kurz vor dem sichtbaren Bereich liegen. Bei den übrigen darf er etwa Layout und Zeichnen des Inhalts überspringen. Das HTML für alle 80 Filmrollen ist weiter vorhanden.

[Scrolle durch das Archiv](/assets/examples/css-snapshot-2025/content-visibility.html). Wenn der Browser das Ereignis `contentvisibilityautostatechange` unterstützt, zählt das Beispiel die als übersprungen gemeldeten Abschnitte. Vergleiche beide Stellungen des Schalters. Die Zahl ist eine Beobachtung des Browsers und liefert noch keine Aussage über gesparte Millisekunden.

## Weshalb der Scrollbalken springt

Solange der Inhalt übersprungen wird, braucht die Seite einen Anhaltspunkt für dessen Platzbedarf. Anfangs rechnet der Browser hier mit `12rem`. Nach dem ersten normalen Rendern kann er sich dank `auto` die tatsächliche Größe merken und sie später wieder einsetzen.

Der [Platzhalter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-size) ist keine Mindesthöhe. Wähle einen Wert, der zu deinen üblichen Karten passt. Bei stark abweichenden Schätzungen kann sich der Scrollbalken beim ersten Durchlauf sichtbar verändern.

## Was die Seitensuche findet

Suche mit der Browserfunktion nach "Abendvorstellung". Sie steht bei Filmrolle 77. Im Modus [`auto`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility) bleiben Inhalte für die Seitensuche erreichbar. `content-visibility: hidden` würde diese Voraussetzung ändern.

Übrigens aktiviert `auto` auch [Style Containment](https://oliverjessner.at/blog/2026-12-27-css-contain-style-listenzaehler-begrenzen/). Das kann sich bei einer automatischen Nummerierung bemerkbar machen. Beide Beispiele gehören zum [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
