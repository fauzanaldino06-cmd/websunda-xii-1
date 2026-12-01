const carousel = document.querySelector('.carousel');

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll('.carousel-image'));
  const dots = carousel.querySelector('.carousel-dots');
  const previous = carousel.querySelector('.previous');
  const next = carousel.querySelector('.next');
  let activeIndex = 0;
  let timer;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('is-visible', slideIndex === activeIndex);
      slide.setAttribute('aria-hidden', String(slideIndex !== activeIndex));
    });
    dots.querySelectorAll('button').forEach((dot, dotIndex) => {
      dot.setAttribute('aria-current', String(dotIndex === activeIndex));
    });
  };

  slides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Tampilkan foto ${index + 1}`);
    dot.addEventListener('click', () => {
      showSlide(index);
      restartTimer();
    });
    dots.append(dot);
  });

  const restartTimer = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => showSlide(activeIndex + 1), 5000);
  };

  previous.addEventListener('click', () => {
    showSlide(activeIndex - 1);
    restartTimer();
  });
  next.addEventListener('click', () => {
    showSlide(activeIndex + 1);
    restartTimer();
  });
  carousel.addEventListener('mouseenter', () => window.clearInterval(timer));
  carousel.addEventListener('mouseleave', restartTimer);
  carousel.addEventListener('focusin', () => window.clearInterval(timer));
  carousel.addEventListener('focusout', restartTimer);

  showSlide(0);
  restartTimer();
}
