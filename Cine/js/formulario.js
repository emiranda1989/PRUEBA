// 

const btnValidar = document.getElementById("btnValidar");
const contenedorErrores = document.getElementById("errores");


btnValidar.addEventListener("click", () => {



    //Limpiar contenedor
    contenedorErrores.innerHTML = "";

    //Obtener valor campo nombre
   
    const nombre = document.getElementById("nombre del cliente").value.trim();
    console.log(nombre);
    const correo = document.getElementById("correo").value.trim();
     
    const cantidad = document.getElementById("cantidad de entrada").value.trim();
    const pelicula = document.getElementById("pelicula").value.trim();
    const sala = document.getElementById("tipo de sala").value.trim();
    const pago = document.getElementById("metodo de pago").value.trim();
    



    //arreglo vacio va almacenar los errores del usuario

    let errores = [];

    //Validaciones
    //Validacion nombre vacio
    if (nombre === "") {
        errores.push("Debes ingresar el nombre");
    }
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (correo === "") {
        errores.push("Debes ingresar un correo electrónico");
    }else if(!regexCorreo.test(correo)){
        errores.push("El correo es inválido");

    }

    if (cantidad=== "") {
        errores.push("Debes ingresar cantidad de entradas");

    if (pago ==="") {
        errores.push("seleccionar metodo de pago")
    }
    
    }

}); 
