// Page horaires : onglets des jours (C7) et tableau HTML des seances

let jourActif = CINEMA_DATA.jours[0].id;
const paramsUrl = new URLSearchParams(window.location.search);
const filmFiltre = paramsUrl.get("film");

document.addEventListener("DOMContentLoaded", function () {
  creerOngletsJours();
  afficherTableau();
});

// Trouve un film par son identifiant
function trouverFilm(id) {
  for (let i = 0; i < CINEMA_DATA.films.length; i++) {
    if (CINEMA_DATA.films[i].id === id) {
      return CINEMA_DATA.films[i];
    }
  }
  return null;
}

// Cree un bouton par jour de la semaine
function creerOngletsJours() {
  const zone = document.getElementById("onglets-jours");

  for (let i = 0; i < CINEMA_DATA.jours.length; i++) {
    const jour = CINEMA_DATA.jours[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "onglet";
    btn.textContent = jour.label + " (" + jour.date + ")";

    if (jour.id === jourActif) {
      btn.classList.add("actif");
    }

    btn.addEventListener("click", function () {
      jourActif = jour.id;

      const onglets = zone.querySelectorAll(".onglet");
      for (let j = 0; j < onglets.length; j++) {
        onglets[j].classList.remove("actif");
      }
      btn.classList.add("actif");

      afficherTableau();
    });

    zone.appendChild(btn);
  }
}

// Remplit le tbody du tableau avec les seances du jour actif
function afficherTableau() {
  const tbody = document.getElementById("corps-horaires");
  const seances = CINEMA_DATA.horaires[jourActif] || [];
  tbody.innerHTML = "";

  for (let i = 0; i < seances.length; i++) {
    const s = seances[i];
    if (filmFiltre && s.filmId !== filmFiltre) {
      continue;
    }

    const film = trouverFilm(s.filmId);
    const libres = 80 - s.occupees.length;
    const lien =
      "reservation.html?film=" + s.filmId +
      "&jour=" + jourActif +
      "&heure=" + s.heure +
      "&salle=" + encodeURIComponent(s.salle);

    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td><strong>" + s.heure + "</strong></td>" +
      '<td><a href="film.html?id=' + film.id + '">' + film.titre + "</a></td>" +
      '<td><span class="badge">' + s.salle + "</span></td>" +
      "<td>" + s.version + "</td>" +
      "<td>" + libres + " / 80</td>" +
      '<td><a href="' + lien + '" class="btn btn-rouge btn-petit">Réserver</a></td>';
    tbody.appendChild(tr);
  }

  if (tbody.children.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">Aucune séance trouvée pour ce jour.</td></tr>';
  }
}
