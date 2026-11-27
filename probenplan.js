// PDF und PNG unter demselben Namen austauschen. Der PDF-Link steht in proben.html.
const planLink = document.querySelector("#plan-pdf");
const vorschau = document.querySelector("#plan-bild");
const bild = vorschau.querySelector("img");
vorschau.href = planLink.href.replace(/\.pdf$/i, ".png");
bild.addEventListener("load", () => { vorschau.hidden = false; });
bild.src = vorschau.href;
