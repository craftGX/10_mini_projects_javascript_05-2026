// Je sélectionne le champ de saisie de tâche
const taskInput = document.getElementById("taskInput");
// Je sélectionne le bouton d'ajout de tâche
const addTaskButton = document.getElementById("addTask");
// Je sélectionne la liste des tâches
const taskList = document.getElementById("taskList");
// Je stocke les tâches dans un tableau
let tasks = [];
// Fonction pour afficher toutes les tâches dans la page
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.textContent = task;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer";
    deleteButton.className = "delete";
    deleteButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });
    item.appendChild(deleteButton);
    taskList.appendChild(item);
  });
}
// Je gère l'ajout d'une nouvelle tâche
addTaskButton.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task !== "") {
    tasks.push(task);
    taskInput.value = "";
    renderTasks();
  }
});
// Je permets aussi d'ajouter la tâche avec la touche Entrée
taskInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTaskButton.click();
  }
});
// J'affiche les tâches initiales
renderTasks();
