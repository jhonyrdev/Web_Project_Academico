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
  toggleScrollBtn(); // Ejecutar al cargar

  // Volver al tope al hacer clic
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
