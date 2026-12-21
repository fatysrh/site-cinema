// Page detail d'un film + bonus notation par etoiles

document.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  // Cherche le film demande, sinon prend le premier film
  let film = CINEMA_DATA.films[0];
  for (let i = 0; i < CINEMA_DATA.films.length; i++) {
    if (CINEMA_DATA.films[i].id === id) {
      film = CINEMA_DATA.films[i];
      break;
    }
  }

  // Remplit les informations de la page
  document.title = film.titre + " - Big Screen";
  document.getElementById("film-affiche").src = film.affiche;
  document.getElementById("film-affiche").alt = "Affiche de " + film.titre;
  document.getElementById("film-classif").textContent = film.classification;
  document.getElementById("film-titre").textContent = film.titre;
  document.getElementById("film-realisateur").textContent = film.realisateur;
  document.getElementById("film-acteurs").textContent = film.acteurs.join(", ");
  document.getElementById("film-date").textContent = film.dateSortie;
  document.getElementById("film-genre").textContent = film.genre;
  document.getElementById("film-duree").textContent = film.duree;
  document.getElementById("film-synopsis").textContent = film.synopsis;

  // Boutons d'action
  document.getElementById("btn-ba-film").addEventListener("click", function () {
    ouvrirBandeAnnonce(film.bandeAnnonce, film.titre);
  });
  document.getElementById("lien-horaires").href = "horaires.html?film=" + film.id;
  document.getElementById("lien-reserver").href = "reservation.html?film=" + film.id;

  // Initialiser le systeme de notation par etoiles (localStorage)
  creerNotation(film.id);
});

function creerNotation(filmId) {
  const zone = document.getElementById("etoiles-note");
  const texte = document.getElementById("texte-note");
  const cle = "note_" + filmId;
  let note = Number(localStorage.getItem(cle)) || 0;

  function afficher() {
    const boutons = zone.querySelectorAll(".etoile");
    for (let i = 0; i < boutons.length; i++) {
      if (i < note) {
        boutons[i].classList.add("active");
      } else {
        boutons[i].classList.remove("active");
      }
    }
    if (note > 0) {
      texte.textContent = "Votre note : " + note + " / 5";
    } else {
      texte.textContent = "Aucune note enregistrée.";
    }
  }

  for (let i = 1; i <= 5; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "etoile";
    btn.innerHTML = "&#9733;";
    btn.addEventListener("click", function () {
      note = i;
      localStorage.setItem(cle, note);
      afficher();
    });
    zone.appendChild(btn);
  }

  afficher();
}
