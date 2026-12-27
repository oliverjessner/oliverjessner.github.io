---
layout: post
title: 'CSS display-mode – Wann läuft die Web-App im eigenen Fenster?'
meta_title: 'CSS display-mode – PWA und Browser-Tab unterscheiden'
date: 2026-12-27 11:27:37 +0100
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
        order: 6
description: 'Mit display-mode: standalone passt du eine Web-App an ihr eigenes Fenster an. Was die Abfrage über den Start und die Installation verrät'
thumbnail: /assets/images/gen/blog/css-display-mode-web-app-im-eigenen-fenster/header_thumbnail.webp
image: /assets/images/gen/blog/css-display-mode-web-app-im-eigenen-fenster/header.webp
image_alt: 'Eigenes Fenster – Ein roter Fensterrahmen neben dunkelblauen Registerkarten'
image_width: 1280
image_height: 720
faq:
    - question: 'Wie frage ich eine PWA im eigenen Fenster ab?'
      answer: 'Die Bedingung @media (display-mode: standalone) trifft zu, wenn die Anwendung gerade in diesem Modus läuft.'
    - question: 'Kann eine installierte Web-App display-mode: browser melden?'
      answer: 'Ja. Eine Seite aus der App kann auch in einem normalen Browser-Tab geöffnet sein.'
    - question: 'Versetzt der Schalter die Seite in den Standalone-Modus?'
      answer: 'Er zeigt nur die zugehörige CSS-Variante. Für die tatsächliche Abfrage bleibt das aktuelle Fenster maßgeblich.'
socialmedia:
    - 'Die App ist installiert, aber display-mode meldet browser. Das kann völlig korrekt sein.'
    - 'Wohin führt die Navigation, wenn die Browserleiste fehlt? Ein Archiv mit zwei Zugängen.'
    - 'Was unterscheidet den gewünschten Anzeigemodus im Manifest von der aktuellen Ansicht?'
news: false
pinned: false
ads: true
---

Ein Leser öffnet die Samstagsausgabe im Browser. Am nächsten Tag startet er dieselbe Web-App über ein Symbol auf dem Homescreen. Mit `display-mode` kannst du die Navigation an das aktuelle Fenster anpassen.

## Ein zusätzlicher Weg zum Archiv

Im normalen Tab hat der Leser die Browserleiste zur Hand. In einem eigenständigen Fenster kann sie fehlen. Deshalb zeigen wir am Anfang der Ausgabe einen zusätzlichen Link zum Archiv.

```html
<article>
    <a class="fensterhilfe" href="#ausgaben">Alle Ausgaben</a>
    <h2>Samstagsausgabe</h2>
    <p>Der Markt öffnet heute früher.</p>
</article>
<details id="ausgaben">
    <summary>Ausgabenarchiv</summary>
    <p>Freitag · Samstag · Sonntag</p>
</details>
```

```css
.fensterhilfe {
    display: none;
}

@media (display-mode: standalone) {
    .fensterhilfe {
        display: block;
    }
}
```

[Blende den zusätzlichen Link ein](/assets/examples/css-snapshot-2025/display-mode.html). Er führt direkt zum Ausgabenarchiv. Das Archiv selbst bleibt in beiden Varianten über seine Überschrift erreichbar. So funktioniert die Navigation auch dann, wenn die Abfrage ausbleibt.

## Welche Ansicht der Browser tatsächlich meldet

Die [Medienabfrage display-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/display-mode) beschreibt die aktuelle Darstellung. Vier Werte sind für die Fehlersuche besonders nützlich.

- `browser` steht für eine gewöhnliche Browseransicht.
- `minimal-ui` bezeichnet ein Fenster mit reduzierten Bedienelementen.
- `standalone` beschreibt ein eigenständiges App-Fenster.
- `fullscreen` steht für eine Vollbilddarstellung.

Der Eintrag `display` im Web-App-Manifest ist eine Vorgabe für den Start. Je nach Unterstützung kann der Browser auf einen anderen Modus ausweichen. Den tatsächlich verwendeten Modus liest du unter der Vorschau ab.

## Ist die App auf dem Gerät installiert?

Öffne die Adresse einer bereits installierten App bewusst in einem gewöhnlichen Tab. Dort kann `browser` zutreffen, obwohl auf dem Gerät auch ein eigenes Startsymbol liegt. Die Installation lässt sich aus dieser Abfrage allein also nicht ableiten.

Wenn du im eigenen Fenster wichtige Bedienelemente am unteren Rand platzierst, prüfe sie auch mit geöffneter Tastatur. Das [Messfeld für den Visual Viewport](https://oliverjessner.at/blog/2026-12-27-css-visual-viewport-bildschirmtastatur-und-zoom/) aus dem [CSS Snapshot 2025](https://oliverjessner.at/category/css-snapshot/#jahr-2025) zeigt, wie viel Platz dann übrig bleibt.
