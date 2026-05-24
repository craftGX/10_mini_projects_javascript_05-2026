// Je récupère l'élément d'affichage de la calculatrice
const display = document.getElementById("display");
// Je récupère tous les boutons qui ont une valeur de calcul
const buttons = document.querySelectorAll("button[data-value]");
// Je récupère le bouton pour effacer l'affichage
const clearButton = document.getElementById("clear");
// Je récupère le bouton pour calculer le résultat
const equalsButton = document.getElementById("equals");
// Je stocke la chaîne courante affichée
let currentValue = "0";
// Fonction pour mettre à jour l'affichage avec la valeur courante
function updateDisplay() {
  display.value = currentValue;
}
// Je traite le clic sur chaque bouton de valeur
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    if (currentValue === "0" && value !== ".") {
      currentValue = value;
    } else {
      currentValue += value;
    }
    updateDisplay();
  });
});
// Je réinitialise la calculatrice en cliquant sur C
clearButton.addEventListener("click", () => {
  currentValue = "0";
  updateDisplay();
});
// Je calcule le résultat en cliquant sur =
equalsButton.addEventListener("click", () => {
  try {
    const result = eval(currentValue);
    currentValue = String(result);
    updateDisplay();
  } catch (error) {
    currentValue = "Erreur";
    updateDisplay();
    currentValue = "0";
  }
});
