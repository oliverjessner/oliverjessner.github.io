---
layout: post
title: 'CSS :modal – Was unterscheidet show() von showModal()?'
meta_title: 'CSS :modal – Offene und modale Dialoge unterscheiden'
date: 2026-12-28 11:47:31 +0100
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
        order: 17
description: 'Öffne denselben Dialog auf zwei Arten. So erkennst du, wann :modal greift, der Hintergrund gesperrt ist und ::backdrop sichtbar wird'
thumbnail: /assets/images/gen/blog/css-modal-dialog-show-und-showmodal/header_thumbnail.webp
image: /assets/images/gen/blog/css-modal-dialog-show-und-showmodal/header.webp
image_alt: 'Im Vordergrund – Eine helle Karte hebt sich von dunkleren Flächen ab'
image_width: 1280
image_height: 720
faq:
    - question: 'Wann trifft dialog:modal zu?'
      answer: 'Ein mit showModal() geöffneter Dialog trifft zu. Die Methode show() öffnet ihn ohne die modale Sperre.'
    - question: 'Kann ich die Seite mit ::backdrop sperren?'
      answer: 'Die Sperre entsteht beim modalen Öffnen. Das Pseudoelement gestaltet den Bereich hinter dem Dialog.'
    - question: 'Wozu dient method="dialog"?'
      answer: 'Das Absenden des Formulars im Dialog schließt das Fenster ohne Netzwerkanfrage.'
socialmedia:
    - 'Kannst du hinter der offenen Druckvorschau noch ein Häkchen setzen? Probier show() und showModal() aus.'
    - 'Zwei Buttons öffnen denselben Dialog. Nur einer sperrt die Seite dahinter.'
    - 'Ein roter Rahmen verrät, was das open-Attribut eines Dialogs offenlässt.'
news: false
pinned: false
ads: true
---

Die Druckvorschau ist offen. Darfst du die Notizen auf der Seite dahinter noch einblenden? Das hängt davon ab, mit welcher Methode du den Dialog geöffnet hast.

## Ein Fenster, zwei Möglichkeiten

```html
<button id="zeigen">Mit show() öffnen</button>
<button id="sperren">Mit showModal() öffnen</button>
<label><input type="checkbox"> Notizen einblenden</label>
<dialog id="vorschau" aria-labelledby="titel">
    <h2 id="titel">Druckvorschau</h2>
    <p>Seite 1 von 3</p>
    <form method="dialog">
        <button autofocus>Schließen</button>
    </form>
</dialog>
```

[Öffne die Vorschau mit `show()`](/assets/examples/css-snapshot-2026/modal.html). Der grün gestrichelte Rahmen zeigt dir den offenen Zustand. Mit der Maus kannst du weiterhin den Haken bei den Notizen setzen. Auch mit der Tabulatortaste kannst du den Dialog verlassen.

Schließe das Fenster vor dem zweiten Versuch. Beide Buttons verwenden dieselbe Instanz. Ein bereits mit `show()` geöffnetes Fenster kannst du nicht direkt mit `showModal()` in einen modalen Dialog verwandeln. Die Abfrage von `open` verhindert diesen Aufruf.

```javascript
const fenster = document.querySelector("#vorschau");

document.querySelector("#zeigen").addEventListener("click", () => {
    if (!fenster.open) fenster.show();
});

document.querySelector("#sperren").addEventListener("click", () => {
    if (!fenster.open) fenster.showModal();
});
```

## Was der rote Rahmen verrät

```css
dialog[open] {
    border: 3px dashed #005b50;
}

dialog:modal {
    border: 4px solid #9c351a;
}

dialog:modal::backdrop {
    background: rgb(18 46 54 / 55%);
}
```

Beide Methoden setzen das Attribut `open`. Nur bei `showModal()` erfüllt die Vorschau auch die Bedingung [`dialog:modal`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:modal). Die beiden Selektoren haben die gleiche Spezifität. Die spätere Regel gewinnt und ersetzt die gestrichelte Linie.

Der Browser hebt den modalen Dialog in die oberste Darstellungsebene und sperrt den übrigen Inhalt desselben Dokuments für die Interaktion. Über `::backdrop` färbst du die Fläche dahinter ein. Lass die letzte Regel probeweise weg. Die Sperre funktioniert auch ohne deine Hintergrundfarbe.

Auch eine [Abbildung im Vollbild](https://oliverjessner.at/blog/2026-12-28-css-fullscreen-vollbildmodus-im-browser/) gelangt in diese Ebene. Mit `dialog:modal::backdrop` beschränkst du die Hintergrundfarbe auf den Dialog.

## Wie komme ich wieder heraus?

Mit Escape lässt sich der modale Dialog in der Regel schließen. Der Button funktioniert in beiden Varianten. Das Formular mit `method="dialog"` schließt das Fenster, ohne Daten an einen Server zu senden.

Für einen kurzen [Hinweis neben einem Preis](https://oliverjessner.at/blog/2026-12-28-css-popover-open-hinweis-ohne-javascript/) wäre diese Sperre hinderlich. Weitere Beispiele zu [`:open`](https://oliverjessner.at/blog/2026-12-28-css-open-details-aufgeklappte-elemente/) und verwandten Zuständen findest du im [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
