// Je sélectionne le champ de température Celsius
const celsiusInput = document.getElementById("celsiusInput");
// Je sélectionne le bouton de conversion
const convertButton = document.getElementById("convertButton");
// Je sélectionne l'affichage du résultat
const resultElement = document.getElementById("result");
// Fonction pour afficher le résultat dans la page
function showResult(text) {
  resultElement.textContent = text;
}
// Fonction pour convertir Celsius en Fahrenheit
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}
// Fonction pour convertir Celsius en Kelvin
function celsiusToKelvin(celsius) {
  return celsius + 273.15;
}
// Je gère le clic sur le bouton de conversion
convertButton.addEventListener("click", () => {
  const celsius = Number(celsiusInput.value);
  if (Number.isNaN(celsius)) {
    showResult("Veuillez saisir une température valide.");
    return;
  }
  const fahrenheit = celsiusToFahrenheit(celsius).toFixed(1);
  const kelvin = celsiusToKelvin(celsius).toFixed(2);
  showResult(`${celsius} °C = ${fahrenheit} °F = ${kelvin} K`);
});
