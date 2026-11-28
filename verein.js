const fotos = [
  {datei: "festzug", breite: 1600, titel: "Beim Trachten- und Schützenzug · 2018", alt: "Unsere Trachtler beim Trachten- und Schützenzug 2018"},
  {datei: "pfingstritt", breite: 2048, titel: "Beim Pfingstritt in Dettenhausen · 2017", alt: "Beim Dettenhausener Pfingstritt 2017"},
  {datei: "jugend", breite: 1600, titel: "Beim Gaujugendtag · 2018", alt: "Beim Gaujugendtag 2018"}
];
const bild = document.querySelector("#albumfoto");
const titel = document.querySelector("#bildtitel");
let position = 0;
function wechsleFoto(schritt) {
  position = (position + schritt + fotos.length) % fotos.length;
  const foto = fotos[position];
  bild.srcset = `bilder/vorschau/${foto.datei}.webp 900w, bilder/${foto.datei}.jpg ${foto.breite}w`;
  bild.src = `bilder/${foto.datei}.jpg`;
  bild.alt = foto.alt;
  titel.textContent = foto.titel;
}
document.querySelector("#zurueck").addEventListener("click", () => wechsleFoto(-1));
document.querySelector("#weiter").addEventListener("click", () => wechsleFoto(1));
document.querySelector(".controls").hidden = false;
