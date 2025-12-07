const slides = document.getElementById('slides');
const slideArray = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const indicators = document.getElementById('indicators');

let currentIndex = 0;

// Создаём точки-индикаторы
slideArray.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  indicators.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

// Функция перехода к слайду
function goToSlide(index) {
  if (index < 0) index = slideArray.length - 1;
  if (index >= slideArray.length) index = 0;
  currentIndex = index;
  slides.style.transform = `translateX(-${index * 100}%)`;

  // Обновляем активную точку
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// Обработчики кнопок
prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

// Автопрокрутка каждые 5 секунд
let autoSlide = setInterval(() => goToSlide(currentIndex + 1), 5000);

// Останавливаем автопрокрутку при наведении
document.querySelector('.slider-container').addEventListener('mouseenter', () => {
  clearInterval(autoSlide);
});

// Возобновляем при уходе курсора
document.querySelector('.slider-container').addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => goToSlide(currentIndex + 1), 5000);
});

// Показываем первый слайд
goToSlide(0);