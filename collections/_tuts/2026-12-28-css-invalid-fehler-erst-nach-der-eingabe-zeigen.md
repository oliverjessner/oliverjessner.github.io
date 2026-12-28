---
layout: post
title: 'CSS :invalid – Fehler erst nach der Eingabe anzeigen'
meta_title: 'CSS :invalid und :user-invalid für Formularfehler'
date: 2026-12-28 11:47:36 +0100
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
        order: 14
description: 'Ein leeres Pflichtfeld ist sofort ungültig. Mit :user-invalid und einer passenden Grundansicht zeigst du die Fehlermeldung im richtigen Moment'
thumbnail: /assets/images/gen/blog/css-invalid-fehler-erst-nach-der-eingabe-zeigen/header_thumbnail.webp
image: /assets/images/gen/blog/css-invalid-fehler-erst-nach-der-eingabe-zeigen/header.webp
image_alt: 'Noch zu früh – Ein roter Wecker mit gelbem Pausenzeichen'
image_width: 1280
image_height: 720
faq:
    - question: 'Wann gilt ein Pflichtfeld als ungültig?'
      answer: 'Bei einem leeren Eingabefeld greift die Bedingung für einen fehlenden Wert schon vor dem ersten Tastendruck.'
    - question: 'Ist :user-invalid dasselbe wie der Verlust des Fokus?'
      answer: 'Der Browser bewertet die Interaktion. Der Wechsel zu einem anderen Feld ist kein allgemeingültiger Zeitgeber für die Pseudoklasse.'
    - question: 'Wie unterscheide ich einen fehlenden Code von einem zu kurzen?'
      answer: 'Die ValidityState-Eigenschaften valueMissing und patternMismatch liefern für diese beiden Fälle getrennte Informationen.'
socialmedia:
    - 'Noch keine Taste gedrückt und schon ein Fehler. Was unterscheidet :invalid von :user-invalid?'
    - 'Ein vierstelliger Abholcode zeigt, wann dein Browser eine Eingabe beanstandet.'
    - 'Drück im Beispiel auf Zurücksetzen. Welche der beiden Fehlermeldungen kommt sofort wieder?'
news: false
pinned: false
ads: true
---

Du öffnest das Formular und siehst sofort eine rote Fehlermeldung. Dabei hattest du noch keine Gelegenheit, den Abholcode einzutragen. Für den Zeitpunkt des Hinweises hat CSS zwei unterschiedliche Selektoren.

## Warum das leere Feld sofort ungültig ist

Der Abholcode braucht vier Ziffern. Beide Anforderungen sind im HTML festgelegt. Die Feldbeschriftung erklärt sie schon vor der ersten Eingabe.

```html
<form class="code" autocomplete="off">
    <label for="pin">Abholcode (vier Ziffern, Pflichtfeld)</label>
    <input id="pin" inputmode="numeric" pattern="[0-9]{4}"
           required aria-describedby="fehler">
    <p class="fehler" id="fehler">Gib genau vier Ziffern ein.</p>
    <button type="submit">Code prüfen</button>
    <button type="reset">Zurücksetzen</button>
</form>
```

[`:invalid`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:invalid) trifft vom ersten Moment an zu, weil `required` einen leeren Wert ausschließt. Nach zwei Ziffern fehlt der Wert zwar nicht mehr, aber das Muster ist noch nicht erfüllt. In beiden Fällen würde `input:invalid` sofort den roten Rand zeigen.

## Erst die Interaktion abwarten

```css
.code input:user-invalid {
    border: 2px solid #a43519;
}

.code input:user-invalid + .fehler {
    display: block;
}

.fehler {
    display: none;
    color: #8d2915;
    font-weight: 700;
}
```

[`:user-invalid`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid) berücksichtigt zusätzlich, ob der Nutzer bereits ausreichend mit dem Feld interagiert hat. Wann das beim Tippen oder Verlassen des Felds passiert, kann je nach Browser unterschiedlich sein. Ein Versuch, das ungültige Formular abzusenden, macht den Unterschied gut nachvollziehbar.

Das Pluszeichen wählt den unmittelbar folgenden Fehlertext aus. Schiebst du zwischen Feld und Absatz ein weiteres Element, findet diese Regel ihren Nachbarn nicht mehr.

## Den Anfangszustand erneut prüfen

[Wechsle im Formular zur sofortigen Anzeige](/assets/examples/css-snapshot-2026/invalid.html) und drücke "Zurücksetzen". Der leere Code erfüllt weiterhin `:invalid`. Schalte zurück auf `:user-invalid` und vergleiche die erste Ansicht. Gib schließlich `0427` ein. Jetzt verschwinden Rand und Meldung in beiden Varianten.

Der native Absendeversuch bleibt im Beispiel erhalten. Auch wenn die neuere Pseudoklasse fehlt, kann der Browser seine eigene Meldung zeigen. Was bei mehreren Feldern mit [form:valid](https://oliverjessner.at/blog/2026-12-28-css-valid-formular-und-einzelfeld-pruefen/) passiert, zeigt der [CSS Snapshot 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
