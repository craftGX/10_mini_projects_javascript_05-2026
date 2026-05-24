// Je sélectionne l'élément où le texte va s'afficher
const textElement = document.getElementById("text");
// Je définis le texte à afficher caractère par caractère
const message = "Bienvenue dans l'effet de frappe JavaScript !";
// Je définis l'index initial du caractère
let index = 0;
// Fonction qui ajoute un caractère à la fois
function typeWriter() {
  if (index < message.length) {
    textElement.textContent += message.charAt(index);
    index += 1;
    setTimeout(typeWriter, 100);
  }
}
// Je lance l'effet de frappe au chargement de la page
typeWriter();
