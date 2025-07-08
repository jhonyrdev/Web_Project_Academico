import { loadHTML } from "../../js/components.js";
import { manejarHeaderl } from "./header.js";
import { menuMobile } from "./mobileNav.js";
import { AnimateOnScroll, Scroll, AnimateOnScroll1 } from "./scroll.js";
import { Slider } from "./slider.js";

// Llamamos a la función de reutilización.js para cargar los componentes en la página
window.onload = function () {
  loadHTML("header", "../../components/header-nav.html", () => {
    menuMobile();
    manejarHeaderl();
  });
  loadHTML("footer", "../../components/footer.html");
  Slider();
  Scroll();
  AnimateOnScroll()
  AnimateOnScroll1();
};
