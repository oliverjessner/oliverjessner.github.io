---
layout: post
title: 'CSS :valid – Wann ist das ganze Formular gültig?'
meta_title: 'CSS :valid für einzelne Eingaben und das ganze Formular'
date: 2026-12-28 11:47:37 +0100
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
        order: 13
description: 'Warum ist ein leeres E-Mail-Feld manchmal gültig? Vergleiche input:valid und form:valid und sieh, welche Eingabe den Unterschied macht'
thumbnail: /assets/images/gen/blog/css-valid-formular-und-einzelfeld-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/css-valid-formular-und-einzelfeld-pruefen/header.webp
image_alt: 'Alles gültig? – Ein Häkchen in einem grünen Kreis auf drei Formularen'
image_width: 1280
image_height: 720
faq:
    - question: 'Warum ist ein leeres E-Mail-Feld gültig?'
      answer: 'Ohne required ist ein leerer Wert im Beispiel erlaubt. Erst eine eingegebene Adresse muss das E-Mail-Format erfüllen.'
    - question: 'Wann trifft form:valid zu?'
      answer: 'Wenn keines der dem Formular zugeordneten und zu prüfenden Felder eine Bedingung verletzt.'
    - question: 'Bestätigt :valid die Existenz einer Adresse?'
      answer: 'Die Prüfung des Formats liefert keine Aussage über das Postfach oder dessen Erreichbarkeit.'
socialmedia:
    - 'Schon grün, obwohl nichts drinsteht. Ein freiwilliges E-Mail-Feld zeigt, was :valid bedeutet.'
    - 'Ein grüner Streifen am Feld, ein weißes Formular. Welche Bedingung fehlt?'
    - 'Drei Eingaben zeigen, wann das ganze Formular gültig wird.'
news: false
pinned: false
ads: true
---

Ein leeres E-Mail-Feld trägt schon einen grünen Streifen. Das Formular rundherum ist noch weiß. Sobald du einen Namen einträgst, wird auch die Fläche grün. Dabei fehlt die Adresse weiterhin.

## Was der Browser hier prüft

In der Gästeliste brauchst du nur den Namen. Wer eine Bestätigung bekommen möchte, kann zusätzlich eine E-Mail-Adresse eintragen.

```html
<form class="anmeldung" autocomplete="off">
    <label for="gast">Gast (Pflichtfeld)</label>
    <input id="gast" required>
    <label for="mail">E-Mail für die Bestätigung (freiwillig)</label>
    <input id="mail" type="email">
</form>
```

```css
.anmeldung {
    padding: 1rem;
    border: 2px solid #879895;
}

.anmeldung input:valid {
    border-inline-start: .4rem solid #006356;
}

.anmeldung:valid {
    background: #e4f6e8;
}
```

Die erste Zustandsregel bezieht sich auf jedes Eingabefeld einzeln. [`:valid`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:valid) trifft auf ein Feld zu, wenn es die für dieses Feld geltenden Bedingungen erfüllt. Das optionale E-Mail-Feld darf leer bleiben. Beim Namen verhindert dagegen `required`, dass die leere Eingabe gültig ist.

## Drei Eingaben, drei Ergebnisse

[Öffne die Gästeliste](/assets/examples/css-snapshot-2026/valid.html) und gib als Namen "Sam" ein. Behalte diesen Wert für alle drei Schritte bei.

| E-Mail | Feld | Formular |
| --- | --- | --- |
| leer | gültig | gültig |
| `sam` | ungültig | ungültig |
| `sam@example.org` | gültig | gültig |

Für das Formular zählen die zugehörigen Felder, die an der Validierung teilnehmen. Ein einziger Fehler genügt, damit `form:valid` nicht mehr zutrifft. Lösche zum Schluss den Namen. Die korrekte Adresse behält ihren Streifen und die gemeinsame Fläche verliert ihre Farbe.

## Ist der Gast jetzt angemeldet?

Der Browser kennt die Anforderungen aus dem HTML. Ob die Adresse tatsächlich erreichbar ist oder noch ein Platz frei ist, weiß er nicht. Beschrifte diesen Zustand daher lieber mit "Eingaben vollständig" und zeige eine erfolgreiche Anmeldung erst nach der Bestätigung deiner Anwendung.

Den Zeitpunkt für einen [sichtbaren Fehlerhinweis](https://oliverjessner.at/blog/2026-12-28-css-invalid-fehler-erst-nach-der-eingabe-zeigen/) und den Wechsel zwischen [freiwilliger Angabe und Pflichtfeld](https://oliverjessner.at/blog/2026-12-28-css-optional-freiwillige-formularfelder/) kannst du im [Jahrgang 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026) ausprobieren.
