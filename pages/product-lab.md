---
layout: side_projects/hub
title: 'Open Source Portfolio'
body_classes: side-projects-hub
lang: de
permalink: '/product-lab/'
description: 'Open Source Portfolio von Oliver Jessner: offene Werkzeuge und ausgewählte eigenständige Produkte – ergänzend zu unseren proprietären Lösungen bei dynamiq.'
meta_description: 'Werkzeuge für Datenanalyse, Transkription, Medienbeobachtung und weitere Aufgaben. Projekte mit Beispielen, Quellcode und Downloads.'
meta_title: 'Open Source Portfolio von Oliver Jessner'
image: '/assets/images/og/open-source-portfolio.webp'
image_alt: 'Drei Tasten bilden das Codesymbol </>. Oliver Jessners Open-Source-Portfolio mit Werkzeugen für Datenanalyse und Recherche.'
hero:
    eyebrow: 'Open Source Portfolio'
    heading: 'Open-Source-Werkzeuge für Datenanalyse und Recherche.'
    lead: 'Neben unseren proprietären Lösungen bei dynamiq. für Unternehmen wächst hier mein Softwareportfolio. Open Source steht im Mittelpunkt; ausgewählte eigenständige Produkte ergänzen die Übersicht.'
    primary_cta_label: 'Projekte ansehen'
    secondary_cta_label: 'Proprietäre Lösungen bei dynamiq.'
    secondary_cta_href: 'https://dynamiq.agency/'
projects_intro:
    eyebrow: 'Projektübersicht'
    heading: 'Ausgewählte Projekte.'
    text: 'Offener Quellcode steht im Mittelpunkt. Ergänzt wird das Portfolio durch ausgewählte eigenständige Produkte mit klaren Anwendungsfällen.'
filters:
    - label: 'Alle'
      value: 'all'
    - label: 'Native Desktop-App'
      value: 'desktop-app'
    - label: 'SaaS (Webapp)'
      value: 'saas'
    - label: 'CLI'
      value: 'cli'
    - label: 'Browser-Erweiterung'
      value: 'browser-extension'
project_urls:
    - '/sqlite-hub/'
    - '/openemperor/'
    - '/bulkpixel/'
    - '/no-bullshit-rss/'
    - '/pinefetch/'
    - '/cloutdock/'
    - '/pitchary/'
external_projects:
    - slug: 'linkyard'
      title: 'LinkYard'
      project_types: ['browser-extension']
      href: 'https://chromewebstore.google.com/detail/linkyard/gjiooiibelbfndjihhkppkflbflopnpp'
      cta_label: 'Zum Chrome Web Store'
      github_url: 'https://github.com/oliverjessner/LinkYard'
      logo: '/assets/images/side_projects/linkyard/logo.webp'
      image: '/assets/images/side_projects/linkyard/overview.webp'
      image_alt: 'Das Kontextmenü eines Google-Treffers zeigt die LinkYard-Projekte zur Auswahl. Rechts in der Seitenleiste stehen die gespeicherten Links.'
      description: 'Sammle Links zu Studien für einen Artikel über Mieten. In der Chrome-Seitenleiste findest du sie nach Projekt geordnet. LinkYard speichert deine Links lokal, ohne Konto.'
      operating_system: 'Chrome · Browser-Erweiterung'
      application_category: 'productivity'
      open_source: true
      feature_list:
          - 'Links per Rechtsklick speichern'
          - 'Im Projekt nach Titel oder URL suchen'
          - 'Linkliste des Projekts kopieren oder exportieren (TXT, JSON)'
project_overrides:
    cloutdock:
        project_types: ['desktop-app']
        logo: '/assets/images/side_projects/cloutdock/logo.svg'
        image: '/assets/images/side_projects/cloutdock/main.webp'
        image_alt: 'CloutDock-Übersicht mit Follower- und Abonnentenzahlen mehrerer Social-Media-Profile'
        description: 'Mit CloutDock behältst du die Follower- und Abonnentenzahlen deiner Social-Media-Kanäle direkt in der macOS-Menüleiste im Blick. Alle Daten bleiben lokal auf deinem Mac.'
        operating_system: 'macOS 14+'
        highlights:
            - 'Follower- und Abonnentenzahlen mehrerer Profile gemeinsam ansehen'
            - 'Gesamtzahl in der Menüleiste behalten und automatisch aktualisieren'
            - 'Konten und bisherige Messwerte lokal speichern'
    sqlite-hub:
        project_types: ['saas', 'cli']
        description: 'Mit SQLite Hub analysierst du SQLite-Datenbanken direkt auf deinem Rechner. Prüfe Tabellen, speichere SQL-Abfragen, visualisiere Zusammenhänge und exportiere deine Ergebnisse.'
        highlights:
            - 'Tabellen durchsuchen, filtern, bearbeiten und mit Testdaten befüllen'
            - 'SQL-Abfragen ausführen, visualisieren und vollständig exportieren'
            - 'Backups, Typgenerierung und kontrollierte MCP-Werkzeuge nutzen'
    openemperor:
        project_types: ['desktop-app']
        logo: '/assets/images/side_projects/openemperor/icon.png'
        image: '/assets/images/side_projects/openemperor/screenshots/walker.webp'
        image_alt: 'OpenEmperor-Sandbox mit Straßen, Gebäuden und Walkern im aktuellen Entwicklungsstand'
        description: 'OpenEmperor ist eine unabhängige Clean-Room-Neuimplementierung von Emperor: Rise of the Middle Kingdom in C++20 und SDL3. Die wachsende Stadtbau-Sandbox unterstützt Widescreen sowie macOS und Linux.'
        operating_system: 'macOS · Linux'
        open_source: true
        highlights:
            - 'Stadt-Sandbox mit Produktion, Haushalten und Walkern spielen'
            - 'Straßen bauen und Lieferketten mit Live-Rerouting beobachten'
            - 'Eigene installierte oder entpackte Originalspieldaten verwenden'
    bulkpixel:
        project_types: ['desktop-app', 'cli']
        logo: '/assets/images/side_projects/bulkpixel/logo_small.webp'
        image: '/assets/images/side_projects/bulkpixel/mockups/dark/bulkpixel_1200.webp'
        description: 'BulkPixel ist eine Desktop-App mit offenem Quellcode zum Konvertieren und Skalieren vieler Bilder in einem Durchgang.'
        operating_system: 'macOS'
        highlights:
            - 'Viele Bilder gemeinsam konvertieren, skalieren und umbenennen'
            - 'Export-Einstellungen als wiederverwendbare Presets speichern'
            - 'Ordner automatisch überwachen oder Abläufe per CLI starten'
    pitchary:
        project_types: ['desktop-app']
        logo: '/assets/images/side_projects/pitchary/logo_small.webp'
        image: '/assets/images/side_projects/pitchary/mockups/dashboard_1200.webp'
        description: 'Pitchary ist ein lokales CRM für Freelancer auf dem Mac. Verwalte Kunden, erstelle Angebote und Rechnungen und behalte Einnahmen und Ausgaben im Blick.'
        operating_system: 'macOS 26.4+ · Apple Silicon'
        highlights:
            - 'Kunden, Ansprechpartner und Dienstleistungen verwalten'
            - 'Angebote, Kontakte und Preisverhandlungen verfolgen'
            - 'PDF-Rechnungen auslesen und Einnahmen sowie Ausgaben auswerten'
    no-bullshit-rss:
        project_types: ['desktop-app', 'cli']
        logo: '/assets/images/side_projects/no-bullshit-rss/logo_small.webp'
        image: '/assets/images/side_projects/no-bullshit-rss/mockups/feed_cards_1200.webp'
        description: 'Mit NO-BULLSHIT-RSS beobachtest du Nachrichtenquellen, filterst relevante Artikel und bündelst Berichte zu einem Thema. Lokal auf deinem Mac, ohne Werbung und ohne Abo.'
        operating_system: 'macOS (Apple Silicon)'
        highlights:
            - 'Eigene Themen definieren und Artikel automatisch zuordnen'
            - 'Berichterstattung in täglichen, wöchentlichen oder monatlichen Digests bündeln'
            - 'Feeds lokal und ohne Konto, Werbung oder Abo verwalten'
    pinefetch:
        project_types: ['desktop-app', 'cli']
        logo: '/assets/images/side_projects/pinefetch/logo_small.webp'
        image: '/assets/images/side_projects/pinefetch/mockups/download_1200.webp'
        description: 'PineFetch lädt Videos und Audio auf deinen Mac, erstellt durchsuchbare Transkripte und erkennt mit OCR Text in Videoframes. Magic Import, Warteschlange und History halten deine Sammlung übersichtlich.'
        operating_system: 'macOS'
        highlights:
            - 'Erlaubte Downloads per Magic Import oder TXT-Liste einreihen'
            - 'Links einzeln oder gesammelt aus Chrome an PineFetch senden'
            - 'Transkripte durchsuchen und Text in Videoframes mit OCR erkennen'
github:
    eyebrow: 'GitHub'
    heading: 'Alle meine Projekte auf GitHub.'
    text: 'Die vollständige Übersicht meiner Projekte findest du auf meinem GitHub-Profil. Entdecke die Repositories, lies die Dokumentation und verfolge die Weiterentwicklung.'
    cta_label: 'Projekte auf GitHub ansehen'
    href: 'https://github.com/oliverjessner'
cta:
    eyebrow: 'Nächster Schritt'
    heading: 'Ein Projekt öffnen und tiefer einsteigen.'
    text: 'Wenn eines dieser Projekte zu deinem Workflow passt, findest du auf der jeweiligen Projektseite Details, Screenshots und den Weg zum Produkt oder Quellcode.'
    primary_label: 'Proprietäre Lösungen bei dynamiq.'
    primary_href: 'https://dynamiq.agency/'
    secondary_label: 'Über Oliver'
    secondary_href: '/about/'
---
