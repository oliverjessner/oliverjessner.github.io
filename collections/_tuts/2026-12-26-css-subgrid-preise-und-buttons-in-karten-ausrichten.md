---
layout: post
title: 'CSS Subgrid – Preise und Buttons in Karten ausrichten'
meta_title: 'CSS Subgrid – Karten in gemeinsamen Zeilen ausrichten'
date: 2026-12-26 23:54:56 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 3
categories:
    - css-snapshot
    - css
    - web-development
description: 'Mit grid-template-rows und subgrid stehen Preise und Buttons auf gleicher Höhe, auch wenn eine Produktüberschrift drei Zeilen braucht'
thumbnail: /assets/images/gen/blog/css-subgrid-preise-und-buttons-in-karten-ausrichten/header_thumbnail.webp
image: /assets/images/gen/blog/css-subgrid-preise-und-buttons-in-karten-ausrichten/header.webp
image_alt: 'Auf einer Linie – Ein roter Streifen verbindet drei unterschiedlich hohe Blöcke'
image_width: 1280
image_height: 720
faq:
    - question: 'Brauche ich für Subgrid eine feste Höhe?'
      answer: 'Nein. Die Inhalte der beteiligten Karten können die Höhe der gemeinsamen Zeilen bestimmen.'
    - question: 'Warum steht in diesem Beispiel grid-row: span 3?'
      answer: 'Die Karte braucht im äußeren Grid je eine Zeile für Titel, Preis und Button. Subgrid übernimmt die Zeilen, die das Element dort überspannt.'
    - question: 'Muss ich für Subgrid beide Achsen übernehmen?'
      answer: 'Du kannst die Zeilen übernehmen und die Spalten selbst einteilen. Auch die umgekehrte Kombination ist möglich.'
socialmedia:
    - 'Gleich hohe Karten und trotzdem zwei Preise auf unterschiedlichen Höhen? Mit CSS Subgrid bekommen die Überschriften eine gemeinsame Zeile.'
    - 'Die Wochenendkarte hat den längsten Titel. Weshalb rückt beim Kürzen auch der Preis der Tageskarte nach oben?'
    - 'Ein Tarif hat keinen Preis, plötzlich steht der Button eine Zeile zu weit oben. So gibst du ihm auch im Subgrid seinen Platz.'
news: false
pinned: false
ads: true
---

Die Tageskarte passt in eine Zeile. Die Wochenendkarte mit Führung durch das Filmarchiv braucht drei. Wie bekommst du jetzt beide Preise und beide Buttons auf dieselbe Höhe?

## Gleiche Kartenhöhe, verrutschte Preise

Ein äußeres Grid stellt die beiden Tarife nebeneinander. Jede Karte enthält eine Überschrift, den Preis und einen Button. Genau diese drei Elemente sollen auch beim Vorlesen zusammenbleiben.

```html
<div class="tarife">
    <article class="tarif">
        <h2>Tageskarte</h2>
        <p>12 Euro</p>
        <button type="button" aria-pressed="false">Tag vormerken</button>
    </article>
    <article class="tarif">
        <h2>Wochenendkarte mit Führung durch das Filmarchiv</h2>
        <p>28 Euro</p>
        <button type="button" aria-pressed="false">Wochenende vormerken</button>
    </article>
</div>
```

Mit `display: grid` auf jeder Karte kannst du die Zeilen einzeln einteilen. Die erste Karte weiß dabei noch nichts von der langen Überschrift nebenan. Selbst wenn die Karten gleich hoch sind und der Button am unteren Rand sitzt, kann der Preis dazwischen verrutschen.

## Mit subgrid drei Zeilen gemeinsam nutzen

```css
.tarife {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: 1rem;
}

.tarif {
    display: grid;
    grid-template-rows: auto auto 1fr;
    gap: 1rem;
}

.tarif > * {
    margin: 0;
    align-self: start;
}

@supports (grid-template-rows: subgrid) {
    .tarif {
        grid-row: span 3;
        grid-template-rows: subgrid;
    }
}
```

Die entscheidenden zwei Zeilen stehen im `@supports`-Block. `grid-row: span 3` reserviert für jede Karte drei Zeilen im äußeren Grid. Mit `grid-template-rows: subgrid` übernimmt sie genau diese Zeilen für ihren Inhalt.

So bestimmt die längste Überschrift, wie viel Platz die erste gemeinsame Zeile braucht. Der nächste Preis beginnt darunter. Wenn du die zweite Überschrift kürzt, rückt auch der Preis der Tageskarte nach oben.

[Schalte Subgrid in der Tarifansicht aus und wieder ein](/assets/examples/css-snapshot-2024/subgrid.html). Auf einem breiten Bildschirm fällt der Unterschied sofort auf. Schiebst du das Fenster zusammen, passt irgendwann nur noch eine Karte in die Zeile. Die nächste belegt dann drei eigene Zeilen. Der Leerraum über dem günstigeren Preis verschwindet von selbst.

## Was passiert bei einem fehlenden Preis?

Löschst du das `p` aus einer Karte, besetzt der Button bei automatischer Platzierung die nächste freie Zeile. Damit steht er plötzlich neben dem Preis der anderen Karte. Du kannst seine Position ausdrücklich angeben.

```css
.tarif > button {
    grid-row: 3;
}
```

Innerhalb des [Subgrids](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid) zählt die Nummerierung lokal. Auch für eine Karte weiter unten ist die dritte Zeile die richtige. Die Spalten bleiben unabhängig, weil wir nur die Zeilen übernommen haben.

Der Grundstil vor `@supports` liefert weiterhin lesbare Karten, falls die [Subgrid-Regel](https://www.w3.org/TR/css-grid-2/#subgrids) ausfällt. Soll sich auch der Inhalt einer Karte je nach verfügbarem Platz ändern, findest du in der [CSS-Reihe](https://oliverjessner.at/category/css-snapshot/) ein Beispiel für [verschachtelte Container Queries](https://oliverjessner.at/blog/2026-12-26-css-container-queries-warum-greift-at-container-nicht/).
