---
layout: post
title: 'VirtualBox: Zukunft nach Entwicklerabgängen ungewiss'
date: 2026-12-16 12:03:39 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - computer-stuff
  - open-source
  - linux
  - news
description: Entwickler verlassen Oracle, die Arbeit an VirtualBox nimmt ab. Was bedeutet das für bestehende virtuelle Maschinen und künftige Updates?
thumbnail: /assets/images/gen/blog/virtualbox-zukunft-nach-entwicklerabgaengen-ungewiss/header_thumbnail.webp
image: /assets/images/gen/blog/virtualbox-zukunft-nach-entwicklerabgaengen-ungewiss/header.webp
faq:
  - question: Wird VirtualBox eingestellt?
    answer: Oracle hat keine Einstellung von VirtualBox angekündigt. Die Zukunft der Weiterentwicklung ist nach Entwicklerabgängen und rückläufiger Aktivität im öffentlichen Repository ungewiss.
  - question: Kann ich VirtualBox weiterhin nutzen?
    answer: Ja. Bestehende Installationen und virtuelle Maschinen lassen sich weiterhin verwenden. Am 15. Dezember 2026 erschien VirtualBox 7.2.24 mit Sicherheitskorrekturen.
  - question: Welche Alternativen gibt es zu VirtualBox?
    answer: Unter Windows kommen VMware Workstation Pro und je nach Windows-Version Hyper-V infrage. Unter Linux lässt sich KVM beispielsweise mit virt-manager oder GNOME Boxes nutzen.
socialmedia:
  - 'Die Zukunft von VirtualBox ist ungewiss: Entwickler haben Oracle verlassen, und im öffentlichen Repository wird deutlich weniger gearbeitet. Eine Einstellung hat Oracle bisher nicht angekündigt.'
  - Oracle hat VirtualBox 7.2.24 mit Sicherheitskorrekturen veröffentlicht. Gleichzeitig werfen Entwicklerabgänge Fragen zur weiteren Pflege der Virtualisierungssoftware auf.
  - Was bedeutet die ungewisse Zukunft von VirtualBox für bestehende VMs? Ein Blick auf Updates, Linux-Kernelmodule und mögliche Alternativen.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Mehrere VirtualBox-Entwickler haben Oracle verlassen, die Aktivität im öffentlichen Repository ist zurückgegangen. Eine Einstellung hat Oracle bisher nicht angekündigt.

## Was ist mit VirtualBox passiert?

Die Zukunft von Oracle VirtualBox ist ungewiss. Mehrere langjährige Entwickler haben das Unternehmen in den vergangenen Monaten verlassen, während im öffentlichen Quellcode-Repository deutlich weniger Änderungen eingehen. Für Nutzerinnen und Nutzer bedeutet das zunächst keine unmittelbare Änderung: Bestehende Installationen und virtuelle Maschinen lassen sich weiter verwenden.

Ein Ende des Projekts ist bisher nicht bestätigt. Oracle veröffentlichte am 15. Dezember 2026 sogar noch VirtualBox 7.2.24 mit Sicherheitskorrekturen. Gleichzeitig ist offen, wie das Unternehmen die Virtualisierungssoftware künftig weiterentwickeln will.

## Entwicklerabgänge und weniger Änderungen am Quellcode

Ausgangspunkt der aktuellen Diskussion war eine [Unterhaltung auf GitHub über ein VirtualBox-Paket für Flathub](https://github.com/flathub/flathub/pull/6985). Dort erklärte der langjährige Entwickler Klaus Espenlaub Ende November, dass keine der in der Diskussion angesprochenen Personen das offizielle VirtualBox-Repository noch aktualisieren könne.

Ein neu angelegtes GitHub-Konto behauptete anschließend, Oracle habe das gesamte Entwicklerteam entlassen und das Projekt aufgegeben. Für diese Behauptung gibt es bislang keine unabhängige Bestätigung. Sie belegt daher weder den Umfang möglicher Entlassungen noch eine Entscheidung über das Projektende.

Bekannt sind einzelne Abgänge: Laut [WinFuture](https://winfuture.de/news,163355.html) verließen unter anderem der langjährige VirtualBox-Architekt Knut St. Osmundsen und der für Linux-Kernelmodule zuständige Entwickler Vadim Galitsyn Oracle im Oktober beziehungsweise November 2026. Über die Gründe für die Abgänge ist damit nichts gesagt.

Auch die Zahl der Änderungen im öffentlichen Repository ist stark gesunken. Nach Angaben von WinFuture waren es im September noch 104, im Oktober 18 und im November vier. Diese Zahlen zeigen die öffentlich sichtbare Aktivität. Sie allein erklären nicht, welche Arbeiten möglicherweise außerhalb des Repositorys stattfinden oder wie Oracle künftig plant.

## Was bedeutet das für bestehende virtuelle Maschinen?

Wer VirtualBox für Testsysteme, ältere Anwendungen oder die Entwicklung nutzt, muss seine virtuellen Maschinen derzeit nicht allein wegen der Berichte umziehen. Sinnvoll ist es, die installierte Version zu prüfen und verfügbare Sicherheitsupdates einzuspielen. VirtualBox 7.2.24 enthält laut [Versionshinweisen](https://www.virtualbox.org/wiki/Changelog) sicherheitsbezogene Korrekturen.

Falls Oracle die Pflege künftig einschränken sollte, könnten fehlende Sicherheits- und Kompatibilitätsupdates zum Problem werden. Auf [Linux](https://oliverjessner.at/category/linux/) betrifft das auch die Kernelmodule von VirtualBox: Nach einem Kernelupdate können Anpassungen nötig sein, damit virtuelle Maschinen weiterhin starten. Ob und wann solche Anpassungen ausbleiben, ist derzeit offen.

Für wichtige virtuelle Maschinen empfiehlt sich unabhängig davon ein Backup der virtuellen Festplatten und der zugehörigen Konfiguration. Wer einen Wechsel vorbereitet, sollte außerdem prüfen, ob sich die verwendeten Images und Einstellungen mit der gewählten Alternative übernehmen lassen.

## Wie lange unterstützt Oracle VirtualBox?

In seinen [Support-Richtlinien](https://www.oracle.com/a/ocom/docs/lifetime-support-policy-oracle-and-sun.pdf) führt Oracle für VirtualBox 7.x Premier Support bis Oktober 2027 auf. Die Angabe betrifft den Supportrahmen von Oracle; welche Leistungen im Einzelfall verfügbar sind, hängt unter anderem vom jeweiligen Vertrag ab. Aus dem Datum allein lässt sich nicht ableiten, welche neuen Funktionen oder Aktualisierungen Oracle bis dahin veröffentlicht.

## Welche Alternativen gibt es zu VirtualBox?

Unter Windows ist VMware Workstation Pro eine mögliche Alternative. Die Software ist seit November 2024 auch für die kommerzielle Nutzung kostenlos. Microsofts Hyper-V kommt ebenfalls infrage, sofern die verwendete Windows-Version und die Hardware die Funktion unterstützen.

Unter Linux bietet sich KVM als Grundlage für virtuelle Maschinen an. Grafische Programme wie virt-manager oder GNOME Boxes erleichtern die Verwaltung. Für den Umstieg lohnt sich ein Test mit einer Kopie der virtuellen Maschine: Unterschiede bei virtueller Hardware, Netzwerk und Festplattenformat können Anpassungen im Gastsystem erforderlich machen.

Da VirtualBox als [Open-Source](https://oliverjessner.at/category/open-source/)-Software entwickelt wird, wäre grundsätzlich auch eine Fortführung durch die Community denkbar. Ob sich dafür Entwicklerinnen und Entwickler finden und wie ein solches Projekt organisiert würde, ist derzeit allerdings nicht bekannt.
