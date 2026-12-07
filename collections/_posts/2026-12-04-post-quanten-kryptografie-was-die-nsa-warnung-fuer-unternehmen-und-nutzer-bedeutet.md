---
layout: post
title: 'Post-Quanten-Kryptografie: Was die NSA-Warnung für Unternehmen und Nutzer bedeutet'
date: 2026-12-04 11:39:12 +0100
authors:
  - oliver_jessner
meta_og_type: article
categories:
  - computer-stuff
  - software-engineering
  - KI
  - Privacy
  - security
description: Die NSA drängt zur Post-Quanten-Kryptografie. Was ist über die Warnung bekannt und welche Schritte sind jetzt sinnvoll?
thumbnail: /assets/images/gen/blog/post-quanten-kryptografie-was-die-nsa-warnung-fuer-unternehmen-und-nutzer-bedeutet/header_thumbnail.webp
image: /assets/images/gen/blog/post-quanten-kryptografie-was-die-nsa-warnung-fuer-unternehmen-und-nutzer-bedeutet/header.webp
faq:
  - question: Ist RSA bereits geknackt?
    answer: Die US-Behörden sehen nach ihrer aktuellen Einschätzung keine unmittelbare und weitreichende Bedrohung für die betroffenen kryptografischen Verfahren. Details zu den gemeldeten Entdeckungen sind nicht öffentlich.
  - question: Was ist Post-Quanten-Kryptografie?
    answer: Post-Quanten-Kryptografie umfasst Verfahren, die auch Angriffen mit leistungsfähigen Quantencomputern standhalten sollen und auf herkömmlichen Computern ausgeführt werden.
  - question: Was sollten Unternehmen jetzt tun?
    answer: Unternehmen sollten ihre eingesetzten kryptografischen Verfahren erfassen, sensible Systeme priorisieren und die Umstellung mit Herstellern und Dienstleistern planen.
socialmedia:
  - Die NSA drängt auf eine schnellere Umstellung auf Post-Quanten-Kryptografie. Was über die Warnung bekannt ist und was Unternehmen jetzt prüfen können.
  - Ist RSA geknackt? Die aktuelle Einschätzung der US-Behörden spricht nicht für eine unmittelbare, weitreichende Bedrohung. Die Migration bleibt trotzdem eine langfristige Aufgabe.
  - 'Post-Quanten-Kryptografie betrifft mehr als Websites: Auch VPNs, Software-Signaturen und langlebige Daten gehören in den Migrationsplan.'
news: true
pinned: false
ads: true
image_width: 1280
image_height: 720
---

Die NSA empfiehlt eine schnellere Umstellung auf Post-Quanten-Kryptografie. Was hinter der Warnung steckt und welche Schritte für Unternehmen und Privatpersonen sinnvoll sind.

## Warum die NSA zur Post-Quanten-Kryptografie rät

Die US-amerikanische National Security Agency, kurz NSA, hat am 2. Dezember 2026 dazu aufgerufen, die Umstellung auf Post-Quanten-Kryptografie zu beschleunigen. Die [Empfehlung der NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) richtet sich unmittelbar an Betreiber und Anbieter von US-Systemen, die für die nationale Sicherheit relevant sind.

Als Grund nennt die Behörde unter anderem Erkenntnisse, die Unternehmen aus der Forschung an fortgeschrittener [KI](https://oliverjessner.at/category/KI/) der US-Regierung vertraulich mitgeteilt haben. Diese beträfen die Sicherheit einiger heute verwendeter kryptografischer Systeme. Welche Erkenntnisse das sind und welche Verfahren sie betreffen, lässt die Mitteilung offen.

Die Warnung ist auch für andere Organisationen ein Anlass, ihre Planung zu überprüfen. Sie bedeutet aber nicht, dass alle Unternehmen denselben Fristen unterliegen oder ihre Systeme über Nacht umbauen müssen.

## Ist die heutige Verschlüsselung bereits geknackt?

Nach der [gemeinsamen Einschätzung von NSA, CISA und dem Office of the National Cyber Director](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) stellen die jüngsten Fortschritte keine unmittelbare und weitreichende Bedrohung für die angesprochene Kryptografie dar.

Das ist eine wichtige Einordnung: Aus den öffentlich verfügbaren Angaben lässt sich nicht ableiten, dass RSA oder Verfahren auf Basis elliptischer Kurven allgemein gebrochen wurden. Ebenso wenig ist öffentlich geklärt, welche Rolle KI bei den vertraulich gemeldeten Erkenntnissen genau spielt.

[Ars Technica](https://arstechnica.com/security/2026/12/nsa-advises-immediate-transition-to-quantum-safe-crypto-what-you-should-know/) beschreibt die Warnung deshalb als Aufforderung, eine bereits bekannte Umstellung zügiger anzugehen. Die neue Mitteilung setzt einen dringlicheren Ton, nennt laut dem Bericht aber keine neuen Fristen gegenüber den Vorgaben aus dem Juni.

Für bestimmte besonders schützenswerte US-Bundessysteme sieht das [damalige Regierungsdokument](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf) die Umstellung der Schlüsselvereinbarung bis Ende 2030 und der digitalen Signaturen bis Ende 2031 vor. Diese Vorgaben sind nicht automatisch allgemeine Fristen für private Unternehmen.

## Was bedeutet Post-Quanten-Kryptografie?

Post-Quanten-Kryptografie, häufig mit PQC abgekürzt, bezeichnet kryptografische Verfahren, die auch gegen Angriffe mit ausreichend leistungsfähigen Quantencomputern schützen sollen. Sie laufen auf herkömmlichen Computern. Für ihren Einsatz ist also kein eigener Quantencomputer nötig.

Der Hintergrund: Ein ausreichend großer und fehlertoleranter Quantencomputer könnte bestimmte mathematische Probleme lösen, auf deren Schwierigkeit heute verbreitete Verfahren wie RSA und Elliptic Curve Cryptography, kurz ECC, beruhen. Betroffen wären unter anderem Verfahren zur Schlüsselvereinbarung und digitale Signaturen. Wann ein solcher Computer verfügbar sein wird, ist offen.

Das US-Standardisierungsinstitut NIST hat bereits [erste Standards für Post-Quanten-Kryptografie](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) veröffentlicht. Dazu gehören ML-KEM für die Schlüsselvereinbarung und ML-DSA für digitale Signaturen. Die Standards bieten eine Grundlage für die Umstellung, garantieren aber für sich allein noch keine sichere Anwendung: Auch Implementierung, Konfiguration und Schlüsselverwaltung müssen stimmen.

## Warum sich die Umstellung nicht aufschieben lässt

Kryptografie steckt an vielen Stellen, die im Alltag selten sichtbar sind: in HTTPS-Verbindungen, VPNs, Software-Updates, Zertifikaten und internen Diensten. Eine Organisation muss zunächst wissen, welche Verfahren sie wo einsetzt und welche Abhängigkeiten zu Herstellern bestehen.

Hinzu kommt das Risiko "heute sammeln, später entschlüsseln". Dabei werden verschlüsselte Daten bereits jetzt aufgezeichnet, um sie möglicherweise später mit leistungsfähigeren Verfahren zu entschlüsseln. Besonders relevant ist das für Informationen, die lange vertraulich bleiben müssen. Eine spätere Umstellung kann bereits aufgezeichnete Verbindungen nicht nachträglich schützen.

Digitale Signaturen stellen eine andere Aufgabe dar: Hier geht es etwa darum, die Herkunft und Unverändertheit von Software oder Dokumenten zu prüfen. Auch dafür müssen Anwendungen, Zertifikate und Prüfprozesse vorbereitet werden.

## Was Unternehmen und Website-Betreiber tun können

Ein sinnvoller Anfang ist eine Bestandsaufnahme. Dazu gehört, Anwendungen, Schnittstellen und Geräte zu erfassen, die kryptografische Verfahren verwenden. Anschließend lassen sich Systeme nach Schutzbedarf, Lebensdauer und Abhängigkeiten priorisieren. Besonders langlebige vertrauliche Daten und schwer aktualisierbare Geräte verdienen dabei früh Aufmerksamkeit.

Für Websites ist TLS ein praktischer Einstiegspunkt. Betreiber können prüfen, ob ihr Server oder vorgeschalteter Dienst TLS 1.3 und eine hybride Post-Quanten-Schlüsselvereinbarung unterstützt. "Hybrid" bedeutet hier, dass ein klassisches Verfahren und ein Post-Quanten-Verfahren kombiniert werden.

Der [RFC 10024](https://datatracker.ietf.org/doc/html/rfc10024) beschreibt dafür Gruppen wie `X25519MLKEM768`. Ob sich eine solche Gruppe aktivieren lässt, hängt von der eingesetzten Server-Software und dem Hosting-Anbieter ab. Außerdem müssen beide Seiten der Verbindung sie unterstützen, damit sie ausgehandelt wird.

**Wichtig:** Ein hybrider Schlüsselaustausch schützt diesen Teil der Verbindung. Er stellt nicht automatisch Zertifikate, digitale Signaturen oder andere Anwendungen auf Post-Quanten-Verfahren um. Änderungen an produktiven Systemen sollten deshalb zunächst auf Kompatibilität und Betriebsverhalten getestet werden.

Für Teams in der [Softwareentwicklung](https://oliverjessner.at/category/software-development/) lohnt sich außerdem die Frage, wie leicht sich kryptografische Verfahren künftig austauschen lassen. Wer Bibliotheken, Protokolle und Konfigurationen dokumentiert, kann auf neue Standards oder Sicherheitsprobleme gezielter reagieren.

## Was Privatpersonen tun müssen

Für die meisten Menschen gibt es derzeit keine besondere Einstellung, die sie selbst ändern müssen. Sinnvoll ist weiterhin, Sicherheitsupdates für Betriebssysteme, Browser und Anwendungen zeitnah zu installieren. Ob und wann Post-Quanten-Verfahren verfügbar sind, hängt häufig von den jeweiligen Anbietern ab.

Wer eigene Server oder SSH-Zugänge betreibt, kann zusätzlich in der Dokumentation der eingesetzten Software nachsehen, welche Verfahren unterstützt und standardmäßig verwendet werden. Auch hier gilt: Änderungen zuerst testen, damit bestehende Verbindungen weiterhin funktionieren.

Die NSA-Warnung macht vor allem deutlich, wie lange eine solche Migration dauern kann. Für Organisationen ist jetzt ein guter Zeitpunkt, Zuständigkeiten und einen Plan festzulegen. Für Privatpersonen bleiben regelmäßige Updates der wichtigste praktische Schritt.
