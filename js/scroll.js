export function Scroll() {
  const scrollBtn = document.getElementById('scroll');

  if (!scrollBtn) return;

  // Mostrar/ocultar el botón según la posición del scroll
  function toggleScrollBtn() {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', toggleScrollBtn);
  toggleScrollBtn(); 

  // Volver al tope al hacer clic
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

export function AnimateOnScroll() {
  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');

  if (elementsToAnimate.length === 0) return;

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.2
  });

  elementsToAnimate.forEach(el => observer.observe(el));
}

export function AnimateOnScroll1() {
  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll1');

  if (elementsToAnimate.length === 0) return;

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in1');
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.2
  });

  elementsToAnimate.forEach(el => observer.observe(el));
}