/* =========================================================
   CARRUSEL CON CSS SCROLL SNAP
   Basado en las recomendaciones de web.dev:
   https://web.dev/articles/carousel-best-practices
   ========================================================= */

(function () {
  "use strict";

  var carruseles = document.querySelectorAll("[data-carrusel]");

  Array.prototype.forEach.call(carruseles, function (carrusel) {
    var pista = carrusel.querySelector(".carrusel-pista");
    var diapositivas = pista ? Array.prototype.slice.call(pista.children) : [];
    var anterior = carrusel.querySelector("[data-carrusel-anterior]");
    var siguiente = carrusel.querySelector("[data-carrusel-siguiente]");
    var puntos = carrusel.querySelector(".carrusel-puntos");
    var estado = carrusel.querySelector(".carrusel-estado");
    var nombre = carrusel.getAttribute("data-nombre") || "Diapositiva";
    var actual = 0;
    var temporizador = null;

    if (!pista || diapositivas.length < 2) {
      return;
    }

    function actualizar(anunciar) {
      diapositivas.forEach(function (diapositiva, indice) {
        diapositiva.setAttribute("aria-hidden", indice === actual ? "false" : "true");
      });

      if (puntos) {
        Array.prototype.forEach.call(puntos.children, function (punto, indice) {
          var activo = indice === actual;
          punto.classList.toggle("activo", activo);
          punto.setAttribute("aria-current", activo ? "true" : "false");
        });
      }

      if (estado && anunciar) {
        estado.textContent = nombre + " " + (actual + 1) + " de " + diapositivas.length;
      }
    }

    function irA(indice, anunciar) {
      actual = (indice + diapositivas.length) % diapositivas.length;

      pista.scrollTo({
        left: diapositivas[actual].offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });

      actualizar(anunciar);
    }

    function crearPuntos() {
      if (!puntos) {
        return;
      }

      diapositivas.forEach(function (diapositiva, indice) {
        var punto = document.createElement("button");
        punto.type = "button";
        punto.className = "carrusel-punto" + (indice === 0 ? " activo" : "");
        punto.setAttribute("aria-label", "Ir a " + nombre.toLowerCase() + " " + (indice + 1));
        punto.setAttribute("aria-current", indice === 0 ? "true" : "false");
        punto.addEventListener("click", function () {
          irA(indice, true);
        });
        puntos.appendChild(punto);
      });
    }

    crearPuntos();

    if (anterior) {
      anterior.addEventListener("click", function () {
        irA(actual - 1, true);
      });
    }

    if (siguiente) {
      siguiente.addEventListener("click", function () {
        irA(actual + 1, true);
      });
    }

    pista.addEventListener("keydown", function (evento) {
      if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        irA(actual - 1, true);
      }

      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        irA(actual + 1, true);
      }
    });

    pista.addEventListener("scroll", function () {
      window.clearTimeout(temporizador);
      temporizador = window.setTimeout(function () {
        var centro = pista.scrollLeft + pista.clientWidth / 2;
        var cercana = 0;
        var distanciaMinima = Infinity;

        diapositivas.forEach(function (diapositiva, indice) {
          var centroDiapositiva = diapositiva.offsetLeft + diapositiva.offsetWidth / 2;
          var distancia = Math.abs(centroDiapositiva - centro);

          if (distancia < distanciaMinima) {
            distanciaMinima = distancia;
            cercana = indice;
          }
        });

        if (cercana !== actual) {
          actual = cercana;
          actualizar(true);
        }
      }, 120);
    });

    actualizar(false);
  });
})();
