---
layout: post
title: 'CSS prefers-reduced-motion – Animationen gezielt reduzieren'
meta_title: 'prefers-reduced-motion – Animationen in CSS reduzieren'
date: 2026-12-27 11:27:48 +0100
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
        order: 12
description: 'Wie du eine Einblendung ohne Bewegung anbietest, die Systemeinstellung beachtest und den Zustand auch ohne Animation deutlich zeigst'
thumbnail: /assets/images/gen/blog/css-prefers-reduced-motion-bewegung-gezielt-reduzieren/header_thumbnail.webp
image: /assets/images/gen/blog/css-prefers-reduced-motion-bewegung-gezielt-reduzieren/header.webp
image_alt: 'Weniger Bewegung – Ein Pendel mit angedeuteter Schwungbahn'
image_width: 1280
image_height: 720
faq:
    - question: 'Was bedeutet prefers-reduced-motion: reduce?'
      answer: 'Der Nutzer hat eine Vorliebe für weniger Bewegung signalisiert. Du kannst daraufhin entbehrliche Animationen weglassen.'
    - question: 'Schaltet die Abfrage CSS-Animationen automatisch ab?'
      answer: 'Erst deine CSS-Regeln bestimmen, was sich ändert. Eine Abfrage allein verändert die Animation nicht.'
    - question: 'Wie teste ich die ruhige Ansicht?'
      answer: 'Aktiviere weniger Bewegung im Betriebssystem oder emuliere die Medienabfrage in den Entwicklertools. Öffne anschließend die Wegbeschreibung erneut.'
socialmedia:
    - 'Die Bewegung fällt weg. Bleibt die Adresse sichtbar? Eine wichtige Probe für animierte Elemente.'
    - 'Warum ein Button gesperrt bleiben kann, wenn dein Code auf animationend wartet.'
    - 'Weniger Bewegung lässt sich an einem nativen details-Element ausprobieren. Auch mit der Tastatur.'
news: false
pinned: false
ads: true
---

Die Wegbeschreibung klappt auf und rutscht ein Stück nach unten. Für die Orientierung ist das entbehrlich. Mit `prefers-reduced-motion` kannst du die Bewegung gezielt weglassen.

## Erst den geöffneten Zustand gestalten

Ein `details`-Element bringt das Aufklappen mit. Mit der Tastatur erreichst du die Zusammenfassung über Tab und öffnest sie mit der Leertaste. Die Adresse steht schon im HTML.

```html
<details>
    <summary>Wie komme ich zum Kino?</summary>
    <p class="meldung">Der Eingang liegt im Innenhof.</p>
</details>
```

```css
.meldung {
    background: #d3eee2;
    padding: 1rem;
}

@media (prefers-reduced-motion: no-preference) {
    details[open] .meldung {
        animation: aufklappen 240ms ease-out;
    }
}

@keyframes aufklappen {
    from { transform: translateY(-.5rem); }
    to { transform: translateY(0); }
}
```

Die Wegbeschreibung ist in der Grundfassung vollständig sichtbar, sobald das Element offen ist. Erst wenn die [Medienabfrage](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) `no-preference` meldet, kommt eine kurze Bewegung dazu. Bei `reduce` und bei unbekannter Abfrage bleibt der Text an seinem Platz.

[Öffne die Wegbeschreibung in beiden Varianten](/assets/examples/css-snapshot-2025/prefers-reduced-motion.html). Meldet dein System bereits `reduce`, sehen sie gleich aus. Der Schalter im Beispiel kann die Bewegung abschalten. Den Wunsch deines Systems respektiert er auch in der anderen Stellung.

## Eine bestehende Animation gezielt ausschalten

Oft findest du die Animation schon im Stylesheet vor. Wenn du sie dort belassen willst, kannst du die Ausnahme unmittelbar danach setzen.

```css
@media (prefers-reduced-motion: reduce) {
    details[open] .meldung {
        animation: none;
    }
}
```

Achte bei dieser Variante auf den Ausgangszustand. Steht dort etwa `opacity: 0` und allein das letzte Schlüsselbild macht den Absatz sichtbar, bleibt die Adresse nach dem Abschalten unsichtbar. Öffne das Element einmal mit deaktivierter Animation und kontrolliere, ob du den vollständigen Text lesen kannst.

Dasselbe gilt für JavaScript, das auf `animationend` wartet. Wenn die Animation gar nicht startet, fehlt das Ereignis. Eine Bestätigung oder das Freigeben eines Buttons sollte deshalb direkt an die eigentliche Aktion gekoppelt sein.

Für halbtransparente Flächen gibt es in der Reihe [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) eine [eigene Einstellung für Transparenz](https://oliverjessner.at/blog/2026-12-27-css-prefers-reduced-transparency-durchsichtige-flaechen/).
