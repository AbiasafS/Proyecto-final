/* =========================================================
   JABAL · AGENCIA CREATIVA
   JavaScript principal del proyecto
   ========================================================= */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- HEADER, VOLVER ARRIBA Y ENLACE ACTIVO ---------- */
  var header = document.querySelector(".site-header");
  var backToTop = document.getElementById("backToTop");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link[href^='#']"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));

  function updateOnScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle("scrolled", y > 30);
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", y > 500);
    }

    if (sections.length && navLinks.length) {
      var headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header")) || 78;
      var reference = y + headerHeight + 90;
      var current = sections[0].id;

      sections.forEach(function (section) {
        if (section.offsetTop <= reference) {
          current = section.id;
        }
      });

      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
      });
    }
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  /* El slider del hero se inicializa con ResponsiveSlides.js en el bloque jQuery. */

  /* ---------- MENÚ MÓVIL CON JQUERY ---------- */
  if (window.jQuery) {
    window.jQuery(function ($) {
      var $header = $(".site-header");
      var $toggle = $("#menuToggle");
      var $nav = $("#menuPrincipal");

      function closeMenu() {
        $nav.removeClass("is-open");
        $toggle.removeClass("is-open").attr("aria-expanded", "false").attr("aria-label", "Abrir menú");
        $header.removeClass("menu-open");
      }

      $toggle.on("click", function () {
        var isOpen = !$nav.hasClass("is-open");
        $nav.toggleClass("is-open", isOpen);
        $toggle.toggleClass("is-open", isOpen).attr("aria-expanded", String(isOpen)).attr("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
        $header.toggleClass("menu-open", isOpen);
      });

      $nav.find("a").on("click", closeMenu);

      $(window).on("resize", function () {
        if (window.innerWidth > 900) {
          closeMenu();
        }
      });

      /* ---------- SLIDER DEL HERO CON RESPONSIVESLIDES.JS ---------- */
      if ($.fn.responsiveSlides) {
        $("#heroSlider").responsiveSlides({
          auto: !reduceMotion,
          speed: 600,
          timeout: 6000,
          pager: true,
          nav: true,
          pause: true,
          prevText: '<span class="sr-only">Diapositiva anterior</span><i class="fa-solid fa-arrow-left"></i>',
          nextText: '<span class="sr-only">Siguiente diapositiva</span><i class="fa-solid fa-arrow-right"></i>',
          navContainer: "#heroNav"
        });
      }

      /* ---------- ACORDEÓN CON JQUERY ---------- */
      var $items = $(".accordion-item");
      var $headers = $(".accordion-header");

      if ($items.length) {
        $items.first().addClass("active").find(".accordion-panel").show();
        $items.first().find(".accordion-header").attr("aria-expanded", "true");

        $headers.on("click", function () {
          var $item = $(this).closest(".accordion-item");
          var isActive = $item.hasClass("active");

          $items.removeClass("active").find(".accordion-panel").stop(true, true).slideUp(220);
          $headers.attr("aria-expanded", "false");

          if (!isActive) {
            $item.addClass("active");
            $(this).attr("aria-expanded", "true");
            $item.find(".accordion-panel").stop(true, true).slideDown(220);
          }
        });
      }

      /* ---------- CARRUSEL DE TESTIMONIOS (OWL CAROUSEL) ---------- */
      if ($.fn.owlCarousel) {
        $("#testimoniosCarrusel").owlCarousel({
          loop: true,
          margin: 24,
          nav: false,
          dots: true,
          autoplay: !reduceMotion,
          autoplayTimeout: 6000,
          autoplayHoverPause: true,
          smartSpeed: 600,
          responsive: {
            0: { items: 1 },
            768: { items: 2 }
          }
        });
      }
    });
  }

  /* ---------- MODAL ---------- */
  var modal = document.getElementById("promoModal");
  var openModalButtons = document.querySelectorAll("[data-open-modal]");
  var closeModalButtons = modal ? modal.querySelectorAll("[data-close-modal]") : [];
  var lastFocused = null;

  function openModal() {
    if (!modal) {
      return;
    }
    lastFocused = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    var closeButton = modal.querySelector(".modal-close");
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
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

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
    if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  /* ---------- VALIDACIÓN DEL FORMULARIO ---------- */
  var form = document.getElementById("formContacto");

  if (form) {
    var status = document.getElementById("formStatus");
    var fields = {
      nombre: {
        input: document.getElementById("nombre"),
        message: "Escribe tu nombre (mínimo 3 letras).",
        valid: function (value) {
          return value.trim().length >= 3;
        }
      },
      email: {
        input: document.getElementById("email"),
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
      field.input.classList.toggle("invalid", Boolean(message));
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
        if (field.input.classList.contains("invalid") && field.valid(field.input.value)) {
          setError(key, "");
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!validateForm()) {
        if (status) {
          status.textContent = "Revisa los campos marcados en rojo.";
          status.className = "form-status error";
        }
        return;
      }

      if (status) {
        status.textContent = "¡Gracias! Tu mensaje fue enviado correctamente. Te contactaremos pronto.";
        status.className = "form-status success";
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

  /* ---------- AÑO DEL FOOTER ---------- */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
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
