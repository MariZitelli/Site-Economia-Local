// =================================================================
// 1. CONTROLADOR DO BANNER PRINCIPAL (CARROSSEL SUPERIOR)
// =================================================================
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const slideInterval = 5000; // 5 segundos

function showSlide(index) {
    // Trata os limites para o carrossel ser infinito
    if (index >= slides.length) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = slides.length - 1;
    } else {
        currentSlideIndex = index;
    }

    // Remove as classes ativas
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Ativa o slide e a bolinha correta
    if (slides.length > 0) {
        slides[currentSlideIndex].classList.add('active');
    }
    if (dots.length > 0) {
        dots[currentSlideIndex].classList.add('active');
    }
}

// Função chamada pelos botões das setas do BANNER (-1 volta, 1 avança)
function changeSlide(direction) {
    showSlide(currentSlideIndex + direction);
    resetTimer();
}

// Função chamada ao clicar nas bolinhas do BANNER
function currentSlide(index) {
    showSlide(index);
    resetTimer();
}

// Reinicia o temporizador automático do banner
function resetTimer() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => changeSlide(1), slideInterval);
}

// Inicia o carrossel automático do banner
let autoSlide = setInterval(() => changeSlide(1), slideInterval);


// =================================================================
// 2. CONTROLADOR DA VITRINE DE DESTAQUES (CARROSSEL INFERIOR)
// =================================================================
const track = document.getElementById('carrosselTrack');
const nextButton = document.getElementById('btnNext');
const prevButton = document.getElementById('btnPrev'); // Captura a seta esquerda

let lojaIndex = 0; // Usando um nome exclusivo para não chocar com o do banner

// Calcula dinamicamente o tamanho do card + o espaçamento (gap)
function getMoveWidth() {
    const card = document.querySelector('.card-loja');
    return card ? card.offsetWidth + 24 : 0;
}

// Evento de clique para AVANÇAR (Seta Direita)
if (nextButton && track) {
    nextButton.addEventListener('click', () => {
        // Como temos 5 cards, ele dá até 2 passos para o lado (mostrando 3 por vez)
        if (lojaIndex < 2) { 
            lojaIndex++;
        } else {
            lojaIndex = 0; // Volta para o início
        }
        track.style.transform = `translateX(-${getMoveWidth() * lojaIndex}px)`;
    });
}

// Evento de clique para VOLTAR (Seta Esquerda)
if (prevButton && track) {
    prevButton.addEventListener('click', () => {
        if (lojaIndex > 0) {
            lojaIndex--;
        } else {
            lojaIndex = 2; // Se estiver no início e voltar, vai para o final
        }
        track.style.transform = `translateX(-${getMoveWidth() * lojaIndex}px)`;
    });
}




