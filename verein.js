const fotos = [
  {datei: "festzug.jpg", titel: "Beim Trachten- und Schützenzug · 2018", alt: "Unsere Trachtler beim Trachten- und Schützenzug 2018"},
  {datei: "pfingstritt.jpg", titel: "Beim Pfingstritt in Dettenhausen · 2017", alt: "Beim Dettenhausener Pfingstritt 2017"},
  {datei: "jugend.jpg", titel: "Beim Gaujugendtag · 2018", alt: "Beim Gaujugendtag 2018"}
];
const bild = document.querySelector("#albumfoto");
const titel = document.querySelector("#bildtitel");
let position = 0;
function wechsleFoto(schritt) {
  position = (position + schritt + fotos.length) % fotos.length;
  const foto = fotos[position];
  bild.src = "bilder/" + foto.datei;
  bild.alt = foto.alt;
  titel.textContent = foto.titel;
}
document.querySelector("#zurueck").addEventListener("click", () => wechsleFoto(-1));
document.querySelector("#weiter").addEventListener("click", () => wechsleFoto(1));
document.querySelector(".controls").hidden = false;

const archiv = document.querySelector("#archiv");
const vorschau = document.querySelector("#vorschau");
const heute = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date());
const datum = eintrag => eintrag.querySelector("time").dateTime;
const eintraege = [...archiv.children].sort((a, b) => datum(a).localeCompare(datum(b)));
for (const eintrag of eintraege) {
  if (datum(eintrag) >= heute) {
    vorschau.append(eintrag);
  } else {
    archiv.prepend(eintrag);
  }
}
vorschau.hidden = !vorschau.childElementCount;
document.querySelector("#leer").hidden = !vorschau.hidden;
document.querySelector("#rueckblick").hidden = !archiv.childElementCount;
