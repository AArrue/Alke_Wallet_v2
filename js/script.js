// Saldo inicial
let saldo = 1000;

/*
=========================================
LOGIN
=========================================
*/

// Espera el envío del formulario
$("#loginForm").submit(function(event){

    // Evita recargar la página
    event.preventDefault();

    // Obtener valores
    let email = $("#email").val();
    let password = $("#password").val();

    // Validación simple
    if(email === "admin@admin.com" && password === "1234"){

        alert("Login correcto");

        // Redirigir
        window.location.href = "menu.html";

    }else{

        alert("Credenciales incorrectas");

    }
});

/*
=========================================
DEPÓSITOS
=========================================
*/

$(#depositForm).submit(function(event){

    event.preventDefault();

    // Obtener monto
    let monto = parseInt($("#monto").val());

    // Sumar al saldo
    saldo += monto;

    // Actualizar HTML
    $("#saldoActual").text("$" + saldo);

    alert("Depósito realizado");

});

/*
=========================================
ENVÍO DE DINERO
=========================================
*/

$("sendForm").submit(function(event){

    event.preventDefault();

    // Obtener datos
    let contacto = $("#contacto").val();

    let monto = parseInt($("#envioMonto").val());

    // Validación
    if(monto > saldo){

        alert("Saldo insuficiente");

    }else{

        saldo -= monto;

        alert(
            "Transferencia enviada a "
            + contacto
        );
    }

});


// Animación del saldo
$("#saldo").hide().fadeIn(2000);