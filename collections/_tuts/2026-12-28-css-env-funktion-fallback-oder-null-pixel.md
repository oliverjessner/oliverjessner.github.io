---
layout: post
title: 'CSS env() – Wann greift der Ersatzwert?'
meta_title: 'CSS env() – Fallback, safe-area-inset und 0px'
date: 2026-12-28 11:47:41 +0100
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
        order: 23
description: 'Warum liefert env(safe-area-inset-bottom, 16px) manchmal null Pixel? Vergleiche eine bekannte und eine unbekannte Umgebungsvariable im Browser'
thumbnail: /assets/images/gen/blog/css-env-funktion-fallback-oder-null-pixel/header_thumbnail.webp
image: /assets/images/gen/blog/css-env-funktion-fallback-oder-null-pixel/header.webp
image_alt: 'Null ist ein Wert – Ein roter Ring neben einem gelben Maßstab'
image_width: 1280
image_height: 720
faq:
    - question: 'Wann verwendet env() den Ersatzwert?'
      answer: 'Der Ersatzwert greift, wenn die angegebene Umgebungsvariable nicht verfügbar ist. Null Pixel gelten als vorhandener Wert.'
    - question: 'Wie erzwinge ich einen Mindestabstand?'
      answer: 'Vergleiche den gewünschten Mindestwert mit der Umgebungsvariable über max().'
    - question: 'Was mache ich für Browser ohne env()?'
      answer: 'Setze zunächst eine gewöhnliche Deklaration mit einem festen Abstand und ergänze die Variante mit env() danach.'
socialmedia:
    - 'env(safe-area-inset-bottom, 16px) ergibt null Pixel. Wo ist der Ersatzwert geblieben?'
    - 'Ein erfundener Variablenname macht den Unterschied zwischen unbekannt und null sichtbar.'
    - '24 oder 40 Pixel? Wie du mit max() und calc() Platz für den unteren Bildschirmrand lässt.'
news: false
pinned: false
ads: true
---

In der CSS-Regel stehen 16 Pixel. Die Entwicklerwerkzeuge zeigen für den unteren Innenabstand trotzdem 0px an. Bei einer Umgebungsvariable kann genau das der richtige Wert sein.

## Der zweite Wert in env()

```html
<div class="leiste">
    <strong>Ende des Beitrags</strong>
</div>
```

```css
.leiste {
    padding-bottom: 16px;
    padding-bottom: env(safe-area-inset-bottom, 16px);
}
```

[Lies den berechneten Innenabstand ab](/assets/examples/css-snapshot-2026/env.html). In einem rechteckigen Browserfenster ohne verdeckten Rand liefert `safe-area-inset-bottom` häufig `0px`. Für den Browser ist das ein gültiges Ergebnis. Der Ersatzwert von 16 Pixeln kommt deshalb nicht zum Zug.

Wechsle nun auf den erfundenen Namen `beispiel-abstand`. Für diese Variable hat der Browser keinen Wert. Kennt er die Funktion [`env()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env), greift jetzt der Ersatz hinter dem Komma. Unter dem grünen Balken erscheint ein orangefarbener Streifen.

Die erste Deklaration im Beispiel deckt einen dritten Fall ab. Erkennt ein Browser die Funktion selbst nicht, verwirft er die zweite Deklaration und behält die erste.

## Mindestens 16 Pixel oder 16 Pixel zusätzlich?

```css
.mindestens {
    padding-bottom: max(16px, env(safe-area-inset-bottom, 0px));
}

.zusaetzlich {
    padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
}
```

Nimm für den unteren Rand einmal 24 Pixel an. `max()` wählt den größeren Wert. Du erhältst 24 Pixel. `calc()` addiert die beiden Abstände. Damit landen 40 Pixel unter deiner Leiste.

## Woher kommt die Umgebungsvariable?

Den Wert liefert der Browser. Eigene Abstände wie `--abstand` definierst du dagegen in deinem Stylesheet und liest sie über `var()` aus.

Bei einer [Navigation am Bildschirmrand](https://oliverjessner.at/blog/2026-12-28-css-safe-area-inset-navigation-am-bildschirmrand/) kannst du beide Arten von Werten verbinden. Mehr Beispiele findest du im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
