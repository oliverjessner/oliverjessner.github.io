---
layout: post
title: 'CSS url() – Was bewirken Request-Modifier bei Bildern?'
meta_title: 'CSS url() – Request-Modifier für Bilder erklärt'
date: 2026-12-27 11:27:32 +0100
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
        section: jahr-2025
        order: 20
description: 'Wie crossorigin(), integrity() und referrerpolicy() eine CSS-Bildanfrage verändern und wie du die Syntax getrennt vom tatsächlichen Abruf prüfst'
thumbnail: /assets/images/gen/blog/css-url-modifier-bildanfragen-im-browser-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/css-url-modifier-bildanfragen-im-browser-pruefen/header.webp
image_alt: 'Bild auf Reisen – Eine Landschaftskarte ragt aus einem Briefumschlag'
image_width: 1280
image_height: 720
faq:
    - question: 'Wo stehen die Modifier in url()?'
      answer: 'Auf die in Anführungszeichen gesetzte Adresse folgen innerhalb derselben Klammer die Zusätze, getrennt durch Leerzeichen.'
    - question: 'Beweist ein sichtbares Bild die Unterstützung?'
      answer: 'Die erste Deklaration kann das Bild auch dann laden, wenn der Browser die zweite verwirft.'
    - question: 'Sendet CSS.supports eine Bildanfrage?'
      answer: 'Die Abfrage prüft nur den CSS-Wert. Das Beispiel lädt die Postkarte über das Stylesheet.'
socialmedia:
    - 'Die Postkarte kommt an. Aber hat der Browser auch die Anweisung in url() gelesen?'
    - 'Zwei CSS-Deklarationen zeigen dasselbe Bild. Erst die Netzwerkansicht verrät etwas über den Abruf.'
    - 'Warum ein einfaches Ersatzbild eine gewünschte Einschränkung der Anfrage aufheben kann.'
news: false
pinned: false
ads: true
---

Ein Hintergrundbild erscheint im Browser. Hat er auch den Zusatz in `url()` verstanden? Sobald du eine Ersatzregel einbaust, sieht das Bild bei beiden Antworten gleich aus.

## Zwei Deklarationen für dieselbe Postkarte

[CSS Values and Units Level 5](https://www.w3.org/TR/css-values-5/) beschreibt Zusätze, die eine Ressourcenanfrage beeinflussen. Sie stehen nach der Adresse, innerhalb der Klammern von `url()`. Setze die Adresse dafür in Anführungszeichen. Zwischen ihr und dem Zusatz steht ein Leerzeichen.

```css
.karte {
    background-image: url("postkarte.webp");
    background-image: url("postkarte.webp" referrerpolicy(no-referrer));
}
```

Verwirft der Browser die zweite Deklaration, bleibt die erste wirksam. Für das Motiv in diesem Versuch ist das in Ordnung. Muss eine bestimmte Richtlinie zwingend gelten, würde die einfache Ersatzadresse genau diese Zusicherung aufheben.

## Welche drei Zusätze der Entwurf vorsieht

- `referrerpolicy()` legt eine Richtlinie für die Referrer-Information der Anfrage fest. Bei `no-referrer` soll der `Referer`-Header entfallen.
- `crossorigin()` schaltet die Anfrage in den CORS-Modus. Der Entwurf unterscheidet `anonymous` und `use-credentials`.
- `integrity()` übergibt Integritätsmetadaten für die angeforderte Ressource.

Die Aufnahme in den [W3C-Snapshot](https://www.w3.org/TR/css-2025/) ist keine Zusage, dass jeder Browser die drei Funktionen bereits umsetzt.

## Syntax und Abruf getrennt untersuchen

[Öffne die Postkarte](/assets/examples/css-snapshot-2025/url-modifier.html). Die Vorschau fragt dieselbe Schreibweise auch per JavaScript ab.

```javascript
const wert = 'url("postkarte.webp" referrerpolicy(no-referrer))';
console.log(CSS.supports("background-image", wert));
```

Damit prüfst du, ob der Browser den Wert akzeptiert. Für den eigentlichen Abruf öffnest du die Netzwerkansicht der Entwicklertools, deaktivierst dort vorübergehend den Cache und lädst die Seite neu. Schau bei der Bildanfrage in die gesendeten Header. Vergleiche mit der einfachen Deklaration unter ansonsten gleichen Bedingungen.

Eine bereits auf der Seite geltende Referrer-Richtlinie kann dieselbe Wirkung haben. Auch eine lokal geöffnete Datei ist für diesen Vergleich ungeeignet. Verwende dafür eine über HTTP oder HTTPS ausgelieferte Seite.

Eine ähnliche Trennung zwischen Unterstützung und tatsächlichem Abruf zeigt der [Versuch mit einer Schriftdatei](https://oliverjessner.at/blog/2026-12-27-css-font-format-woff2-und-fallbacks/) im [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
