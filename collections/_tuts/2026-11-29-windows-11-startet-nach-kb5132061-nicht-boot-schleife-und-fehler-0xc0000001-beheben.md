---
layout: post
title: 'Windows 11 startet nach KB5132061 nicht: Boot-Schleife und Fehler 0xc0000001 beheben'
date: 2026-11-29 17:20:11 +0100
authors:
  - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
  - microsoft
  - computer-stuff
  - terminal
description: Windows 11 hängt nach KB5132061 in einer Boot-Schleife? Ein älterer Treiber könnte die Ursache sein
thumbnail: /assets/images/gen/blog/windows-11-startet-nach-kb5132061-nicht-boot-schleife-und-fehler-0xc0000001-beheben/header_thumbnail.webp
image: /assets/images/gen/blog/windows-11-startet-nach-kb5132061-nicht-boot-schleife-und-fehler-0xc0000001-beheben/header.webp
faq:
  - question: Warum startet Windows 11 nach KB5132061 nicht mehr?
    answer: Berichten zufolge kann der ältere Treiber PxHlpa64.sys auf einzelnen Rechnern mit Startproblemen nach dem Update zusammenhängen. Der genaue Zusammenhang ist nicht offiziell bestätigt.
  - question: Wie lässt sich die Boot-Schleife nach KB5132061 beheben?
    answer: Wenn PxHlpa64.sys betroffen ist, kann es helfen, den Treiber im abgesicherten Modus zu deaktivieren oder seine Datei in der Wiederherstellungsumgebung umzubenennen.
  - question: Was bedeutet der Fehlercode 0xc0000001?
    answer: Der Code weist auf ein Startproblem hin, benennt aber nicht allein dessen Ursache. Auch andere Treiber oder beschädigte Systemdateien können eine Rolle spielen.
socialmedia:
  - Windows 11 startet nach KB5132061 nicht mehr? Bei einigen Rechnern steht ein alter Treiber namens PxHlpa64.sys im Verdacht. So lässt sich der Fall eingrenzen.
  - 'Boot-Schleife und Fehler 0xc0000001 nach einem Windows-Update: Der abgesicherte Modus kann helfen, einen problematischen Brennsoftware-Treiber zu deaktivieren.'
  - Ein älterer Treiber kann nach einem Windows-Update zum Startproblem werden. Was zu PxHlpa64.sys bekannt ist und welche Wiederherstellungsschritte helfen können.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Nach dem Windows-11-Update KB5132061 bleiben manche PCs beim Start hängen. Ein älterer Treiber steht im Verdacht. So lässt sich prüfen, ob er betroffen ist.

## Windows 11 startet nach KB5132061 nicht mehr

Einige Nutzer berichten, dass ihr PC nach der Installation des Updates KB5132061 in einer Boot-Schleife hängen bleibt. Statt des Desktops erscheint die Wiederherstellung, teilweise mit dem Fehlercode `0xc0000001`. Die automatische Starthilfe meldet mitunter eine beschädigte Startdatei.

In mehreren Fällen steht der ältere Treiber `PxHlpa64.sys` im Verdacht. Er kann mit Brennsoftware oder älteren Programmen installiert worden sein. Betroffene berichten, dass Windows wieder startet, nachdem sie den Treiber deaktiviert oder seine Datei umbenannt haben. Der Zusammenhang mit dem Update ist allerdings nicht offiziell bestätigt. Der Fehlercode allein belegt deshalb nicht, dass dieser Treiber auf dem eigenen PC verantwortlich ist. [WinFuture](https://winfuture.de/news,162980.html) und [Borns IT- und Windows-Blog](https://borncity.com/blog/2026/11/18/windows-11-25h2-26h2-boot-schleife-durch-pxhlpa64-sys-nach-nov-2026-update-kb5132061/) berichten über solche Fälle.

## Was ist PxHlpa64.sys?

`PxHlpa64.sys` ist ein älterer Treiber, der unter anderem Funktionen zum Schreiben optischer Datenträger unterstützt. Er kann auch dann noch auf einem Rechner vorhanden sein, wenn das zugehörige Programm schon länger nicht mehr genutzt wird.

Bestimmte Versionen des Treibers gelten als inkompatibel mit der Speicherintegrität von Windows. Diese Sicherheitsfunktion verwendet virtualisierungsbasierte Schutzmechanismen, um das Laden nicht vertrauenswürdigen Codes im Windows-Kern zu erschweren. [Microsoft](https://support.microsoft.com/en-us/windows/hardware/drivers/a-driver-can-t-load-on-this-device) empfiehlt bei inkompatiblen Treibern zunächst, nach einer aktualisierten Version zu suchen.

**Hinweis:** Das Deaktivieren oder Umbenennen des Treibers kann dazu führen, dass Brennfunktionen oder optische Laufwerke nicht mehr wie gewohnt funktionieren. Auf verwalteten Geräten sollte die IT-Abteilung die Wiederherstellung übernehmen.

## Abgesicherten Modus öffnen

Startet Windows nicht mehr normal, führt der Weg über die Windows-Wiederherstellungsumgebung, kurz WinRE. Sie erscheint häufig nach mehreren fehlgeschlagenen Startversuchen automatisch.

Falls das nicht geschieht, lässt sich der Start laut [Microsoft](https://support.microsoft.com/de-de/windows/windows-recovery-environment-0eb14733-6301-41cb-8d26-06a12b42770b) zweimal hintereinander beim Erscheinen des Windows-Logos durch langes Drücken des Netzschalters unterbrechen. Beim dritten Start sollte die automatische Reparatur erscheinen.

1. Wähle "Erweiterte Optionen" und anschließend "Problembehandlung".
2. Öffne "Erweiterte Optionen" und dann "Starteinstellungen".
3. Wähle "Neu starten".
4. Drücke nach dem Neustart die Taste `4` für den abgesicherten Modus.

Je nach Gerätekonfiguration kann Windows den BitLocker-Wiederherstellungsschlüssel verlangen. Halte ihn bereit, bevor du Änderungen vornimmst.

## Treiber im abgesicherten Modus deaktivieren

Öffne im abgesicherten Modus das Startmenü, suche nach `cmd` und wähle für die Eingabeaufforderung "Als Administrator ausführen". Prüfe zunächst, ob der zugehörige Treiberdienst vorhanden ist:

```cmd
sc.exe query PxHlpa64
```

Wird der Dienst gefunden, kannst du ihn mit folgendem Befehl deaktivieren:

```cmd
sc.exe config PxHlpa64 start= disabled
```

Das Leerzeichen nach `start=` gehört zum Befehl. Starte den PC anschließend normal neu. Dieser Ansatz hat laut einem [Erfahrungsbericht in Microsoft Q&A](https://learn.microsoft.com/en-my/answers/questions/6071659/windows-11-fails-to-boot-normally-after-kb5132061) auf einem betroffenen System funktioniert. Er ist keine Garantie für alle Rechner.

Meldet Windows, dass der Dienst nicht existiert, ist diese Anleitung für den konkreten Fall möglicherweise nicht passend. Der Fehlercode kann auch andere Ursachen haben.

## Treiberdatei in der Wiederherstellungsumgebung umbenennen

Wenn der abgesicherte Modus nicht startet, kannst du in WinRE unter "Problembehandlung", "Erweiterte Optionen" die "Eingabeaufforderung" öffnen. Dort lässt sich die Treiberdatei umbenennen. Der Schritt ist rückgängig zu machen, kann aber Funktionen der zugehörigen Software beeinträchtigen.

**Wichtig:** In der Wiederherstellungsumgebung kann die Windows-Partition einen anderen Laufwerksbuchstaben als `C:` haben. Prüfe zuerst, auf welchem Laufwerk der Windows-Ordner liegt. Die folgenden Beispiele verwenden `C:`.

Prüfe, ob die Datei vorhanden ist:

```cmd
dir C:\Windows\System32\drivers\PxHlpa64.sys
```

Wird sie gefunden, benenne sie um:

```cmd
ren C:\Windows\System32\drivers\PxHlpa64.sys PxHlpa64.sys.old
```

Schließe die Eingabeaufforderung und starte den PC neu. Falls Windows danach weiterhin nicht startet, muss eine andere Ursache geprüft werden. Zum Rückgängigmachen lässt sich die Datei in der Wiederherstellungsumgebung wieder in `PxHlpa64.sys` umbenennen.

## Was tun, wenn Windows wieder startet?

Prüfe, welche ältere Software den Treiber installiert haben könnte. Für noch genutzte Programme lohnt sich die Suche nach einer aktuellen, mit Windows 11 kompatiblen Version. Wird die Software nicht mehr benötigt, kann ihre reguläre Deinstallation helfen, verbliebene Komponenten zu entfernen.

Kontrolliere anschließend unter "Windows-Sicherheit", "Gerätesicherheit" und "Kernisolierung", ob die Speicherintegrität aktiviert ist. Suche außerdem nach verfügbaren Updates für Windows und die betroffene Software.

Manche Betroffene berichten, dass sie den Rechner vorübergehend durch Abschalten der Virtualisierung im UEFI starten konnten. Dabei können jedoch virtualisierungsbasierte Sicherheitsfunktionen und andere Anwendungen beeinträchtigt werden. Falls dieser Schritt überhaupt nötig ist, sollte die Einstellung nach der Treiberbereinigung wieder aktiviert werden. Die Bezeichnungen und Wege im UEFI unterscheiden sich je nach Gerät.
