// Seleccionamos los elementos del menú
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// ABRIR Y CERRAR EL MENÚ
menuBtn.addEventListener("click", function () {
    const abierto = menu.classList.toggle("activo");

    // Cambiamos el símbolo del botón
    menuBtn.textContent = abierto ? "✕" : "☰";

    // Actualizamos el estado de accesibilidad
    menuBtn.setAttribute("aria-expanded", abierto);
    menuBtn.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
    );
});

// CERRAR EL MENÚ AL SELECCIONAR UNA OPCIÓN
const enlaces = menu.querySelectorAll("a");

enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        menu.classList.remove("activo");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menú");
    });
});
