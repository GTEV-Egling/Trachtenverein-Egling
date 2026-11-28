(() => {
  const terminliste = document.querySelector("#vorschau");
  const heute = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  const datum = eintrag => eintrag.querySelector("time").dateTime;
  const kommendeTermine = [...terminliste.children]
    .filter(eintrag => (eintrag.dataset.bis || datum(eintrag)) >= heute)
    .sort((a, b) => datum(a).localeCompare(datum(b)));
  terminliste.replaceChildren(...kommendeTermine);
  terminliste.hidden = kommendeTermine.length === 0;
  document.querySelector("#leer").hidden = !terminliste.hidden;
})();
