// Je sélectionne le champ de saisie du nombre
const guessInput = document.getElementById("guessInput");
// Je sélectionne le bouton de vérification
const guessButton = document.getElementById("guessButton");
// Je sélectionne l'élément d'affichage du message
const messageElement = document.getElementById("message");
// Je génère un nombre aléatoire entre 1 et 100
const secretNumber = Math.floor(Math.random() * 100) + 1;
// Fonction pour afficher un message à l'utilisateur
function showMessage(text) {
  messageElement.textContent = text;
}
// Je gère le clic sur le bouton de vérification
guessButton.addEventListener("click", () => {
  const guess = Number(guessInput.value);
  if (!guess || guess < 1 || guess > 100) {
    showMessage("Veuillez entrer un nombre entre 1 et 100.");
    return;
  }
  if (guess === secretNumber) {
    showMessage("Bravo ! Tu as trouvé le bon nombre.");
  } else if (guess < secretNumber) {
    showMessage("C’est plus grand. Essaie encore.");
  } else {
    showMessage("C’est plus petit. Essaie encore.");
  }
});
