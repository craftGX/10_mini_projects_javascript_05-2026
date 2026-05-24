// Je sélectionne l'image principale
const mainImage = document.getElementById("mainImage");
// Je sélectionne toutes les miniatures
const thumbnails = document.querySelectorAll(".thumbnails img");
// Je définis une fonction pour mettre à jour l'image principale
function updateMainImage(url, selectedThumbnail) {
  mainImage.src = url;
  thumbnails.forEach((thumbnail) => thumbnail.classList.remove("active"));
  selectedThumbnail.classList.add("active");
}
// J'écoute le clic sur chaque miniature
thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    const largeUrl = thumbnail.dataset.large;
    updateMainImage(largeUrl, thumbnail);
  });
});
