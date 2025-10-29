// Alerta de boas-vindas ao carregar a página
window.onload = function() {
  alert("Bem-vindo à página de tributo ao Ozzy Osbourne!");
};

// Função para mostrar/ocultar a seção de curiosidades
function toggleCuriosities() {
  const curiosities = document.querySelector(".curiosities-container");
  if (curiosities.style.display === "none") {
    curiosities.style.display = "block";
  } else {
    curiosities.style.display = "none";
  }
}

// Função para trocar a imagem principal
function toggleFeaturedImage() {
  const img = document.querySelector(".featured-image img");
  const captions = document.querySelector(".featured-image figcaption");
  
  // Imagens diferentes para alternar
  const img1 = "img/ozzy.jpg";
  const img2 = "img/ozzy_2.jpg";

  if (img.src.includes("ozzy.jpg")) {
    img.src = img2;
    captions.textContent = "Ozzy em outro show";
  } else {
    img.src = img1;
    captions.textContent = "Ozzy se apresentando";
  }
}