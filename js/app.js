import { loadHTML } from '../../js/components.js';

// Llamamos a la función de reutilización.js para cargar los componentes en la página
window.onload = function() {
    loadHTML("header", "../../components/header-nav.html");
    loadHTML("footer", "../../components/footer.html");
};