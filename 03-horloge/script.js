// Je récupère l'élément qui affiche l'heure
const timeElement = document.getElementById("time");
// Fonction pour formater les nombres sur deux chiffres
function formatTwoDigits(value) {
  return value.toString().padStart(2, "0");
}
// Fonction pour mettre à jour l'heure affichée
function updateClock() {
  const now = new Date();
  const hours = formatTwoDigits(now.getHours());
  const minutes = formatTwoDigits(now.getMinutes());
  const seconds = formatTwoDigits(now.getSeconds());
  timeElement.textContent = `${hours}:${minutes}:${seconds}`;
}
// Je lance l'horloge immédiatement
updateClock();
// Je demande une mise à jour chaque seconde
setInterval(updateClock, 1000);
