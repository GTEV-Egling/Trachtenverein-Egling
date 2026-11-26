// Beim ersten Plan den Dateipfad eintragen, z. B. "probenplaene/probenplan.pdf".
// Danach reicht es, die PDF unter demselben Namen auszutauschen.
const aktuellePlanDatei = "probenplaene/probenplan.pdf";

if (aktuellePlanDatei) {
  const link = document.querySelector("#plan-pdf");
  link.href = aktuellePlanDatei;
  link.hidden = false;
  document.querySelector("#plan-status").textContent =
    "Schau im Plan bei deiner Gruppe nach, wann und wo ma uns treffn.";
}
