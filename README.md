[![Netlify Status](https://api.netlify.com/api/v1/badges/bb9bfc1c-06c4-499e-be2a-4f1b319cfc72/deploy-status)](https://app.netlify.com/projects/oliverjessner/deploys)

# oliverjessner.at

Die Website wird mit Eleventy 3 und einer vollständig Node-basierten Build-Pipeline erzeugt. Liquid-Templates, bestehendes HTML/CSS/JavaScript und die öffentlichen URLs der früheren Website bleiben kompatibel; Ruby ist nicht erforderlich.

## Requirements

- Node.js 22.12.0 oder neuer; `.nvmrc` und Netlify verwenden Node.js 24
- npm

Das Daten-Update `npm run update` verwendet für die Projekt-Releases die Fetchary-Library und benötigt Node.js 26 oder neuer. Die Website-Builds verwenden weiterhin die oben genannte Node-Version.

## Installation

```bash
npm install --include=dev
```

Storybook, HTML/Vite-Framework, Accessibility-Addon und Vite sind lokale `devDependencies` und werden auch für den Website-Build benötigt.

## Development

```bash
npm run dev
```

Eleventy startet den lokalen Entwicklungsserver und beobachtet Inhalte, Templates und Assets. Nach jedem Watch-Build werden das aus Liquid-Teildateien zusammengesetzte CSS und der Pagefind-Suchindex aktualisiert.

## Production Build

```bash
npm run build
```

Der Build leert `_site/` und führt diese Schritte aus:

1. Der vollständige installierte `oli-designsystem`-Paketinhalt wird nach `assets/vendor/oli-designsystem/` abgeglichen. Die passende Storybook-Quelle wird automatisch über die installierte Paketversion ermittelt und gebaut; Eleventy rendert anschließend Seiten, Posts, Kategorien, Pagination, Feed und Sitemaps.
2. `scripts/build/build-css.js` assembliert die zwei Liquid-CSS-Entrypoints `main.css` und `side-projects-legacy.css`; lokale Font-Definitionen werden unverändert ausgeliefert.
3. Sharp erzeugt responsive Bildvarianten; das HTML erhält Lade- und LCP-Attribute.
4. PurgeCSS entfernt nicht verwendete Produktionsregeln.
5. Pagefind erzeugt den Suchindex.
6. Die QA prüft Root-Dateien, interne Links, lokale Assets, JSON-LD, RSS und Sitemaps.

Zusätzliche Kommandos:

```bash
npm run build:vendor
npm run build:storybook
npm run purge
npm run qa
npm test
```

Für den Vergleich mit einem archivierten Referenzbuild:

```bash
npm run qa:parity -- /pfad/zum/referenz-build _site
npm run qa:migration -- /pfad/zum/referenz-build _site
```

Verglichen werden alle HTML-Pfade, Seitentitel, Meta-Descriptions, Canonicals und die URLs der normalen Sitemap.

## Daten aktualisieren

```bash
npm run update
```

Der Befehl aktualisiert nacheinander Golem, IGN, YouTube-Videos, Shorts und Projekt-Releases und erzeugt anschließend Linkhub neu. Bei einem Fehler wird der Ablauf abgebrochen; bereits abgeschlossene Updates bleiben erhalten. Voraussetzungen und Optionen für einzelne Quellen stehen in [scripts/update_data/README.md](scripts/update_data/README.md).

## Designsystem

Die gemeinsamen UI-Komponenten, Typografie, lokalen Fonts und Icons stammen aus dem veröffentlichten Paket `oli-designsystem`. Die Dependency steht in `package.json` auf `"*"`; die installierte Paketversion bestimmt die Website-Assets und die passenden Storybook-Beispiele. Storybook, `@storybook/html-vite`, `@storybook/addon-a11y` und Vite stehen ebenfalls auf `"*"` in den lokalen `devDependencies`. Vor jedem Eleventy-Build und Watch-Rebuild wird die vollständige Distribution einschließlich Lizenzen abgeglichen. Unveränderte Assets werden nicht erneut geschrieben.

Die neuesten über `"*"` verfügbaren Designsystem- und Storybook-Pakete installieren und danach integrieren:

```bash
npm run build:storybook
```

Der Befehl aktualisiert Designsystem, Storybook, Framework, Addon und Vite auch bei einem vorhandenen Lockfile oder einer älteren Installation. Anschließend synchronisiert er die Assets und baut die passenden Beispiele mit der lokalen Storybook-Installation. `--no-save` erhält `"*"` in `package.json` und lässt das Root-Lockfile unverändert. Normale Builds und Watch-Rebuilds verwenden den installierten Stand und können ein bereits gebautes Storybook ohne Netzwerkzugriff wiederverwenden. Der explizite Aufruf von `build:storybook` prüft dagegen zuerst npm auf Aktualisierungen. Quell-Commit und Archiv-Prüfsumme werden automatisch ermittelt; Änderungen an den installierten Storybook-Paketen machen den Cache ungültig.

Herkunft, öffentliche APIs, Node-Anforderungen und der Update-Ablauf stehen in [docs/oli-designsystem.md](docs/oli-designsystem.md).

Die interaktive 3D-Tastatur im Startseiten-Header wird zentral in `assets/js/mechanicalKeyboard.js` konfiguriert. Aufbau, Wiederverwendung und Bedienung stehen in [docs/mechanical-keyboard.md](docs/mechanical-keyboard.md).

Die Website verwendet die nativen OJ-Komponenten für Hero, Intro, Split/CTA, Steps, Listen, Kennzahlen und Video Cards. Die beiden benötigten JavaScript-Initialisierungen stehen in [assets/js/oj-website-components.js](assets/js/oj-website-components.js).

Die aktuelle Nutzerpräzisierung erlaubt sieben ursprüngliche Produktdesigns: **SQLite Hub, BulkPixel, PineFetch, OpenEmperor, NO-BULLSHIT-RSS, SkipTheVoice und ItWorksBut**. Nur diese Seiten verwenden die isolierte `side-projects-legacy.css` und lokale Originalfonts. **Product Lab und Pitchary verwenden vollständig OJ**, ebenso KnotenWerk, RedactionResearch, LinkHub und alle übrigen Website-Seiten. Der frühere `product-hub-legacy.css`-Ladepfad entfällt.

## Content erstellen

Für App-Landingpages steuert die Markdown-Datei unter `pages/side_projects/` den Header und die Reihenfolge der Abschnitte. Siehe [App-Landingpages erstellen](docs/app-landing.md).

Blogposts liegen in `collections/_posts/`, Tutorials mit `editorial_type: tutorial` in `collections/_tuts/`. Eleventy erzeugt daraus die getrennten Übersichten `/blog/` und `/tutorials/`. Beide Ordner verwenden die Standardwerte und Artikel-URLs aus `collections/_posts/_posts.11tydata.js`. Beim Verschieben eines Artikels bleiben sein Dateiname und sein Permalink erhalten.

Für Kaufberatungen gibt es `layout: buying-guide`: Produktdaten im Frontmatter erzeugen die nummerierten Produktabschnitte, Bilder und Kaufbuttons automatisch. Aufbau und Beispiel stehen in [Buying Guides schreiben](docs/buying-guides.md).

Einen neuen Artikel erzeugen und automatisch veröffentlichen:

```bash
npm run blog:feed
npm run blog:feed:random
npm run blog:top
npm run blog:top:random
npm run blog:custom:url -- "https://example.com/artikel"
npm run blog:custom:text -- 'Warum lokale Software im Alltag sinnvoll ist. Erkläre Vorteile und Grenzen.'
npm run blog:transcription
```

Der gesamte Ablauf läuft über `scripts/blogposts/blog.mjs` in Node.js: Quellenauswahl mit **NO-BULLSHIT-RSS**, **PineFetch**, eigener URL oder eigenem Text, Artikel und Bild mit der angemeldeten **Codex CLI**, beide WebP-Dateien mit **BulkPixel**, Dateiname und Bildmaße, Linkhub, Commit, Push, Prüfung der veröffentlichten URL und IndexNow. Das Bild bleibt zusätzlich unter `~/Downloads/header.png`; ein vorhandener Header wird gesichert. Der bisherige separate Befehl `blog:publish` entfällt.

`blog:feed` behält die interaktive Auswahl aus dem Feed mit `no-bullshit-rss articles last 100 --choose --url --title` bei. `blog:top` verwendet `no-bullshit-rss articles top 100 --choose --url`. `blog:feed:random` wählt mit `no-bullshit-rss articles random --url --feed` einen zufälligen Feed-Artikel; `blog:top:random` verwendet dafür `no-bullshit-rss articles random --url --top`. Beide Random-Scripts übergeben die URL ohne Auswahlmenü an denselben Artikel-, Bild- und Veröffentlichungsworkflow.

`blog:custom:url` nimmt eine eigene HTTP(S)-Quell-URL entgegen. `blog:custom:text` übernimmt ein Thema, Stichpunkte oder einen langen eigenen Text als ein zusammenhängendes Argument. Beide überspringen das RSS-Menü. Im Textmodus wird die Eingabe vollständig als eigenes Ausgangsmaterial gespeichert; sie wird nicht als URL abgerufen. Codex recherchiert ergänzend aktuelle Fakten und darf keine ursprüngliche Quelle oder Quell-URL erfinden. Für lange, mehrzeilige Texte unterstützt der Textmodus außerdem die Standardeingabe mit `npm run blog:custom:text -- -`; ein Heredoc-Beispiel steht in [docs/blog-workflow.md](docs/blog-workflow.md). Die beiden Modi ersetzen den bisherigen Befehl `blog:custom`.

`blog:transcription` ersetzt die RSS-Auswahl durch `PineFetch history transcription --choose`. Das interaktive Menü wählt eine bereits gespeicherte Transkription; es startet keine neue Transkription. Der vollständige Text geht unverändert als Quelle an Codex. Der Artikelprompt verlangt eine Online-Faktenprüfung und verbietet das Erfinden fehlender Sprecher-, Datums- oder URL-Angaben. Der Modus benötigt weder NO-BULLSHIT-RSS noch `DB_PATH`. PineFetch wird im PATH oder als installierte macOS-App gesucht; ein abweichender ausführbarer Pfad lässt sich mit `PINEFETCH_BIN` setzen.

Die vier RSS-Modi verwenden die bestehende macOS-App-Datenbank; `DB_PATH` kann eine andere bestehende Datenbank auswählen. Eine fehlgeschlagene oder leere Auswahl bricht vor der Generierung ab. `bulkpixel` wird in allen sieben Modi für die Bildkonvertierung verwendet.

Ein fehlgeschlagener Lauf bleibt mit Artikel, Bild und Fortschritt unter `.cache/blog/` gespeichert. Der Fehler zeigt den passenden `--resume`-Befehl. Alle sieben Scripts unterstützen `--resume` ohne neue Quelle und verwenden die gespeicherte Eingabe weiter; Random-Läufe ziehen dabei keinen neuen Artikel, Transkriptionsläufe öffnen keine neue Auswahl und Textläufe lesen keinen neuen Text ein. Alte Custom-Läufe mit dem gespeicherten Modus `custom` werden als `custom:url` fortgesetzt. Zum Fortsetzen eines Transkriptionslaufs werden weder PineFetch noch NO-BULLSHIT-RSS benötigt. Bereits abgeschlossene Generierungs-, Commit- und Push-Schritte werden dabei übersprungen. Fremde lokale Änderungen werden nicht in den Blog-Commit aufgenommen. Voraussetzungen, Umgebungsvariablen und Fehlerbehandlung stehen in [docs/blog-workflow.md](docs/blog-workflow.md).

Wichtige Frontmatter-Felder sind `title`, `description`, `date`, `layout`, `categories`, `authors`, `thumbnail`, `image`, `published`, `canonical_url`, `meta_title`, `meta_description`, `meta_robots`, `last_modified_at`, `news`, `pinned` und `ads`.

`og_image` und `og_image_alt` überschreiben das Vorschaubild und dessen Alternativtext für Open Graph und Twitter. Ohne diese Angaben werden weiterhin `image` und `image_alt` verwendet. So kann eine Seite ein eigenes Social-Vorschaubild erhalten und ihr sichtbares Hero-Bild behalten.

`featured: true` bestimmt den Aufmacher pro Archiv. Bei mehreren Markierungen gewinnt der neueste markierte Artikel. Ohne Markierung erscheint der neueste veröffentlichte Artikel zuerst. Drei weitere aktuelle Artikel stehen daneben. Jeder Artikel belegt genau einen der 24 Plätze pro Archivseite und erscheint insgesamt einmal im paginierten Archiv. Der übrige Feed bleibt chronologisch. `pinned` beeinflusst die Reihenfolge der Archive nicht.

Das optionale Feld `editorial_type` unterstützt `news`, `analysis`, `investigation`, `opinion` und `tutorial`. Eigene Recherchen werden über `investigation` oder die bestehende Kategorie `recherche` erkannt. Alte Artikel benötigen keine neuen Felder. Ressorts und Fokus-Themen der Blog-Übersicht stehen in `_data/blog/newsroom.json`; vorhandene Kategorie-URLs und Schlagwörter bleiben erhalten. Konfiguration und Prüfungen für Blog, Kategorien und Publikationen stehen in [docs/newsroom.md](docs/newsroom.md).

`ads: false` deaktiviert AdSense inklusive Auto- und Vignettenanzeigen im Artikel. Ohne `ads` oder mit `ads: true` bleibt AdSense aktiviert. Neue Artikel erhalten standardmäßig `ads: true`.

`news: true` nimmt einen veröffentlichten Beitrag für 48 Stunden ab seinem ursprünglichen Veröffentlichungsdatum in `/news-sitemap.xml` auf. Die Sitemap enthält maximal 1.000 Artikel pro Datei und wird bei Bedarf in nummerierte Shards aufgeteilt. Konfiguration und Zeitzone stehen in `_data/site.json`.

## Projektstruktur

```text
eleventy.config.js          Eleventy-Konfiguration
collections/_posts/         Nachrichten und weitere Blogposts
collections/_tuts/          Tutorials
pages/                      normale Seiten
blog/                       Blog-Index und Pagination
tutorials/                  Tutorial-Index und Pagination
_layouts/                   Liquid-Layouts
_includes/                  Liquid-Komponenten und Teiltemplates
_data/                      globale JSON-/JavaScript-Daten
assets/                     CSS, Browser-JavaScript, Bilder, Fonts und Vendor-Dateien
scripts/                    Build-, QA-, Content- und Datenwerkzeuge
scripts/build/              Produktions-Buildschritte
scripts/generated/          Templates für Kategorien, Suche, Sitemaps und Redirects
scripts/plugins/            Eleventy-Filter und Build-Logik
scripts/qa/                 Build- und Paritätsprüfungen
docs/                       Projektdokumentation
_site/                      generierte Ausgabe
```

Die Templates unter `scripts/generated/` werden in `eleventy.config.js` explizit registriert. Hilfsskripte bleiben von der Template-Suche ausgeschlossen; Änderungen an den importierten Generatoren können weiterhin Watch-Rebuilds auslösen.

Die früheren `site.*`- und `page.*`-Zugriffe werden zentral durch `_data/eleventyComputed.js` bereitgestellt. Dadurch mussten die bestehenden Liquid-Templates nicht großflächig umgeschrieben werden.

## Daten

- `_data/blog/`: Autoren, Kategorien und Kategorie-Navigation
- `_data/data/`: Reichweite, Social- und Partnerdaten
- `_data/platform-intelligence/`: Analyse- und Research-Metriken
- `_data/publications/`: externe Veröffentlichungen
- `_data/videos/`: YouTube-Daten
- `_data/site.json`: globale Website- und Buildkonfiguration

## RSS, Sitemap und Suche

- `/feed.xml`: RSS 2.0 mit den 20 neuesten veröffentlichten Artikeln
- `/sitemap.xml`: vollständige, nicht paginierte Website-Sitemap
- `/news-sitemap.xml`: Google-News-Sitemap mit 48-Stunden-Fenster
- `/search/`: Pagefind-basierte Suche einschließlich externer Publikationsdokumente
- `/robots.txt`: verweist auf beide Sitemaps

## KI-Dateien

- `/llms.txt`: kuratierte Übersicht der Website mit Personenprofil, Journalismus, Blog, Softwareprojekten und Kontaktwegen. Aufbau nach dem [llms.txt-Vorschlag](https://llmstxt.org/).
- `/ai.txt`: Quellen-, Zitier- und Nutzungshinweise im Markdown-Format des [ai.txt-Vorschlags](https://www.ai-visibility.org.uk/specifications/ai-txt/). Erteilt keine zusätzliche Trainingslizenz; bestehende Rechte und Projektlizenzen gelten weiter.

Beide Dateien liegen als UTF-8-Text im Repository-Root und werden unverändert nach `_site/` kopiert. Netlify setzt `text/plain; charset=utf-8` und einen `Link`-Header; das HTML verweist zusätzlich auf `llms.txt`. Die Build-QA prüft, dass beide Dateien vorhanden sind.

Die Linkauswahl und Hinweise bei Änderungen an Profil, Angeboten, Projektseiten oder Nutzungsbedingungen aktualisieren; `Last Updated` in `ai.txt` bezeichnet die letzte inhaltliche Änderung. Neue Blogartikel werden über Ticker, RSS und Sitemaps erschlossen. `ai.txt` hat mehrere konkurrierende Formatvorschläge und bietet keine technische Durchsetzung. Beide Dateien ergänzen die vorhandene `robots.txt`.

Die Kategoriearchive nutzen dasselbe Newsroom-Layout wie `/blog/`, einschließlich statischer Pagination mit 24 Plätzen, optionaler eigener Aufmacherauswahl und den bestehenden Video-, IGN-, Git- und Recherchebereichen. Konfiguration und Prüfungen stehen in [docs/newsroom.md](docs/newsroom.md).

## Deployment

Netlify führt laut `netlify.toml` `npm run build` aus und veröffentlicht `_site/`. `ELEVENTY_ENV=production` aktiviert produktionsabhängige Integrationen wie Google Analytics. `_redirects`, `ads.txt` und die Domain-Verifizierungsdatei werden unverändert in das Build-Ergebnis übernommen.
