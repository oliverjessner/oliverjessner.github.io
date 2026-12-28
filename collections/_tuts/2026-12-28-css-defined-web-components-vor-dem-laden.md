---
layout: post
title: 'CSS :defined – Web Components vor dem Laden gestalten'
meta_title: 'CSS :defined für Web Components mit sichtbarem Ersatz'
date: 2026-12-28 11:47:29 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - css-snapshot
    - css
    - web-development
    - javascript
cluster:
    css-snapshot:
        section: jahr-2026
        order: 19
description: 'Was sieht man, bevor ein Custom Element registriert ist? Mit :defined hältst du den Inhalt während des Ladens und bei ausbleibendem Skript lesbar'
thumbnail: /assets/images/gen/blog/css-defined-web-components-vor-dem-laden/header_thumbnail.webp
image: /assets/images/gen/blog/css-defined-web-components-vor-dem-laden/header.webp
image_alt: 'Teil gefunden – Ein gelbes Puzzleteil über der passenden Aussparung'
image_width: 1280
image_height: 720
faq:
    - question: 'Trifft :defined auch auf ein normales time-Element zu?'
      answer: 'Ja. Standardisierte HTML-Elemente sind bereits definiert. Schränke den Selektor auf den Namen deiner Komponente ein.'
    - question: 'Wann wechselt ein Custom Element zu :defined?'
      answer: 'Bei erfolgreicher Definition und Aufwertung des Elements. Bereits vorhandene Elemente können nachträglich aufgewertet werden.'
    - question: 'Wartet :defined auf eine Antwort vom Server?'
      answer: 'Nein. Der Status einer Datenabfrage muss unabhängig davon behandelt werden.'
socialmedia:
    - 'Was zeigt der Fahrplan, solange das JavaScript fehlt? Wie :defined beim schrittweisen Aufbau einer Web Component hilft.'
    - 'Die Komponente ist definiert. Sind die Abfahrtszeiten schon aktuell? Das sind zwei verschiedene Fragen.'
    - '09:42 Uhr steht schon im HTML. Die Prognose kommt beim Registrieren des Custom Elements dazu.'
news: false
pinned: false
ads: true
---

Der Zug fährt laut Fahrplan um 09:42 Uhr. Wenn das JavaScript für die Verspätungsanzeige ausfällt, sollte zumindest diese Uhrzeit auf der Seite stehen bleiben.

## Die erste Information kommt aus dem HTML

```html
<zug-zeit>
    Wien Hbf · Plan <time datetime="09:42">09:42</time>
</zug-zeit>
```

[Öffne den Fahrplan](/assets/examples/css-snapshot-2026/defined.html), aber warte mit dem Klick. Der Browser kennt den Namen `zug-zeit` noch nicht als registrierte Komponente. Den Bahnhof und die Zeit kann er trotzdem anzeigen. Mit `display: block` bekommt der Eintrag schon jetzt eine eigene Zeile.

```css
zug-zeit {
    display: block;
    padding: 1rem;
    border-inline-start: .4rem solid #52646b;
}

zug-zeit:not(:defined) {
    border-inline-start-style: dashed;
}

zug-zeit:defined {
    border-inline-start-color: #006356;
    background: #e6f6ed;

    & > strong {
        display: block;
    }
}
```

Die gestrichelte Kante markiert die Zeit vor der Registrierung. Durch die Einschränkung auf `zug-zeit` bleibt der Selektor lokal. Ein allein stehendes [`:defined`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:defined) erfasst auch gewöhnliche HTML-Elemente wie `time`. Für die spätere Prognose nutze ich [CSS Nesting](https://oliverjessner.at/blog/2026-12-26-css-nesting-mit-hover-und-fokus-richtig-verschachteln/).

## Was beim Registrieren passiert

```javascript
class ZugZeit extends HTMLElement {
    connectedCallback() {
        if (this.querySelector(":scope > strong")) return;

        const plan = this.querySelector(":scope > time");
        if (!plan) return;

        const ist = document.createElement("strong");
        ist.textContent = "Prognose 09:47";
        plan.after(" ", ist);
    }
}

customElements.define("zug-zeit", ZugZeit);
```

Klicke auf den Button. Mit `customElements.define()` verknüpft der Browser den Namen mit der Klasse. Das schon vorhandene Element erhält seine neue Funktion. Im Beispiel ergänzt `connectedCallback()` eine feste Prognose, damit du den Ablauf auch offline nachvollziehen kannst.

Das Einfügen ins Dokument kann erneut passieren, etwa wenn du die Zeile entfernst und wieder einhängst. Die erste Abfrage mit [`:scope`](https://oliverjessner.at/blog/2026-12-26-css-scope-pseudoklasse-und-at-scope-wo-gilt-mein-selektor/) verhindert eine doppelte Prognose.

## Was bedeutet die grüne Kante?

Sie zeigt dir, dass die Komponente definiert ist. Eine echte Fahrplanabfrage könnte zu diesem Zeitpunkt noch laufen oder scheitern. Gib der Abfrage deshalb einen eigenen Zustand und lass die Planzeit stehen, bis eine aktuelle Prognose vorliegt.

Mehr Beispiele für Zustände im Browser findest du im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
