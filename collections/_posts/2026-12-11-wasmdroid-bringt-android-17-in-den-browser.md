---
layout: post
title: Wasmdroid bringt Android 17 in den Browser
date: 2026-12-11 17:42:57 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - computer-stuff
  - open-source
  - browser
  - emulation
description: 'Android 17 im Browser ausprobieren: Wasmdroid startet LineageOS lokal und führt ARM64-Apps aus'
thumbnail: /assets/images/gen/blog/wasmdroid-bringt-android-17-in-den-browser/header_thumbnail.webp
image: /assets/images/gen/blog/wasmdroid-bringt-android-17-in-den-browser/header.webp
faq:
  - question: Was ist Wasmdroid?
    answer: Wasmdroid führt LineageOS 24 auf Basis von Android 17 lokal in einem Browser-Tab aus. Die technische Grundlage bilden WebAssembly und das Projekt unkernel.
  - question: Welche Browser unterstützt Wasmdroid?
    answer: Laut Projekt funktionieren Chrome und Edge auf Computern sowie Chrome auf Android. iPhone und iPad werden derzeit nicht unterstützt.
  - question: Welche Android-Apps laufen in Wasmdroid?
    answer: Wasmdroid unterstützt Apps für die ARM64-Architektur. Eine APK-Datei kann über die Projektseite in das Android-System geladen werden.
socialmedia:
  - 'Android 17 im Browser: Wasmdroid startet LineageOS lokal im Tab und unterstützt ARM64-Apps. Welche Voraussetzungen und Grenzen das Projekt hat.'
  - Wasmdroid kombiniert einen Linux-Kernel in WebAssembly mit LineageOS 24. So lässt sich Android 17 ohne Installation im Browser ausprobieren.
  - 'Chrome oder Edge öffnen und Android 17 starten: Wasmdroid macht das möglich. Der erste Download und der Speicherbedarf fallen allerdings beträchtlich aus.'
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Wasmdroid führt Android 17 lokal in einem Browser-Tab aus. Das Projekt nutzt LineageOS 24 und WebAssembly und kann auch ARM64-Apps laden.

## Android 17 im Browser starten

Mit [Wasmdroid](https://wasmdroid.dev/) lässt sich Android 17 über eine Webseite ausprobieren. Das System läuft laut Projekt auf dem eigenen Gerät im Browser und wird nicht als Cloud-Smartphone auf einem entfernten Rechner ausgeführt. Als Android-Variante kommt LineageOS 24 zum Einsatz.

Der Entwickler stellte das Projekt am 6. Dezember 2026 vor. Die [Quelltexte auf GitHub](https://github.com/Aditya1404Sal/wasmdroid) beschreiben auch die Voraussetzungen und bisherigen Einschränkungen. Für einen ersten Versuch ist keine Installation eines Android-Emulators nötig, allerdings muss der Browser zunächst größere Datenmengen herunterladen.

## Wie Wasmdroid funktioniert

Die Grundlage bildet [unkernel](https://github.com/pithings/unkernel): Das Projekt kompiliert den Linux-Kernel zu WebAssembly, einem Format für ausführbaren Code im Browser. Wasmdroid verwendet eine für Android angepasste Kernel-Variante.

Der ARM64-Code von LineageOS läuft auf einem Emulator. Ein Just-in-time-Compiler übersetzt ihn während der Ausführung in WebAssembly. Für die Grafikausgabe nutzt das System unter anderem WebGL 2.

Beim Start stellt Wasmdroid einen bereits hochgefahrenen Systemzustand wieder her. So muss Android nicht bei jedem Besuch vollständig neu starten. Ein solcher Kaltstart dauert laut Projekt ungefähr eine Minute.

## Voraussetzungen und Einschränkungen

Wasmdroid unterstützt laut Projekt Chrome und Edge auf Computern sowie Chrome auf Android-Smartphones. Auf iPhones und iPads funktioniert es derzeit nicht. Der Browser muss die benötigte WebAssembly-Funktion JSPI unterstützen.

Für einen ersten Start lädt die Seite zunächst ungefähr 620 MB herunter. Weitere Teile des rund 900 MB großen Systemabbilds folgen bei Bedarf. Die Daten werden im Browser gespeichert, sodass sie beim nächsten Besuch laut Projekt nicht erneut heruntergeladen werden müssen. Der Tab benötigt bei einer Konfiguration mit vier virtuellen CPUs ungefähr 3 GB Arbeitsspeicher.

Eine APK-Datei lässt sich über die Seite in das Android-System laden. Unterstützt werden Apps für ARM64. Ob eine bestimmte App darüber hinaus funktioniert, hängt auch von ihren Anforderungen an das System ab.

## Internetzugang über einen Proxy

Das Android-System kann inzwischen auch auf das Internet zugreifen. Die Verbindung läuft über einen Proxyserver; dafür muss zunächst die Sicherheitsabfrage auf der Seite bestanden werden. Unterstützt werden TCP-Verbindungen zu Webports, UDP steht nicht zur Verfügung. Das Projekt begrenzt die Datenrate auf bis zu 1 MB pro Sekunde je Besucher.

Damit eignet sich Wasmdroid vor allem zum Ausprobieren von Android im [Browser](https://oliverjessner.at/category/browser/) und für erste Tests passender Apps. Wer Anwendungen mit besonderen Netzwerk- oder Systemanforderungen prüfen möchte, sollte die Grenzen der [Emulation](https://oliverjessner.at/category/emulation/) berücksichtigen.
