// Contagem regressiva
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const weddingDate = new Date(2027, 1, 27, 16, 0, 0).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  if (distance < 0) {
    daysElement.textContent = "0";
    hoursElement.textContent = "0";
    minutesElement.textContent = "0";
    secondsElement.textContent = "0";
    return;
  }

  daysElement.textContent = days;
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Formulário RSVP
const formulario = document.querySelector("form");

if (formulario) {
  formulario.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Obrigado por confirmar sua presença!");
  });
}

// Carrossel da galeria
const galeria = document.querySelector(".galeria");
const botaoAnterior = document.querySelector(".galeria-botao.anterior");
const botaoProxima = document.querySelector(".galeria-botao.proxima");
const fotosOriginais = [...galeria.children];
galeria.prepend(fotosOriginais[fotosOriginais.length - 1].cloneNode(true));
galeria.append(fotosOriginais[0].cloneNode(true));
let indiceGaleria = 1;
let galeriaEmMovimento = false;

function atualizarGaleria() {
  const espacamento = 20;
  const larguraJanela = galeria.parentElement.clientWidth;
  const larguraSlide = galeria.children[0].getBoundingClientRect().width;
  const deslocamento = (larguraJanela - larguraSlide) / 2;

  galeria.style.transform = `translateX(${deslocamento - indiceGaleria * (larguraSlide + espacamento)}px)`;
}

botaoAnterior.addEventListener("click", () => {
  if (galeriaEmMovimento) return;
  indiceGaleria -= 1;
  galeriaEmMovimento = true;
  atualizarGaleria();
});

botaoProxima.addEventListener("click", () => {
  if (galeriaEmMovimento) return;
  indiceGaleria += 1;
  galeriaEmMovimento = true;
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
  galeriaEmMovimento = false;
});

window.addEventListener("resize", atualizarGaleria);
atualizarGaleria();
