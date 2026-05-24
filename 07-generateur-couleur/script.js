// Je sélectionne le bouton de génération
const generateButton = document.getElementById("generateButton");
// Je sélectionne la zone de couleur
const colorBox = document.getElementById("colorBox");
// Fonction pour générer une valeur hexadécimale aléatoire
function randomHexColor() {
  const hex = Math.floor(Math.random() * 16777215).toString(16);
  return `#${hex.padStart(6, "0")}`;
}
// Fonction pour mettre à jour l'interface avec la nouvelle couleur
function applyColor() {
  const color = randomHexColor();
  colorBox.textContent = color;
  colorBox.style.background = color;
  colorBox.style.color = "#ffffff";
}
// J'écoute le clic du bouton de génération
generateButton.addEventListener("click", applyColor);
// J'applique une couleur initiale au chargement
applyColor();
