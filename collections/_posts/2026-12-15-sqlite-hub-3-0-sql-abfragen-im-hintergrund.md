---
layout: post
title: 'SQLite Hub 3.0 führt SQL-Abfragen im Hintergrund aus'
date: 2026-12-15 14:43:00 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - software-development
  - sqlite
  - sqlite-hub
description: 'Mit SQLite Hub 3.0 kannst du während langer Abfragen weiterarbeiten. Im Video zeige ich auch, wie du den Fehler in einer Reihe von SQL-Befehlen findest.'
thumbnail: /assets/images/gen/blog/sqlite-hub-3-0-sql-abfragen-im-hintergrund/header_thumbnail.webp
image: /assets/images/gen/blog/sqlite-hub-3-0-sql-abfragen-im-hintergrund/header.webp
image_alt: 'SQLite Hub 3.0 zeigt eine laufende SQL-Abfrage und den Wechsel zur gespeicherten Abfrage „Top Tracks“.'
image_width: 1280
image_height: 720
faq:
  - question: 'Laufen auch Exporte in SQLite Hub 3.0 im Hintergrund?'
    answer: 'Ja. SQLite Hub verarbeitet SQL-Abfragen, Abfragen für Diagramme und Exporte im Hintergrund in der Reihenfolge, in der du sie startest.'
  - question: 'Was passiert, wenn ich in der CLI eine Transaktion offen lasse?'
    answer: 'SQLite Hub nimmt die offenen Änderungen zurück und meldet SQL_TRANSACTION_OPEN. Bereits abgeschlossene Transaktionen bleiben erhalten.'
socialmedia:
  - 'SQLite Hub 3.0 ist da. Während eine lange SQL-Abfrage läuft, kannst du jetzt den Editor verlassen und in deinen Tabellen weiterarbeiten. Die Neuerungen im 48-Sekunden-Video.'
  - 'Zwei INSERTs, ein doppelter Songtitel. Was bleibt am Ende in der Datenbank? Im Video zu SQLite Hub 3.0 zeige ich, wie du die fehlerhafte Anweisung findest.'
  - 'SQL-Abfragen, Diagramme und Exporte laufen in SQLite Hub 3.0 im Hintergrund. Im Video zeige ich, was sich außerdem bei Fehlermeldungen und Transaktionen getan hat.'
news: false
pinned: false
ads: true
---

Du wertest gerade aus, welche Songs am häufigsten gespielt wurden. Während die Abfrage läuft, willst du kurz nachsehen, ob in der Tabelle `tracks` auch die Spieldauer steht.

Mit Version 3.0 meines SQLite-Managers [SQLite Hub](/sqlite-hub/) kannst du dafür einfach vom SQL-Editor in die Tabellenansicht wechseln. Die Auswertung läuft im Hintergrund weiter.

<figure class="oj-hero-media">
  <video controls playsinline preload="none" width="1920" height="1080" poster="/assets/videos/side_projects/sqlite_hub/SQLite-Hub-v3.webp" aria-label="Die Neuerungen in SQLite Hub 3.0 in 48 Sekunden">
    <source src="/assets/videos/side_projects/sqlite_hub/SQLite-Hub-v3.mp4" type="video/mp4">
    <a href="/assets/videos/side_projects/sqlite_hub/SQLite-Hub-v3.mp4">Video zu SQLite Hub 3.0 öffnen</a>
  </video>
  <figcaption>SQLite Hub 3.0 in 48 Sekunden. Das Video enthält englische Texteinblendungen und Musik.</figcaption>
</figure>

## Was passiert, wenn der zweite INSERT scheitert?

Im Video versuche ich, den Song „Neon Drift“ zweimal einzutragen. In meiner Beispieltabelle muss jeder Titel eindeutig sein. SQLite Hub markiert den zweiten `INSERT` und zeigt, dass der Titel in der Spalte `tracks.title` schon vorkommt.

Da ich beide Befehle zusammen ausführe, fasst SQLite Hub sie hier zu einer Transaktion zusammen. Scheitert der zweite `INSERT`, nimmt SQLite Hub auch den ersten zurück. „Neon Drift“ steht danach also kein einziges Mal in der Tabelle.

Du kannst [SQLite Hub installieren](/sqlite-hub/#install) oder die [Änderungen in Version 3.0.0 auf GitHub nachlesen](https://github.com/oliverjessner/sqlite-hub/releases/tag/v3.0.0).
