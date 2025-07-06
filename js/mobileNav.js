// menu-toggle.js

export function menuMobile() {
    const btn = document.querySelector(".boton-movil");
    const navMobile = document.getElementById("navMobile");

    // Toggle al hacer clic en el botón
    btn.addEventListener("click", (e) => {
        e.stopPropagation(); // Evita que el clic propague al documento
        navMobile.classList.toggle("activo");
        btn.classList.toggle("abierto");
    });

    // Cerrar al hacer clic fuera
    document.addEventListener("click", (e) => {
        const isClickInsideMenu = navMobile.contains(e.target);
        const isClickOnButton = btn.contains(e.target);

        if (!isClickInsideMenu && !isClickOnButton && navMobile.classList.contains("activo")) {
            navMobile.classList.remove("activo");
            btn.classList.remove("abierto");
        }
    });

    // Cerrar al hacer scroll
    window.addEventListener("scroll", () => {
        if (navMobile.classList.contains("activo")) {
            navMobile.classList.remove("activo");
            btn.classList.remove("abierto");
        }
    });
}
