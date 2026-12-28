---
layout: post
title: 'CSS :popover-open – Hinweise ohne JavaScript gestalten'
meta_title: 'CSS :popover-open für Hinweise ohne JavaScript'
date: 2026-12-28 11:47:32 +0100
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
        order: 16
description: 'Öffne einen Hinweis über einen nativen Button, gestalte ihn mit :popover-open und mache seinen Zustand auch am Auslöser sichtbar'
thumbnail: /assets/images/gen/blog/css-popover-open-hinweis-ohne-javascript/header_thumbnail.webp
image: /assets/images/gen/blog/css-popover-open-hinweis-ohne-javascript/header.webp
image_alt: 'Kurzer Hinweis – Eine Sprechblase über einer gelben Taste'
image_width: 1280
image_height: 720
faq:
    - question: 'Braucht der Button einen JavaScript-Handler?'
      answer: 'Ein unterstützender Browser verknüpft den Button über popovertarget mit der ID des Hinweises.'
    - question: 'Warum greift [popover] auch im geschlossenen Zustand?'
      answer: 'Das Attribut bleibt im HTML. Die Pseudoklasse :popover-open folgt dem sichtbaren Zustand.'
    - question: 'Welche Rolle spielt der automatische Modus?'
      answer: 'Ein automatisches Popover lässt sich unter anderem durch einen Klick außerhalb oder per Escape schließen.'
socialmedia:
    - 'Ein Klick daneben schließt den Hinweis. Dafür bringt der Browser schon das passende Verhalten mit.'
    - 'Warum :has() den offenen Hinweis noch findet, obwohl er über der Seite liegt.'
    - 'Bei einem Preisdetail reicht ein Popover. Für eine verbindliche Entscheidung sieht das anders aus.'
news: false
pinned: false
ads: true
---

Neben der Tageskarte steht ein Button für die Preisdetails. Der Hinweis soll über dem Inhalt liegen und sich auch mit einem Klick daneben schließen lassen. Dafür genügen ein paar HTML-Attribute und CSS.

## Auslöser und Hinweis verbinden

```html
<section class="preis">
    <p>Tageskarte für 12 Euro</p>
    <button class="frage" type="button" popovertarget="umfang">
        Was ist enthalten?
    </button>
    <div id="umfang" class="info" popover>
        <p>Eintritt und Führung sind im Preis enthalten.</p>
        <button type="button" popovertarget="umfang"
                popovertargetaction="hide">Schließen</button>
    </div>
</section>
```

Der Wert von `popovertarget` verweist auf die ID des Hinweises. Beim ersten Button wechselt der Browser standardmäßig zwischen Einblenden und Ausblenden. Der zweite Button kennt durch `popovertargetaction="hide"` nur das Schließen.

[Öffne die Preisdetails](/assets/examples/css-snapshot-2026/popover-open.html) und drücke Escape. Probiere danach den Klick neben die Fläche. Das leere Attribut `popover` steht hier für den [automatischen Modus](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using). Dieser unterstützt beide Wege zum Schließen.

## Den offenen Zustand sichtbar machen

```css
.info:popover-open {
    border: 2px solid #005b50;
    border-radius: .75rem;
    padding: 1.25rem;
    width: min(22rem, 90vw);
}

.preis:has(.info:popover-open) .frage {
    text-decoration: underline;
    text-underline-offset: .25em;
}
```

[`:popover-open`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:popover-open) trifft auf den eingeblendeten Hinweis zu. Die erste Regel gibt ihm Breite, Rand und Innenabstand. Die zweite sucht über [`:has()`](https://oliverjessner.at/blog/2026-12-26-css-has-gewaehlte-optionen-im-formular-hervorheben/) nach einem offenen Hinweis in derselben Preisgruppe. Solange er sichtbar ist, wird der Text auf dem Button unterstrichen.

Das funktioniert, obwohl der Browser den Hinweis im Vordergrund zeichnet. Seine Position im Dokument bleibt erhalten. Bei mehreren Karten solltest du jeder eine eigene Gruppe und dem jeweiligen Popover eine eigene ID geben.

## Wann ein Dialog besser passt

Die Preisinformation verlangt keine Entscheidung. Die übrige Seite bleibt bedienbar. Soll jemand dagegen vor dem Fortfahren eine Auswahl bestätigen, passt ein [modaler Dialog](https://oliverjessner.at/blog/2026-12-28-css-modal-dialog-show-und-showmodal/) besser.

Für ältere Browser ist der Text direkt im HTML nützlich. Wo die Popover-Funktion fehlt, bleibt der Inhalt ohne zusätzliche Versteckregel lesbar. Weitere Beispiele für [offene Elemente](https://oliverjessner.at/blog/2026-12-28-css-open-details-aufgeklappte-elemente/) findest du im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
