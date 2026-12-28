---
layout: post
title: 'CSS :open – Aufgeklappte Elemente gestalten'
meta_title: 'CSS :open bei details, dialog und select einsetzen'
date: 2026-12-28 11:47:33 +0100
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
        order: 15
description: 'Wie du offene Bereiche mit :open hervorhebst, wann [open] als Ersatz genügt und wieso ein ständig sichtbares Listenfeld anders reagiert'
thumbnail: /assets/images/gen/blog/css-open-details-aufgeklappte-elemente/header_thumbnail.webp
image: /assets/images/gen/blog/css-open-details-aufgeklappte-elemente/header.webp
image_alt: 'Aufgeklappt – Eine rote Mappe öffnet sich'
image_width: 1280
image_height: 720
faq:
    - question: 'Ist :open dasselbe wie [open]?'
      answer: 'Bei einem geöffneten details-Element liefern beide einen Treffer. Ein aufklappbares select benötigt für seinen offenen Zustand kein solches Attribut.'
    - question: 'Wie schließe ich details über HTML?'
      answer: 'Entferne das open-Attribut. Auch open="false" zählt als vorhandenes Attribut.'
    - question: 'Bleibt :open nach der Wahl des Monats aktiv?'
      answer: 'Sobald sich das Auswahlmenü schließt, endet dieser Zustand. Die aktuelle Auswahl bleibt bestehen.'
socialmedia:
    - 'Die Monatsauswahl geht auf. Wo ist ihr open-Attribut?'
    - 'Ein aufgeklappter Reisehinweis und eine Monatsliste zeigen, wann :open mehr als [open] kann.'
    - 'Ein Element ist sichtbar. Ist es damit auch offen? Probier den Unterschied an einer Auswahlliste aus.'
news: false
pinned: false
ads: true
---

Die Anreise lässt sich aufklappen, die Monatsauswahl auch. Beide Elemente haben einen geöffneten Zustand. Im HTML taucht das Attribut `open` allerdings nur an einem der beiden auf.

## Eine Pseudoklasse für zwei Elemente

```html
<details class="karte">
    <summary>Anreise</summary>
    <p>Der Bus hält direkt vor dem Eingang.</p>
</details>
<label for="monat">Reisemonat</label>
<select id="monat">
    <option>Mai</option>
    <option>Juni</option>
</select>
```

```css
.karte:open {
    border-inline-start: .4rem solid #006356;
    background: #e6f6ed;
}

#monat:open {
    outline: 3px solid #a43519;
    outline-offset: 3px;
}
```

[Öffne zuerst die Anreise und danach die Auswahlliste](/assets/examples/css-snapshot-2026/open.html). Beim `details`-Element setzt und entfernt der Browser das boolesche Attribut `open`. Für diesen Teil der Seite kannst du also auch `.karte[open]` schreiben. Die Variante funktioniert selbst dann, wenn der Browser die neuere Pseudoklasse noch nicht kennt.

## Wann die Auswahlliste als offen gilt

Bei einem aufklappbaren `select` kann [`:open`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:open) während der Anzeige des Auswahlmenüs greifen. Der gewählte Monat bleibt nach dem Schließen erhalten. Der geöffnete Zustand endet dagegen mit dem Menü. Ein `open`-Attribut setzt der Browser dafür nicht.

Teste beide Regeln mit dem Schalter. In manchen mobilen Browsern liegt die Auswahl in einer eigenen Ansicht. Dann siehst du den Umriss am ursprünglichen Feld während der Auswahl unter Umständen gar nicht.

Eine dauerhafte Liste wie `<select multiple>` besitzt üblicherweise keinen Wechsel zwischen geschlossen und aufgeklappt. Dass du Einträge sehen kannst, reicht für `:open` also noch nicht aus.

## Reicht :open auch für einen Dialog?

Bei einem geöffneten `dialog` können sowohl `:open` als auch `[open]` zutreffen. Möchtest du wissen, ob die übrige Seite gesperrt ist, brauchst du die [Pseudoklasse :modal](https://oliverjessner.at/blog/2026-12-28-css-modal-dialog-show-und-showmodal/). Für ein eingeblendetes [Popover](https://oliverjessner.at/blog/2026-12-28-css-popover-open-hinweis-ohne-javascript/) gibt es ebenfalls einen eigenen Selektor.

Alle drei Zustände lassen sich im [Jahrgang 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) vergleichen.
