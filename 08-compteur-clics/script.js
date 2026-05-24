// Je sélectionne l'élément qui affiche le compteur
const countElement = document.getElementById("count");
// Je sélectionne le bouton de clic
const clickButton = document.getElementById("clickButton");
// Je initialise le compteur
let count = 0;
// Fonction pour afficher la valeur du compteur
function renderCount() {
  countElement.textContent = count;
}
// Je gère le clic sur le bouton
clickButton.addEventListener("click", () => {
  count += 1;
  renderCount();
});
// J'affiche la valeur initiale
renderCount();
