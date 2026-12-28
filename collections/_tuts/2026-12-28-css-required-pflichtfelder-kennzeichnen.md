---
layout: post
title: 'CSS :required – Pflichtfelder im Formular sichtbar machen'
meta_title: 'CSS :required – Pflichtfelder verständlich markieren'
date: 2026-12-28 11:47:39 +0100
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
        order: 9
description: 'Wie du Pflichtfelder mit :required und :has() markierst und warum das required-Attribut auch ohne die farbige Umrandung wichtig bleibt'
thumbnail: /assets/images/gen/blog/css-required-pflichtfelder-kennzeichnen/header_thumbnail.webp
image: /assets/images/gen/blog/css-required-pflichtfelder-kennzeichnen/header.webp
image_alt: 'Bitte ausfüllen – Formular mit rotem Stern und einem Bleistift'
image_width: 1280
image_height: 720
faq:
    - question: 'Macht die CSS-Regel ein Feld zum Pflichtfeld?'
      answer: 'Die Pflicht kommt aus dem HTML-Attribut required. CSS gestaltet das Feld passend dazu.'
    - question: 'Ist ein ausgefülltes Pflichtfeld noch :required?'
      answer: 'Ja. Mit einem gültigen Wert kann es gleichzeitig :required und :valid sein.'
    - question: 'Wie entferne ich required in JavaScript?'
      answer: 'Setze die Eigenschaft required des Eingabeelements auf false oder entferne das Attribut.'
socialmedia:
    - 'Sam steht im Namensfeld, der grüne Streifen bleibt. Warum :required auch nach der Eingabe zutrifft.'
    - 'required="false" kann ein Pflichtfeld bleiben lassen. So schaltest du die Pflicht wirklich ab.'
    - 'Der Browser akzeptiert ein Leerzeichen als Namen. Was hat er tatsächlich geprüft?'
news: false
pinned: false
ads: true
---

Der Name für die Reservierung fehlt noch. Später steht "Sam" im Feld und der Browser akzeptiert die Eingabe. In beiden Momenten trifft `:required` zu. Was fragt der Selektor eigentlich ab?

## Die Anforderung steht im HTML

Am Textfeld setzt du das Attribut `required`. Im Label steht die Information zusätzlich als Wort. Ein [Platzhalter](https://oliverjessner.at/blog/2026-12-28-css-placeholder-shown-eingabefeld-leer/) würde beim Tippen verschwinden. Im Label bleibt die Kennzeichnung auch während der Eingabe lesbar.

```html
<div class="feld">
    <label for="name">Name für die Reservierung (Pflichtfeld)</label>
    <input id="name" type="text" required autocomplete="off">
</div>
<button type="button" id="pruefen">Eingabe prüfen</button>
```

```css
.feld input:required {
    border-inline-start: .35rem solid #006356;
}

.feld:has(input:required) label {
    font-weight: 800;
}
```

Die [Pseudoklasse :required](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:required) erfasst das Pflichtfeld. Die zweite Regel verwendet [`:has()`](https://oliverjessner.at/blog/2026-12-26-css-has-gewaehlte-optionen-im-formular-hervorheben/), um die zugehörige Beschriftung hervorzuheben. Die Anforderung gilt auch dann, wenn der Browser nur die erste Regel versteht.

## Was nach der Eingabe gleich bleibt

[Prüfe das Feld zuerst leer und dann mit einem Namen](/assets/examples/css-snapshot-2026/required.html). Die Schaltfläche ruft `reportValidity()` am Eingabefeld auf. Der Browser kann dabei selbst einen Hinweis anzeigen. Der grüne Streifen ändert sich nicht. Er steht für die Pflicht, einen Namen anzugeben.

Möchtest du dagegen nur ein noch unvollständiges Pflichtfeld markieren, kombiniere `input:required:invalid`. Wann eine Fehlermeldung sinnvoll ist, siehst du im [Vergleich von :invalid und :user-invalid](https://oliverjessner.at/blog/2026-12-28-css-invalid-fehler-erst-nach-der-eingabe-zeigen/).

## Warum required="false" trotzdem wirkt

[`required` ist ein boolesches Attribut](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/required). Seine Anwesenheit zählt. Selbst die Zeichenfolge `"false"` lässt das Attribut im Dokument stehen. Entferne es im HTML oder setze in JavaScript `feld.required = false`.

Bei einem einfachen Textfeld prüft der Browser nur, ob ein Wert vorhanden ist. Selbst Leerzeichen können genügen. Welche Namen deine Anwendung annehmen soll, entscheidest du bei der Verarbeitung. Ein Beispiel für eine [wechselnde Pflichtangabe](https://oliverjessner.at/blog/2026-12-28-css-optional-freiwillige-formularfelder/) findest du im [Jahrgang 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
