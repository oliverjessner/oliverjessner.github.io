---
layout: post
title: 'CSS prefers-color-scheme – Hell und Dunkel automatisch wechseln'
meta_title: 'CSS prefers-color-scheme – Dark Mode ohne JavaScript'
date: 2026-12-27 11:27:46 +0100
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
        order: 8
description: 'Mit prefers-color-scheme passt du deine Seite an den Hell- oder Dunkelmodus an. So bleiben Text, Links und Flächen im selben Farbsystem'
thumbnail: /assets/images/gen/blog/css-prefers-color-scheme-helles-und-dunkles-design/header_thumbnail.webp
image: /assets/images/gen/blog/css-prefers-color-scheme-helles-und-dunkles-design/header.webp
image_alt: 'Tag und Nacht – Eine Scheibe mit Sonne und Mondsichel'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie funktioniert Dark Mode ohne JavaScript?'
      answer: 'Lege die Ausgangsfarben im Stylesheet fest und überschreibe sie bei prefers-color-scheme: dark. Der Browser wertet die Bedingung selbst aus.'
    - question: 'Erkennt prefers-color-scheme die Uhrzeit?'
      answer: 'Die Abfrage richtet sich nach der gemeldeten Farbpräferenz. Ein Zeitplan des Betriebssystems kann diese Präferenz ändern.'
    - question: 'Warum bleibt mein Link im Dark Mode dunkel?'
      answer: 'Links haben häufig eine eigene Farbe. Lege auch für sie einen passenden Wert in der dunklen Palette fest.'
socialmedia:
    - 'Der Hintergrund ist dunkel. Wo ist der Link zum Fahrplan hin? Drei Farben für einen lesbaren Dark Mode.'
    - 'Was meldet prefers-color-scheme, wenn du nie bewusst eine Farbe gewählt hast?'
    - 'Im Farbschema einer Seite fehlt oft genau ein Element. Im Beispiel kannst du beide Varianten nebeneinanderlegen.'
news: false
pinned: false
ads: true
---

Der Hintergrund der Nachtausgabe wird dunkel, der Link zum Fahrplan bleibt dunkelgrün. Ein Wechsel des Farbschemas ist schnell eingebaut. Erst am Link zeigt sich, ob du alle Farben erwischt hast.

## Drei Farben für eine Meldung

Im Artikel kommen drei Aufgaben vor. Du brauchst eine Fläche, Text darauf und einen erkennbaren Link. Gib jeder Aufgabe eine eigene CSS-Variable.

```html
<article class="meldung">
    <h2>Nachtausgabe</h2>
    <p>Die U-Bahn fährt heute länger.</p>
    <a href="#fahrplan">Zum Fahrplan</a>
</article>
```

```css
.meldung {
    --papier: #fff8e8;
    --tinte: #122e36;
    --link: #005b50;

    background: var(--papier);
    color: var(--tinte);
    padding: 1rem;
}

.meldung a {
    color: var(--link);
}

@media (prefers-color-scheme: dark) {
    .meldung {
        --papier: #122e36;
        --tinte: #fff8e8;
        --link: #8debd0;
    }
}
```

Bei einer Vorliebe für Dunkel schaltet [`prefers-color-scheme: dark`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) alle drei Werte zusammen um. Die Regeln, die auf die Variablen zugreifen, bleiben gleich. Die Unterstreichung des Links bleibt in beiden Varianten erhalten.

[Stell die helle und die dunkle Meldung nebeneinander](/assets/examples/css-snapshot-2025/prefers-color-scheme.html). Schau zuerst auf den Link und dann auf den Fließtext. Ein helles Grün hebt sich auf der dunklen Fläche gut ab. Auf dem hellen Papier würde dieselbe Farbe untergehen.

## Warum der Browser manchmal light meldet

Die Abfrage gibt dir die Farbpräferenz, die der Browser für die Seite meldet. `light` kann auch bedeuten, dass jemand keine aktive Präferenz angegeben hat. Im Beispiel ist die helle Palette daher der Ausgangspunkt. Auch ein Browser ohne die Abfrage bekommt damit eine vollständig gestaltete Meldung.

Wechselst du bei geöffneter Seite die Einstellung und gibt der Browser sie weiter, wertet er die Regel erneut aus. Dafür brauchst du weder einen Seitenaufruf noch einen JavaScript-Listener.

## Was beim Formular noch fehlt

Füge probeweise ein Eingabefeld für die Haltestelle hinzu. Obwohl der Artikel dunkel ist, kann das Feld weiterhin eine helle Fläche haben. Die drei Variablen erreichen nur die Stellen, an denen du sie verwendest.

Für Bedienelemente hat CSS die Eigenschaft [color-scheme](https://oliverjessner.at/blog/2026-12-27-css-color-scheme-formulare-und-scrollbalken/). Wie sie mit der Medienabfrage zusammenspielt, zeigt das Formular aus der Reihe [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
