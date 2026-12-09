/* ---------- MENÚ MÓVIL ---------- */
var menuPrincipal = document.querySelector("#menuPrincipal");
var botonMenu = document.querySelector("#botonMenu");
botonMenu.addEventListener("click", function () {
  menuPrincipal.classList.toggle("abierto");
});

/* ---------- MODAL DE PROMOCIÓN ---------- */
var modal = document.querySelector("#modalPromocion");
var botonesAbrir = document.querySelectorAll("[data-open-modal]");
var botonesCerrar = document.querySelectorAll("[data-close-modal]");

botonesAbrir.forEach(function (boton) {
  boton.addEventListener("click", function () {
    modal.classList.add("abierto");
  });
});

botonesCerrar.forEach(function (boton) {
  boton.addEventListener("click", function () {
    modal.classList.remove("abierto");
  });
});


/* ---------- CARRUSEL DE PORTADA Y ACORDEÓN CON JQUERY ---------- */
if (window.jQuery) {
  window.jQuery(function ($) {
    if ($.fn.responsiveSlides) {
      $("#carruselPortada").responsiveSlides({
        auto: true,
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

/* ---------- ANIMACIONES AL HACER SCROLL CON WOW.JS ---------- */
if (window.WOW) {
  new window.WOW({
    offset: 80,
    mobile: true,
    live: true,
    callback: function (box) {
      box.style.visibility = "visible";
    }
  }).init();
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
