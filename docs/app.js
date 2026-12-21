/**
 * Interacción de la landing: botón de modo día/noche, Pegote que festeja al tocarlo y tarjetas que
 * aparecen al hacer scroll. Todo es opcional: sin JavaScript la página se ve completa.
 */

/** Alterna el tema, lo guarda y actualiza el color de la barra del navegador. */
function alternarTema() {
    const raiz = document.documentElement;
    const nuevo = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
    raiz.dataset.tema = nuevo;
    try {
        localStorage.setItem("stickerazo-tema", nuevo);
    } catch {
        // Si no se puede guardar, el cambio vale solo para esta visita.
    }
    document.querySelector('meta[name="theme-color"]').content = nuevo === "oscuro" ? "#0e1620" : "#29a8e0";
}

/**
 * Pegote festeja: cambia de cara, salta y suelta unos «¡PAF!» que vuelan desde el punto tocado.
 * Si el visitante pidió menos movimiento, solo cambia de cara.
 */
function festejar(evento) {
    const escenario = document.querySelector(".escenario");
    escenario.classList.remove("festeja");
    void escenario.offsetWidth; // Reinicia la animación si se toca seguido.
    escenario.classList.add("festeja");
    clearTimeout(festejar.reloj);
    festejar.reloj = setTimeout(() => escenario.classList.remove("festeja"), 1200);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const caja = escenario.getBoundingClientRect();
    const x = (evento.clientX || caja.left + caja.width / 2) - caja.left;
    const y = (evento.clientY || caja.top + caja.height / 2) - caja.top;
    for (let i = 0; i < 3; i++) {
        const chispa = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        chispa.setAttribute("class", "chispa");
        chispa.setAttribute("aria-hidden", "true");
        const uso = document.createElementNS("http://www.w3.org/2000/svg", "use");
        uso.setAttribute("href", i === 1 ? "#estrella" : "#paf");
        chispa.append(uso);
        const angulo = -Math.PI / 2 + (i - 1) * 0.9 + (Math.random() - 0.5) * 0.4;
        chispa.style.left = `${x}px`;
        chispa.style.top = `${y}px`;
        chispa.style.setProperty("--dx", `${Math.cos(angulo) * 140}px`);
        chispa.style.setProperty("--dy", `${Math.sin(angulo) * 140}px`);
        chispa.style.setProperty("--giro", `${(Math.random() - 0.5) * 60}deg`);
        escenario.append(chispa);
        chispa.addEventListener("animationend", () => chispa.remove());
    }
}

/** Muestra con una animación cada elemento «.aparece» la primera vez que entra en pantalla. */
function animarAlAparecer() {
    const elementos = document.querySelectorAll(".aparece");
    if (!("IntersectionObserver" in window)) {
        elementos.forEach((e) => e.classList.add("visible"));
        return;
    }
    const observador = new IntersectionObserver(
        (entradas) => {
            for (const entrada of entradas) {
                if (!entrada.isIntersecting) continue;
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        },
        { threshold: 0.15 }
    );
    elementos.forEach((e, i) => {
        // Un pequeño escalonado dentro de cada grupo para que no aparezcan todas de golpe.
        e.style.transitionDelay = `${(i % 3) * 90}ms`;
        observador.observe(e);
    });
}

document.querySelector(".boton-tema").addEventListener("click", alternarTema);
document.querySelector(".pegote-boton").addEventListener("click", festejar);
animarAlAparecer();
