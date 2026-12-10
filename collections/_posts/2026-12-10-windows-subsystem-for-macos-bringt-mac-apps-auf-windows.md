---
layout: post
title: Windows Subsystem for macOS bringt Mac-Apps auf Windows
date: 2026-12-10 11:20:51 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - macos
  - computer-stuff
  - software-development
  - news
description: 'Mac-Apps unter Windows nutzen: Wie WSM funktioniert, welche Voraussetzungen gelten und wo das Projekt noch Grenzen hat'
thumbnail: /assets/images/gen/blog/windows-subsystem-for-macos-bringt-mac-apps-auf-windows/header_thumbnail.webp
image: /assets/images/gen/blog/windows-subsystem-for-macos-bringt-mac-apps-auf-windows/header.webp
faq:
  - question: Kann ich macOS-Apps unter Windows ausführen?
    answer: Das experimentelle Windows Subsystem for macOS startet macOS in einer virtuellen Maschine und zeigt unterstützte Mac-Apps in eigenen Fenstern auf dem Windows-Desktop an.
  - question: Ist Windows Subsystem for macOS von Microsoft?
    answer: Nein. WSM ist ein unabhängiges Projekt des Entwicklers Leminos und kein offizielles Produkt von Microsoft oder Apple.
  - question: Kann ich Xcode mit WSM unter Windows nutzen?
    answer: Der Entwickler zeigt Xcode und den iOS-Simulator in Demonstrationen. WSM befindet sich jedoch in einer frühen Entwicklungsphase und die Kompatibilität kann variieren.
socialmedia:
  - Windows Subsystem for macOS zeigt Mac-Apps in eigenen Fenstern unter Windows. Im Hintergrund läuft dafür eine virtuelle macOS-Maschine. Das Projekt ist noch experimentell.
  - 'Xcode und GarageBand auf dem Windows-Desktop: WSM demonstriert, wie sich Mac-Apps über eine virtuelle Maschine integrieren lassen. Welche Grenzen gibt es?'
  - WSM ist kein Microsoft-Produkt. Das unabhängige Projekt verbindet eine macOS-VM mit dem Windows-Desktop und befindet sich noch in einer frühen Entwicklungsphase.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Windows Subsystem for macOS zeigt Mac-Apps in eigenen Fenstern unter Windows. Dahinter läuft eine virtuelle macOS-Maschine. Das Projekt ist bereits verfügbar, aber noch experimentell.

## Mac-Apps unter Windows mit WSM

Das unabhängige Projekt Windows Subsystem for macOS, kurz WSM, soll Anwendungen für [macOS](https://oliverjessner.at/category/macos/) auf den Windows-Desktop bringen. Der Entwickler Leminos hat Anfang Dezember 2026 eine erste Version veröffentlicht. Die [Entwicklungsumgebung Xcode](https://oliverjessner.at/category/software-development/), GarageBand und Logic Pro gehören zu den Anwendungen, die in Demonstrationen zu sehen sind.

WSM stammt trotz seines Namens weder von Microsoft noch von Apple. Das Projekt ist [auf GitHub verfügbar](https://github.com/mxhm11cr/WSM) und befindet sich laut Entwickler noch in einer frühen Entwicklungsphase. Ob eine bestimmte Mac-App zuverlässig funktioniert, lässt sich deshalb nicht allgemein zusagen.

## Wie funktioniert Windows Subsystem for macOS?

WSM startet macOS im Hintergrund in einer virtuellen Maschine. Das ist ein virtueller Computer, auf dem ein eigenes Betriebssystem läuft. Die Fenster unterstützter Mac-Apps erscheinen anschließend neben Windows-Anwendungen auf dem Desktop.

Der Name erinnert an Microsofts Windows Subsystem for Linux, kurz WSL. Auch WSL 2 nutzt eine virtuelle Maschine. WSM ist allerdings ein eigenständiges Projekt und führt eine vollständige macOS-Installation aus.

Das Installationsprogramm lädt macOS laut Projektbeschreibung von Apple herunter. Danach lassen sich unterstützte Mac-Apps über die WSM-Bibliothek hinzufügen oder passende Installationsdateien im Windows-Explorer öffnen. WSM bietet außerdem eine gemeinsame Zwischenablage, Zugriff auf Windows-Laufwerke und Verknüpfungen für Anwendungen. Eine virtuelle GPU soll die Grafikverarbeitung beschleunigen.

## Voraussetzungen und Einschränkungen

WSM unterstützt laut Projekt Windows 11 sowie Windows 10 ab Version 21H2. Für den regulären Betrieb nennt der Entwickler unter anderem einen x64-Prozessor, aktivierte Hardwarevirtualisierung, die Windows Hypervisor Platform, mindestens 6 GB Arbeitsspeicher und eine Vulkan-fähige Grafikkarte. Für die Einrichtung ist eine Internetverbindung erforderlich.

Die tatsächliche Leistung hängt unter anderem von der Hardware und der jeweiligen Anwendung ab. Eine Demonstration von Xcode oder des iOS-Simulators belegt daher noch nicht, dass jede Entwicklungsaufgabe stabil oder ausreichend schnell funktioniert.

**Hinweis:** WSM ist kein fertiges Produkt. Der Entwickler weist auf mögliche Stabilitätsprobleme hin. Wer es ausprobieren möchte, sollte außerdem die für die eigene macOS-Version geltenden Lizenzbedingungen von Apple prüfen.

## Ist Xcode unter Windows damit eine Alternative zum Mac?

WSM zeigt, dass sich Xcode und der iOS-Simulator in dieser Umgebung starten lassen. Für Entwicklerinnen und Entwickler, die bereits einen Windows-PC verwenden, ist das ein Ansatz zum Ausprobieren.

Für die tägliche Arbeit bleiben aber praktische Fragen offen: Wie zuverlässig funktionieren etwa Builds, Simulatoren und einzelne Entwicklungswerkzeuge auf der eigenen Hardware? Die bisherigen Demonstrationen beantworten das nicht für alle Projekte. Wer auf eine verlässliche Entwicklungsumgebung angewiesen ist, sollte WSM daher zunächst anhand der eigenen Anforderungen testen.
