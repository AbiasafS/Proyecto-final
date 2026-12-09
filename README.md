# Jabal · Agencia Creativa

Proyecto final de la Unidad 4 para la materia de Desarrollo Frontend.
Sitio tipo landing page para una agencia creativa, basado en el tema
[AGENCIA CREATIVA](https://demo.templatemonster.com/demo/426358.html).

## Cómo ejecutar

Abrir `index.html` directamente en el navegador o servir la carpeta:

```bash
python3 -m http.server 5500
```

Después abrir `http://127.0.0.1:5500/`.

## Estilos

`css/style.css` está organizado por secciones y usa variables CSS para los colores y las tipografías. Flexbox se utiliza en la cabecera, los botones y los controles; Grid se utiliza en las rejillas de servicios, proyectos, contacto y pie de página. Los valores son sencillos y se ajustan con las media queries de `900px`, `600px` y `430px`.

## Carruseles y animaciones

- La portada es una lista `<ul class="rslides carrusel-portada" id="carruselPortada">`. En `js/main.js` se inicializa con ResponsiveSlides.js; las flechas y los puntos se generan dentro de `#controlesPortada`.
- Los testimonios usan CSS Scroll Snap y `js/carrusel.js`: botones anterior/siguiente, puntos, teclado y estado accesible, siguiendo la guía de [carousel best practices](https://web.dev/articles/carousel-best-practices?hl=es-419).
- Las secciones que aparecen al hacer scroll llevan las clases `wow fadeInUp`. WOW.js se inicializa al final de `js/main.js` y usa Animate.css para la animación.

## Estructura

```text
Proyecto final/
├── index.html
├── css/
│   ├── style.css
│   └── vendor/          # Fancybox y Animate.css
├── js/
│   ├── main.js
│   ├── carrusel.js
│   └── vendor/          # jQuery, ResponsiveSlides, Fancybox y WOW.js
├── Imagenes/
│   ├── hero/
│   ├── proyectos/
│   ├── testimonios/
│   ├── fondo/
│   └── video/
├── enlace_github.txt
└── README.md
```

## Requerimientos cubiertos

1. **Landing page con menú de anclas:** `index.html` y enlaces `#inicio`, `#servicios`, etc.
2. **Menú móvil desplegable:** hamburguesa con CSS y solo tres líneas de JavaScript en `js/main.js`.
3. **Responsive para 430 px y 1200 px:** estilos base y media queries en `css/style.css`.
4. **Media queries:** bloques `max-width: 900px`, `600px` y `430px`.
5. **Etiquetas semánticas, Flexbox y Grid:** `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`; grids en servicios, proyectos, contacto y footer.
6. **Imágenes del tema:** fotografías locales optimizadas en `Imagenes/`.
7. **Efectos de color en imágenes:** capas `rgba` sobre el hero y las tarjetas de proyectos, sin usar `filter`.
8. **Slider de fotos con JavaScript:** hero con **ResponsiveSlides.js**, flechas, puntos y texto distinto por diapositiva.
9. **Botón para subir:** enlace fijo `#volverArriba` hacia `#inicio`.
10. **Paleta de 3 colores:** negro, verde y blanco/gris claro.
11. **Dos tipografías:** Montserrat para títulos y Open Sans para texto.
12. **Variables CSS3:** declaradas en `:root`.
13. **Icon fonts:** Font Awesome 6.
14. **Formas geométricas CSS:** círculo, cuadrado y triángulo en el hero; forma circular en "Nosotros".
15. **Sombras y transparencias:** overlay absoluto con `rgba` en las tarjetas de proyectos al hacer hover.
16. **Formulario con validación:** formulario de contacto validado con JavaScript.
17. **Transition y transform:** botones, tarjetas, imágenes y modal.
18. **Animaciones:** `@keyframes` para el hero, formas y botón de bajar; aparición de secciones con **WOW.js + Animate.css**.
19. **Video responsive:** video local `Imagenes/video/agencia.mp4` dentro de un contenedor 16:9.
20. **Parallax:** fondo con `background-attachment: fixed` en la sección del video.
21. **Acordeón con jQuery:** preguntas frecuentes en la sección de contacto.
22. **Fancybox:** galería de proyectos con `data-fancybox`.
23. **Modal:** ventana de promoción con cierre mediante botón, fondo y tecla Escape.
24. **Carrusel de testimonios:** scroll snap nativo y `js/carrusel.js` con controles, puntos y accesibilidad.
25. **GitHub:** URL del repositorio en `enlace_github.txt`.

## Notas

- El video y las imágenes están dentro del proyecto para que la página funcione sin depender de un servicio externo.
- Las librerías de jQuery, ResponsiveSlides, Fancybox, WOW.js y Animate.css están en `js/vendor` y `css/vendor`. El carrusel de testimonios es propio y vive en `js/carrusel.js`.
- Solo las tipografías de Google Fonts y los iconos de Font Awesome se cargan por CDN.
- Las fotografías del template y el video de Pexels se utilizan con fines educativos.
- El formulario es demostrativo: valida los campos y muestra un mensaje, pero no envía correos a un servidor.
- La cabecera se mantiene fija solo con CSS. El único JavaScript relacionado es el menú móvil, que alterna la clase `abierto` en tres líneas.
- La URL de `enlace_github.txt` es la del repositorio destino. Si el repositorio se publica con otro nombre, actualiza esa URL.
