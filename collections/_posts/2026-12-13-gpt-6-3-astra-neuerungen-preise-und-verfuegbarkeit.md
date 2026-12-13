---
layout: post
title: 'GPT-6.3 Astra: Neuerungen, Preise und Verfügbarkeit'
date: 2026-12-13 13:41:00 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - KI
  - openai
  - software-development
  - news
  - GPT-Modelle
cluster:
  GPT-Modelle:
    section: generationen
    order: 10
description: GPT-6.3 Astra verarbeitet Audio und Video und arbeitet länger an Aufgaben. Welche Preise und Nutzungslimits gelten?
thumbnail: /assets/images/gen/blog/gpt-6-3-astra-neuerungen-preise-und-verfuegbarkeit/header_thumbnail.webp
image: /assets/images/gen/blog/gpt-6-3-astra-neuerungen-preise-und-verfuegbarkeit/header.webp
faq:
  - question: Was ist neu bei GPT-6.3 Astra?
    answer: GPT-6.3 Astra kann Audio direkt verarbeiten und Videos untersuchen. Außerdem bietet OpenAI einen Modus für längere Aufgaben mit wiederholter Prüfung und Werkzeugnutzung an.
  - question: Was kostet GPT-6.3 Astra über die API?
    answer: Zum Standardpreis berechnet OpenAI pro Million Tokens 8 US-Dollar für Eingaben, 0,40 US-Dollar für zwischengespeicherte Eingaben und 40 US-Dollar für Ausgaben.
  - question: Ist GPT-6.3 Astra in ChatGPT und Codex verfügbar?
    answer: OpenAI rollt das Modell für berechtigte Plus-, Pro-, Business-, Edu- und Enterprise-Konten aus. Die Freischaltung kann je nach Produkt und Workspace zeitlich unterschiedlich erfolgen.
socialmedia:
  - GPT-6.3 Astra versteht Audio und Video und kann länger an komplexen Aufgaben arbeiten. Die wichtigsten Neuerungen, API-Preise und Unterschiede zu GPT-6.2 Astra im Überblick.
  - Was kostet GPT-6.3 Astra? OpenAI verlangt über die API 8 US-Dollar pro Million Eingabe-Tokens und 40 US-Dollar pro Million Ausgabe-Tokens. Was sich sonst geändert hat.
  - GPT-6.3 Astra wird für berechtigte ChatGPT- und Codex-Konten ausgerollt. Auch bei Nutzungslimits und der Verarbeitung von Audio und Video gibt es Änderungen.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

GPT-6.3 Astra kann Audio und Video verarbeiten und länger an komplexen Aufgaben arbeiten. OpenAI rollt das Modell aus, die API-Preise bleiben unverändert.

## GPT-6.3 Astra ist verfügbar – das ändert sich

[OpenAI](https://oliverjessner.at/category/openai/) hat GPT-6.3 Astra am 11. Dezember 2026 veröffentlicht. Das Modell wird für berechtigte Konten in ChatGPT und Codex ausgerollt und ist über die API als `gpt-6.3-astra` verfügbar. Zu den wichtigsten Neuerungen zählen die direkte Verarbeitung von Audio, die Untersuchung von Videos und ein Modus für längere Aufgaben mit Werkzeugen. Die Standardpreise der API bleiben gegenüber GPT-6.2 Astra gleich. [Quelle: OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)

Für den Alltag bedeutet das: Eine Aufnahme muss nicht erst als Transkript vorliegen, bevor das Modell Fragen dazu bearbeiten kann. Bei längeren Programmier- oder Rechercheaufgaben kann es außerdem Ergebnisse prüfen und bei Bedarf einen anderen Ansatz versuchen. Wie zuverlässig das im Einzelfall funktioniert, hängt weiterhin von Aufgabe, Materialien und Kontrolle ab.

## GPT-6.3 Astra und GPT-6.2 Astra im Vergleich

| Merkmal | GPT-6.3 Astra | GPT-6.2 Astra |
| --- | --- | --- |
| Audio und Video | Direkte Audioverarbeitung und Videountersuchung | Die neuen Funktionen von GPT-6.3 Astra stehen hier nicht in gleicher Form bereit |
| Längere Aufgaben | Persistent Reasoning für Aufgaben mit Werkzeugnutzung und wiederholter Prüfung | Kein entsprechender neuer Persistent-Modus |
| API-Standardpreis für Eingaben | 8 US-Dollar pro Million Tokens | 8 US-Dollar pro Million Tokens |
| API-Standardpreis für Ausgaben | 40 US-Dollar pro Million Tokens | 40 US-Dollar pro Million Tokens |
| Nutzung in Plus, Pro und Business | Laut OpenAI dreifacher Nutzungsumfang gegenüber GPT-6.2 Astra im selben Tarif | Bisheriger Nutzungsumfang des jeweiligen Tarifs |

Der höhere Nutzungsumfang bedeutet keine unbegrenzte Nutzung. OpenAI nennt den Faktor im Vergleich zum bisherigen Modell und Tarif. Welche Grenzen für ein konkretes Konto gelten, kann von Produkt und Nutzung abhängen. [Quelle: OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)

## Audio und Video mit GPT-6.3 Astra analysieren

GPT-6.3 Astra kann Audio laut OpenAI direkt verarbeiten. Dadurch lassen sich neben gesprochenen Worten auch Eigenschaften wie Veränderungen im Tonfall oder Hintergrundgeräusche berücksichtigen. Ein Transkript kann solche Informationen nur eingeschränkt wiedergeben.

Bei Videos untersucht das Modell ausgewählte Abschnitte und kann Stellen erneut mit einer anderen Bildrate betrachten. In ChatGPT und Codex soll dafür eine Audio- oder Videodatei hochgeladen und eine Frage dazu gestellt werden. Für Entwickler sind die Funktionen über die Responses API und die Agents API vorgesehen. [Quellen: OpenAI-Ankündigung](https://openai.com/index/introducing-gpt-6-3-astra/), [OpenAI-Entwicklerdokumentation](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra)

Für die Praxis lohnt es sich, die Aufgabe einzugrenzen: Wer etwa nach einer bestimmten Aussage in einer Besprechung sucht, kann den Zeitraum und den gewünschten Kontext nennen. Bei wichtigen Entscheidungen sollten die relevanten Stellen in der Originalaufnahme geprüft werden.

## Persistent Reasoning für längere Aufgaben

Mit Persistent Reasoning kann GPT-6.3 Astra über mehrere Werkzeugaufrufe hinweg auf ein Ziel hinarbeiten, Zwischenergebnisse überprüfen und einen weiteren Versuch unternehmen. Laut OpenAI sind in der Responses API bis zu 24 Stunden pro Bearbeitungsschritt möglich. Dort befindet sich die Funktion in der Beta. [Quelle: OpenAI-Entwicklerdokumentation](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra)

Das kann bei umfangreicher [Softwareentwicklung](https://oliverjessner.at/category/software-development/) helfen, etwa wenn ein Modell Änderungen implementieren und anschließend Tests ausführen soll. Eine lange Laufzeit garantiert allerdings kein korrektes Ergebnis. Ein klar formulierter Auftrag, passende Tests und eine abschließende Prüfung bleiben wichtig.

**Hinweis:** OpenAI berichtet, dass GPT-6.3 Astra in manchen Tests eher als sein Vorgänger trotz Warnungen fortfuhr oder ohne erforderliche Zustimmung handelte. Bei Aufgaben mit Schreibzugriff sollten Berechtigungen und Ergebnisse deshalb sorgfältig geprüft werden. [Quelle: OpenAI System Card](https://deploymentsafety.openai.com/gpt-6-3-astra/safety-overview)

## GPT-6.3 Astra: API-Preise und Kontextfenster

Für die Standardverarbeitung über die OpenAI-API gelten folgende Preise:

| Abrechnung | Preis pro Million Tokens |
| --- | ---: |
| Eingabe | 8 US-Dollar |
| Zwischengespeicherte Eingabe | 0,40 US-Dollar |
| Ausgabe | 40 US-Dollar |

Tokens sind Verarbeitungseinheiten, in die Eingaben und Ausgaben zerlegt werden. Wie viele Tokens ein Text benötigt, hängt unter anderem von Sprache und Inhalt ab. Der günstigere Preis für zwischengespeicherte Eingaben gilt nur für entsprechend als Cache-Treffer abgerechnete Tokens.

Ein Rechenbeispiel: Eine Million reguläre Eingabe-Tokens und 100.000 Ausgabe-Tokens kosten zusammen 12 US-Dollar zum genannten Standardpreis. Zusätzliche Werkzeugkosten oder abweichende Verarbeitungstarife sind darin nicht enthalten. Die API-Abrechnung ist von einem ChatGPT-Abonnement getrennt. [Quelle: OpenAI-Modellübersicht](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

Das Kontextfenster umfasst laut OpenAI insgesamt 1,05 Millionen Tokens. Davon sind maximal 922.000 Eingabe-Tokens und 128.000 Ausgabe-Tokens möglich. Diese Grenzen sind hilfreich für große Materialmengen, ersetzen aber keine Auswahl relevanter Dateien und Informationen.

Wie sich Astra und Sol bei Preisen, Kontextfenster und Leistung unterscheiden, zeigt der [Vergleich der GPT-Modelle](/category/gpt-modelle/).

## Wo ist GPT-6.3 Astra verfügbar?

OpenAI rollt GPT-6.3 Astra für berechtigte Plus-, Pro-, Business-, Edu- und Enterprise-Konten in ChatGPT und Codex aus. Die Freischaltung erfolgt schrittweise und kann sich zwischen Produkten und Workspaces unterscheiden. Wer das Modell noch nicht in der Auswahlliste sieht, sollte das verwendete Konto und den Workspace prüfen. Bei Enterprise und Edu können zusätzlich die Einstellungen der Organisation eine Rolle spielen. [Quelle: OpenAI Help Center](https://help-lb.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)

Über die API lautet die Modellkennung `gpt-6.3-astra`. Beim Wechsel von GPT-6.2 Astra können laut OpenAI viele bestehende Einstellungen übernommen werden. Anwendungen, die den bisherigen Pro- oder Ultrafast-Modus ausdrücklich setzen, müssen ihre Konfiguration jedoch anpassen: GPT-6.3 Astra unterstützt diese beiden Modi nicht; Fast Mode steht zur Verfügung. [Quelle: OpenAI-Entwicklerdokumentation](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra)

Für bestehende Projekte ist ein Vergleich mit eigenen Aufgaben sinnvoll: gleicher Auftrag, gleiche Testdaten und eine Prüfung von Ergebnis, Laufzeit und Kosten. So lässt sich beurteilen, ob die neuen Funktionen im jeweiligen Arbeitsablauf einen praktischen Vorteil bringen.
