---
layout: post
title: 'CSS-Datei wird nicht geladen – Den MIME-Typ text/css prüfen'
meta_title: 'CSS-Datei lädt nicht – MIME-Typ text/css prüfen'
date: 2026-12-28 11:47:23 +0100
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
        order: 27
description: 'Die CSS-Datei liefert Status 200, aber die Seite bleibt ungestaltet. So findest du eine HTML-Antwort hinter der URL deines Stylesheets'
thumbnail: /assets/images/gen/blog/css-mime-type-text-css-stylesheet-wird-nicht-geladen/header_thumbnail.webp
image: /assets/images/gen/blog/css-mime-type-text-css-stylesheet-wird-nicht-geladen/header.webp
image_alt: 'Falsch geliefert – Ein gelbes Dreieck in einem geöffneten Paket'
image_width: 1280
image_height: 720
faq:
    - question: 'Welchen MIME-Typ braucht ein Stylesheet?'
      answer: 'Der Medientyp für CSS lautet text/css. Der Server kann zusätzlich einen Zeichensatz angeben.'
    - question: 'Wieso erhalte ich für eine fehlende CSS-Datei Status 200?'
      answer: 'Ein Server kann für unbekannte Pfade eine vorhandene HTML-Seite mit Status 200 ausliefern. Kontrolliere den Inhalt der Antwort.'
    - question: 'Kann ich den Content-Type im link-Element ändern?'
      answer: 'Das type-Attribut im Dokument ändert den HTTP-Antwortheader nicht. Prüfe die angeforderte URL und die Serverkonfiguration.'
socialmedia:
    - 'Status 200, aber der Browser lädt kein CSS? Öffne die Antwort. Vielleicht steckt deine Startseite darin.'
    - 'Drei Serverantworten für dieselbe CSS-Adresse. Welche davon enthält den passenden Medientyp?'
    - 'Wieso type="text/css" im HTML einen falschen Antwortheader nicht repariert.'
news: false
pinned: false
ads: true
---

Das Stylesheet taucht im Netzwerk-Tab mit Status 200 auf. Trotzdem sieht die Seite aus wie reines HTML. Öffne den Inhalt der Antwort. Steht dort zufällig der Titel deiner Startseite?

## Was kam unter der CSS-Adresse an?

```html
<link rel="stylesheet" href="/assets/layout.css">
```

Ein typischer Fehler nach dem Veröffentlichen sieht so aus. Die Datei fehlt am Zielort und der Server liefert für unbekannte Pfade die Startseite aus. Die Anfrage war erfolgreich, die Antwort enthält HTML.

[Vergleiche drei mögliche Antworten](/assets/examples/css-snapshot-2026/text-css.html). Die ersten beiden erklären unterschiedliche Fehler. Bei 404 fehlt die angeforderte Ressource. Bei 200 und `text/html` solltest du nachsehen, ob du auf einer Ersatzseite oder hinter einer Weiterleitung gelandet bist.

## Wo steht der MIME-Typ?

Öffne in den Entwicklerwerkzeugen den Netzwerk-Tab, lade die Seite neu und wähle die Anfrage zum Stylesheet aus. Suche unter den Antwortheadern nach [`Content-Type`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type). Für eine CSS-Datei passt beispielsweise diese Angabe.

```http
Content-Type: text/css; charset=utf-8
```

Der [CSS Snapshot 2026](https://www.w3.org/TR/css-2026/) führt den Medientyp `text/css` in Abschnitt 5. Der Zeichensatz ist optional. Ein zusätzliches `type="text/css"` im HTML ändert den Header des Servers nicht.

## Das Stylesheet direkt abrufen

```javascript
async function stylesheetPruefen() {
    const link = document.querySelector('link[rel="stylesheet"]');
    const antwort = await fetch(link.href, { cache: "no-store" });
    return {
        url: antwort.url,
        status: antwort.status,
        typ: antwort.headers.get("content-type") ?? ""
    };
}

stylesheetPruefen().then(console.log).catch(console.error);
```

Der Button im Beispiel ruft das erste Stylesheet derselben Website ab. Dafür brauchst du eine Seite mit HTTP oder HTTPS. Der Abruf mit `fetch()` ist eine eigene Anfrage. Maßgeblich für die Fehlersuche bleibt die ursprüngliche Anfrage im Netzwerk-Tab.

Enthält die Antwort HTML, korrigiere den Pfad oder die Weiterleitung. Enthält sie tatsächlich CSS mit falschem Medientyp, prüfe die Serverkonfiguration.

Stimmt die Auslieferung, hilft beim nächsten Schritt ein Blick auf die [Reihenfolge der CSS-Regeln](https://oliverjessner.at/blog/2026-12-27-css-layer-reihenfolge-der-kaskade-festlegen/). Zur [Übersicht für 2026](https://oliverjessner.at/category/css-snapshot/#jahr-2026).
