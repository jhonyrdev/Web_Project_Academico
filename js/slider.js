export function Slider() {
  const sliders = document.querySelectorAll('.slider-wrapper');

  sliders.forEach((wrapper) => {
    const slider = wrapper.querySelector('.list');
    const nextBtn = wrapper.querySelector('.next-btn');
    const prevBtn = wrapper.querySelector('.pre-btn');

    if (!slider || !nextBtn || !prevBtn) return;

    const card = slider.querySelector('.card');
    if (!card) return;

    const cardWidth = card.offsetWidth + 16; // +gap

    const nextSlide = () => {
      const firstCard = slider.firstElementChild;
      slider.scrollBy({ left: cardWidth, behavior: 'smooth' });

      setTimeout(() => {
        slider.appendChild(firstCard);
        slider.scrollLeft -= cardWidth;
      }, 300);
    };

    const prevSlide = () => {
      const lastCard = slider.lastElementChild;
      slider.insertBefore(lastCard, slider.firstElementChild);
      slider.scrollLeft += cardWidth;

      setTimeout(() => {
        slider.scrollBy({ left: -cardWidth, behavior: 'smooth' });
      }, 20);
    };

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // 📱 Soporte táctil
    let startX = 0;
    let isDragging = false;

    slider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    });

    slider.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const currentX = e.touches[0].clientX;
      const deltaX = currentX - startX;

      if (Math.abs(deltaX) < 50) return;

      isDragging = false;

      if (deltaX < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    });

    slider.addEventListener('touchend', () => {
      isDragging = false;
    });
  });
}
