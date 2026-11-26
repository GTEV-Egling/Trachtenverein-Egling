// Hier die Menüpunkte pflegen. „direkt“ zeigt einen Link zusätzlich in der Kopfzeile.
// Auf schmalen Bildschirmen bleibt davon der Vereinskalender sichtbar.
(() => {
  const bereiche = [
    { titel: "Termine & Proben", links: [
      { text: "Termine", ziel: "index.html#termine", direkt: true, kalender: true },
      { text: "Proben", ziel: "proben.html", direkt: true },
      { text: "D’erste Prob", ziel: "index.html#jugend" }
    ] },
    { titel: "Unser Verein", links: [
      { text: "Vorstandschaft", ziel: "vorstandschaft.html" },
      { text: "Unser Gschicht", ziel: "chronik.html" },
      { text: "Unser Tracht", ziel: "tracht.html" },
      { text: "Satzung", ziel: "satzung.html" }
    ] },
    { titel: "Theater & Fest", links: [
      { text: "Theater & Fest im Überblick", ziel: "index.html#theater" },
      { text: "S’Theaterstück", ziel: "theater.html" },
      { text: "Rückblicke", ziel: "rueckblicke.html" },
      { text: "Buidl", ziel: "buidl.html" }
    ] },
    { titel: "Kontakt & Auskunft", links: [
      { text: "Kontakt", ziel: "kontakt.html", direkt: true },
      { text: "Impressum", ziel: "impressum.html" },
      { text: "Datenschutz", ziel: "datenschutz.html" }
    ] }
  ];

  const nav = document.querySelector(".hauptnav");
  const schalter = document.createElement("button");
  schalter.type = "button";
  schalter.className = "menuschalter";
  schalter.textContent = "Menü";
  schalter.setAttribute("aria-expanded", "false");
  schalter.setAttribute("aria-controls", "vereinsmenue");

  const menue = document.createElement("div");
  menue.id = "vereinsmenue";
  menue.hidden = true;
  const direktlinks = [];
  function linkZu(eintrag) {
    const link = document.createElement("a");
    link.href = eintrag.ziel;
    link.textContent = eintrag.text;
    if (!link.hash && link.pathname === location.pathname) link.setAttribute("aria-current", "page");
    return link;
  }

  for (const bereich of bereiche) {
    const gruppe = document.createElement("section");
    const titel = document.createElement("h2");
    titel.textContent = bereich.titel;
    gruppe.append(titel);
    for (const eintrag of bereich.links) {
      gruppe.append(linkZu(eintrag));
      if (eintrag.direkt) {
        const link = linkZu(eintrag);
        link.className = eintrag.kalender ? "kalenderlink" : "direktlink";
        direktlinks.push(link);
      }
    }
    menue.append(gruppe);
  }
  nav.replaceChildren(...direktlinks, schalter, menue);

  function aufklappen(offen) {
    menue.hidden = !offen;
    schalter.setAttribute("aria-expanded", String(offen));
  }
  schalter.addEventListener("click", () => aufklappen(menue.hidden));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menue.hidden) {
      aufklappen(false);
      schalter.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) || event.target.closest("a")) aufklappen(false);
  });
  nav.addEventListener("focusout", event => {
    if (!nav.contains(event.relatedTarget)) aufklappen(false);
  });
  window.addEventListener("pageshow", () => aufklappen(false));
})();
