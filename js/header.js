export function manejarHeaderl() {
    const header = document.getElementById("mainHeader");
  const headerSuperior = header.querySelector(".contenedor-header-superior");
  const navbar = header.querySelector(".contenedor-navbar");
  const navMobile = document.getElementById("navMobile");

  let scrollTimeout;
  let lastScroll = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    // Aplica fixed solo si hay desplazamiento
    if (currentScroll > 10) {

      header.style.position = "fixed";
      header.style.top = "0";
      header.style.left = "0";
      header.style.width = "100%";
      header.style.zIndex = "1000";
      header.style.boxShadow = "";

      // Ocultar la parte superior del header
      if (headerSuperior) {
        headerSuperior.style.display = "none";
      }

      // Ocultar navbar mientras se scrollea
      if (navbar) {
        navbar.classList.add("oculto");      }
    }

    // Mostrar navbar si el usuario deja de scrollear
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      if (navbar) {
        navbar.classList.remove("oculto");
        navbar.style.backgroundColor = "var(--fondo-claro)";
        header.style.boxShadow = "0 4px 4px var(--fondo-opacidad)";
        navMobile.style.position = "static";
        navMobile.style.marginTop = "0";
      }

      // Si volvemos al top, quitar todo y mostrar header completo
      if (window.scrollY === 0) {
        navMobile.style.position = "absolute";
        navMobile.style.marginTop = "108px"
        header.style.position = "";
        header.style.backgroundColor = "";
        header.style.top = "";
        header.style.left = "";
        header.style.width = "";
        header.style.zIndex = "";

        if (headerSuperior) {
          headerSuperior.style.display = "flex";        }
      }
    }, 150);

    lastScroll = currentScroll;
  });
}
