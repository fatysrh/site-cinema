// Page catalogue : filtre par genre (C4) et recherche par titre (C5)

let genreActif = "Tous";

document.addEventListener("DOMContentLoaded", function () {
  creerBoutonsGenres();
  afficherFilms();

  const champRecherche = document.getElementById("recherche-film");
  champRecherche.addEventListener("input", afficherFilms);
});

// Recupere les genres uniques et cree les boutons de filtre
function creerBoutonsGenres() {
  const conteneur = document.getElementById("liste-genres");
  const genres = ["Tous"];

  for (let i = 0; i < CINEMA_DATA.films.length; i++) {
    const genre = CINEMA_DATA.films[i].genre;
    if (!genres.includes(genre)) {
      genres.push(genre);
    }
  }

  for (let i = 0; i < genres.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-filtre";
    btn.textContent = genres[i];

    if (genres[i] === genreActif) {
      btn.classList.add("actif");
    }

    btn.addEventListener("click", function () {
      genreActif = genres[i];

      const tousLesBtns = conteneur.querySelectorAll(".btn-filtre");
      for (let j = 0; j < tousLesBtns.length; j++) {
        tousLesBtns[j].classList.remove("actif");
      }
      btn.classList.add("actif");

      afficherFilms();
    });

    conteneur.appendChild(btn);
  }
}

// Affiche les films selon le genre choisi et le texte recherche
function afficherFilms() {
  const grille = document.getElementById("grille-films");
  const compteur = document.getElementById("compteur-films");
  const recherche = document.getElementById("recherche-film").value.trim().toLowerCase();

  grille.innerHTML = "";
  let nb = 0;

  for (let i = 0; i < CINEMA_DATA.films.length; i++) {
    const film = CINEMA_DATA.films[i];
    const okGenre = genreActif === "Tous" || film.genre === genreActif;
    const okTitre = film.titre.toLowerCase().includes(recherche);

    if (okGenre && okTitre) {
      nb++;
      const carte = document.createElement("article");
      carte.className = "carte-film";
      carte.innerHTML =
        '<div class="affiche-boite">' +
          '<img src="' + film.affiche + '" alt="Affiche de ' + film.titre + '">' +
          '<div class="affiche-overlay">' +
            '<span class="badge">' + film.genre + ' · ' + film.duree + '</span>' +
            '<p>' + film.synopsis + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="carte-infos">' +
          '<h3>' + film.titre + '</h3>' +
          '<p class="carte-meta">' + film.genre + ' · ' + film.duree + '</p>' +
          '<span class="badge">' + film.classification + '</span>' +
          '<a href="film.html?id=' + film.id + '" class="btn btn-rouge btn-petit">Détails</a>' +
        '</div>';
      grille.appendChild(carte);
    }
  }

  if (nb === 0) {
    grille.innerHTML = "<p>Aucun film ne correspond à votre recherche.</p>";
  }
  compteur.textContent = nb + " film(s) affiché(s)";
}
