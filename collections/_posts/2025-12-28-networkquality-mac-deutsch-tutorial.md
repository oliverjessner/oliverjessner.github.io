---
layout: post
title: "networkQuality unter macOS einfach erklärt"
last_modified_at: 2026-03-26 12:13:37 +0200
date: 2025-12-28 12:40:00 +0100
authors: ['oliver_jessner']
meta_og_type: 'article'
editorial_type: tutorial
categories:
    - macos
    - computer-stuff
    - terminal
description: 'Tutorial: Mit dem macOS-Terminal-Befehl networkQuality die echte Netzwerkqualität messen – inklusive Latenz und Reaktionsfähigkeit.'
thumbnail: '/assets/images/gen/blog/networkquality-mac-deutsch-tutorial/header_thumbnail.webp'
image: '/assets/images/gen/blog/networkquality-mac-deutsch-tutorial/header.webp'
image_width: 1280
image_height: 720
---

## Speedtest im Terminal?

Wer seine Internetverbindung testen will, landet meist bei Browser-Speedtests. Die liefern zwar große Zahlen, sagen aber wenig darüber aus, wie sich die Verbindung im Alltag tatsächlich anfühlt etwa bei Video-Calls, Remote-Arbeit oder Cloud-Services.

Genau hier setzt der macOS-Befehl `networkQuality` an.

`networkQuality` ist ein von Apple bereitgestelltes Kommandozeilen-Tool, das nicht nur Download- und Upload-Geschwindigkeit misst, sondern auch Latenz und Reaktionsfähigkeit der Verbindung berücksichtigt.

## Wie installier ich networkQuality?

Gar nicht, `networkQuality` ist **ab macOS Monterey standardmäßig enthalten**.  
Kein Homebrew, keine Zusatzsoftware, kein Browser nötig. Der Befehl steht direkt im Terminal zur Verfügung.

## Beispiel

Um die aktuelle Netzwerkqualität zu messen, reicht ein einzelner Befehl:

```bash
networkQuality
```

Nach wenigen Sekunden liefert macOS eine kompakte Auswertung, unter anderem mit:

- Download-Kapazität
- Upload-Kapazität
- Responsiveness (Reaktionsfähigkeit)

Gerade dieser letzte Wert unterscheidet networkQuality von klassischen Speedtests.

## Was misst networkQuality genau?

Neben reinen Bandbreitenwerten bewertet networkQuality, wie schnell das Netzwerk auf Anfragen reagiert. Das ist entscheidend für:

- Video- und Audio-Calls
- Remote-Desktop-Verbindungen
- Cloud-IDEs
- SSH-Sessions
- Online-Gaming

Optional lässt sich der Test auch mit parallelen Verbindungen erzwingen:

```bash
networkQuality -v
```

## Fazit

Mit networkQuality liefert macOS einen realistischeren Blick auf die eigene Internetverbindung als viele Browser-Speedtests. Der Befehl ist klein, sofort verfügbar und besonders für Remote-Arbeit und Entwickler-Workflows relevant.

### Tipp:

Wer seine Netzwerkqualität nicht nur einmal messen, sondern Veränderungen live beobachten möchte, kann den Befehl [watch nutzen](https://oliverjessner.at/blog/2025-12-28-watch-mac-deutsch-tutorial/). Damit lässt sich networkQuality in festen Abständen automatisch ausführen und die Entwicklung der Verbindung im Terminal verfolgen.

> Dieser Artikel ist Teil der Mini-Serie „Wie funktioniert eigentlich X unter Mac?“ – kurze Erklärungen zu kleinen Terminal-Befehlen, die im Alltag mehr bringen, als man denkt.
