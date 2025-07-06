import { loadHTML } from "../../js/components.js";
import { manejarHeaderl } from "./header.js";
import { menuMobile } from "./mobileNav.js";
import { Scroll } from "./scroll.js";
import { ProductSlider } from "./slider.js";

// Llamamos a la función de reutilización.js para cargar los componentes en la página
window.onload = function () {
  loadHTML("header", "../../components/header-nav.html", () => {
    menuMobile();
    manejarHeaderl();
  });
  loadHTML("footer", "../../components/footer.html");
  ProductSlider();
  Scroll();
};
