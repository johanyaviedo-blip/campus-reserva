// CAMBIAR ENTRE LAS DIFERENTES VISTAS
function mostrar(pagina) {

    // Ocultar todas las secciones
    document.querySelectorAll("main section")
        .forEach(seccion => {
            seccion.classList.add("oculto");
        });

    // Mostrar la sección seleccionada
    document.getElementById(pagina)
        .classList.remove("oculto");
}


// REGISTRAR UNA RESERVA
function reservar(espacio) {

    // Obtener la lista de reservas
    const lista = document.getElementById("lista");

    // Crear un nuevo elemento
    const elemento = document.createElement("li");

    // Agregar información de la reserva
    elemento.textContent =
        espacio + " - Reserva confirmada";

    // Mostrar la reserva en pantalla
    lista.appendChild(elemento);

    // Mostrar mensaje
    alert("¡Reserva realizada correctamente!");
}
