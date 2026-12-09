---
layout: post
title: 'Warum wir uns auf KI-Labels nicht verlassen können'
date: 2026-12-09 15:00:00 +0100
authors: ['oliver_jessner']
meta_og_type: article
categories:
    - ki
    - social-media
    - recherche
description: 'Die Daten zu meiner Golem-Recherche über KI-Labels sind auf Zenodo veröffentlicht: 156 dokumentierte Ergebnisse, Methodik und Grenzen der Erhebung'
thumbnail: '/assets/images/gen/blog/ki-labels-auf-social-media-datensatz-und-methodik/header_thumbnail.webp'
image: '/assets/images/gen/blog/ki-labels-auf-social-media-datensatz-und-methodik/header.webp'
image_width: 1200
image_height: 675
image_alt: 'Zwei Katzen vor und nach der KI-Bearbeitung mit hinzugefügten Hüten, daneben ein Hinweis auf Content Credentials und das Badge Daten & Methodik'
companion_article:
    from: golem.json
    id: 55
faq:
    - question: 'Wo kann ich die Daten zur KI-Label-Recherche herunterladen?'
      answer: 'Der Datensatz ist auf Zenodo unter der DOI 10.5281/zenodo.25017267 veröffentlicht. Version 1.0.1 enthält 156 einzeln dokumentierte Matrixergebnisse als CSV und JSON sowie Forschungsanmerkungen, Methodik und Hinweise zur Datenqualität.'
    - question: 'Warum enthält der Datensatz 156 Ergebnisse, obwohl der Golem-Artikel 180 Tests nennt?'
      answer: 'Die verfügbare Matrix dokumentiert 13 Plattformen mit jeweils zwölf Ergebnissen. Für die weiteren 24 im Artikel genannten Tests liegen im Release keine Einzelergebnisse vor. Diese Lücke wird dokumentiert; fehlende Datensätze werden nicht ergänzt.'
    - question: 'Zeigen die Daten, wie zuverlässig Plattformen KI-Bilder heute erkennen?'
      answer: 'Nein. Die Beobachtungen stammen vom 15. September 2026 und beschreiben die dokumentierten Uploads. Die Stichprobe erlaubt keine allgemeine Erkennungsquote und keine Aussage über das heutige Verhalten der Plattformen.'
socialmedia:
    - 'Die Daten hinter meiner Golem-Recherche über KI-Labels sind jetzt auf Zenodo veröffentlicht: 156 dokumentierte Matrixergebnisse als CSV und JSON, mit Methodik und offengelegten Datenlücken.'
    - '180 Tests nennt mein Golem-Artikel, 156 Einzelergebnisse enthält die verfügbare Matrix. Der Datenrelease macht diese Grenze sichtbar und trennt ursprüngliche Einträge von einer dokumentierten Vorschau-Korrektur.'
    - 'Kein sichtbares KI-Label ist kein Echtheitsbeleg. Die dokumentierten Upload-Ergebnisse meiner Recherche vom 15. September 2026 stehen jetzt als offener Datensatz auf Zenodo bereit.'
news: false
pinned: false
ads: true
---

Die Daten zu meiner [Golem-Recherche über die Verlässlichkeit von KI-Labels](https://www.golem.de/news/ki-kennzeichnung-im-praxistest-warum-wir-uns-auf-ki-labels-nicht-verlassen-koennen-2612-216118.html) sind jetzt offen auf [Zenodo veröffentlicht](https://zenodo.org/records/25017267). Der Release enthält **156 einzeln dokumentierte Ergebnisse auf 13 Plattformen**, die Matrixwerte in Tabellenform und eine Beschreibung der Methodik. Die Beobachtungen stammen vom **15. September 2026**.

Dieser Begleitartikel erklärt, was in den Dateien steckt, wie sich die Zahlen zum Golem-Artikel verhalten und welche Aussagen die Daten erlauben.

## Datensatz herunterladen

Auf [Zenodo steht Version 1.0.1 als ZIP-Archiv bereit](https://zenodo.org/records/25017267). Der Release ist über die DOI [10.5281/zenodo.25017267](https://doi.org/10.5281/zenodo.25017267) dauerhaft zitierbar. Die Datentabellen, die eigene Dokumentation und der begleitende Code sind im Umfang der im Release enthaltenen Lizenz unter **CC BY 4.0** veröffentlicht.

Für eine eigene Auswertung sind vor allem diese Dateien relevant:

| Datei                                                | Inhalt                                                                                                                  |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `data/observations.csv` und `data/observations.json` | Die 156 Einzelergebnisse mit Plattform, Generator, Uploadweg, Metadatenvariante und Verweisen auf Forschungsanmerkungen |
| `data/matrix.csv`                                    | Die ursprünglichen Matrixwerte in breiter Tabellenform                                                                  |
| `data/summary.json`                                  | Neu berechnete Summen und die dokumentierte Lücke zum berichteten Testumfang                                            |
| `docs/METHODOLOGY.md`                                | Testaufbau und Entscheidungen bei der Normalisierung der Daten                                                          |
| `docs/DATA_QUALITY.md`                               | Zählweisen, fehlende Einzelergebnisse und Grenzen der Daten                                                             |

Ergänzend enthält das Archiv Feldbeschreibungen, Angaben zu den Testbedingungen, Forschungsanmerkungen und Bestätigungen zum Erhebungsdatum und zu den Gemini-Uploadwegen. Die eigene Dokumentation ist auf Englisch. Version 1.0.1 enthält die Studiendaten und diese Dokumentation; redaktionelle Arbeitsunterlagen, interne Dokumentverweise, Artikeltexte und Verlagsbilder sind nicht Bestandteil des Releases. Die 156 dokumentierten Ergebnisse bleiben unverändert.

## Was wurde getestet?

Ausgangspunkt waren Fotos meiner Katzen, denen ich mit ChatGPT, Google Gemini und Adobe Firefly Hüte aufsetzen ließ. Die Testbedingungen unterscheiden zwischen Varianten mit beibehaltenen und entfernten Metadaten sowie verschiedenen Uploadwegen.

Die Matrix umfasst LinkedIn, Facebook, X, Pinterest, Instagram, TikTok, Threads, Reddit, WhatsApp, Telegram, Discord, YouTube und Tumblr. Pro Plattform sind zwölf Ergebnisse erfasst: drei Generatoren, jeweils zwei Uploadwege und zwei Metadatenbedingungen. Bei WhatsApp bezeichnet der sonst als Web geführte Uploadweg laut Quellennotiz die Desktop-App.

Untersucht wurde die sichtbare Kennzeichnung der Uploads. Die Daten enthalten keine Messung interner Erkennungsmodelle.

Dabei müssen drei Zeitpunkte auseinandergehalten werden: **Die Erhebung fand am 15. September 2026 statt**, der Golem-Artikel erschien am 8. Dezember, der Datensatz wurde am 9. Dezember veröffentlicht. Die Veröffentlichung macht aus den September-Beobachtungen keinen aktuellen Plattformtest.

## Warum 156 Ergebnisse und 180 Tests?

Im Golem-Artikel nenne ich **180 Tests**. Die verfügbare Matrix enthält **13 Plattformen × zwölf Ergebnisspalten = 156 Einzelergebnisse**. Für die übrigen 24 Tests liegen im Release keine einzeln zuordenbaren Resultate vor.

Die Quellen erwähnen zusätzliche Story-Tests, liefern dafür aber keine vollständige Aufschlüsselung. Deshalb werden die fehlenden Ergebnisse weder rekonstruiert noch nachträglich einer Plattform oder einem Ausgang zugeordnet.

Wer mit den veröffentlichten Einzeldaten rechnet, muss daher **156 als Bezugsgröße** verwenden. Die im Golem-Artikel genannten 24 sichtbaren Hinweise bei 180 Tests sind eine separat überlieferte Gesamtangabe. Sie lassen sich mit diesem Release nicht vollständig auf Ebene einzelner Tests nachvollziehen.

## Warum die Matrix 25 positive Einträge enthält

Eine weitere Unterscheidung betrifft LinkedIn. Bei einem Firefly-Bild mit beibehaltenen Metadaten erschien der Hinweis laut Rechercheaufzeichnungen in der Upload-Vorschau und verschwand nach der Veröffentlichung. Die ursprüngliche Matrix führt diesen Fall als positiven Eintrag.

Der Release bewahrt diesen Wert und ergänzt ein zweites Feld:

- **`matrix_label_present`** enthält den ursprünglichen Matrixwert.
- **`publication_label_present`** übernimmt diesen Wert, setzt den dokumentierten Vorschau-Fall aber auf null.

Damit ergeben sich für dieselben 156 Einträge folgende Summen:

| Metadatenbedingung laut Quelle | Einzelergebnisse | Positive Matrixwerte | Positive Werte nach Vorschau-Korrektur |
| ------------------------------ | ---------------: | -------------------: | -------------------------------------: |
| Beibehalten                    |               78 |                   25 |                                     24 |
| Entfernt                       |               78 |                    0 |                                      0 |
| Insgesamt                      |              156 |                   25 |                                     24 |

Die zweite Zählweise ist eine dokumentierte Interpretation der vorhandenen Aufzeichnungen. Sie ist keine erneute Überprüfung sämtlicher veröffentlichter Posts.

## Was sich daraus ableiten lässt

In allen 78 Matrixeinträgen der als metadatenfrei beschriebenen Varianten fehlt ein KI-Hinweis. Das stützt die zentrale praktische Aussage der Recherche: **Ein fehlendes sichtbares KI-Label ist kein Beleg dafür, dass ein Bild ohne KI entstanden ist.**

Wie stark sich dieses Ergebnis verallgemeinern lässt, begrenzt allerdings das verfügbare Material. Die dokumentierten Dateiangaben zeigen unterschiedliche Bildabmessungen zwischen den Varianten mit und ohne Metadaten. Pixelidentische Bildpaare und die Entfernung der Metadaten als einzige Veränderung lassen sich damit nicht belegen.

Aus den Beobachtungen folgt deshalb auch nicht, dass die Plattformen ausschließlich Metadaten auslesen oder keine anderen Erkennungssysteme einsetzen. Dokumentiert ist das sichtbare Ergebnis der erfassten Uploads; der interne Weg zu diesem Ergebnis bleibt offen.

Die Stichprobe enthält außerdem keine dokumentierte Kontrollgruppe unbearbeiteter, authentischer Bilder. Falsch positive Kennzeichnungen und eine allgemeine Erkennungsgenauigkeit lassen sich daraus nicht berechnen. Originaldateien der Testbilder, individuelle Uploadprotokolle, genaue App-Builds und eine Zuordnung der Kontoeinstellungen zu jedem Test sind im Release ebenfalls nicht enthalten.

## Daten weiterverwenden und zitieren

Die Dateien ermöglichen es, die dokumentierten Matrixwerte selbst auszuwerten und die Summen aus den Einzelergebnissen nachzurechnen. Für Vergleiche mit späteren Tests sollten Erhebungsdatum, Uploadweg und die verwendete Zählweise ausdrücklich genannt werden.

Eine Quellenangabe für den veröffentlichten Datensatz lautet:

Jessner, Oliver (2026). _AI Image Labeling on Social Platforms: Recorded Upload Tests With and Without Metadata (15 September 2026)._ Version 1.0.1. Zenodo. [Datensatz, DOI: 10.5281/zenodo.25017267](https://doi.org/10.5281/zenodo.25017267).

Die journalistische Einordnung steht im [Golem-Artikel](https://www.golem.de/news/ki-kennzeichnung-im-praxistest-warum-wir-uns-auf-ki-labels-nicht-verlassen-koennen-2612-216118.html); die Einzelergebnisse und ihre Dokumentation stehen im [Datenrelease auf Zenodo](https://zenodo.org/records/25017267).
