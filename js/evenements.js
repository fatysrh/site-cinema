// Page evenements : compte a rebours (C11) et liste des evenements

document.addEventListener("DOMContentLoaded", function () {
  afficherEvenements();
  demarrerCompteur();
});

function afficherEvenements() {
  const grille = document.getElementById("grille-evenements");

  for (let i = 0; i < CINEMA_DATA.evenements.length; i++) {
    const evt = CINEMA_DATA.evenements[i];
    const carte = document.createElement("article");
    carte.className = "carte-simple";
    carte.innerHTML =
      '<span class="badge">' + evt.categorie + "</span>" +
      "<h3>" + evt.titre + "</h3>" +
      "<p>" + evt.description + "</p>" +
      "<p><strong>Date :</strong> " + evt.date + " · " + evt.heure + "</p>" +
      "<p><strong>Salle :</strong> " + evt.salle + " · <strong>Tarif :</strong> " + evt.tarif + "</p>";
    grille.appendChild(carte);
  }
}

function demarrerCompteur() {
  const ap = CINEMA_DATA.prochaineAvantPremiere;
  const cible = new Date(ap.dateIso).getTime();

  document.getElementById("titre-ap").textContent = ap.titre;
  document.getElementById("message-ap").textContent = "Salle " + ap.salle;

  function mettreAJour() {
    const reste = cible - Date.now();

    if (reste <= 0) {
      document.getElementById("message-ap").textContent = "L'événement a commencé.";
      return;
    }

    const jours = Math.floor(reste / (1000 * 60 * 60 * 24));
    const heures = Math.floor((reste / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((reste / (1000 * 60)) % 60);
    const secondes = Math.floor((reste / 1000) % 60);

    document.getElementById("cd-jours").textContent = String(jours).padStart(2, "0");
    document.getElementById("cd-heures").textContent = String(heures).padStart(2, "0");
    document.getElementById("cd-minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("cd-secondes").textContent = String(secondes).padStart(2, "0");
  }

  mettreAJour();
  setInterval(mettreAJour, 1000);
}
