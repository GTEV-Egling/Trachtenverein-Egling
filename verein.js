const fotos = [
  {datei: "festzug.webp", titel: "Beim Trachten- und Schützenzug · 2018", alt: "Unsere Trachtler beim Trachten- und Schützenzug 2018"},
  {datei: "pfingstritt.webp", titel: "Beim Pfingstritt in Dettenhausen · 2017", alt: "Beim Dettenhausener Pfingstritt 2017"},
  {datei: "jugend.webp", titel: "Beim Gaujugendtag · 2018", alt: "Beim Gaujugendtag 2018"}
];
const bild = document.querySelector("#albumfoto");
const titel = document.querySelector("#bildtitel");
let position = 0;
function wechsleFoto(schritt) {
  position = (position + schritt + fotos.length) % fotos.length;
  const foto = fotos[position];
  bild.src = "bilder/vorschau/" + foto.datei;
  bild.alt = foto.alt;
  titel.textContent = foto.titel;
}
document.querySelector("#zurueck").addEventListener("click", () => wechsleFoto(-1));
document.querySelector("#weiter").addEventListener("click", () => wechsleFoto(1));
document.querySelector(".controls").hidden = false;

const vorschau = document.querySelector("#vorschau");
const heute = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date());
const datum = eintrag => eintrag.querySelector("time").dateTime;
const kommendeTermine = [...vorschau.children]
  .filter(eintrag => (eintrag.dataset.bis || datum(eintrag)) >= heute)
  .sort((a, b) => datum(a).localeCompare(datum(b)));
vorschau.replaceChildren(...kommendeTermine);
vorschau.hidden = kommendeTermine.length === 0;
document.querySelector("#leer").hidden = !vorschau.hidden;
