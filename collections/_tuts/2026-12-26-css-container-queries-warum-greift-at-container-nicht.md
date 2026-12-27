---
layout: post
title: 'CSS Container Queries – Warum greift @container nicht?'
meta_title: 'CSS Container Queries – Wenn @container nicht greift'
date: 2026-12-26 23:54:58 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
cluster:
    css-snapshot:
        section: jahr-2024
        order: 1
categories:
    - css-snapshot
    - css
    - web-development
description: 'Welche Breite prüft @container bei verschachtelten Elementen? Mit container-name und einem Test im Browser findest du die richtige Box'
thumbnail: /assets/images/gen/blog/css-container-queries-warum-greift-at-container-nicht/header_thumbnail.webp
image: /assets/images/gen/blog/css-container-queries-warum-greift-at-container-nicht/header.webp
image_alt: 'Welche Breite zählt? – Zwei gelbe Zollstöcke messen ineinanderliegende Schachteln'
image_width: 1280
image_height: 720
faq:
    - question: 'Wieso greift @container trotz ausreichender Breite nicht?'
      answer: 'Prüfe, welcher Vorfahr die Abfrage erfüllt. Ein näherer Container kann die Messung übernehmen. Liegt seine Breite unter dem Grenzwert, endet die Suche trotzdem dort.'
    - question: 'Welche Breite zählt bei einer Container Query?'
      answer: 'Bei einer Breitenabfrage zählt die Breite der Content-Box. Padding und Rahmen liegen außerhalb dieses Bereichs.'
    - question: 'Was passiert, wenn kein Container den angegebenen Namen trägt?'
      answer: 'Die Regel für diesen Namen greift dann nicht. Die normalen Stile außerhalb der Abfrage bleiben wirksam.'
socialmedia:
    - 'Die Box hat 36 rem, der Breakpoint liegt bei 30 rem und der Hinweis bleibt weg. Welchen Vorfahren hat @container erwischt?'
    - 'Bei verschachtelten Container Queries kann ein einziges Wort entscheiden, ob der Wochenendfahrplan erscheint. Im Beispiel lässt sich der Name an- und ausschalten.'
    - 'Bringt der größere Container eine zweite Chance, wenn der kleinere den Breakpoint verfehlt? Zwei ineinanderliegende Boxen machen die Antwort sichtbar.'
news: false
pinned: false
ads: true
---

Die Ausgabe ist 36 rem breit, der Breakpoint liegt bei 30 rem. Trotzdem bleibt der Hinweis auf den Wochenendfahrplan verschwunden. Welche Breite hat `@container` da eigentlich gemessen?

## Zwei Container, eine falsche Annahme

Der Hinweis steckt in einer schmalen Spalte. Ob er Platz im Layout bekommt, soll von der Breite der gesamten Ausgabe abhängen. Die Spalte ist selbst ein Container, weil darin auch andere Komponenten liegen.

```html
<div class="ausgabe">
    <div class="spalte">
        <strong>Morgenausgabe</strong>
        <p class="hinweis">Mit dem Fahrplan fürs Wochenende</p>
    </div>
</div>
```

```css
.ausgabe {
    container: ausgabe / inline-size;
    inline-size: min(100%, 36rem);
}

.spalte {
    container-type: inline-size;
    inline-size: min(100%, 16rem);
}

.hinweis {
    display: none;
}

@container (inline-size >= 30rem) {
    .hinweis {
        display: block;
    }
}
```

Für `.hinweis` sucht der Browser von innen nach außen den ersten Vorfahren, der für diese Abfrage infrage kommt. Das ist `.spalte`. Sie wird höchstens 16 rem breit. Damit steht das Ergebnis fest. Der Browser probiert nach einem negativen Ergebnis keine weitere Box aus.

## Den Container beim Namen nennen

Die Kurzschreibweise `container: ausgabe / inline-size` hat der äußeren Box bereits einen Namen und einen Typ gegeben. Ergänze denselben Namen direkt hinter `@container`.

```css
@container ausgabe (inline-size >= 30rem) {
    .hinweis {
        display: block;
    }
}
```

[Schalte im Beispiel den Namen ein und aus](/assets/examples/css-snapshot-2024/container-queries.html). Du siehst beide Breiten unter der Vorschau. Bei 36 rem außen und 16 rem innen genügt das eine Wort, damit der Fahrplan erscheint. Verkleinerst du die Ausgabe auf 29 rem, bleibt er in beiden Varianten verborgen.

Auch der Name muss eindeutig genug sein. Nennst du die innere Spalte ebenfalls `ausgabe`, gewinnt wieder der nähere passende Vorfahr.

## Drei Stellen für die Fehlersuche

1. Wähle in den Entwicklertools das Element aus, dessen Stil sich ändern soll. Die Suche beginnt bei seinen Vorfahren. Die Box kann sich über diese Größenabfrage also nicht selbst umgestalten.
2. Prüfe bei jedem Vorfahren `container-name` und `container-type`. Bei horizontaler Schrift reicht `inline-size` für eine Breitenabfrage.
3. Lies die Breite im Boxmodell ab. Die [Größenabfrage](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container) verwendet den Inhaltsbereich. Innenabstand und Rahmen können die sichtbare Box über den Breakpoint schieben, während der Inhalt darunter bleibt.

Für den Einstieg gibt es die [Grundlagen zu Container Queries](https://oliverjessner.at/blog/2026-06-11-css-container-queries-erklaert-responsive-layouts-ohne-media-queries-bauen/). Wenn die Schrift stufenlos mitwachsen soll, helfen dir [Container Units wie cqi](https://oliverjessner.at/blog/2026-12-26-css-container-units-cqw-cqh-cqi-und-cqb-richtig-einsetzen/).

## Was gehört zum CSS Snapshot 2024?

Der Jahrgang 2024 der [Reihe CSS Snapshot](https://oliverjessner.at/category/css-snapshot/) greift die Themen aus dem [CSS-Überblick von Ademyalcin auf Medium](https://medium.com/@ademyalcin27/whats-new-in-css-for-2024-detailed-overview-ab4655df1854) auf. Der [CSS Snapshot 2024 des W3C](https://www.w3.org/TR/css-2024/) ordnet Spezifikationen nach ihrem Reifegrad ein. Das Jahr bezeichnet den Stand der Übersicht. Einige der Techniken konntest du schon früher verwenden.
