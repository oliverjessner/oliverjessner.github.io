---
layout: post
title: Windows schafft Telnet ab – welche Alternativen bleiben
date: 2026-11-30 17:08:03 +0100
authors:
  - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
  - microsoft
  - terminal
  - computer-stuff
description: Microsoft kündigt das Ende des Windows-Telnet-Clients an. Welche Alternativen sich für Fernzugriff und TCP-Porttests anbieten
thumbnail: /assets/images/gen/blog/windows-schafft-telnet-ab-welche-alternativen-bleiben/header_thumbnail.webp
image: /assets/images/gen/blog/windows-schafft-telnet-ab-welche-alternativen-bleiben/header.webp
faq:
  - question: Wann wird der Telnet-Client aus Windows entfernt?
    answer: Microsoft plant die Entfernung in einer zukünftigen Windows-Version. Ein konkretes Datum oder eine Versionsnummer nennt das Unternehmen bisher nicht.
  - question: Welche Alternative zu Telnet eignet sich für Fernzugriff?
    answer: Für den Fernzugriff ist SSH eine verschlüsselte Alternative, sofern das Zielsystem SSH unterstützt. Für ältere Geräte mit Telnet kann ein separater Client wie PuTTY verwendet werden.
  - question: Wie lässt sich ein TCP-Port ohne Telnet prüfen?
    answer: In PowerShell prüft Test-NetConnection mit dem Parameter -Port, ob sich eine TCP-Verbindung zum angegebenen Host und Port aufbauen lässt.
socialmedia:
  - Microsoft kündigt das Ende von telnet.exe in Windows an. Wann der Client verschwindet, ist noch offen. Für Fernzugriff und Porttests gibt es passende Alternativen.
  - TCP-Port unter Windows prüfen? Dafür braucht es nicht zwingend Telnet. PowerShell bringt mit Test-NetConnection ein eigenes Werkzeug mit.
  - Telnet bleibt für manche ältere Geräte relevant. Microsofts Ankündigung betrifft den Windows-Client, nicht das Protokoll selbst.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Microsoft will den Telnet-Client aus einer zukünftigen Windows-Version entfernen. Für Fernzugriff und TCP-Porttests gibt es Alternativen.

## Telnet unter Windows – das ändert sich

[Microsoft](https://oliverjessner.at/category/microsoft/) hat den Windows-Telnet-Client `telnet.exe` im November 2026 als veraltet eingestuft. Das Programm wird nicht mehr aktiv weiterentwickelt und soll aus einer zukünftigen Windows-Version entfernt werden. Ein genaues Datum oder eine betroffene Versionsnummer nennt Microsoft bisher nicht.

Die Ankündigung betrifft den mit Windows verfügbaren Client. Das Telnet-Protokoll selbst und andere Telnet-Programme verschwinden dadurch nicht. Details stehen in der [Übersicht veralteter Windows-Funktionen](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features).

## Warum SSH für Fernzugriff meist besser geeignet ist

Telnet stammt aus den frühen Tagen des Internets und ermöglicht unter anderem den Zugriff auf eine entfernte Kommandozeile. Im Alltag findet man es etwa noch bei älteren Netzwerkgeräten.

**Sicherheitshinweis:** Telnet überträgt Daten üblicherweise unverschlüsselt. Dazu können auch Benutzernamen und Passwörter gehören. Wer ein Gerät aus der Ferne verwaltet, sollte deshalb nach Möglichkeit SSH verwenden. SSH verschlüsselt die Verbindung, setzt aber voraus, dass das Zielsystem SSH unterstützt.

Für ältere Geräte, die nur Telnet beherrschen, bleibt ein separater Client wie PuTTY eine Möglichkeit. Solche Verbindungen sollten auf ein entsprechend abgesichertes Netzwerk beschränkt bleiben.

## TCP-Port ohne Telnet prüfen

Der Telnet-Client wird auch verwendet, um zu prüfen, ob ein TCP-Port erreichbar ist. Unter Windows lässt sich dafür in PowerShell das Cmdlet `Test-NetConnection` nutzen.

Beispiel für einen Verbindungstest zu Port 443:

```powershell
Test-NetConnection -ComputerName example.com -Port 443
```

Steht in der Ausgabe `TcpTestSucceeded : True`, konnte die TCP-Verbindung aufgebaut werden. Das allein bestätigt allerdings noch nicht, dass die Anwendung hinter dem Port wie erwartet funktioniert. Bei `False` können neben einem geschlossenen Port beispielsweise auch eine Firewall oder ein Netzwerkproblem die Ursache sein.

Microsoft dokumentiert weitere Optionen in der [Referenz zu Test-NetConnection](https://learn.microsoft.com/powershell/module/nettcpip/test-netconnection).

## Telnet-Client vorerst weiter installieren

Solange die Funktion in der jeweiligen Windows-Version enthalten ist, lässt sich der Client über "Windows-Features aktivieren oder deaktivieren" nachinstallieren. Alternativ funktioniert dies über eine Eingabeaufforderung mit Administratorrechten:

```cmd
dism /online /Enable-Feature /FeatureName:TelnetClient
```

Wer Skripte oder Arbeitsabläufe mit `telnet.exe` nutzt, kann die Abkündigung zum Anlass nehmen, diese Abhängigkeiten zu prüfen. Bei reinen Porttests bietet sich `Test-NetConnection` an. Für interaktive Telnet-Sitzungen wird dagegen weiterhin ein entsprechender Client benötigt.

## Auch Family Safety und MTP über Bluetooth betroffen

Neben dem Telnet-Client hat Microsoft die Windows-App von Family Safety abgekündigt. Sie soll ebenfalls in einer zukünftigen Windows-Version entfernt werden. Die Funktionen bleiben laut Microsoft über die mobile App und das Webportal zugänglich.

Auch das Media Transfer Protocol, kurz MTP, über Bluetooth gilt als veraltet und könnte künftig entfernt werden. Die Dateiübertragung per MTP über USB ist davon nicht betroffen.
