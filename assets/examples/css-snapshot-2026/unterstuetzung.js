// Der Parser prüft die Syntax unabhängig vom aktuellen Zustand im Beispiel.
(() => {
    const ausgabe = document.querySelector("[data-css]");
    const ausdruck = ausgabe.dataset.css;
    const erkannt = CSS.supports(ausdruck);
    ausgabe.dataset.erkannt = String(erkannt);
    ausgabe.textContent = erkannt
        ? "Dein Browser akzeptiert " + ausdruck + "."
        : "Dein Browser erkennt " + ausdruck + " in dieser Abfrage nicht. Die Darstellung kann abweichen.";
})();
