
const slider = document.querySelector('.video_Div');
const videos = document.querySelectorAll('.video_Div video');
const btnIzquierda = document.querySelector('.btn_izquierda');
const btnDerecha = document.querySelector('.btn_derecha');
const dotsContainer = document.querySelector('#dotsContainer');

let currentIndex = 0; 
const totalVideos = videos.length; 

videos.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active'); 
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex); 
    });
}

function goToSlide(index) {
    currentIndex = index;
    if (currentIndex < 0) currentIndex = totalVideos - 1;
    if (currentIndex >= totalVideos) currentIndex = 0;
    updateSlider();
}

btnIzquierda.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
});

btnDerecha.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
});

videos.forEach((video, index) => {
    video.addEventListener('ended', () => {
        goToSlide(index + 1);
    });
});