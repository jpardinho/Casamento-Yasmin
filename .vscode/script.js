// Contagem regressiva
const timer = document.getElementById("timer");
const weddingDate = new Date(2027, 1, 27, 16, 0, 0).getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  timer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

  if (distance < 0) {
    timer.innerHTML = "Chegou o grande dia! 🎉";
  }
}, 1000);

// Formulário RSVP
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Obrigado por confirmar sua presença!");
});

// Carrossel da galeria
const galeria = document.querySelector(".galeria");
const botaoAnterior = document.querySelector(".galeria-botao.anterior");
const botaoProxima = document.querySelector(".galeria-botao.proxima");
const fotosOriginais = [...galeria.children];
galeria.prepend(fotosOriginais[fotosOriginais.length - 1].cloneNode(true));
galeria.append(fotosOriginais[0].cloneNode(true));
let indiceGaleria = 1;

function atualizarGaleria() {
  const espacamento = 20;
  const larguraJanela = galeria.parentElement.clientWidth;
  const larguraSlide = galeria.children[0].getBoundingClientRect().width;
  const deslocamento = (larguraJanela - larguraSlide) / 2;

  galeria.style.transform = `translateX(${deslocamento - indiceGaleria * (larguraSlide + espacamento)}px)`;
}

botaoAnterior.addEventListener("click", () => {
  indiceGaleria -= 1;
  atualizarGaleria();
});

botaoProxima.addEventListener("click", () => {
  indiceGaleria += 1;
  atualizarGaleria();
});

galeria.addEventListener("transitionend", () => {
  if (indiceGaleria === 0 || indiceGaleria === galeria.children.length - 1) {
    indiceGaleria = indiceGaleria === 0 ? fotosOriginais.length : 1;
    galeria.style.transition = "none";
    atualizarGaleria();
    galeria.offsetHeight;
    galeria.style.transition = "transform 0.4s ease";
  }
});

window.addEventListener("resize", atualizarGaleria);
atualizarGaleria();
