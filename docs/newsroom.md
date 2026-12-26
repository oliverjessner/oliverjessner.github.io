# Newsroom warten

Diese Dokumentation beschreibt die Übersichten `/blog/` und `/tutorials/`, Kategoriearchive unter `/category/<slug>/` und das externe Veröffentlichungsarchiv `/journalismus/publications/`. Alle Seiten entstehen statisch mit Eleventy und Liquid.

## Dateien und Zuständigkeiten

| Bereich | Dateien |
|---|---|
| Gemeinsames Artikelmodell, Aufmacher und Herausgeberdaten | `scripts/plugins/blog-newsroom.js` |
| Archivkonfiguration und Pagination | `_data/blog/newsroom.json`, `scripts/plugins/article-archive.js`, `blog/`, `tutorials/` |
| Kategorie-Metadaten und Archiverzeugung | `_data/blog/categories.json`, `scripts/plugins/category-newsroom.js`, `scripts/generated/categories.11ty.js` |
| Blog- und Kategorieansichten | `_layouts/blog.html`, `_layouts/category.html`, `_includes/blog/`, `_includes/category/` |
| Externe Veröffentlichungen | `_data/publications/`, `scripts/plugins/publications-page.js`, `pages/publications.md`, `_data/eleventyComputed.js` |
| Veröffentlichungsansicht und Filter | `_layouts/publications.html`, `_includes/publications/`, `_includes/framework/blocks/components/publication-list.html`, `assets/js/publications-filter.js` |
| Gemeinsame Gestaltung und Ergänzungen | `assets/css/_native/theme/components/newsroom.css`, `assets/css/_native/theme/pages/page-category.css`, `assets/css/_native/framework/selfmade/publications.css` |
| Suche, Menü und Bilder | `assets/js/pagefind-search.js`, `assets/js/hamburger.js`, `scripts/responsive-images.js`, `_includes/blog/featured-story.html`, `_includes/blog/story-row.html` |

## Blog und Tutorials

| Archiv | Markdown-Ordner | Auswahl vor der Seiteneinteilung |
|---|---|---|
| `/blog/` | `collections/_posts/` | Nachrichten und alle weiteren Beiträge ohne den Typ `tutorial` |
| `/tutorials/` | `collections/_tuts/` | Beiträge mit `editorial_type: tutorial`, auch bei `news: true` |

Beim Umordnen die Markdown-Datei mit unverändertem Namen verschieben und das Feld `editorial_type` entsprechend setzen. Der Ordner `_tuts` liefert `tutorial` als Standardwert. Der Artikel behält seine URL unter `/blog/<dateiname>/` oder seinen individuellen Permalink. Beide Verzeichnisse speisen `collections.posts` und damit Kategorien, RSS, Suche, Sitemap und Autorenprofile. `news: true` steuert unabhängig davon die News-Sitemap. Entwürfe mit `published: false` bleiben ausgeschlossen.

Die Auswahl „Zum Einstieg“ und die Themenlinks für Tutorials stehen in `_data/blog/newsroom.json` unter `tutorials`. Die Seitenleiste überspringt Beiträge, die bereits auf der aktuellen Archivseite erscheinen. Themenzahlen auf `/tutorials/` zählen nur Tutorials. Die verlinkten Kategorien enthalten alle Beitragsarten.

- `featured: true` bestimmt den Aufmacher. Bei mehreren Markierungen gewinnt der neueste veröffentlichte Artikel; ohne Markierung ist der neueste Artikel der Aufmacher.
- Ein kuratierter Aufmacher wird vor der Pagination an den Anfang verschoben und aus dem übrigen Strom entfernt. Jeder Artikel belegt insgesamt genau einen Archivplatz.
- Pro Seite gibt es 24 Plätze. Auf Seite 1 werden bis zu vier Artikel als Aufmacher und Nebenmeldungen dargestellt; sie erscheinen dort nicht nochmals im Feed. Folgeseiten zeigen den chronologischen Feed.
- Folgeseiten liegen unter `/blog/page/2/` und `/tutorials/page/2/`. Die ItemList der jeweiligen Seite bleibt auch bei einem älteren Aufmacher chronologisch sortiert.
- `pinned` beeinflusst die Archivsortierung nicht.
- `editorial_type` unterstützt `news`, `analysis`, `investigation`, `opinion` und `tutorial`. Eigene Recherchen werden über `investigation` oder die Kategorie `recherche` erkannt. Bestehende Artikel benötigen das Feld nicht.

Ressorts und Fokus-Themen werden in `_data/blog/newsroom.json` gepflegt. Kategorien in Vorschauen und Themenlisten sollen auf tatsächlich erzeugte Kategoriearchive zeigen. Die Sidebar ergänzt Recherchen und aktuelle externe Veröffentlichungen mit dem tatsächlichen Herausgeber; sie ist keine Zugriffsrangliste.

## Kategorien: Konfiguration und Sonderfälle

Kategorien stammen aus `_data/blog/categories.json` und den Kategorien veröffentlichter Artikel. Die URL verwendet einen kleingeschriebenen Slug mit Bindestrichen anstelle von Leerzeichen: `Social Media` ergibt `/category/social-media/`. Kategorien im Artikeltext immer mit vollständigem Kategoriepfad verlinken.

Ein Kategorieeintrag kann beispielsweise diese optionalen Felder enthalten:

```json
{
  "newsroom": {
    "eyebrow": "Ressort · Technologie",
    "featured_urls": [],
    "navigation": [{ "category": "openai", "label": "OpenAI" }]
  },
  "related_categories": ["openai", "anthropic", "privacy", "Wirtschaft"]
}
```

- `featured_urls` nimmt bis zu vier veröffentlichte Artikel-URLs der aktiven Kategorie auf. Die Reihenfolge bestimmt die Aufmacherplätze. Fremde Kategorien, unbekannte URLs, Entwürfe und Wiederholungen werden ignoriert. Das globale Blog-Feld `featured` wirkt hier nicht.
- Die Auswahl erfolgt vor der Aufteilung in 24 Plätze. Aufmacher erscheinen nur auf Seite 1; Folgeseiten liegen unter `/category/<slug>/page/2/` usw. Jeder Artikel erscheint einmal im primären paginierten Archiv.
- `newsroom.navigation` verweist auf erzeugte Kategorien. Links zu ergänzenden Inhaltsbereichen führen von Folgeseiten auf den entsprechenden Anker der ersten Seite.
- `related_categories` beschränkt verwandte Themen auf vorhandene Ziele. Ohne explizite Liste werden bis zu sechs Themen anhand gemeinsamer Artikelkategorien abgeleitet.
- Primärer Archivinhalt sind eigene Artikel, andernfalls Videos, andernfalls externe Veröffentlichungen. Auch reine Video- und externe Archive verwenden 24 Plätze pro Seite. Vollständig leere Kategorien besitzen nur Seite 1 mit `noindex, follow`.
- Ergänzende Videos und externe Artikel bleiben auf Seite 1 erreichbar. Gaming verwendet zusätzlich `#ign-articles`; bestehende Video-/Shorts-Anker, Git-Cluster und Recherchekennzahlen werden in den Kategorie-Includes behandelt. `ads: false` in den Kategorie-Metadaten bleibt wirksam.
- Jede Seite erhält einen eigenen Canonical, Folgeseiten einen eigenen SEO-Titel. CollectionPage, BreadcrumbList und ItemList beschreiben die sichtbaren primären Archiveinträge.
- Leere Archive und Folgeseiten sind vom lokalen Pagefind-Index ausgeschlossen. Nicht leere Folgeseiten bleiben für Suchmaschinen indexierbar und über native Pagination erreichbar. `sitemap.xml` führt die nicht leeren konfigurierten Kategorie-Einstiegsseiten auf.

Metadaten wie Anzeigename, Beschreibung, SEO-Titel, Bilder, `video_collection` und Clusterzuordnungen bleiben in `_data/blog/categories.json`; keine zweite Taxonomie neben den bestehenden Kategorien anlegen.

## Externe Veröffentlichungen

Die Artikel-JSON-Dateien unter `_data/publications/` sind die Inhaltsquelle. `scripts/plugins/publications-page.js` normalisiert die Präsentation, sortiert global nach Datum, dedupliziert Artikelziele und berechnet Artikel-/Medienanzahlen. Die ursprünglichen externen URLs bleiben erhalten. Nicht veröffentlichte Einträge und ungültige URLs werden ausgeschlossen; fehlende oder ungültige Daten werden nicht erfunden.

Seitenspezifische Ausschlüsse stehen im Frontmatter von `pages/publications.md`:

```yaml
publications_page:
    excluded_publishers:
        - meinbezirk
```

Der Ausschluss gilt nur für diese Archivseite, ihre Filter, Anzahlen und Online-ItemList. Die gemeinsamen Quelldateien bleiben erhalten. Optionale `publications_page.publisher_overrides` können Herausgeber-Titel, Slug und Logo für die Ansicht überschreiben.

Neue Golem-Einträge und lokale Bilder werden über `scripts/update_data/golem.js` ergänzt; den Daten-Update-Ablauf beschreibt die [Update-Dokumentation](../scripts/update_data/README.md). Der nächste Website-Build übernimmt die aktualisierten Daten und berechnet die Anzahlen neu. Keine Artikelzahlen von Hand in Templates oder Tests nachtragen.

- Alle ausgewählten Online-Artikel stehen sofort vollständig im statischen HTML, auch ohne JavaScript. JavaScript blendet ausschließlich die erweiterten Medienfilter ein; Artikeldaten werden nicht nachgeladen.
- Medienfilter zeigen sämtliche Artikel des Herausgebers. `publisher` bildet die Auswahl in der URL ab; Neuladen und Zurück/Vorwärts stellen sie wieder her. Unbekannte Werte werden auf „Alle“ zurückgesetzt. Alte Parameter `year` und `limit` werden entfernt, fremde Parameter und Fragmente bleiben erhalten.
- Print-Beiträge stehen unter `print_publications` in `pages/publications.md`. Pro Beitrag werden Titel (`title`), Medium (`publisher`), Heftnummer (`issue`), Erscheinungsmonat (`month` im Format `YYYY-MM`), Startseite (`start_page`) und der Link zum Inhaltsverzeichnis (`contents_url`) gepflegt. Die Anzahl ergibt sich aus den vollständigen Einträgen. Die Online-Filter und die Online-ItemList bleiben davon unabhängig.
- Profilkarten beziehen ihre Ziele, lokalen Logos oder Initialen aus `publication_evidence` in `pages/authors/oliver-jessner.md`. Externe Ziele und die Ankündigung eines neuen Tabs beim Ändern der Karten erhalten.

## Gemeinsame Gestaltung und Bedienung

Blog und Kategorien teilen das OJ-Theme und die auf `.page-newsroom` begrenzten Regeln; Kategorie- und Veröffentlichungs-CSS ergänzen nur ihre eigenen Bereiche. Native OJ-Komponenten und lokale Fonts/Icons verwenden. Auf schmalen Ansichten folgt die Sidebar dem Hauptinhalt; Überschriften dürfen vollständig umbrechen.

`scripts/responsive-images.js` erzeugt das Profil `news-thumbnail` im Build-Verzeichnis. Das große Aufmacherbild lädt bevorzugt; übrige Nachrichtenbilder laden verzögert. Dekorative Vorschaubilder bleiben ohne redundantes Linkziel und ohne vorgelesenen Alternativtext.

Nachrichten, Links, RSS und Pagination bleiben ohne JavaScript verfügbar. Die Live-Volltextsuche braucht JavaScript und den Pagefind-Index. Cmd/Ctrl+K, Escape, Fokus-Rückgabe und verschachtelte Menü-/Suchdialoge werden in den gemeinsamen Browsermodulen behandelt. Inhalts- und Filterzustände werden mit nativen Elementen, `aria-pressed` und Live-Status vermittelt.

## Prüfungen

| Bereich | Modell-/Template-Test | Gebaute Ausgabe | Browserprüfung |
|---|---|---|---|
| Blog und Tutorials | `scripts/tests/blog-newsroom-test.mjs` | `scripts/qa/validate-blog-newsroom.js` | `scripts/tests/browser/blog-newsroom.spec.mjs` |
| Kategorien | `scripts/tests/category-newsroom-test.mjs` | `scripts/qa/validate-category-newsroom.js` | `scripts/tests/browser/category-newsroom.spec.mjs` |
| Veröffentlichungen | `scripts/tests/publications-page-test.mjs` | `scripts/qa/validate-publications-page.js` | `scripts/tests/browser/publications.spec.mjs` |

Die Prüfungen decken unter anderem vollständige Archive, eindeutige Einträge, Pagination, Metadaten, strukturierte Daten, reale Suchergebnisse, Filterzustände, Nutzung ohne JavaScript und axe-Regeln ab. Installation und allgemeine Build-Voraussetzungen stehen in der [README](../README.md).

Nach Änderungen ausführen:

```sh
npm test
npm run build
npm run test:browser -- scripts/tests/browser/blog-newsroom.spec.mjs scripts/tests/browser/category-newsroom.spec.mjs scripts/tests/browser/publications.spec.mjs
```

`npm run build` enthält die QA. `npm run qa` prüft eine bereits erzeugte Ausgabe erneut. Die Browserprüfungen starten über `playwright.config.mjs` den lokalen Server `scripts/qa/serve-built-site.js` auf `127.0.0.1:4192`; sie bauen die Website nicht selbst. Standard ist `_site/`, alternativ liest der Server `SITE_QA_DIRECTORY`. Drittanbieter-Anfragen werden in den Tests blockiert. Aktuelle Browserartefakte entstehen unter dem ignorierten `test-results/`.

### Manuelle Prüfung

- Mit VoiceOver oder NVDA nach Landmarken und Überschriften navigieren; Skip-Link und Reihenfolge von Hauptinhalt und Sidebar prüfen.
- Menü und Suche mit Tastatur öffnen, durchlaufen und mit Escape schließen; Fokus-Rückgabe auch nach einem Wechsel der Ansichtsbreite prüfen.
- Suchfeld, Ergebnis-/Fehlermeldungen, Filterstatus und aktuelle Pagination-Seite vorlesen lassen.
- Artikeltitel, Kategorieziele, Breadcrumbs und Profilkarten auf verständliche Linknamen und funktionierende Ziele prüfen.
- Schmale Ansichten, lange Überschriften und fehlende Bilder kontrollieren; 200 Prozent Textgröße und tatsächlichen Browser-Zoom ergänzend prüfen.
- Ohne JavaScript Artikelarchive, Pagination, Themenzugänge und vollständiges Veröffentlichungsarchiv öffnen.

Automatisierte Chromium-/axe-Prüfungen ersetzen keine manuelle Screenreader- oder Safari-/Firefox-Prüfung. Bei Änderungen die tatsächlich ausgeführten Prüfungen und deren Grenzen im jeweiligen Änderungsbericht nennen.
