document.addEventListener("DOMContentLoaded", function () {

  // --- Sélection des éléments du DOM ---
  const form           = document.querySelector("#comment");
  const inputNom       = document.querySelector("#nom");
  const inputTexte     = document.querySelector("#commentaire");
  const messageErreur  = document.querySelector("#message-erreur");
  const messageErreurb = document.querySelector("#message-erreurb");
  const listComments   = document.querySelector("#comments-list");

  // --- Écouter la soumission du formulaire ---
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom   = inputNom.value.trim();
    const texte = inputTexte.value.trim();

    // Validation nom
    if (nom.length < 2) {
      messageErreur.textContent = "Le nom doit contenir au moins 2 caractères.";
      messageErreur.hidden = false;
      return;
    }
    messageErreur.hidden = true;

    // Validation commentaire
    if (texte.length < 10) {
      messageErreurb.textContent = "Le commentaire doit contenir au moins 10 caractères.";
      messageErreurb.hidden = false;
      return;
    }
    messageErreurb.hidden = true;

  // Tout est valide — on crée le commentaire

    // 1. Créer les éléments
    const li      = document.createElement("li");
    const auteur  = document.createElement("p");
    const texteP  = document.createElement("p");
    const bouton  = document.createElement("button");

    // 2. Remplir leur contenu
    auteur.textContent = nom;
    auteur.classList.add("comment-author");

    texteP.textContent = texte;
    texteP.classList.add("comment-text");

    bouton.textContent = "🗑️ Supprimer";
    bouton.classList.add("comment-delete");

    // 3. Brancher le bouton Supprimer
    bouton.addEventListener("click", function () {
      li.remove();
    });

    // 4. Assembler la carte
    li.appendChild(auteur);
    li.appendChild(texteP);
    li.appendChild(bouton);

    // 5. Ajouter la carte en haut de la liste
    listComments.prepend(li);

    // 6. Réinitialiser le formulaire
    form.reset();
  }); // fin addEventListener submit
}); // fin DOMContentLoaded