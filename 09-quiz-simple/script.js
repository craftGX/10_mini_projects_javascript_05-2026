// Je sélectionne le formulaire du quiz
const quizForm = document.getElementById("quizForm");
// Je sélectionne le bouton de validation
const submitQuiz = document.getElementById("submitQuiz");
// Je sélectionne l'affichage du résultat
const result = document.getElementById("result");
// Je définis les questions du quiz
const questions = [
  {
    question: "Quelle est la couleur du ciel ?",
    options: ["Vert", "Bleu", "Rouge"],
    answer: "Bleu",
  },
  { question: "Combien y a-t-il de côtés sur un carré ?", options: ["3", "4", "5"], answer: "4" },
  {
    question: "Quelle saison suit l’été ?",
    options: ["Automne", "Hiver", "Printemps"],
    answer: "Automne",
  },
];
// Fonction pour afficher les questions dans la page
function renderQuiz() {
  questions.forEach((item, index) => {
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = item.question;
    fieldset.appendChild(legend);
    item.options.forEach((option) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `question${index}`;
      input.value = option;
      label.appendChild(input);
      label.appendChild(document.createTextNode(option));
      fieldset.appendChild(label);
    });
    quizForm.appendChild(fieldset);
  });
}
// Fonction pour calculer le score du quiz
function calculateScore() {
  let score = 0;
  questions.forEach((item, index) => {
    const selected = quizForm[`question${index}`].value;
    if (selected === item.answer) {
      score += 1;
    }
  });
  return score;
}
// Fonction pour afficher le résultat final
function showResult() {
  const score = calculateScore();
  result.textContent = `Votre score est ${score} sur ${questions.length}.`;
}
// Je gère le clic du bouton de validation
submitQuiz.addEventListener("click", (event) => {
  event.preventDefault();
  showResult();
});
// J'affiche le quiz au chargement
renderQuiz();
