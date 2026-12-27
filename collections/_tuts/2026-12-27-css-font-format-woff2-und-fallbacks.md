---
layout: post
title: 'CSS font-format() – WOFF2 und die richtige Ersatzschrift'
meta_title: 'CSS font-format() – WOFF2-Unterstützung abfragen'
date: 2026-12-27 11:27:33 +0100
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
        order: 16
description: 'Welche Datei lädt der Browser bei mehreren Schriftformaten? So unterscheidest du @supports font-format(woff2), format() und den tatsächlichen Download'
thumbnail: /assets/images/gen/blog/css-font-format-woff2-und-fallbacks/header_thumbnail.webp
image: /assets/images/gen/blog/css-font-format-woff2-und-fallbacks/header.webp
image_alt: 'Welches Format? – Druckplatten und ein Sortierkasten'
image_width: 1280
image_height: 720
faq:
    - question: 'Was ist der Unterschied zwischen format() und font-format()?'
      answer: 'format() beschreibt eine Quelle in @font-face. font-format() fragt die Unterstützung eines Formats ab.'
    - question: 'Lädt @supports eine Schriftdatei herunter?'
      answer: 'Die Prüfung des Formats löst für sich genommen keinen Download aus.'
    - question: 'Was bedeutet eine leere Liste bei document.fonts.load()?'
      answer: 'Für die übergebenen Angaben wurde kein passender ladbarer Schriftschnitt gefunden. Ein Fehler während des Ladens kann dagegen das Promise ablehnen.'
socialmedia:
    - 'Der Browser meldet WOFF2-Unterstützung, im Netzwerk ist noch nichts zu sehen. Wann startet der Download?'
    - 'format() und font-format() klingen fast gleich. Im Stylesheet haben sie zwei verschiedene Aufgaben.'
    - 'Ein Button lädt die Schrift für ein einziges Wort. Beobachte den Wechsel in der Netzwerkansicht.'
news: false
pinned: false
ads: true
---

Die Abfrage für WOFF2 liefert `true`. Im Netzwerkprotokoll fehlt aber jede Spur der Schriftdatei. Wie kann der Browser schon eine Antwort haben, bevor er die Datei angefordert hat?

## Zwei ähnlich benannte Funktionen

[`font-format(woff2)`](https://www.w3.org/TR/css-conditional-5/) ist eine Bedingung für `@supports`. Du fragst den Browser, ob er das Format unterstützt. Dagegen beschreibt `format("woff2")` innerhalb von `@font-face` die Datei, die du ihm als Quelle anbietest.

```css
@font-face {
    font-family: "Fahrplan";
    src: url("fahrplan.woff2") format("woff2"),
         url("fahrplan.woff") format("woff");
}

@supports font-format(woff2) {
    .format {
        border-inline-start: .4rem solid #006356;
    }
}
```

Die [Quellenliste in src](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/src) liest der Browser der Reihe nach. Einen Eintrag mit einem unbekannten Format kann er überspringen. Er braucht nur eine passende Quelle, die sich erfolgreich laden und verwenden lässt.

## Was die Anforderung auslöst

[Öffne die Schriftprobe](/assets/examples/css-snapshot-2025/font-format.html). Anfangs steht das Wort "Fahrplan" in einer Systemschrift. Die Demo hat bereits die lokale Comfortaa unter dem Namen `Probe` registriert. Die Abfrage kann jetzt schon zutreffen.

Öffne die Netzwerkansicht, filtere nach Schriften und drücke "Schrift laden". Im Klick-Handler steckt dieser Aufruf.

```javascript
const geladen = await document.fonts.load('600 32px "Probe"', "Fahrplan");
```

[`document.fonts.load()`](https://developer.mozilla.org/en-US/docs/Web/API/FontFaceSet/load) fordert die passenden Schriftschnitte ausdrücklich an. Die Demo zeigt deren Anzahl und verwendet die Schrift bei Erfolg. Kam die Datei aus dem Cache, muss dabei kein weiterer Transfer über das Netz stattfinden.

## Wenn der Rahmen fehlt und die Schrift trotzdem erscheint

Ein Browser kann WOFF2 lesen, ohne die neuere Abfragesyntax zu verstehen. Lass die Quellenliste daher unabhängig von der Abfrage stehen. Für den Fall, dass alle Quellen ausfallen, gehört außerdem eine Ersatzfamilie ans Ende von `font-family`.

Für verstellbare Schriftstärken gibt es im [Jahrgang 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) eine eigene [Probe mit font-tech()](https://oliverjessner.at/blog/2026-12-27-css-font-tech-variable-schriften-pruefen/).
