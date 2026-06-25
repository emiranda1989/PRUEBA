const cliente = JSON.parse(localStorage.getItem("cliente"));



document.getElementById("nombreCliente").textContent =cliente.nombre;

document.getElementById("correo").textContent = cliente.correo;

document.getElementById("cantidadEntradas").textContent = cliente.entradas;

document.getElementById("pelicula").textContent = cliente.pelicula;

document.getElementById("tipoSala").textContent = cliente.sala;

document.getElementById("metodoPago").textContent =cliente.pago;

let estado = "";

  


document.getElementById("nombreCliente").textContent = estado;

document.getElementById("btnCerrar").addEventListener("click", () => {
    localStorage.removeItem("cliente");
    
});


document.getElementById("btnVolver").addEventListener("click", () => {
    
});
