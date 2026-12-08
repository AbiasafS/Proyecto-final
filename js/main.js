/* =========================================================
   JABAL · AGENCIA CREATIVA
   JavaScript principal del proyecto
   ========================================================= */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- CABECERA, VOLVER ARRIBA Y ENLACE ACTIVO ---------- */
  var cabecera = document.querySelector(".cabecera-sitio");
  var volverArriba = document.getElementById("volverArriba");
  var enlacesNav = Array.prototype.slice.call(document.querySelectorAll(".enlace-navegacion[href^='#']"));
  var secciones = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));

  function actualizarAlDesplazar() {
    var y = window.scrollY || window.pageYOffset;

    if (cabecera) {
      cabecera.classList.toggle("desplazado", y > 30);
    }

    if (volverArriba) {
      volverArriba.classList.toggle("visible", y > 500);
    }

    if (secciones.length && enlacesNav.length) {
      var altoCabecera = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header")) || 78;
      var referencia = y + altoCabecera + 90;
      var actual = secciones[0].id;

      secciones.forEach(function (seccion) {
        if (seccion.offsetTop <= referencia) {
          actual = seccion.id;
        }
      });

      enlacesNav.forEach(function (enlace) {
        enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + actual);
      });
    }
  }

  window.addEventListener("scroll", actualizarAlDesplazar, { passive: true });
  actualizarAlDesplazar();

  /* ---------- MENÚ MÓVIL: SOLO UNAS LÍNEAS ---------- */
  var botonMenu = document.getElementById("botonMenu");
  var menuPrincipal = document.getElementById("menuPrincipal");

  if (botonMenu && menuPrincipal) {
    botonMenu.addEventListener("click", function () {
      var abierto = menuPrincipal.classList.toggle("esta-abierto");
      botonMenu.setAttribute("aria-expanded", String(abierto));
      botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    menuPrincipal.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) {
        menuPrincipal.classList.remove("esta-abierto");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");
      }
    });
  }

  /* ---------- CARRUSEL DE PORTADA Y ACORDEÓN CON JQUERY ---------- */
  if (window.jQuery) {
    window.jQuery(function ($) {
      if ($.fn.responsiveSlides) {
        $("#carruselPortada").responsiveSlides({
          auto: !reduceMotion,
          speed: 600,
          timeout: 6000,
          pager: true,
          nav: true,
          pause: true,
          prevText: '<span class="solo-lectores">Diapositiva anterior</span><i class="fa-solid fa-arrow-left"></i>',
          nextText: '<span class="solo-lectores">Siguiente diapositiva</span><i class="fa-solid fa-arrow-right"></i>',
          navContainer: "#controlesPortada"
        });
      }

      var $items = $(".acordeon-item");
      var $headers = $(".acordeon-encabezado");

      if ($items.length) {
        $items.first().addClass("activo").find(".acordeon-panel").show();
        $items.first().find(".acordeon-encabezado").attr("aria-expanded", "true");

        $headers.on("click", function () {
          var $item = $(this).closest(".acordeon-item");
          var activo = $item.hasClass("activo");

          $items.removeClass("activo").find(".acordeon-panel").stop(true, true).slideUp(220);
          $headers.attr("aria-expanded", "false");

          if (!activo) {
            $item.addClass("activo");
            $(this).attr("aria-expanded", "true");
            $item.find(".acordeon-panel").stop(true, true).slideDown(220);
          }
        });
      }
    });
  }

  /* ---------- MODAL ---------- */
  var modal = document.getElementById("modalPromocion");
  var openModalButtons = document.querySelectorAll("[data-open-modal]");
  var closeModalButtons = modal ? modal.querySelectorAll("[data-close-modal]") : [];
  var lastFocused = null;

  function openModal() {
    if (!modal) {
      return;
    }
    lastFocused = document.activeElement;
    modal.classList.add("esta-abierto");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-abierto");

    var closeButton = modal.querySelector(".cerrar-modal");
    if (closeButton) {
      window.setTimeout(function () {
        closeButton.focus();
      }, 50);
    }
  }

  function closeModal() {
    if (!modal) {
      return;
    }
    modal.classList.remove("esta-abierto");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-abierto");

    if (lastFocused) {
      lastFocused.focus();
    }
  }

  openModalButtons.forEach(function (button) {
    button.addEventListener("click", openModal);
  });

  closeModalButtons.forEach(function (button) {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && modal.classList.contains("esta-abierto")) {
      closeModal();
    }
  });

  /* ---------- VALIDACIÓN DEL FORMULARIO ---------- */
  var form = document.getElementById("formularioContacto");

  if (form) {
    var status = document.getElementById("estadoFormulario");
    var fields = {
      nombre: {
        input: document.getElementById("nombre"),
        message: "Escribe tu nombre (mínimo 3 letras).",
        valid: function (value) {
          return value.trim().length >= 3;
        }
      },
      correo: {
        input: document.getElementById("correo"),
        message: "Escribe un correo electrónico válido.",
        valid: function (value) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
        }
      },
      asunto: {
        input: document.getElementById("asunto"),
        message: "Escribe el asunto de tu mensaje.",
        valid: function (value) {
          return value.trim().length >= 4;
        }
      },
      mensaje: {
        input: document.getElementById("mensaje"),
        message: "Cuéntanos un poco más (mínimo 10 caracteres).",
        valid: function (value) {
          return value.trim().length >= 10;
        }
      }
    };

    function setError(key, message) {
      var field = fields[key];
      if (!field || !field.input) {
        return;
      }

      var error = document.querySelector('[data-error-for="' + key + '"]');
      field.input.classList.toggle("invalido", Boolean(message));
      field.input.setAttribute("aria-invalid", message ? "true" : "false");

      if (error) {
        error.textContent = message || "";
      }
    }

    function validateForm() {
      var isValid = true;

      Object.keys(fields).forEach(function (key) {
        var field = fields[key];
        if (!field.input) {
          return;
        }

        var message = field.valid(field.input.value) ? "" : field.message;
        setError(key, message);

        if (message) {
          isValid = false;
        }
      });

      return isValid;
    }

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field.input) {
        return;
      }

      field.input.addEventListener("input", function () {
        if (field.input.classList.contains("invalido") && field.valid(field.input.value)) {
          setError(key, "");
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!validateForm()) {
        if (status) {
          status.textContent = "Revisa los campos marcados en rojo.";
          status.className = "estado-formulario error";
        }
        return;
      }

      if (status) {
        status.textContent = "¡Gracias! Tu mensaje fue enviado correctamente. Te contactaremos pronto.";
        status.className = "estado-formulario exito";
      }

      form.reset();
      Object.keys(fields).forEach(function (key) {
        setError(key, "");
      });
    });
  }

  /* ---------- ANIMACIONES AL HACER SCROLL CON WOW.JS ---------- */
  if (!reduceMotion && window.WOW) {
    new window.WOW({
      offset: 80,
      mobile: true,
      live: true,
      callback: function (box) {
        box.style.visibility = "visible";
      }
    }).init();
  }

  /* ---------- AÑO DEL PIE ---------- */
  var anio = document.getElementById("anio");
  if (anio) {
    anio.textContent = String(new Date().getFullYear());
  }

  /* ---------- FANCYBOX ---------- */
  if (window.Fancybox) {
    window.Fancybox.bind("[data-fancybox='proyectos']", {
      Toolbar: {
        display: {
          left: [],
          middle: [],
          right: ["zoomIn", "zoomOut", "close"]
        }
      }
    });
  }
})();
