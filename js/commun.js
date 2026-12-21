// Fonctions communes a toutes les pages : menu mobile (C1) et modale bande-annonce (C9)

// Attendre que la page soit chargee
document.addEventListener("DOMContentLoaded", function () {
  // C1 : ouvrir / fermer le menu mobile
  const btnBurger = document.getElementById("btn-burger");
  const menuLiens = document.getElementById("menu-liens");

  if (btnBurger && menuLiens) {
    btnBurger.addEventListener("click", function () {
      menuLiens.classList.toggle("ouvert");
    });
  }

  // C9 : fermeture de la modale par le bouton ou le fond
  const modale = document.getElementById("modale-ba");
  const btnFermer = document.getElementById("btn-fermer-ba");

  if (btnFermer) {
    btnFermer.addEventListener("click", fermerBandeAnnonce);
  }

  if (modale) {
    modale.addEventListener("click", function (event) {
      if (event.target === modale) {
        fermerBandeAnnonce();
      }
    });
  }

  // C9 : fermeture avec la touche Echap
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      fermerBandeAnnonce();
    }
  });

  // Lier automatiquement les boutons ayant data-video
  const boutonsBa = document.querySelectorAll("[data-video]");
  for (let i = 0; i < boutonsBa.length; i++) {
    boutonsBa[i].addEventListener("click", function () {
      ouvrirBandeAnnonce(this.dataset.video, this.dataset.titre);
    });
  }
});

// Ouvre la fenetre modale et charge la video dans l'iframe
function ouvrirBandeAnnonce(url, titre) {
  const modale = document.getElementById("modale-ba");
  const iframe = document.getElementById("iframe-ba");
  const titreEl = document.getElementById("titre-ba");

  if (!modale || !iframe) return;

  iframe.src = url;
  if (titreEl) {
    titreEl.textContent = titre || "Bande-annonce";
  }
  modale.hidden = false;
}

// Ferme la modale et vide src pour arreter la video
function fermerBandeAnnonce() {
  const modale = document.getElementById("modale-ba");
  const iframe = document.getElementById("iframe-ba");

  if (!modale || !iframe) return;

  modale.hidden = true;
  iframe.src = "";
}
