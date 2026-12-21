// Page reservation : plan de salle A-H genere avec boucles imbriquees

const RANGEES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const NB_COLONNES = 10;

let jourActif = CINEMA_DATA.jours[0].id;
let indexSeance = 0;
let tarifActif = "normal";
let placesChoisies = [];

document.addEventListener("DOMContentLoaded", function () {
  remplirJours();
  appliquerParametresUrl();
  remplirSeances();
  genererPlanSalle();
  mettreAJourResume();

  document.getElementById("select-jour").addEventListener("change", function () {
    jourActif = this.value;
    indexSeance = 0;
    placesChoisies = [];
    remplirSeances();
    genererPlanSalle();
    mettreAJourResume();
  });

  document.getElementById("select-seance").addEventListener("change", function () {
    indexSeance = Number(this.value);
    placesChoisies = [];
    genererPlanSalle();
    mettreAJourResume();
  });

  // Boutons de tarif (Normal / Etudiant / Enfant)
  const boutonsTarif = document.querySelectorAll(".btn-tarif");
  for (let i = 0; i < boutonsTarif.length; i++) {
    boutonsTarif[i].addEventListener("click", function () {
      tarifActif = this.dataset.tarif;
      for (let j = 0; j < boutonsTarif.length; j++) {
        boutonsTarif[j].classList.remove("actif");
      }
      this.classList.add("actif");
      mettreAJourResume();
    });
  }

  document.getElementById("form-reservation").addEventListener("submit", confirmerReservation);
});

function trouverFilm(id) {
  for (let i = 0; i < CINEMA_DATA.films.length; i++) {
    if (CINEMA_DATA.films[i].id === id) return CINEMA_DATA.films[i];
  }
  return CINEMA_DATA.films[0];
}

function remplirJours() {
  const select = document.getElementById("select-jour");
  for (let i = 0; i < CINEMA_DATA.jours.length; i++) {
    const j = CINEMA_DATA.jours[i];
    const opt = document.createElement("option");
    opt.value = j.id;
    opt.textContent = j.label + " (" + j.date + ")";
    select.appendChild(opt);
  }
}

function appliquerParametresUrl() {
  const params = new URLSearchParams(window.location.search);
  const jour = params.get("jour");
  const film = params.get("film");
  const heure = params.get("heure");

  if (jour && CINEMA_DATA.horaires[jour]) {
    jourActif = jour;
  }
  document.getElementById("select-jour").value = jourActif;

  const seances = CINEMA_DATA.horaires[jourActif];
  for (let i = 0; i < seances.length; i++) {
    if (film && heure && seances[i].filmId === film && seances[i].heure === heure) {
      indexSeance = i;
      return;
    }
    if (film && !heure && seances[i].filmId === film) {
      indexSeance = i;
      return;
    }
  }
}

function remplirSeances() {
  const select = document.getElementById("select-seance");
  const seances = CINEMA_DATA.horaires[jourActif];
  select.innerHTML = "";

  for (let i = 0; i < seances.length; i++) {
    const s = seances[i];
    const film = trouverFilm(s.filmId);
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = s.heure + " - " + film.titre + " (" + s.salle + ")";
    select.appendChild(opt);
  }
  select.value = indexSeance;
}

// Boucles imbriquees : rangees A-H et colonnes 1-10
function genererPlanSalle() {
  const plan = document.getElementById("plan-salle");
  const seance = CINEMA_DATA.horaires[jourActif][indexSeance];
  plan.innerHTML = "";

  // Recuperer les places deja reservees dans localStorage
  const cle = "places_" + jourActif + "_" + seance.filmId + "_" + seance.heure;
  const sauvegardees = JSON.parse(localStorage.getItem(cle) || "[]");
  const occupees = seance.occupees.concat(sauvegardees);

  for (let i = 0; i < RANGEES.length; i++) {
    const rangee = RANGEES[i];

    // Lettre de la rangee
    const label = document.createElement("span");
    label.className = "label-rangee";
    label.textContent = rangee;
    plan.appendChild(label);

    for (let col = 1; col <= NB_COLONNES; col++) {
      // Allee centrale entre la place 5 et la place 6
      if (col === 6) {
        const allee = document.createElement("div");
        plan.appendChild(allee);
      }

      const code = rangee + col;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "siege";
      btn.textContent = col;

      if (occupees.includes(code)) {
        btn.classList.add("occupe");
        btn.disabled = true;
      } else {
        btn.classList.add("libre");
        btn.addEventListener("click", function () {
          if (placesChoisies.includes(code)) {
            placesChoisies = placesChoisies.filter(function (p) { return p !== code; });
            btn.classList.remove("selectionne");
            btn.classList.add("libre");
          } else {
            placesChoisies.push(code);
            btn.classList.remove("libre");
            btn.classList.add("selectionne");
          }
          mettreAJourResume();
        });
      }

      plan.appendChild(btn);
    }
  }
}

function mettreAJourResume() {
  const seance = CINEMA_DATA.horaires[jourActif][indexSeance];
  const film = trouverFilm(seance.filmId);
  const prixUnitaire = CINEMA_DATA.tarifs[tarifActif];
  const total = placesChoisies.length * prixUnitaire;

  document.getElementById("res-film").textContent = film.titre;
  document.getElementById("res-seance").textContent = jourActif + " à " + seance.heure;
  document.getElementById("res-salle").textContent = seance.salle;
  document.getElementById("res-places").textContent = placesChoisies.length > 0 ? placesChoisies.join(", ") : "Aucune";
  document.getElementById("nb-places").textContent = placesChoisies.length;
  document.getElementById("prix-total").textContent = total + " DH";
}

function confirmerReservation(event) {
  event.preventDefault();
  const nom = document.getElementById("res-nom").value.trim();
  const email = document.getElementById("res-email").value.trim();
  const erreur = document.getElementById("res-erreur");
  const succes = document.getElementById("res-succes");

  erreur.textContent = "";
  succes.hidden = true;

  if (placesChoisies.length === 0) {
    erreur.textContent = "Veuillez choisir au moins une place.";
    return;
  }
  if (nom.length < 2) {
    erreur.textContent = "Veuillez saisir votre nom.";
    return;
  }
  if (!email.includes("@")) {
    erreur.textContent = "Veuillez saisir un email valide.";
    return;
  }

  const seance = CINEMA_DATA.horaires[jourActif][indexSeance];
  const cle = "places_" + jourActif + "_" + seance.filmId + "_" + seance.heure;
  const deja = JSON.parse(localStorage.getItem(cle) || "[]");
  localStorage.setItem(cle, JSON.stringify(deja.concat(placesChoisies)));

  const total = placesChoisies.length * CINEMA_DATA.tarifs[tarifActif];
  succes.textContent = "Réservation confirmée pour " + nom + " (" + placesChoisies.join(", ") + " — " + total + " DH).";
  succes.hidden = false;

  placesChoisies = [];
  document.getElementById("form-reservation").reset();
  genererPlanSalle();
  mettreAJourResume();
}
