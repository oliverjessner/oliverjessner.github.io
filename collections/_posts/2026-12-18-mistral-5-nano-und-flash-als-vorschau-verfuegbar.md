---
layout: post
title: Mistral 5 Nano und Flash als Vorschau verfügbar
date: 2026-12-18 10:49:15 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - KI
  - open-source
  - software-development
  - news
description: Mistral 5 Nano und Flash sind als Vorschau verfügbar. Was die offenen KI-Modelle kosten und wie sie sich bei Benchmarks schlagen
thumbnail: /assets/images/gen/blog/mistral-5-nano-und-flash-als-vorschau-verfuegbar/header_thumbnail.webp
image: /assets/images/gen/blog/mistral-5-nano-und-flash-als-vorschau-verfuegbar/header.webp
faq:
  - question: Sind Mistral 5 Nano und Flash bereits verfügbar?
    answer: Ja. Mistral hat beide Modelle am 17. Dezember 2026 als Vorschau veröffentlicht. Sie sind über die API und als offene Modellgewichte verfügbar.
  - question: Was kosten Mistral 5 Nano und Flash?
    answer: Die Vorschaupreise pro Million Token liegen bei Nano bei 0,105 US-Dollar für Eingaben und 0,30 US-Dollar für Ausgaben. Flash kostet 0,21 beziehungsweise 0,60 US-Dollar.
  - question: Kann ich Mistral 5 Nano selbst betreiben?
    answer: Ja. Mistral stellt die Modellgewichte bereit und gibt an, dass Nano auf einer einzelnen NVIDIA-Hopper-GPU ausgeführt werden kann. Die Lizenzbedingungen gelten auch beim Selbstbetrieb.
socialmedia:
  - Mistral 5 Nano und Flash sind als Vorschau verfügbar. Die Modelle bieten offene Gewichte und vergleichsweise niedrige API-Preise.
  - Mistral 5 Nano kostet in der Vorschau 0,105 US-Dollar pro Million Eingabe-Token. Flash ist teurer, erreicht dafür höhere Benchmark-Werte.
  - 'Offene Modellgewichte, API-Zugang und zwei Größen: Was Mistral 5 Nano und Flash für Entwicklung und Selbstbetrieb bieten.'
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Mistral 5 Nano und Flash sind als Vorschau verfügbar. Die offenen KI-Modelle unterscheiden sich bei Größe, Leistung und API-Preis.

## Mistral 5 Nano und Flash: Zwei Modelle für unterschiedliche Aufgaben

Mistral AI hat am 17. Dezember 2026 die ersten beiden Modelle seiner Mistral-5-Familie veröffentlicht. Nano und Flash sind als Vorschau über die API des Unternehmens und mit offenen Modellgewichten erhältlich. Entwickelt wurden sie gemeinsam mit [NVIDIA](https://oliverjessner.at/nvidia/) und der Nemotron Coalition.

Nano ist auf niedrige Kosten ausgelegt, während Flash mehr Leistung für anspruchsvollere Aufgaben bieten soll. Für Entwicklerinnen und Entwickler sind beide Modelle vor allem dann interessant, wenn sie [KI](https://oliverjessner.at/KI/) in eigene Anwendungen einbinden oder auf eigener Infrastruktur betreiben möchten.

Die Vorschau bedeutet allerdings, dass Mistral weitere Verbesserungen angekündigt hat. Wer ein Modell produktiv einsetzen möchte, sollte Änderungen an Verhalten und Qualität bei späteren Versionen berücksichtigen.

## Preise und Unterschiede zwischen Nano und Flash

Die Vorschaupreise für die Mistral-API werden pro Million Token berechnet. Token sind Texteinheiten, aus denen sich Eingaben und Antworten zusammensetzen.

| Modell | Eingabe | Ausgabe | Zwischengespeicherte Eingabe |
| --- | ---: | ---: | ---: |
| Mistral 5 Nano | 0,105 US-Dollar | 0,30 US-Dollar | 0,0125 US-Dollar |
| Mistral 5 Flash | 0,21 US-Dollar | 0,60 US-Dollar | 0,025 US-Dollar |

Flash kostet damit bei diesen Tarifen jeweils doppelt so viel wie Nano. Die tatsächlichen Kosten einer Aufgabe hängen davon ab, wie viele Token die Anwendung eingibt und wie lang die Antwort ausfällt. Bei anderen Anbietern können abweichende Preise gelten. Die genannten Preise stammen aus den Angaben zur [Modellvorstellung von Mistral](https://mistral.ai/news/mistral-5/).

Auch technisch unterscheiden sich die Modelle deutlich: Nano besitzt insgesamt 95 Milliarden Parameter, Flash 422 Milliarden. Beide verwenden eine Architektur, bei der für die Verarbeitung eines Tokens jeweils nur ein Teil der Parameter aktiviert wird. Bei Nano sind das rund sieben Milliarden, bei Flash 24 Milliarden.

Die Zahl der aktiven Parameter allein beschreibt allerdings nicht den gesamten Speicherbedarf. Auch die übrigen Modellgewichte müssen beim Selbstbetrieb berücksichtigt werden.

## Wie gut sind die Modelle bei Benchmarks?

Mistral nennt für Flash einen Wert von 40,4 Punkten im Intelligence Index von Artificial Analysis. Der Index fasst mehrere Tests zusammen und erlaubt damit einen groben Vergleich. Er sagt aber nicht zuverlässig voraus, welches Modell eine konkrete Aufgabe in einer bestimmten Anwendung besser löst.

Für Nano hebt Mistral Ergebnisse bei Tests zur Cyberabwehr und zum Beheben von Sicherheitslücken hervor. Solche Herstellerangaben sind ein Anhaltspunkt für mögliche Einsatzgebiete. Wie zuverlässig ein Modell im eigenen Projekt arbeitet, lässt sich am besten mit repräsentativen Aufgaben und einer Prüfung der Ergebnisse feststellen.

Gerade bei Programmieraufgaben zählt neben dem Preis pro Token auch, wie viele Versuche und wie viel Ausgabe ein Modell benötigt. Ein günstigerer Tarif führt deshalb nicht automatisch zu geringeren Kosten pro erfolgreich gelöster Aufgabe.

## Offene Modellgewichte und Selbstbetrieb

Mistral stellt die Modellgewichte für Nano und Flash unter einer Lizenz für offene Gewichte bereit. Das ermöglicht es, die Modelle herunterzuladen, anzupassen und selbst zu betreiben. Offen verfügbare Gewichte bedeuten dabei nicht automatisch, dass sämtliche Trainingsdaten und Bestandteile des Trainings veröffentlicht sind. Für den jeweiligen Einsatz gelten die Lizenzbedingungen.

Nano läuft laut Mistral auf einer einzelnen NVIDIA-Hopper-GPU. Das ist eine Angabe für professionelle Serverhardware und keine Zusage, dass sich das Modell ohne Weiteres auf einem gewöhnlichen Laptop betreiben lässt. Beim Selbstbetrieb kommen zudem Kosten für Hardware, Betrieb und Wartung hinzu.

Wer zunächst über die API testet, kann Nano und Flash mit denselben Aufgaben vergleichen und dabei Antwortqualität, Laufzeit und Token-Verbrauch erfassen. So lässt sich beurteilen, ob die höhere Leistung von Flash den Aufpreis für den eigenen Anwendungsfall rechtfertigt.
