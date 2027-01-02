# App-Landingpages erstellen

Kopiere eine der vier Dateien in `pages/side_projects/` als Ausgangspunkt. Alle vier Seiten verwenden ein Video mit Poster im Header und bieten die Installation per DMG oder Homebrew an. `pitchary.md` zeigt kopierbare Befehle, `pinefetch.md` eine Galerie mit Lightbox und `nobullshitrss.md` interaktive RSS-Beispiele.

## Neue App anlegen

1. Setze `layout: side_projects/app-landing`, `product_landing: true`, Titel, Permalink, Metadaten und `software_application`. Aktualisiere besonders Version, Repository und Download-URL.
2. Setze `hero.product` auf den Ordnernamen unter `assets/images/side_projects/`. Dort liegen `logo_small.webp` für die Navigation, `logo_big.webp` für die schwebenden Logos und die Screenshots unter `mockups/`. Das Favicon hat einen eigenen Pfad im Feld `favicon`.
3. Setze `hero.heading` und optional `hero.subheading`. Die H1 beschreibt die Funktion der App. Die Build-Prüfung schließt die Wörter „Free“ und „Local“ aus. Die Zeile darüber entsteht automatisch aus dem App-Namen und „· Open Local Integrated“.
4. Bei einem Video unter `hero.video_src` verwendet das Layout `hero.video_poster` auch für Open Graph und Twitter Cards. Beschreibe das Cover in `hero.video_poster_alt`. Für ein Bild verwende `image` und `image_alt` auf Seitenebene, optional `hero.image_small` und `hero.image_full`.
5. Übernimm für `accent_color` den Hexwert von `--oj-accent` aus dem dunklen Theme der App, etwa `accent_color: '#4d8dff'` für Pitchary. Das Layout verwendet die Farbe für alle Akzente, darunter Buttons, Links, Überschriftenzusätze und das Terminal. Hoverfarben, Verläufe und Schatten leitet das CSS daraus ab.
6. Passe `hero.nav`, `hero.facts`, `hero.final_heading` und `hero.final_subheading` an. In `hero.nav` stehen die Sprungmarken der App ohne Verweis auf Product Lab. Die feste Navigation ergänzt CLI, FAQ und Download automatisch. Der große Download-Button lädt die DMG über `software_application.download_url`. Die Navigation, der Link „Installation guide“ und der Abschluss führen zu `#install`.

## Vier Produktvorteile

Jeder Eintrag in `hero.facts` kombiniert eine Funktion mit einem konkreten Anwendungsfall, etwa `[OCR, Read scanned invoices]`. Wähle vier unterschiedliche Funktionen, die den Header ergänzen. Plattform, Systemanforderungen, Preis, Lizenz und allgemeine Aussagen zur lokalen Verarbeitung gehören außerhalb dieser Leiste. Nenne MCP und CLI nur, wenn die ausgelieferte App die jeweilige Schnittstelle anbietet.

## Version und Installation

Die Zeile unter den Buttons entsteht aus `software_application.software_version` und `software_application.macos_minimum`. Trage die Version ohne „v“ und die macOS-Mindestversion ohne Pluszeichen ein. Den vollständigen Befehl für den Kopierbutton liefert `software_application.homebrew_command`.

Der Release-Updater in [side-projects.js](../scripts/update_data/side-projects.js) liest die GitHub-Releases und schreibt Version, Release-URL und Download-URL vor dem Build ins Frontmatter. Neue Projekte benötigen dort den Repository-Namen, den Namen der Markdown-Datei ohne Endung und das DMG-Dateimuster. Mindestversion und Homebrew-Befehl stehen separat in der Markdown-Datei.

## Abschnitte zusammenstellen

Die Reihenfolge unter `sections` bestimmt die Ausgabe. Jede `id` muss eindeutig sein. Jede App hat einen Abschnitt mit `type: cli` und `id: cli`. Verwende dort Befehle, die für die beschriebene Installation verfügbar sind. Bei einer Entwickler-CLI gehören die Voraussetzungen und der Verweis auf den Quellcode direkt in diesen Abschnitt.

```yaml
sections:
  - type: cards
    id: features
    heading: Work with your images
    items:
      - title: Convert
        text: Export a batch in one format.
      - title: Resize
        text: Choose a width for the whole batch.
  - type: feature
    id: presets
    heading: Reuse your settings
    image: presets
    alt: Saved conversion presets
    reverse: true
  - type: cli
    id: cli
    eyebrow: CLI and automation
    heading: Inspect your saved presets
    text: List the presets you created in BulkPixel.
    terminal_title: BulkPixel — presets
    commands:
      - bulkpixel presets list
    outputs:
      - [presets list, Show available presets]
    note: The CLI reads presets from the desktop app.
    subheading: Use a preset
    points:
      - Pass a preset name to the convert command.
    docs_url: https://github.com/oliverjessner/BulkPixel/blob/main/docs/CLI.md
    docs_label: CLI setup and all commands
faq_topics: Installation and presets.
faq:
  - question: How do I install the app?
    answer: Open the DMG and drag the app to Applications.
```

| Baustein | Inhalt |
| --- | --- |
| `cards`, `columns`, `panels` | `items` mit Titel, Text, Listen oder Links |
| `overview`, `text` | Einleitung oder Aufzählung |
| `cli` | Terminal mit Befehlen, Erläuterungen, Einrichtung und Dokumentationslink |
| `feature`, `gallery` | Einzelner Screenshot oder mehrere Bilder unter `items` |
| `story` | Anwendungsbeispiel links, Screenshot rechts. `image` enthält den vollständigen lokalen Bildpfad, `command` optional ein CLI-Beispiel. Die Sprachfassung (`en` als Standard) enthält `heading`, `text` und `alt` sowie optional `points`, `command_intro` und `closing`. |
| `formats`, `comparison` | `columns` für die Kopfzeile und `rows` mit gleich vielen Zellen |

Verwende für App-Screenshots immer die Dark-Mode-Aufnahme, auch für mobile Bildgrößen, vergrößerte Ansichten und Vorschaubilder im Product Lab. Nur der interaktive Vergleich in `#preferences` zeigt auch den Light Mode.

Für `image: presets` liest das Layout `mockups/presets_361.webp` und `mockups/presets_1200.webp`. Mit `large: true` oder `open_full: true` benötigt es zusätzlich die Variante `_1920.webp`. `lightbox: true` auf Seitenebene öffnet Bilder in einem Dialog. Für zusätzliche Codebeispiele mit OJ-Kopierbutton wie bei Pitchary setzt die Seite `use_oj_components: true`.

Bei einer einzelnen Aufnahme wie `full_file: dark/compare.webp` lässt du `image` weg. Der Build erzeugt dann die kleineren Varianten automatisch. `open_full` öffnet die Originaldatei.

BulkPixels `#compare` zeigt zusätzlich einen Ausschnitt aus dem [SSIM-Blood-Benchmark](https://github.com/oliverjessner/ssim-blood/blob/main/results/scores.csv). Die Dateien `ui.png` und `ui.15.jpeg` unter `bulkpixel/compare/` bleiben unverändert, damit die angegebenen Dateigrößen und der SSIM-Wert zum vollständigen Bild passen. Das CSS zeigt daraus jeweils dieselben 200 × 100 Pixel. Wenn du das Bildpaar austauschst, passe auch den Ausschnitt und die Messwerte unter `compare_demo` an.

## Gemeinsamer Seitenabschluss

Nach den individuellen Abschnitten erzeugt das Layout automatisch die folgenden Inhalte.

- `#preferences` zeigt die verfügbaren Sprachen Deutsch und Englisch sowie Light Mode und Dark Mode. Für die strukturierten Daten steht im Frontmatter unter `software_application` der Eintrag `in_language: ['en', 'de']`. Für den Bildvergleich beschreibst du die Ansicht mit `appearance_preview` auf Seitenebene. Lege zwei gleich große Aufnahmen derselben Ansicht als `appearance/dark.png` und `appearance/light.png` im Bildordner der App ab. Der Regler startet mittig und ist unabhängig vom Ladezustand der Bilder bedienbar. Ohne JavaScript bleibt die dunkle Aufnahme sichtbar.
- `#install` enthält genau zwei Karten für Homebrew und den DMG-Download. Der Dateiname der App kommt aus `title`. Mit `install.homebrew_text` lassen sich abweichende Voraussetzungen erklären. `install.legacy_id` und `install.title_id` erhalten ältere Sprungmarken.
- `#open-source` verlinkt Repository, MIT-Lizenz, README, Release und GitHub Issues. Prüfe bei weiteren Apps die Lizenz.
- `#faq` erzeugt die aufklappbaren Fragen und das zugehörige JSON-LD aus `faq` auf Seitenebene. `faq_topics` steht unter dem Titel. Optional ergänzen `button_href` und `button_label` einen Link in einer Antwort.
- `launch_badges` enthält optionale Einträge mit `href`, `image` und `alt` oder einem Text in `label`. Das gemeinsame CSS gibt allen Badges 44 Pixel Höhe vor.

Das Layout liegt in `_layouts/side_projects/app-landing.html`. Neue Abschnittstypen werden in `_includes/side_projects/app/section.html` eingebunden. Die gemeinsamen Styles stehen in `assets/css/app-landing.css`.
