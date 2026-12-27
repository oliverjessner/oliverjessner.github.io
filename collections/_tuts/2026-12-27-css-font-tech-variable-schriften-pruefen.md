---
layout: post
title: 'CSS font-tech() – Unterstützt der Browser variable Schriften?'
meta_title: 'CSS font-tech() – Variable Fonts im Browser prüfen'
date: 2026-12-27 11:27:34 +0100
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
        order: 15
description: 'Mit @supports font-tech(variations) prüfst du eine Schrifttechnik. So erkennst du, ob die gewählte Schrift auch eine verstellbare Achse hat'
thumbnail: /assets/images/gen/blog/css-font-tech-variable-schriften-pruefen/header_thumbnail.webp
image: /assets/images/gen/blog/css-font-tech-variable-schriften-pruefen/header.webp
image_alt: 'Ein Strich wächst – Schmale und breite Druckformen über einem Regler'
image_width: 1280
image_height: 720
faq:
    - question: 'Prüft font-tech(variations) meine Schriftdatei?'
      answer: 'Die Abfrage betrifft die Technik im Browser. Über die Achsen einer bestimmten Datei gibt sie keine Auskunft.'
    - question: 'Was bedeutet font-weight: 400 700 in @font-face?'
      answer: 'Die Schriftdefinition bietet Gewichtswerte im Bereich von 400 bis 700 an. Die verwendete Datei muss die entsprechenden Varianten liefern können.'
    - question: 'Brauche ich font-variation-settings für die Achse wght?'
      answer: 'Die standardisierte Gewichtsachse kannst du direkt über font-weight ansprechen.'
socialmedia:
    - 'Der Regler meldet 550, die Schrift bleibt gleich. Was sagen Technikabfrage und Schriftdatei jeweils aus?'
    - 'An einer lokalen Comfortaa kannst du das Gewicht in Zehnerschritten verschieben.'
    - 'Warum eine variable Schrift in CSS trotzdem nur einen einzigen Schnitt zeigen kann.'
news: false
pinned: false
ads: true
---

Der Regler für die Schriftstärke steht auf 550, doch die Überschrift wirkt genauso fett wie bei 700. Bevor du am Regler suchst, lohnt sich ein Blick auf die Schriftdatei und die CSS-Abfrage.

## Eine Schrift mit verstellbarem Gewicht

Die Datei aus dem Beispiel enthält die variable Version von Comfortaa. Das Stylesheet gibt den Bereich von 400 bis 700 frei. Der Pfad im Beispiel führt von der Demo zur lokalen Datei im oliDesignsystem. In deinem Projekt passt du ihn an den Speicherort deiner Schrift an.

```html
<p class="schrift">Sommer im Park</p>
```

```css
@font-face {
    font-family: "Probe";
    src: url("../../vendor/oli-designsystem/assets/fonts/comfortaa-latin-wght-normal.woff2") format("woff2");
    font-weight: 400 700;
    font-display: swap;
}

.schrift {
    font-family: "Probe", sans-serif;
    font-weight: 700;
}

@supports font-tech(variations) {
    .schrift {
        font-weight: var(--gewicht, 550);
    }
}
```

Die [Abfrage font-tech(variations)](https://www.w3.org/TR/css-conditional-5/) prüft, ob der Browser Schriftvariationen unterstützt. Bei einem Treffer greift die Variable `--gewicht`. Solange sie keinen Wert hat, kommen 550 zum Einsatz. Ohne Treffer bleibt die feste Vorgabe von 700 stehen.

## Den Regler an die CSS-Variable anschließen

[Schiebe das Gewicht in der Schriftprobe langsam nach rechts](/assets/examples/css-snapshot-2025/font-tech.html). Ein Eingabefeld vom Typ `range` liefert bei jeder Änderung einen Wert. So landet er im CSS der Überschrift.

```javascript
const regler = document.querySelector("#gewicht");
const text = document.querySelector(".schrift");

regler.addEventListener("input", () => {
    text.style.setProperty("--gewicht", regler.value);
});
```

Über `font-weight` steuerst du die registrierte Achse `wght`. Für diesen Fall brauchst du keine zusätzliche Angabe über `font-variation-settings`.

## Warum der Zahlenwert allein wenig verrät

Ersetze die Datei probeweise durch einen einzigen statischen Fettschnitt. Die Technikabfrage kann weiterhin zutreffen. Selbst der berechnete CSS-Wert kann auf 550 stehen, obwohl nur eine Strichstärke zur Verfügung steht.

Schau in den Entwicklertools nach der tatsächlich verwendeten Schrift. Kontrolliere danach, ob die Datei eine Gewichtsachse enthält und welcher Bereich im [@font-face-Block](https://www.w3.org/TR/css-fonts-4/) freigegeben ist.

Wie sich das Dateiformat und der Ladevorgang getrennt prüfen lassen, zeigt [font-format()](https://oliverjessner.at/blog/2026-12-27-css-font-format-woff2-und-fallbacks/) im [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025).
