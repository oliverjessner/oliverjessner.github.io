---
layout: side_projects/hub
title: 'Product Lab'
body_classes: side-projects-hub
lang: de
permalink: '/product-lab/'
hide_footer: true
description: 'Sieben Open-Source-Apps aus meinem Alltag als Journalist und Entwickler.'
meta_description: 'Entdecke sieben Open-Source-Apps von Oliver Jessner für Datenanalyse, Bildbearbeitung, Recherche und Kundenverwaltung mit Screenshots und Quellcode.'
meta_title: 'Product Lab – sieben Open-Source-Apps von Oliver Jessner'
image: '/assets/images/og/open-source-portfolio.webp'
image_alt: 'Drei Tasten bilden das Codesymbol </>. Oliver Jessners Open-Source-Portfolio mit Werkzeugen für Datenanalyse und Recherche.'
hero:
    eyebrow: 'Product Lab'
    lead: 'Sieben Open-Source-Apps aus meinem Alltag als Journalist und Entwickler.'
    primary_cta_label: 'Apps entdecken'
    secondary_cta_label: 'GitHub'
filters:
    - label: 'Alle'
      value: 'all'
    - label: 'Desktop'
      value: 'desktop-app'
    - label: 'Web'
      value: 'saas'
    - label: 'CLI'
      value: 'cli'
    - label: 'Chrome'
      value: 'browser-extension'
project_urls:
    - '/sqlite-hub/'
    - '/bulkpixel/'
    - '/pitchary/'
    - '/no-bullshit-rss/'
    - '/pinefetch/'
    - '/cloutdock/'
project_overrides:
    sqlite-hub:
        project_types: ['saas', 'cli']
        logo: '/assets/images/side_projects/slqlite_hub/logo_small.webp'
        image: '/assets/images/side_projects/slqlite_hub/mockups/charts_1_1200.webp'
        image_width: 1200
        image_height: 800
        image_alt: 'SQLite Hub zeigt die Ergebnisse einer SQL-Abfrage als Linien- und Balkendiagramm neben dem Abfrageverlauf.'
        description: 'SQLite-Datenbanken durchsuchen und Abfragen visualisieren.'
        detail: 'Öffne eine lokale SQLite-Datei, filtere Tabellen und speichere SQL-Abfragen. Aus den Ergebnissen kannst du direkt Diagramme erstellen oder die Daten exportieren.'
        operating_system: 'macOS · Windows · Linux'
    bulkpixel:
        project_types: ['desktop-app', 'cli']
        logo: '/assets/images/side_projects/bulkpixel/logo_big.webp'
        image: '/assets/images/side_projects/bulkpixel/mockups/dark/bulkpixel_1200.webp'
        image_width: 1200
        image_height: 675
        image_alt: 'BulkPixel zeigt fünf ausgewählte Bilder und die Einstellungen für JPEG-Export, Größe, Qualität und Dateinamen.'
        description: 'Bilder im Stapel konvertieren, skalieren und umbenennen.'
        detail: 'Lege Format, Größe und Dateinamen einmal fest und wende sie auf einen ganzen Ordner an. Wiederkehrende Exporte lassen sich als Vorlage speichern und automatisch starten.'
        operating_system: 'macOS · CLI'
    pitchary:
        project_types: ['desktop-app']
        logo: '/assets/images/side_projects/pitchary/logo_small.webp'
        image: '/assets/images/side_projects/pitchary/mockups/dashboard_1200.webp'
        image_width: 1200
        image_height: 1052
        image_alt: 'Das Pitchary-Dashboard zeigt Einnahmen, Ausgaben, offene Rechnungen und Angebote anhand von Beispieldaten.'
        description: 'Kunden verwalten, Angebote und Rechnungen schreiben.'
        detail: 'Behalte den Überblick über deine Aufträge, vom ersten Kontakt bis zur bezahlten Rechnung. Das lokale CRM zeigt dir auch, welche Angebote noch offen sind.'
        operating_system: 'macOS · Apple Silicon'
    no-bullshit-rss:
        project_types: ['desktop-app', 'cli']
        logo: '/assets/images/side_projects/no-bullshit-rss/logo_small.webp'
        image: '/assets/images/side_projects/no-bullshit-rss/mockups/feed_cards_1200.webp'
        image_width: 1200
        image_height: 675
        image_alt: 'NO-BULLSHIT-RSS zeigt Artikel aus verschiedenen Quellen als chronologisch sortierte Karten.'
        description: 'Feeds lesen und Artikel zu einer Story bündeln.'
        detail: 'Beobachte deine Quellen in einer chronologischen Übersicht. Gruppiere Artikel nach Thema und verfolge, wie sich die Berichterstattung entwickelt.'
        operating_system: 'macOS · Apple Silicon'
    pinefetch:
        project_types: ['desktop-app', 'cli']
        logo: '/assets/images/side_projects/pinefetch/logo_small.webp'
        image: '/assets/images/side_projects/pinefetch/mockups/ocr_1200.webp'
        image_width: 1200
        image_height: 926
        image_alt: 'PineFetch zeigt den per OCR erkannten Text mit Zeitstempel neben einem Videobild zum Nintendo DSi.'
        description: 'Videos transkribieren und Text im Bild finden.'
        detail: 'Speichere Video- und Audiodateien auf deinem Mac. Durchsuche Transkripte oder finde per Texterkennung eine bestimmte Stelle im Videobild.'
        operating_system: 'macOS · CLI'
    cloutdock:
        project_types: ['desktop-app']
        logo: '/assets/images/side_projects/cloutdock/logo.svg'
        image: '/assets/images/side_projects/cloutdock/main.webp'
        image_width: 712
        image_height: 762
        image_alt: 'CloutDock zeigt die Gesamtzahl der Follower und Abonnenten sowie die Werte für Instagram, TikTok, GitHub und YouTube.'
        description: 'Followerzahlen direkt in der Menüleiste verfolgen.'
        detail: 'Beobachte mehrere Social-Media-Profile zusammen in der macOS-Menüleiste. CloutDock aktualisiert die Zahlen automatisch und speichert den Verlauf lokal.'
        operating_system: 'macOS 14 oder neuer'
external_projects:
    - slug: 'linkyard'
      title: 'LinkYard'
      project_types: ['browser-extension']
      href: 'https://chromewebstore.google.com/detail/linkyard/gjiooiibelbfndjihhkppkflbflopnpp'
      cta_label: 'Zum Chrome Web Store'
      github_url: 'https://github.com/oliverjessner/LinkYard'
      logo: '/assets/images/side_projects/linkyard/logo.webp'
      image: '/assets/images/side_projects/linkyard/overview.webp'
      image_width: 1280
      image_height: 800
      image_alt: 'Das Kontextmenü eines Google-Treffers zeigt die LinkYard-Projekte zur Auswahl. Rechts in der Seitenleiste stehen die gespeicherten Links.'
      description: 'Links per Rechtsklick sammeln und in der Chrome-Seitenleiste nach Projekten ordnen.'
      detail: 'Speichere eine Quelle direkt beim Recherchieren. In der Seitenleiste kannst du deine Links nach Titel oder URL durchsuchen und die ganze Sammlung als Text oder JSON exportieren.'
      operating_system: 'Chrome-Erweiterung'
      application_category: 'productivity'
      open_source: true
      feature_list:
          - 'Links per Rechtsklick speichern'
          - 'Im Projekt nach Titel oder URL suchen'
          - 'Linkliste des Projekts kopieren oder exportieren (TXT, JSON)'
github:
    heading: 'Quellcode auf GitHub'
    href: 'https://github.com/oliverjessner'
---
