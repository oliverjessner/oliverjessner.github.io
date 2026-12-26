// Beide Varianten bleiben als CSS im jeweiligen Beispiel lesbar.
(() => {
    const regeln = document.querySelector("#regeln");
    const standard = regeln.textContent.trim();
    const variante = document.querySelector("#variante")?.content.querySelector("style");
    const wechsel = document.querySelector("#wechsel");
    const quelltext = document.querySelector("#quelltext");

    function aktualisieren() {
        const css = wechsel?.checked ? variante.textContent.trim() : standard;
        regeln.textContent = css;
        quelltext.textContent = css;
    }

    if (wechsel) {
        wechsel.closest("label").hidden = false;
        wechsel.addEventListener("change", aktualisieren);
    }
    aktualisieren();
    quelltext.closest("details").hidden = false;
})();
