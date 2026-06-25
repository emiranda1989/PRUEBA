// validacion

let boton = document.getElementById("btnIngresar");

boton.addEventListener("click", function(){
    let usuario = document.getElementById("usuario").value;
    let clave = document.getElementById("clave").value;
    let mensaje = document.getElementById("mensaje");

    let usuarioCorrecto ="admin";
    let claveCorrecto = "admin1234"

    if (usuario===""|| clave === ""){
        mensaje.textContent="debes completar todos los campos";
        mensaje.style.color="red"

    }
    else if (usuario== usuarioCorrecto && clave== claveCorrecto){
        mensaje.textContent= "acceso permitido. Se te rediccionara en 3 segundos";
        mensaje.style.color= "green";
        
        setTimeout(function(){
            window.location.href = "index.html";
        },3000);
            
    }

    
    else{
        mensaje.textContent="usuario o contraseña incorrecta";
        mensaje.style.color="red";
    }

});

