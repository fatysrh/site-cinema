// Validation simple du formulaire de contact (C2)

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-contact");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("contact-nom").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const sujet = document.getElementById("contact-sujet").value;
    const message = document.getElementById("contact-message").value.trim();

    let valide = true;

    // Effacer les anciens messages
    document.getElementById("err-nom").textContent = "";
    document.getElementById("err-email").textContent = "";
    document.getElementById("err-sujet").textContent = "";
    document.getElementById("err-message").textContent = "";
    document.getElementById("contact-succes").hidden = true;

    if (nom.length < 2) {
      document.getElementById("err-nom").textContent = "Entrez votre nom (2 caractères minimum).";
      valide = false;
    }
    if (!email.includes("@") || !email.includes(".")) {
      document.getElementById("err-email").textContent = "Entrez une adresse email valide.";
      valide = false;
    }
    if (sujet === "") {
      document.getElementById("err-sujet").textContent = "Choisissez un sujet.";
      valide = false;
    }
    if (message.length < 10) {
      document.getElementById("err-message").textContent = "Le message doit contenir au moins 10 caractères.";
      valide = false;
    }

    if (valide) {
      document.getElementById("contact-succes").hidden = false;
      form.reset();
    }
  });
});
