---
layout: post
title: 'Promise.withResolvers() in JavaScript – Auf Ereignisse warten'
meta_title: 'Promise.withResolvers() in JavaScript mit Beispiel'
date: 2026-12-25 19:11:23 +0100
authors:
    - oliver_jessner
meta_og_type: article
editorial_type: tutorial
categories:
    - ecmascript
    - javascript
    - web-development
description: 'Wie du ein Ereignis mit Promise.withResolvers() und await verarbeitest, einen Timeout einbaust und die Listener zuverlässig entfernst'
thumbnail: /assets/images/gen/blog/promise-withresolvers-in-javascript-auf-ereignisse-warten/header_thumbnail.webp
image: /assets/images/gen/blog/promise-withresolvers-in-javascript-auf-ereignisse-warten/header.webp
image_alt: 'Promises auflösen – eine goldene Tischglocke läutet vor hellblauem Hintergrund'
image_width: 1280
image_height: 720
faq:
    - question: 'Brauche ich Promise.withResolvers() für fetch()?'
      answer: 'Nein. fetch() liefert bereits ein Promise. Du kannst direkt mit await auf die Antwort warten.'
    - question: 'Kann ich ein Promise nach dem Auflösen erneut verwenden?'
      answer: 'Du kannst das Ergebnis mehrfach mit await lesen. Für ein weiteres Ereignis mit einem neuen Ergebnis brauchst du ein neues Promise.'
    - question: 'Was passiert, wenn der Timeout vor dem Ereignis eintritt?'
      answer: 'Im Beispiel lehnt der Timer das Promise ab. Der finally-Block entfernt die Listener. Ein bereits laufender Export arbeitet weiter, sofern er keine eigene Abbruchfunktion erhält.'
socialmedia:
    - 'Der CSV-Export meldet "fertig", dein Code möchte await verwenden. So verbindet Promise.withResolvers() die beiden Seiten, inklusive Fehlerfall und Timeout.'
    - 'Bei zwei Event-Listenern räumt once nur denjenigen auf, der ausgelöst wurde. Ein gemeinsames AbortSignal entfernt auch den zweiten. Ein Beispiel mit Promise.withResolvers().'
    - 'Ein scheinbar überflüssiges await hält hier die Event-Listener aktiv. Ohne dieses await entfernt finally die Listener, bevor das erste Ereignis ankommt.'
news: false
pinned: false
ads: true
---

Ein CSV-Export meldet per Ereignis, wann die Datei bereitsteht. Mit `Promise.withResolvers()` kannst du in JavaScript auf den Dateinamen warten und einen Fehler oder eine Zeitüberschreitung mit `catch` behandeln.

## Was gibt Promise.withResolvers() zurück?

Bei `new Promise((resolve, reject) => { /* … */ })` stehen dir `resolve` und `reject` zunächst nur im Funktionskörper zur Verfügung. [Promise.withResolvers()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers) gibt dir beide Funktionen zusammen mit dem neuen Promise als Objekt zurück.

```javascript
const { promise, resolve, reject } = Promise.withResolvers();

resolve("messwerte.csv");
reject(new Error("Zu spät"));

console.log(await promise); // "messwerte.csv"
```

Der erste Aufruf legt hier den Dateinamen fest. Das spätere `reject()` bleibt wirkungslos. Du kannst deshalb verschiedene Ereignisse mit demselben Promise verbinden. Für die folgenden Beispiele genügt eine Browserkonsole mit Unterstützung für die Methode aus [ECMAScript 2024](https://oliverjessner.at/category/ecmascript/) und `await` auf oberster Ebene.

## Auf ein Ereignis mit Timeout warten

Angenommen, jeder Export hat ein eigenes `EventTarget`. Bei Erfolg liefert das Ereignis `"fertig"` den Dateinamen im Feld `detail`. Das Ereignis `"fehler"` liefert dort ein `Error`-Objekt. Bleiben beide Meldungen aus, endet das Warten nach einem einstellbaren Zeitlimit.

```javascript
async function warteAufExport(auftrag, limitMs = 5000) {
    const { promise, resolve, reject } = Promise.withResolvers();
    const controller = new AbortController();
    const optionen = { once: true, signal: controller.signal };

    const timer = setTimeout(() => {
        reject(new Error("Zeitlimit für den Export erreicht"));
    }, limitMs);

    try {
        auftrag.addEventListener("fertig", e => resolve(e.detail), optionen);
        auftrag.addEventListener("fehler", e => reject(e.detail), optionen);
        return await promise;
    } finally {
        clearTimeout(timer);
        controller.abort();
    }
}
```

Die beiden Listener behalten über [JavaScript-Closures](https://oliverjessner.at/blog/2026-01-14-javascript-wie-closures-funktionieren-und-warum-sie-so-nuetzlich-sind/) Zugriff auf `resolve` und `reject`. Das `await` hinter `return` bestimmt, wie lange sie registriert bleiben. Erst wenn das Promise erfüllt oder abgelehnt wird, verlässt die Funktion den `try`-Block. Bei `return promise` würde `finally` sofort laufen und die Listener entfernen, bevor der Export etwas melden kann.

Auch `once: true` allein reicht zum Aufräumen nicht. Nach einem Erfolg wäre der Listener für Fehler noch registriert. Durch das [gemeinsame AbortSignal](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) entfernt `controller.abort()` alle verbliebenen Listener dieses Aufrufs.

## Warum die Reihenfolge beim Start zählt

Mit einem `CustomEvent` lässt sich ein sehr schneller Export simulieren. Rufe zuerst `warteAufExport()` auf und löse danach das Ereignis aus.

```javascript
const auftrag = new EventTarget();
const datei = warteAufExport(auftrag);

auftrag.dispatchEvent(new CustomEvent("fertig", {
    detail: "messwerte.csv"
}));

console.log(await datei); // "messwerte.csv"
```

Vertauschst du den Aufruf von `warteAufExport()` und `dispatchEvent()`, läuft der Timer ab. [dispatchEvent() ruft die registrierten Listener synchron auf](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/dispatchEvent). Wer sich erst danach anmeldet, hat die Meldung verpasst.

Um den Fehlerpfad auszuprobieren, kannst du bei einem neuen Auftrag `"fehler"` und `detail: new Error("Export fehlgeschlagen")` übergeben. Den Timeout erreichst du am einfachsten, indem du gar kein Ereignis auslöst.

```javascript
try {
    await warteAufExport(new EventTarget(), 50);
} catch (fehler) {
    console.log(fehler.message); // "Zeitlimit für den Export erreicht"
}
```

Das Zeitlimit beendet nur das Warten. Soll der Export selbst stoppen, braucht die Exportfunktion eine eigene Möglichkeit zum Abbruch. Und wenn mehrere Aufträge ihre Ergebnisse über dasselbe EventTarget melden, musst du sie vor dem Auflösen über eine Auftrags-ID auseinanderhalten. Ein ungefilterter Listener mit `once: true` würde schon auf die erste fremde Meldung reagieren.

Anders liegt der Fall bei einem Worker, der seinen Fortschritt in gemeinsamen Speicher schreibt. Dann kannst du [mit Atomics.waitAsync() direkt auf das Signal im Speicher warten](https://oliverjessner.at/blog/2026-12-25-atomics-waitasync-auf-einen-javascript-worker-warten/).
