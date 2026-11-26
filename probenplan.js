// Beim Planwechsel PDF und gleichnamige PNG-Vorschau gemeinsam austauschen.
const aktuellePlanDatei = "probenplaene/probenplan.pdf";

if (aktuellePlanDatei) {
  const link = document.querySelector("#plan-pdf");
  link.href = aktuellePlanDatei;
  link.hidden = false;
  const vorschau = document.querySelector("#plan-bild");
  const bild = vorschau.querySelector("img");
  vorschau.href = aktuellePlanDatei.replace(/\.pdf$/i, ".png");
  bild.addEventListener("load", () => { vorschau.hidden = false; });
  bild.src = vorschau.href;
  document.querySelector("#plan-status").textContent =
    "Schau im Plan bei deiner Gruppe nach, wann und wo ma uns treffn.";
}
