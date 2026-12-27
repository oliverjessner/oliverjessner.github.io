---
layout: post
title: 'CSS prefers-reduced-transparency – Lesbare Bildunterschriften'
meta_title: 'CSS prefers-reduced-transparency für lesbare Texte'
date: 2026-12-27 11:27:38 +0100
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
        order: 13
description: 'Eine Bildunterschrift soll auch vor unruhigen Motiven lesbar sein. So nutzt du eine deckende Fläche und schaltest Transparenz nur gezielt frei'
thumbnail: /assets/images/gen/blog/css-prefers-reduced-transparency-durchsichtige-flaechen/header_thumbnail.webp
image: /assets/images/gen/blog/css-prefers-reduced-transparency-durchsichtige-flaechen/header.webp
image_alt: 'Weniger Durchblick – Transparentpapier vor farbigen Formen'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie mache ich nur den Hintergrund transparent?'
      answer: 'Verwende eine Hintergrundfarbe mit Alpha-Kanal, etwa rgb(18 46 54 / 85%). Die Schrift behält ihre eigene Deckkraft.'
    - question: 'Warum sehen beide Varianten gleich aus?'
      answer: 'Wenn reduce aktiv ist oder die Abfrage nicht erkannt wird, bleibt im Beispiel die Grundfarbe deckend.'
    - question: 'Gilt die Einstellung auch für eine unscharfe Navigationsleiste?'
      answer: 'Du kannst die gleiche Abfrage für die Hintergrundfarbe und den Filter der Leiste nutzen.'
socialmedia:
    - 'Auf einer gestreiften Markise zeigt sich schnell, wo die Bildunterschrift schwer lesbar wird.'
    - 'Warum wird auch die Schrift durchsichtig? Der Unterschied zwischen opacity und dem Alpha-Wert einer Farbe.'
    - 'Zwei Abfragen, zwei Wünsche. Weniger Bewegung sagt noch nichts über transparente Flächen aus.'
news: false
pinned: false
ads: true
---

Auf dem dunklen Teil des Fotos ist die Bildunterschrift gut lesbar. Ein paar Buchstaben weiter scheint ein heller Streifen durch. Mit `prefers-reduced-transparency` kannst du für einen ruhigen Hintergrund sorgen.

## Eine deckende Fläche als Ausgangspunkt

Eine gestreifte Markise macht den Unterschied sichtbar. Für den Versuch genügt ein CSS-Verlauf. So liegen helle und dunkle Bereiche direkt nebeneinander unter derselben Zeile.

```html
<figure class="motiv">
    <figcaption>Markise am Naschmarkt</figcaption>
</figure>
```

```css
.motiv {
    background: repeating-linear-gradient(
        45deg, #006356 0 2rem, #ffce52 2rem 4rem
    );
    padding: 5rem 1rem 1rem;
    margin: 0;
}

.motiv figcaption {
    background: #122e36;
    color: white;
    padding: 1rem;
}

@media (prefers-reduced-transparency: no-preference) {
    .motiv figcaption {
        background: rgb(18 46 54 / 85%);
    }
}
```

Die Grundfarbe der Bildunterschrift ist deckend. Nur bei einem Treffer für `no-preference` senkt die Regel den Alpha-Wert der Hintergrundfarbe auf 85 Prozent. Wenn der Browser die Abfrage nicht kennt, bleibt die Fläche deckend.

[Vergleiche die Streifen unter der Bildunterschrift](/assets/examples/css-snapshot-2025/prefers-reduced-transparency.html). Siehst du in beiden Varianten dieselbe Farbe, schau auf die beiden Browsermeldungen. Bei `reduce` ist genau das beabsichtigt. Auch eine fehlende Unterstützung kann zu dieser Darstellung führen.

## Warum opacity hier stört

Ersetze zum Vergleich die zweite Hintergrundfarbe durch `opacity: .85`. Nun verliert auch die weiße Schrift Deckkraft. Die Eigenschaft wirkt auf das zusammengesetzte Element einschließlich seiner Inhalte. Der Alpha-Wert in `rgb()` verändert gezielt die Fläche hinter dem Text.

Falls dein Layout zusätzlich `backdrop-filter: blur(12px)` benutzt, kannst du auch diesen Effekt in den Block für `no-preference` legen. Hinter einer vollständig deckenden Fläche wäre von der Unschärfe ohnehin nichts zu sehen.

## Die Einstellung richtig einordnen

[`prefers-reduced-transparency`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency) beschreibt den Wunsch nach weniger durchscheinenden Flächen. Ob jemand auch weniger Bewegung bevorzugt, erfährst du separat über [prefers-reduced-motion](https://oliverjessner.at/blog/2026-12-27-css-prefers-reduced-motion-bewegung-gezielt-reduzieren/). Beide Abfragen kannst du in den [Beispielen für 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) einzeln vergleichen.
