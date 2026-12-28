---
layout: post
title: 'CSS ::marker – Listenzeichen und Nummern gestalten'
meta_title: 'CSS ::marker – Listenzeichen und Nummern gestalten'
date: 2026-12-28 11:47:49 +0100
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
        order: 1
description: 'Färbe nur die Zahlen deiner Liste ein, behalte die automatische Nummerierung und finde heraus, was bei mehrzeiligen Einträgen passiert'
thumbnail: /assets/images/gen/blog/css-marker-listenzeichen-und-nummern-gestalten/header_thumbnail.webp
image: /assets/images/gen/blog/css-marker-listenzeichen-und-nummern-gestalten/header.webp
image_alt: 'Punkt für Punkt – Rote Punkte vor drei dunklen Papierstreifen'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie färbe ich nur die Zahlen einer Liste?'
      answer: 'Setze color auf li::marker. Die Textfarbe des Listeneintrags bleibt unverändert.'
    - question: 'Funktioniert ::marker auch bei einer ungeordneten Liste?'
      answer: 'Ja, du kannst auf dieselbe Weise den Aufzählungspunkt einer ul gestalten.'
    - question: 'Wie beginnt eine Liste mit neun?'
      answer: 'Setze start="9" am ol-Element. Der Browser nummeriert die folgenden Einträge weiter.'
socialmedia:
    - 'Von neun auf zehn. An dieser Stelle fällt auf, ob deine Liste genug Platz für die Nummer hat.'
    - 'Rote Nummern und dunkler Text gehen ohne zusätzliches span.'
    - 'Wo beginnt die zweite Zeile eines Listeneintrags? Probier den Unterschied zwischen inside und outside aus.'
news: false
pinned: false
ads: true
---

Die Nummern einer Wegbeschreibung sollen rot und fett sein. Setzt du die Farbe am Listeneintrag, färbt sich auch der Text. Mit `::marker` erreichst du die Zahl samt Punkt direkt.

## Von Schritt neun zu Schritt zehn

Die Route setzt eine frühere Liste fort. Dafür kennt HTML das Attribut `start`. Eine einzige Zahl am Anfang genügt, damit der Browser die restlichen Schritte weiterzählt.

```html
<ol class="route" start="9">
    <li>Über die Brücke gehen</li>
    <li>Nach der zweiten Ampel in den schmalen Weg zum Fluss abbiegen</li>
    <li>Am Bootshaus warten</li>
</ol>
```

```css
.route {
    padding-inline-start: 2.5rem;
}

.route > li::marker {
    color: #983214;
    font-weight: 800;
}
```

[Vergleiche die beiden Regeln an der Wegbeschreibung](/assets/examples/css-snapshot-2026/marker.html). Ohne `::marker` werden auch die Anweisungen fett. Mit dem Pseudoelement bleibt der Text in seiner ursprünglichen Stärke. Fügst du vor dem Bootshaus einen weiteren Eintrag ein, rückt dessen Nummer automatisch weiter.

## Platz für zwei Ziffern lassen

Der zweite Schritt braucht mehrere Zeilen. Standardmäßig steht die Nummer außerhalb des Textblocks. Die Folgezeile beginnt damit unter dem ersten Wort. Stell probeweise `list-style-position: inside` an der Liste ein. Nun gehört die Zahl zur ersten Textzeile und der Umbruch wirkt anders.

Für die Breite am Listenanfang ist `padding-inline-start` an der Liste zuständig. Das hilft auch bei [wechselnder Schreibrichtung](https://oliverjessner.at/blog/2026-12-28-css-dir-schreibrichtung-rtl-und-ltr/). Ein `margin-right` direkt an `::marker` bringt dagegen wenig. Nur [bestimmte Eigenschaften](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::marker) gelten dort, etwa Farbe, Schrift und `content`.

## Warum die Zahl im CSS fehlt

Mit `content: "→ "` könntest du den Marker ersetzen. Der Pfeil würde aber auch die fortlaufenden Zahlen verdrängen. Bei einer Anleitung, in der jemand auf Schritt zehn verweist, ist die eingebaute Nummerierung hilfreicher.

Der [CSS Snapshot 2026](https://www.w3.org/TR/css-2026/) führt `::marker` ausdrücklich in Abschnitt 4. Das Jahr bezeichnet den Stand der Übersicht. In den [Tutorials zu diesem Jahrgang](https://oliverjessner.at/category/css-snapshot/#jahr-2026) kannst du auch [Einträge von hinten zählen](https://oliverjessner.at/blog/2026-12-28-css-nth-last-child-of-letzte-eintraege-auswaehlen/).
