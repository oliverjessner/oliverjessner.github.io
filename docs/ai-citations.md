# Welche Antworten zitieren oliverjessner.at?

Der lokale Bericht wertet Antworten der OpenAI Responses API mit Websuche aus. Jede Messung ist eine Stichprobe. Sie zeigt weder echte Suchanfragen anderer Personen noch die Häufigkeit von Verweisen in der ChatGPT-App.

## Offline ansehen

Im Projektverzeichnis mit der Node-Version des Projekts ausführen. Beide Befehle funktionieren ohne Zugangsdaten.

```sh
npm run citations
open .cache/ai-citations/index.html
```

Beim ersten Aufruf siehst du die Fragen und den leeren Verlauf. Der Befehl erzeugt den Bericht aus den gespeicherten Läufen neu. Der normale Build, die Website und der Entwicklungsserver lösen keine Messungen aus.

## Eine Frage kostenpflichtig stellen

Du brauchst einen API-Key für ein OpenAI-Projekt mit Abrechnung und Zugriff auf [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini). Verwende nur öffentliche Fragen. Der Prompt geht an die API. Den Key weder in den Chat noch in die Fragenliste oder eine Website-Datei kopieren.

Falls `OPENAI_API_KEY` bereits in der Umgebung gesetzt ist, genügt `npm run citations -- --run --id steam`. Andernfalls kannst du in der macOS-Standardshell zsh den Key verdeckt eingeben. Die folgende Subshell gibt ihn nur für diesen Aufruf frei.

```zsh
(
    read -rs 'OPENAI_API_KEY?OpenAI API-Key eingeben: ' || exit 1
    printf '\n'
    export OPENAI_API_KEY
    npm run citations -- --run --id steam
)
open .cache/ai-citations/index.html
```

Ohne den Zusatz `--id steam` stellt das Programm **alle zehn Fragen kostenpflichtig**. Mit bereits gesetztem Schlüssel geht das so.

```sh
npm run citations -- --run
```

Die [Preisliste](https://developers.openai.com/api/docs/pricing) führt die Websuche mit 10 US-Dollar pro 1.000 Aufrufe. Bei zehn Suchaufrufen sind das 0,10 US-Dollar zuzüglich Modellkosten für Eingabe, Suchinhalte und Ausgabe. Prüfe vor dem Start die aktuellen Preise. Jede Frage darf höchstens einen Werkzeugaufruf und 1.600 Ausgabetokens verwenden. Das ist keine Preisobergrenze in Dollar.

## Den Bericht lesen

- **Offen** umfasst acht Fragen zu Recherche, Journalismus, Tutorials und Software. Zwei Kontrollfragen enthalten bereits den Namen Oliver Jessner. Der Vergleich weist diese separat aus.
- **Zitiert** bedeutet, dass mindestens eine `url_citation` der Antwort direkt auf `oliverjessner.at` oder `www.oliverjessner.at` zeigt. Die Quote zählt pro Frage höchstens einen Treffer. Auch tatsächlich gelesene Seiten können im Quellenverzeichnis fehlen, wenn die API sie nicht als Zitat ausgibt.
- **Nur Name** bedeutet, dass der Text Oliver Jessner nennt und keine solche Quellenangabe vorkommt. Die Erkennung sucht den ausgeschriebenen Namen außerhalb der von der API markierten Zitate. Sie kann abweichende Schreibweisen und indirekte Bezüge übersehen.
- **Andere Domains** zeigen, welche Quellen bei denselben Fragen auftauchen. Beispielsweise zählt ein Verweis auf eine eigene Veröffentlichung bei Zenodo oder einem Verlag als externe Quelle. Die Übersicht fasst eigene Seiten ohne URL-Fragmente und UTM-Parameter zusammen. Die einzelnen Belege behalten ihre exakte URL.
- **Fehler** oder eine fehlende Websuche unterbrechen den Lauf. Die bis dahin gespeicherten Ergebnisse bleiben erhalten. Es gibt keine automatische Wiederholung. Auch ein Timeout kann Kosten verursachen.

Für einen Zeitvergleich kannst du etwa einmal pro Woche manuell denselben vollständigen Lauf starten. Ändere die [Fragenliste](../scripts/citations/questions.json) nur, wenn du eine neue Vergleichsreihe beginnen möchtest. `npm run citations -- --id steam` erzeugt ohne weitere Kosten den Vergleich der Einzelversuche. `npm run citations` wechselt wieder zur vollständigen Liste.

## Rohdaten und Privatsphäre

Unter `.cache/ai-citations/` liegen `index.html` und eine JSON-Datei je Lauf. Die JSON-Datei enthält die Originalfragen, Zeitpunkt, Modell, Einstellungen, Antworttexte, Belege und die von der API gemeldeten Nutzungsdaten. Der Bericht verwendet Wiener Ortszeit, die Dateien speichern UTC. Sichere den Ordner vor dem Löschen des Caches, wenn du den Verlauf behalten möchtest. Git und Eleventy ignorieren ihn.

Die [Websuche](https://developers.openai.com/api/docs/guides/tools-web-search) verwendet als ungefähren Standort Österreich. Jede Frage startet ohne Gesprächsverlauf mit `store: false`. Modell und Anfrageparameter stehen in [measure.mjs](../scripts/citations/measure.mjs). Der Zeitvergleich berücksichtigt nur vollständig beantwortete Serien mit denselben Fragen in gleicher Reihenfolge, derselben Gruppenzuordnung, demselben Modell und denselben Parametern.

## Offline-Tests

```sh
npm run test:citations
```

Die Tests verwenden simulierte Antworten und benötigen keinen API-Key.
