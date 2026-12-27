---
layout: post
title: 'CSS :scope und @scope – Wo gilt mein Selektor?'
meta_title: 'CSS :scope und @scope an einem Beispiel erklärt'
date: 2026-12-26 23:54:57 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 2
categories:
    - css-snapshot
    - css
    - web-development
    - javascript
description: 'Wie du mit :scope direkte Unterpunkte auswählst und mit @scope einen Bereich im Stylesheet begrenzt, ohne eingebettete Inhalte mitzugestalten'
thumbnail: /assets/images/gen/blog/css-scope-pseudoklasse-und-at-scope-wo-gilt-mein-selektor/header_thumbnail.webp
image: /assets/images/gen/blog/css-scope-pseudoklasse-und-at-scope-wo-gilt-mein-selektor/header.webp
image_alt: 'Hier gilt die Regel – Ein Stempel markiert einen Bereich auf einem Blatt Papier'
image_width: 1280
image_height: 720
faq:
    - question: 'Wofür steht :scope bei element.querySelectorAll()?'
      answer: 'Die Pseudoklasse bezieht sich auf das Element, an dem du die Abfrage aufrufst. Mit :scope > li suchst du dessen direkte li-Kinder.'
    - question: 'Welche Elemente schließt die Grenze von @scope ein?'
      answer: 'Der Startpunkt gehört zum Bereich. Eine mit to festgelegte Grenze und deren Nachfahren sind ausgenommen.'
    - question: 'Ist :scope dasselbe wie :root?'
      answer: 'Im normalen Stylesheet auf Dokumentebene beziehen sich beide auf das Wurzelelement. Innerhalb eines @scope-Blocks kann :scope auch einen Abschnitt weiter unten im Dokument bezeichnen.'
socialmedia:
    - 'Zwei Kapitel im Inhaltsverzeichnis, aber der Zähler sagt vier. Mit :scope > li bleiben die Unterpunkte draußen.'
    - 'Was verbindet :scope in JavaScript mit @scope im Stylesheet? Eine verschachtelte Liste zeigt beide Einsatzmöglichkeiten.'
    - 'Der rote Strich endet an der Grenze von @scope, die rote Schrift läuft weiter. Warum das beim Gestalten von eingebetteten Inhalten wichtig ist.'
news: false
pinned: false
ads: true
---

Zwei Kapitel, zwei Unterpunkte. Der Zähler für das Inhaltsverzeichnis meldet vier Kapitel. Mit `:scope` gibst du der Abfrage einen Startpunkt und sparst dir das nachträgliche Filtern.

## Direkte Kinder mit :scope auswählen

In der Liste steckt unter dem zweiten Eintrag eine weitere Liste. Für die Leseansicht brauchst du zuerst die Anzahl der Hauptkapitel.

```html
<section class="kapitel">
    <h2>Inhalt</h2>
    <ol id="inhalt">
        <li>Die Anreise</li>
        <li>Der Aufenthalt
            <ol class="zusatz">
                <li>Unterkunft</li>
                <li>Verpflegung</li>
            </ol>
        </li>
    </ol>
</section>
```

```javascript
const liste = document.querySelector("#inhalt");

console.log(liste.querySelectorAll("li").length);          // 4
console.log(liste.querySelectorAll(":scope > li").length); // 2
```

`liste.querySelectorAll("li")` findet alle passenden Nachfahren. In der zweiten Zeile steht [`:scope`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:scope) für die Liste, auf der du die Methode aufgerufen hast. Der Kindkombinator `>` verlangt, dass jedes gefundene `li` diese Liste als direkten Elternknoten hat.

Das Leerzeichen allein würde wieder alle vier Einträge liefern. Und `querySelectorAll("> li")` wirft einen Syntaxfehler, weil dem Selektor links ein Bezugspunkt fehlt.

## Einen Bereich im Stylesheet mit @scope begrenzen

Schreibst du `:scope` direkt in ein gewöhnliches Stylesheet, bezieht sich die Pseudoklasse auf das Wurzelelement des Dokuments, bei HTML also auf `html`. Wie legst du stattdessen den Abschnitt mit dem Inhaltsverzeichnis als Bezugspunkt fest?

Jetzt sollen die Hauptkapitel einen roten Strich bekommen. Die Unterliste soll ihre eigene Gestaltung behalten. Für diese eine Regel genügt `#inhalt > li`. Sobald mehrere Regeln dieselbe Grenze beachten sollen, kannst du den Bereich mit [`@scope`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope) einmal festlegen.

```css
@scope (.kapitel) to (.zusatz) {
    :scope {
        border: 2px solid #006356;
        padding: 1rem;
    }

    li {
        border-inline-start: .3rem solid #b63e21;
        padding-inline-start: .5rem;
    }
}
```

Hier bezeichnet `:scope` den Abschnitt mit der Klasse `kapitel`. Er selbst bekommt den grünen Rahmen. Die Grenze `to (.zusatz)` nimmt die innere Liste samt ihren Nachfahren aus dem Geltungsbereich der Regeln heraus.

[Entferne im Beispiel die untere Grenze](/assets/examples/css-snapshot-2024/scope.html). Nun siehst du vier rote Striche. Die JavaScript-Abfrage zählt weiterhin zwei direkte Kinder. Die Verschachtelung im HTML ist gleich geblieben.

## Warum Farbe über die Grenze gelangen kann

Ersetze den roten Rahmen am `li` durch `color: darkred`. Die Schrift in der Unterliste kann jetzt ebenfalls rot erscheinen. Der zweite Hauptpunkt gibt seine Textfarbe an seine Nachfahren weiter. Die Grenze schränkt ein, welche Elemente ein Selektor trifft. Die normale Vererbung bleibt erhalten.

Für einzelne Ausnahmen wie Links innerhalb einer Navigation zeige ich in der [CSS-Reihe](https://oliverjessner.at/category/css-snapshot/) außerdem, wie sich [komplexe Selektoren mit :not() ausschließen lassen](https://oliverjessner.at/blog/2026-12-26-css-not-mehrere-ausnahmen-im-selektor-festlegen/).
