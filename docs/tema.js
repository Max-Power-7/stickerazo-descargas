/**
 * Aplica el tema antes de pintar la página (se carga sin «defer» en el <head>).
 *
 * Orden: lo que el visitante eligió con el botón (guardado en localStorage) y, si no eligió, el tema
 * del sistema. También marca <html> con la clase «js» para activar las animaciones al hacer scroll.
 */
(function () {
    var guardado = null;
    try {
        guardado = localStorage.getItem("stickerazo-tema");
    } catch (e) {
        // Sin acceso a localStorage (modo privado estricto): se usa el tema del sistema.
    }
    var oscuro = guardado ? guardado === "oscuro" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.tema = oscuro ? "oscuro" : "claro";
    document.documentElement.classList.add("js");
})();
