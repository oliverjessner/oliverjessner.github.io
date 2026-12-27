---
layout: post
title: 'CSS scripting – Was sieht man ohne JavaScript?'
meta_title: 'CSS @media scripting – Seiten ohne JavaScript nutzen'
date: 2026-12-27 11:27:36 +0100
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
        section: jahr-2025
        order: 7
description: 'Was verrät @media (scripting: enabled), wenn ein Skript nicht lädt? Ein Inhaltsverzeichnis bleibt auch bei einem Fehler vollständig nutzbar'
thumbnail: /assets/images/gen/blog/css-scripting-media-query-ohne-javascript/header_thumbnail.webp
image: /assets/images/gen/blog/css-scripting-media-query-ohne-javascript/header.webp
image_alt: 'Ohne Antrieb – Ein Zahnrad neben einem gefalteten Plan'
image_width: 1280
image_height: 720
faq:
    - question: 'Erkennt scripting: enabled eine erfolgreich geladene Datei?'
      answer: 'Die Abfrage beschreibt die Möglichkeit zur Skriptausführung. Ob die gewünschte Datei vorhanden ist, bleibt offen.'
    - question: 'Was bedeutet scripting: none?'
      answer: 'Für das Dokument steht keine Skriptausführung zur Verfügung.'
    - question: 'Wie bleibt das Inhaltsverzeichnis ohne JavaScript benutzbar?'
      answer: 'Verwende für jedes Kapitel details und summary. Zusätzliche Sammelfunktionen ergänzt du erst nach dem Laden des Skripts.'
socialmedia:
    - 'Die Skriptdatei fehlt und der Browser meldet scripting: enabled. Beides kann stimmen.'
    - 'Ein Button ohne Funktion ist ärgerlich. Erzeuge ihn erst zusammen mit seinem Klick-Verhalten.'
    - 'Was übrig bleibt, wenn JavaScript ausfällt, zeigt dieses Inhaltsverzeichnis.'
news: false
pinned: false
ads: true
---

Der Button "Alle öffnen" reagiert auf keinen Klick. Dabei meldet der Browser `scripting: enabled`. Wie kann das passieren und wie bleibt das Inhaltsverzeichnis trotzdem bedienbar?

## Ein Inhaltsverzeichnis, das ohne Skript funktioniert

Jedes Kapitel lässt sich über ein `summary` öffnen. Das bringt der Browser mit. Bei deaktiviertem Skripting blenden wir einen kurzen Bedienhinweis ein.

```html
<section class="inhalt">
    <h2>Inhalt</h2>
    <p class="hinweis">Öffne die Kapitel einzeln.</p>
    <details>
        <summary>Anreise</summary>
        <p>Der Bus fährt am Bahnhof ab.</p>
    </details>
    <details>
        <summary>Rückfahrt</summary>
        <p>Der letzte Bus fährt um 22 Uhr.</p>
    </details>
</section>
```

```css
.hinweis {
    display: none;
}

@media (scripting: none) {
    .hinweis {
        display: block;
    }
}
```

Die [Medienabfrage scripting](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/scripting) unterscheidet `none`, `initial-only` und `enabled`. Der mittlere Wert beschreibt einen Sonderfall, in dem Skripte nur während des anfänglichen Ladens laufen dürfen. Er beschreibt keinen bestimmten Zeitpunkt, an dem dein eigenes Skript fertig ist.

## Was bei einem fehlenden Skript passiert

Angenommen, nach einem Update verweist das HTML noch auf eine alte JavaScript-Datei. Der Server liefert einen Fehler. Der Browser darf weiterhin Skripte ausführen und kann deshalb `enabled` melden. Ein über die Medienabfrage eingeblendeter Button hätte jetzt keine Funktion.

Erzeuge den zusätzlichen Button erst in dem Skript, das auch sein Verhalten bereitstellt. Platziere es unter dem Inhaltsverzeichnis oder lade die externe Datei mit `defer`.

```javascript
const inhalt = document.querySelector(".inhalt");
const taste = document.createElement("button");
taste.type = "button";
taste.textContent = "Alle öffnen";
taste.addEventListener("click", () => {
    inhalt.querySelectorAll("details").forEach(teil => {
        teil.open = true;
    });
});
inhalt.prepend(taste);
```

Der Klick setzt die Eigenschaft `open` für beide Abschnitte. Wenn die Datei fehlt, bleibt der ursprüngliche Aufbau mit zwei unabhängig bedienbaren Kapiteln stehen.

## Den Fehler nachstellen

[Schalte die Erweiterung im Beispiel ab](/assets/examples/css-snapshot-2025/scripting.html). Die Vorschau entfernt die zusätzliche Bedienmöglichkeit, während `scripting: enabled` weiterhin zutreffen kann. Zum Vergleich kannst du JavaScript im Browser deaktivieren und die Seite neu laden. Dann bleibt das native Inhaltsverzeichnis nutzbar und die per JavaScript gelesenen Messwerte fehlen ebenfalls.

Bei CSS-Regeln stellt sich eine ähnliche Frage. Das [Beispiel zu @supports selector()](https://oliverjessner.at/blog/2026-12-27-css-supports-selector-browserunterstuetzung-pruefen/) aus dem [Jahrgang 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) zeigt, was eine Unterstützungsabfrage tatsächlich aussagt.
