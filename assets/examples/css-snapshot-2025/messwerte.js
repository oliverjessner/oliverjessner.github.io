// Die Vorschau darf die gemeldeten Systemeinstellungen nicht verändern.
const werte = document.querySelector(".werte");
for (const eintrag of werte.querySelectorAll("li")) {
    const anfrage = matchMedia(eintrag.querySelector("code").textContent);
    const antwort = eintrag.querySelector("strong");
    const aktualisieren = () => {
        antwort.textContent = anfrage.matches ? "trifft zu" : "kein Treffer";
    };
    anfrage.addEventListener("change", aktualisieren);
    aktualisieren();
}
werte.hidden = false;
