---
layout: post
title: 'BunkerBuster: Linux-Sicherheitslücke umgeht IPv6-Firewall-Regeln'
date: 2026-12-30 10:34:00 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - linux
  - security
  - news
description: BunkerBuster kann gesperrte Dienste über IPv6 erreichbar machen. Welche Linux-Systeme betroffen sind und worauf Admins jetzt achten sollten
thumbnail: /assets/images/gen/blog/bunkerbuster-linux-sicherheitsluecke-umgeht-ipv6-firewall-regeln/header_thumbnail.webp
image: /assets/images/gen/blog/bunkerbuster-linux-sicherheitsluecke-umgeht-ipv6-firewall-regeln/header.webp
faq:
  - question: Was ist BunkerBuster?
    answer: BunkerBuster ist eine Sicherheitslücke im Linux-Kernel, die unter bestimmten Bedingungen IPv6-Firewall-Regeln auf dem betroffenen Host umgehen kann. Sie wird als CVE-2026-157642 geführt.
  - question: Sind alle Linux-Server mit IPv6 betroffen?
    answer: Eine Ausnutzung setzt unter anderem voraus, dass fragmentierte IPv6-Pakete einen ungepatchten Host erreichen und dessen Firewall-Konfiguration den Angriff ermöglicht. Ob ein System verwundbar ist, hängt auch vom Update-Stand der Distribution ab.
  - question: Umgeht BunkerBuster auch die SSH-Anmeldung?
    answer: Die Demonstration zeigte, dass ein durch die Host-Firewall gesperrter SSH-Dienst erreichbar wurde. Die Anmeldung selbst erfolgte mit Zugangsdaten.
socialmedia:
  - BunkerBuster kann IPv6-Firewall-Regeln auf Linux-Hosts umgehen und gesperrte Dienste erreichbar machen. Entscheidend sind der Patch-Stand und die Netzwerkkonfiguration.
  - CVE-2026-157642 betrifft die Verarbeitung fragmentierter IPv6-Pakete im Linux-Kernel. Für mehrere Kernel-Zweige gibt es Korrekturen; Distributionen müssen sie gegebenenfalls zurückportieren.
  - Ein gesperrter SSH-Port kann durch BunkerBuster unter bestimmten Bedingungen erreichbar werden. Die SSH-Authentifizierung wird dadurch nicht automatisch umgangen.
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

BunkerBuster kann IPv6-Firewall-Regeln auf Linux-Hosts umgehen und gesperrte Dienste erreichbar machen. Für mehrere Kernel-Zweige gibt es bereits Korrekturen.

## Was die Linux-Sicherheitslücke ermöglicht

Die Sicherheitslücke BunkerBuster betrifft die Verarbeitung fragmentierter IPv6-Pakete im [Linux-Kernel](https://oliverjessner.at/category/linux/). Unter bestimmten Bedingungen können Angreifer dadurch einen Netzwerkdienst erreichen, obwohl die Firewall des betroffenen Hosts externe Verbindungen zu diesem Dienst blockiert.

Ikotas Labs veröffentlichte die Erkenntnisse am 28. Dezember 2026. Die Lücke wird als **CVE-2026-157642** geführt. Die Forschenden demonstrierten das Problem auf Ubuntu und Arch Linux. Die Ausnutzung hängt von der Netzwerkkonfiguration ab und setzt voraus, dass entsprechende IPv6-Pakete den ungepatchten Host erreichen können. [Quelle: Ikotas Labs](https://ikotaslabs.com/news/2026-12-28/)

## Wie BunkerBuster die Firewall umgeht

Die Lücke liegt im Netfilter-Subsystem des Kernels. Es verarbeitet unter anderem Pakete für die Firewall. Beim Zusammensetzen bestimmter fragmentierter IPv6-Pakete kann der Kernel eine falsche Position für den Transport-Header speichern. Dort steht unter anderem der Zielport.

Dadurch können Firewall und TCP-Stack dasselbe Paket unterschiedlich auswerten: Das Paket passt aus Sicht der Firewall zu erlaubtem Verkehr, während der TCP-Stack den tatsächlichen Zielport liest. So kann eine Verbindung zu einem Dienst zustande kommen, den eine Firewall-Regel eigentlich vor externem Zugriff schützen soll. [Quelle: BleepingComputer](https://www.bleepingcomputer.com/news/security/new-bunkerbuster-linux-kernel-flaw-lets-attackers-bypass-firewalls/)

In der Demonstration lief OpenSSH auf einem Ubuntu-Server an TCP-Port 2222. Eine `ip6tables`-Regel verwarf externe Verbindungen zu diesem Port, während bestimmter anderer IPv6-Verkehr erlaubt war. Ein gewöhnlicher Verbindungsversuch lief ins Leere. Über BunkerBuster erhielten die Forschenden dagegen eine Antwort des SSH-Dienstes und meldeten sich als regulärer Benutzer an.

**Die SSH-Authentifizierung wurde dabei nicht umgangen.** Die Demonstration zeigt, dass der Dienst trotz Firewall-Regel erreichbar war. Für die Anmeldung verwendeten die Forschenden Zugangsdaten.

## Welche Systeme betroffen sein können

Der Fehler steckt im Linux-Kernel und kann deshalb grundsätzlich mehrere Distributionen betreffen. Ob ein konkreter Server angreifbar ist, hängt unter anderem von diesen Voraussetzungen ab:

- Der laufende Kernel enthält die Korrektur noch nicht.
- Fragmentierte IPv6-Pakete aus einem nicht vertrauenswürdigen Netz können den Host erreichen.
- Die Firewall-Konfiguration erlaubt Verkehr, der für die Umgehung genutzt werden kann.
- Ein Dienst lauscht auf einer erreichbaren Schnittstelle und wird durch die betroffene Host-Firewall geschützt.

Besonders relevant ist die Lücke für Server, die per IPv6 aus dem Internet erreichbar sind und bei denen die lokale Firewall den Zugriff auf Verwaltungsdienste begrenzen soll. Die Demonstration belegt keine Umgehung von IPv4-Regeln, separaten Firewall-Geräten oder Cloud-Sicherheitsgruppen.

## Welche Kernel-Updates BunkerBuster beheben

Laut [BleepingComputer](https://www.bleepingcomputer.com/news/security/new-bunkerbuster-linux-kernel-flaw-lets-attackers-bypass-firewalls/) ist eine Korrektur in Linux 6.6.166, 6.12.123, 6.18.69, 7.3.10 und 7.4 enthalten. Distributionen können den Patch auch in ältere, weiterhin unterstützte Kernel-Versionen übernehmen.

Die angezeigte Kernel-Versionsnummer allein reicht deshalb nicht aus, um den [Sicherheitsstatus](https://oliverjessner.at/category/security/) zuverlässig zu beurteilen. Maßgeblich sind die Hinweise und Paketversionen der jeweiligen Distribution. Administratoren sollten dort nach CVE-2026-157642 suchen, ein verfügbares Kernel-Update installieren und sicherstellen, dass anschließend der aktualisierte Kernel läuft.

## Was bis zum Update hilft

Wenn ein gepatchter Kernel noch nicht verfügbar ist, kann das Deaktivieren von IPv6 die betroffene IPv6-Verarbeitung als vorübergehende Maßnahme ausschließen. Das kommt allerdings nur infrage, wenn IPv6 auf dem jeweiligen System nicht benötigt wird.

**Achtung:** Das Abschalten kann Anwendungen, Dienste und Container-Netzwerke unterbrechen, die IPv6 oder die IPv6-Loopback-Adresse verwenden. Vor einer Änderung sollten Administratoren die Abhängigkeiten prüfen.

Zusätzlich lohnt sich eine Bestandsaufnahme der Dienste, die auf extern erreichbaren Schnittstellen lauschen. Ein Dienst, der ausschließlich intern benötigt wird, sollte möglichst auch nur auf einer passenden internen Adresse lauschen. Eine vorgeschaltete Zugriffsbeschränkung kann eine weitere Schutzschicht bilden; ihre Wirkung hängt von der konkreten Netzwerkkonfiguration ab.
