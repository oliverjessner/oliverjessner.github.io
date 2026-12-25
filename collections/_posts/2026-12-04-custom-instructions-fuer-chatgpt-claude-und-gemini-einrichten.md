---
layout: post
title: Custom Instructions für ChatGPT, Claude und Gemini einrichten
date: 2026-12-04 11:57:42 +0100
authors:
  - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
  - KI
  - openai
  - anthropic
description: So erstellst du persönliche KI-Anweisungen für ChatGPT, Claude und Gemini und passt Antworten an deine Arbeitsweise an
thumbnail: /assets/images/gen/blog/custom-instructions-fuer-chatgpt-claude-und-gemini-einrichten/header_thumbnail.webp
image: /assets/images/gen/blog/custom-instructions-fuer-chatgpt-claude-und-gemini-einrichten/header.webp
faq:
  - question: Was sind Custom Instructions?
    answer: Custom Instructions sind hinterlegte Anweisungen, mit denen du beispielsweise Ton, Format und gewünschte Arbeitsweise eines KI-Tools vorgibst.
  - question: Wie erstelle ich gute Custom Instructions?
    answer: Beschreibe deine wiederkehrenden Aufgaben, deine Zielgruppe und deine Vorlieben für Ton und Struktur. Ein KI-gestütztes Interview kann dabei helfen, daraus einen kurzen Entwurf zu erstellen.
  - question: Ersetzen Custom Instructions einen konkreten Prompt?
    answer: Nein. Sie geben allgemeine Vorlieben vor. Ziel, Kontext und besondere Anforderungen einer Aufgabe solltest du weiterhin im jeweiligen Chat nennen.
socialmedia:
  - ChatGPT erklärt zu ausführlich oder stimmt dir zu schnell zu? Custom Instructions helfen dabei, deine bevorzugte Arbeitsweise einmal zu hinterlegen.
  - Welche Anweisungen gehören in ChatGPT, Claude oder Gemini? Ein strukturiertes Interview kann aus deinen Vorlieben einen brauchbaren ersten Entwurf machen.
  - Gute KI-Anweisungen sind konkret und regelmäßig überprüft. Eine Anleitung mit Prompt zum Ausprobieren für ChatGPT, Claude und Gemini.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Mit Custom Instructions legst du fest, wie ChatGPT, Claude oder Gemini mit dir arbeiten sollen. Ein strukturiertes Interview hilft dir, passende Anweisungen zu formulieren.

## Was sind Custom Instructions?

Custom Instructions sind persönliche Anweisungen für ein KI-Tool. Darin kannst du zum Beispiel festhalten, für wen du schreibst, wie ausführlich Antworten sein sollen und welche Art von Rückmeldung du erwartest. Das erspart dir, dieselben Vorlieben bei jeder neuen Unterhaltung erneut zu erklären.

Ein Beispiel: Du möchtest technische Themen für Einsteiger aufbereiten. Statt bei jeder Anfrage um verständliche Erklärungen zu bitten, kannst du diese Vorliebe in deinen Einstellungen hinterlegen. Die konkrete Aufgabe, etwa eine Erklärung zu Git, beschreibst du weiterhin im jeweiligen Chat.

Je nach Anbieter heißen die Funktionen unterschiedlich. Außerdem können weitere Einstellungen wie gespeicherte Erinnerungen oder Stilvorgaben die Antworten beeinflussen. Es lohnt sich daher, die Personalisierung als Ganzes zu betrachten.

## Welche Anweisungen sind im Alltag hilfreich?

Für einen ersten Entwurf reichen wenige Angaben, die bei vielen deiner Aufgaben zutreffen:

- **Aufgaben und Zielgruppe:** Wobei nutzt du das Tool und für wen sind die Ergebnisse gedacht?
- **Tonalität:** Soll die Antwort sachlich, locker oder eher knapp ausfallen?
- **Struktur:** Helfen dir kurze Absätze, Beispiele oder Listen?
- **Rückmeldung:** Soll das Tool auf unklare Annahmen und mögliche Gegenargumente hinweisen?
- **Sprache:** Gibt es Wörter oder Formulierungen, die du vermeiden möchtest?

Je konkreter eine Anweisung ist, desto leichter lässt sich ihr Nutzen überprüfen. "Erkläre Fachbegriffe beim ersten Auftreten" ist beispielsweise leichter zu beurteilen als "Schreibe besser".

## Custom Instructions mit einem Interview erstellen

Du musst deine Vorlieben nicht sofort als fertigen Text formulieren. Im Podcast [t3n MeisterPrompter](https://t3n.de/news/custom-instructions-chatgpt-claude-gemini-beibringen-wie-du-arbeitest-1776457/) empfiehlt Prompt Engineer Susanne Renate Schneider, dafür ein strukturiertes Interview mit einem KI-Tool zu führen.

Der folgende Prompt greift die Idee auf und lässt sich an deine Arbeit anpassen:

```text
Hilf mir, persönliche Anweisungen für die Zusammenarbeit mit einem
KI-Tool zu erstellen. Führe dazu ein Interview mit mir.

Frage mich nach meinen typischen Aufgaben, meiner Zielgruppe, meiner
bevorzugten Tonalität und Struktur sowie nach Formulierungen, die ich
vermeiden möchte. Frage auch, welche Art von Kritik ich mir wünsche.

Stelle immer nur eine Frage auf einmal und warte auf meine Antwort.
Wenn du genug Informationen hast, fasse meine Angaben zusammen und
erstelle daraus einen Entwurf für meine persönlichen Anweisungen.
Ergänze keine persönlichen Details, die ich nicht genannt habe.
```

Prüfe anschließend, ob die Zusammenfassung deine Antworten richtig wiedergibt. Streiche Regeln, die nur für eine einzelne Aufgabe gelten, und ergänze fehlende Vorlieben. Danach kannst du den Entwurf auf eine passende Länge kürzen lassen.

## Wo hinterlege ich die Anweisungen?

### ChatGPT

In [ChatGPT von OpenAI](https://oliverjessner.at/category/openai/) findest du die Funktion im Web und in der Desktop-App unter **Einstellungen**, **Personalisierung** und **Custom Instructions**. Dort kannst du Anweisungen eingeben und die Funktion aktivieren oder deaktivieren. In den mobilen Apps findest du die Anpassung über die Einstellungen.

Laut [OpenAI-Hilfe](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) hängt die verfügbare Länge vom Tarif ab: Free und Go erlauben bis zu 1.500 Zeichen, die dort genannten kostenpflichtigen Tarife bis zu 5.000 Zeichen.

### Claude

Auch bei Claude von [Anthropic](https://oliverjessner.at/category/anthropic/) kannst du persönliche Vorgaben hinterlegen. Suche in den Einstellungen nach den Optionen zur Personalisierung beziehungsweise nach Profil- und Stilvorgaben. Welche Einstellung sich eignet, hängt davon ab, ob du allgemeine Informationen über dich oder vor allem den Schreibstil festlegen möchtest.

### Gemini

Bei Gemini kannst du laut [Google-Hilfe](https://support.google.com/gemini/answer/16598625) am Computer unter **Einstellungen**, **Personal Intelligence** und **Instructions for Gemini** Anweisungen hinzufügen. Dort lassen sie sich auch bearbeiten, löschen oder deaktivieren. Bezeichnungen und Verfügbarkeit können sich je nach Sprache, Konto und Oberfläche unterscheiden.

## Wo liegen die Grenzen?

Persönliche Anweisungen verbessern die Ausgangslage, garantieren aber keine fehlerfreien Antworten. Ein KI-Tool kann Vorgaben übersehen oder widersprüchlich umsetzen. Auch eine Aufforderung zu kritischem Feedback ersetzt keine eigene Prüfung von Fakten und Quellen.

Allgemeine Regeln können außerdem bei einzelnen Aufgaben unpassend sein. Wenn du normalerweise kurze Antworten bevorzugst, für eine bestimmte Recherche aber eine ausführliche Erklärung brauchst, schreibe das ausdrücklich in deine Anfrage.

**Hinweis zum Datenschutz:** Hinterlege keine Passwörter, Zugangsdaten oder vertraulichen Informationen, die für deine allgemeinen Anweisungen nicht nötig sind. Prüfe bei deinem Anbieter, wie die Angaben verarbeitet werden und welche Einstellungen zur Datennutzung für dein Konto gelten.

## Anweisungen testen und nachschärfen

Probiere den Entwurf an zwei oder drei typischen Aufgaben aus. Bitte das Tool etwa um eine Erklärung, eine Textüberarbeitung und kritisches Feedback zu einer Idee. Stimmen Ton und Detailgrad? Werden Unklarheiten angesprochen? Anhand der Antworten kannst du einzelne Regeln präzisieren oder entfernen.

Für die Arbeit mit [KI](https://oliverjessner.at/category/KI/) ist eine kurze, gepflegte Sammlung von Anweisungen oft hilfreicher als ein langer Katalog. Sie gibt wiederkehrenden Aufgaben einen gemeinsamen Ausgangspunkt und lässt trotzdem Raum für das, was ein konkreter Auftrag braucht.
