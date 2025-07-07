export function ProductSlider() {
  const slider = document.querySelector('.list-productos');
  const nextBtn = document.querySelector('.next-btn');
  const prevBtn = document.querySelector('.pre-btn');

  if (!slider || !nextBtn || !prevBtn) return;

  const cardWidth = slider.querySelector('.card-producto').offsetWidth + 16; // +gap

  // Avanzar uno
  const nextSlide = () => {
    const firstCard = slider.firstElementChild;
    slider.scrollBy({ left: cardWidth, behavior: 'smooth' });

    setTimeout(() => {
      slider.appendChild(firstCard);
      slider.scrollLeft -= cardWidth;
    }, 300);
  };

  // Retroceder uno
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

  // 📱 Swipe soporte táctil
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

    // No hacer nada si swipe es muy corto
    if (Math.abs(deltaX) < 50) return;

    isDragging = false; // Solo una vez por swipe

    if (deltaX < 0) {
      nextSlide(); // Swipe izquierda 
    } else {
      prevSlide(); // Swipe derecha 
    }
  });

  slider.addEventListener('touchend', () => {
    isDragging = false;
  });
}

export function TestimonioSlider() {
  const slider = document.querySelector('.list-testimonios');
  const nextBtn = document.querySelector('.testimonio .next-btn');
  const prevBtn = document.querySelector('.testimonio .pre-btn');

  if (!slider || !nextBtn || !prevBtn) return;

  const cardWidth = slider.querySelector('.card-testimonio').offsetWidth + 16;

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

  // Soporte táctil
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
}