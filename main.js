
const nodobtnTodas = document.querySelector(".btnTodas");
const nodoBtnAgua = document.querySelector(".btnAgua");
const nodoBtnFuego = document.querySelector(".btnFuego");
const noodBtnTierra = document.querySelector(".btnTierra");
const nodosFotos = document.querySelectorAll(".fotos img");

const ventana = document.querySelector("#ventana");
const imagenGrande = document.querySelector(".imagen-grande");
const noodBtnCerrar = document.querySelector(".cerrar");


/**
 * Muestra solo las fotos de un tipo y oculta el resto.
 * @param {string} tipo - Clase que deben tener las fotos para mostrarse: "agua", "fuego" o "tierra".
 */
function filtrarFotos(tipo) {
    for (const foto of nodosFotos) {

        if (foto.classList.contains(tipo)) {
            foto.classList.remove("oculto");
        } else {
            foto.classList.add("oculto");
        }
    }
}

/**
 * Muestra todas las fotos de la galería.
 */
function mostrarTodas() {
    for (const foto of nodosFotos) {
        foto.classList.remove("oculto");
    }
}

/**
 * Abre el pop-up con una foto en grande.
 * @param {HTMLImageElement} foto - La foto de la galería que se ha pulsado.
 */
function abrirFoto(foto) {
    imagenGrande.src = foto.src;
    imagenGrande.alt = foto.alt;
    ventana.classList.remove("oculto");
}

/**
 * Cierra el pop-up.
 */
function cerrarVentana() {
    ventana.classList.add("oculto");
}



nodobtnTodas.addEventListener("click", mostrarTodas);
nodoBtnAgua.addEventListener("click", () => filtrarFotos("agua"));
nodoBtnFuego.addEventListener("click", () => filtrarFotos("fuego"));
noodBtnTierra.addEventListener("click", () => filtrarFotos("tierra"));


for (const foto of nodosFotos) {
    foto.addEventListener("click", () => abrirFoto(foto));
}

// Cerrar con la X o haciendo clic fuera de la foto
noodBtnCerrar.addEventListener("click", cerrarVentana);
ventana.addEventListener("click", (event) => {
    if (event.target === ventana) {
        cerrarVentana();
    }
});