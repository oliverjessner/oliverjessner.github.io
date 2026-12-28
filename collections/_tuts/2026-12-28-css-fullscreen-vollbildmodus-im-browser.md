---
layout: post
title: 'CSS :fullscreen – Den Vollbildmodus einer Galerie gestalten'
meta_title: 'CSS :fullscreen mit der Fullscreen API verwenden'
date: 2026-12-28 11:47:30 +0100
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
        order: 18
description: 'Wie du eine Abbildung ins Vollbild versetzt, die Beschriftung mitnimmst und beim Verlassen über Escape den Button aktualisierst'
thumbnail: /assets/images/gen/blog/css-fullscreen-vollbildmodus-im-browser/header_thumbnail.webp
image: /assets/images/gen/blog/css-fullscreen-vollbildmodus-im-browser/header.webp
image_alt: 'Ganz groß – Eine Berglandschaft in vier Sucherecken'
image_width: 1280
image_height: 720
faq:
    - question: 'Kann CSS ein Bild ins Vollbild versetzen?'
      answer: 'Die Pseudoklasse gestaltet das Element im Vollbild. Den Wechsel löst requestFullscreen() nach einer Nutzeraktion aus.'
    - question: 'Warum verschwindet meine Bildunterschrift im Vollbild?'
      answer: 'Wenn du das Bild allein vergrößerst, bleibt seine Bildunterschrift außerhalb. Wähle die gemeinsame Abbildung als Ziel.'
    - question: 'Wie erkenne ich das Verlassen über Escape?'
      answer: 'Höre auf fullscreenchange am Dokument und prüfe anschließend document.fullscreenElement.'
socialmedia:
    - 'Wieso ist der Schließen-Button im Vollbild weg? Die Lösung beginnt bei der Wahl des Elements.'
    - 'Ein Galeriebild, die Bildnummer und ein Button. So kommen alle drei mit ins Vollbild.'
    - 'Escape macht keinen Klick auf deinen Button. Mit fullscreenchange stimmt die Beschriftung trotzdem.'
news: false
pinned: false
ads: true
---

Im Vollbild ist die Berglandschaft zu sehen. Die Bildnummer und der Button zum Schließen sind verschwunden. Das passiert schnell, wenn du in einer Galerie das Bild allein vergrößerst.

## Welches Element soll das Vollbild füllen?

```html
<figure id="motiv">
    <img src="berge.webp"
         alt="Ganz groß. Eine Berglandschaft in vier Sucherecken."
         width="1280" height="720">
    <figcaption>Motiv 1 von 6</figcaption>
    <button disabled>Vollbild öffnen</button>
    <output aria-live="polite"></output>
</figure>
```

Lege das Bild als `berge.webp` neben die HTML-Datei oder passe den Pfad an. [In der Galerie](/assets/examples/css-snapshot-2026/fullscreen.html) sitzt der Button absichtlich innerhalb der Abbildung. Der Aufruf `motiv.requestFullscreen()` nimmt die gesamte Gruppe samt Bildunterschrift mit.

## Auf den tatsächlichen Wechsel reagieren

```javascript
const motiv = document.querySelector("#motiv");
const knopf = motiv.querySelector("button");
const hinweis = motiv.querySelector("output");

function beschriften() {
    knopf.textContent = document.fullscreenElement === motiv
        ? "Vollbild verlassen" : "Vollbild öffnen";
}

knopf.disabled = !document.fullscreenEnabled;
if (knopf.disabled) hinweis.textContent = "Vollbild ist hier nicht verfügbar.";

knopf.addEventListener("click", async () => {
    hinweis.textContent = "";
    try {
        if (document.fullscreenElement === motiv) {
            await document.exitFullscreen();
        } else {
            await motiv.requestFullscreen();
        }
    } catch {
        hinweis.textContent = "Der Browser lässt den Wechsel gerade nicht zu.";
    }
});

document.addEventListener("fullscreenchange", beschriften);
beschriften();
```

Der Klick liefert die nötige Nutzeraktion für den Wechsel. Ein eingebettetes Beispiel braucht gegebenenfalls zusätzlich die Vollbildfreigabe der umgebenden Seite. Auch wenn der Browser die API anbietet, kann er den konkreten Aufruf ablehnen. In dem Fall steht die Meldung direkt beim Bild.

Drücke nach dem Öffnen Escape. Diesmal erhält der Button keinen Klick. Über [`fullscreenchange`](https://developer.mozilla.org/en-US/docs/Web/API/Document/fullscreenchange_event) erfährt das Skript trotzdem vom Wechsel. Der Vergleich mit `document.fullscreenElement` liefert die passende Beschriftung für beide Richtungen.

## Auch im Querformat Platz lassen

```css
figure:fullscreen {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .75rem;
    padding: 1rem;
    background: #122e36;
    color: white;
}

figure:fullscreen img {
    min-height: 0;
    max-width: 100%;
    height: auto;
    object-fit: contain;
}
```

Die Pseudoklasse [`:fullscreen`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:fullscreen) gestaltet die Abbildung, sobald sie im Vollbild ist. Das Bild darf in der Höhe schrumpfen, damit die Bedienelemente erreichbar bleiben. `object-fit: contain` erhält dabei das Seitenverhältnis.

Das Vollbild des Browserfensters per F11 ist ein eigener Vorgang. Du kannst daraus nicht ableiten, dass deine Abbildung `:fullscreen` erfüllt. Wie du den [Anzeigemodus der Web-App](https://oliverjessner.at/blog/2026-12-27-css-display-mode-web-app-im-eigenen-fenster/) abfragst, liest du im vorigen Jahrgang. Zurück zum [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
