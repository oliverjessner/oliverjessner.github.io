---
layout: post
title: Microsofts Copilot-Chef empfiehlt Claude Code und sieht Wandel beim Programmieren
date: 2026-12-12 15:11:06 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - KI
  - software-development
  - microsoft
  - anthropic
  - news
description: Microsofts Copilot-Chef empfiehlt Claude Code zum Einstieg und erklärt, welche Fähigkeiten beim Programmieren mit KI wichtig bleiben
thumbnail: /assets/images/gen/blog/microsofts-copilot-chef-empfiehlt-claude-code-und-sieht-wandel-beim-programmieren/header_thumbnail.webp
image: /assets/images/gen/blog/microsofts-copilot-chef-empfiehlt-claude-code-und-sieht-wandel-beim-programmieren/header.webp
faq:
  - question: Warum empfiehlt Microsofts Copilot-Chef Claude Code?
    answer: Charles Lamanna nennt Claude Code neben GitHub Copilot und Codex als Werkzeug, mit dem Interessierte eine kleine Anwendung erstellen und KI-gestützte Softwareentwicklung ausprobieren können.
  - question: Braucht man beim Programmieren mit KI noch Programmierkenntnisse?
    answer: Auch wenn KI Code erzeugt, helfen Kenntnisse dabei, Änderungen zu verstehen, Fehler zu erkennen und die Sicherheit einer Anwendung zu beurteilen. Lamanna hält insbesondere Systemarchitektur und Ausfallsicherheit für wichtig.
  - question: Ist Claude Code ein Produkt von Microsoft?
    answer: Nein. Claude Code stammt von Anthropic. Microsoft bietet unter anderem GitHub Copilot als Werkzeug für die KI-gestützte Entwicklung an.
socialmedia:
  - Microsofts Copilot-Chef empfiehlt, Claude Code, GitHub Copilot oder Codex an einer kleinen Anwendung auszuprobieren. Welche Fähigkeiten bleiben dabei wichtig?
  - 'Code per Anweisung erzeugen lassen: Charles Lamanna sieht darin die Zukunft des Programmierens. Architektur und Ausfallsicherheit bleiben für ihn trotzdem wichtig.'
  - KI kann Anwendungen erstellen, aber generierter Code braucht Prüfung. Was Microsofts Copilot-Chef empfiehlt und welche Sicherheitsrisiken Forschende dokumentiert haben.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Microsofts Copilot-Chef Charles Lamanna empfiehlt Claude Code, GitHub Copilot oder Codex für ein erstes eigenes Projekt. Beim Programmieren sieht er eine Verschiebung hin zu natürlicher Sprache.

## Claude Code als Einstieg in die KI-gestützte Entwicklung

Charles Lamanna, bei Microsoft für Copilot verantwortlich, rät Interessierten dazu, eine kleine Anwendung mit Claude Code, GitHub Copilot oder Codex zu erstellen. Dafür müssten sie nicht bereits technische Expertinnen oder Experten sein. Über die Empfehlung berichtete [t3n am 1. Dezember 2026](https://t3n.de/news/copilot-chef-claude-code-aera-programmieren-1776164/).

Bemerkenswert ist die Auswahl: Claude Code stammt von Anthropic, Codex von OpenAI. Mit GitHub Copilot nennt Lamanna zugleich ein Angebot aus dem Microsoft-Umfeld. Sein Rat zielt darauf, selbst auszuprobieren, wie sich eine Anwendung mithilfe von Anweisungen in natürlicher Sprache erstellen lässt.

## Welche Programmierkenntnisse laut Lamanna wichtig bleiben

Lamanna erwartet, dass Menschen Anwendungen künftig zunehmend in natürlicher Sprache beschreiben und KI daraus den Programmcode erzeugt. Die Fähigkeit, einzelne Codezeilen zu lesen und zu schreiben, hält er laut dem Interview für weniger zentral. Auch das Auswendiglernen von Syntax werde vermutlich an Bedeutung verlieren.

Auf technisches Verständnis will er dennoch nicht verzichten. Architektur, Systeme, Ausfallsicherheit und Mechanismen zur Fehlerübernahme bleiben aus seiner Sicht wichtig. Dazu gehört etwa die Frage, was eine Anwendung tun soll, wenn eine Datenbank nicht erreichbar ist oder ein externer Dienst ausfällt.

Diese Einschätzung beschreibt eine mögliche Entwicklung, keine allgemeingültige Regel für heutige Projekte. Wer Code lesen kann, kann Änderungen selbst nachvollziehen und gezielt prüfen. Das ist gerade dann hilfreich, wenn ein KI-Werkzeug eine Lösung liefert, die zwar funktioniert, aber Anforderungen übersieht oder sich später schwer warten lässt.

## KI-generierten Code prüfen

Ein kleiner Prototyp ist ein geeigneter Einstieg in die [Softwareentwicklung](https://oliverjessner.at/category/software-development/): Eine überschaubare Aufgabe lässt sich beschreiben, ausführen und anhand konkreter Erwartungen testen. Bei einer Aufgabenliste könnte das bedeuten, das Anlegen, Ändern und Löschen von Einträgen auszuprobieren und zu prüfen, was nach einem Neustart mit den Daten passiert.

Sobald eine Anwendung persönliche Daten verarbeitet oder öffentlich erreichbar ist, kommen weitere Fragen hinzu: Wer darf auf welche Daten zugreifen? Wo werden Zugangsdaten gespeichert? Was passiert bei ungültigen Eingaben? Generierter Code sollte vor dem Einsatz geprüft und getestet werden.

Dass solche Prüfungen relevant sind, zeigt eine Auswertung des [Georgia Institute of Technology](https://www.cc.gatech.edu/news/bad-vibes-ai-generated-code-vulnerable-researchers-warn): Das Forschungsteam erfasste allein im März 2026 insgesamt 35 veröffentlichte Sicherheitslücken, bei denen KI-generierter Code beteiligt war. Die Zahl belegt nicht, wie häufig KI-Code insgesamt unsicher ist. Sie zeigt aber, dass auch tatsächlich veröffentlichte Software betroffen sein kann.

Für den Einstieg muss deshalb nicht jedes Detail einer Programmiersprache auswendig sitzen. Wer eine Anwendung dauerhaft betreiben möchte, braucht jedoch einen Weg, ihre Funktionen, Zugriffe und Änderungen zuverlässig zu überprüfen.
