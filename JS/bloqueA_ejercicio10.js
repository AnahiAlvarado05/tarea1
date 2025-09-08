// Entrada: numero (se lee)= 0, dia (se calcula)= ""
// Proceso: 
// Leer numero
//     Si (numero = 1)
//        dia = "Lunes"
//        Sino si (numero = 2)
//            dia = "Martes"
//            Sino si (numero = 3)
//                dia = "Miercoles"
//                Sino si (numero = 4)
//                     dia = "Jueves"
//                     Sino si (numero = 5)
//                          dia = "Viernes"
//                         Sino si (numero = 6)
//                               dia = "Sábado"
//                               Sino si (numero = 7)
//                                    dia = _"Domingo"
//                                    Sino 
//                                       dia = "Número inválido"
//                             Finsi 
//                         Finsi 
//                     Finsi 
//                 Finsi 
//             Finsi 
//         Finsi 
//     Finsi 
// Salida
// `Número: ` numero 
// `Día de la semana: ` dia

function numerodias(numero) {
    numero = parseInt(prompt("Ingrese un número del 1 al 7:"));
    let dia;

    if (numero === 1) {
        dia = "Lunes";
    } else if (numero === 2) {
        dia = "Martes";
    } else if (numero === 3) {
        dia = "Miércoles";
    } else if (numero === 4) {
        dia = "Jueves";
    } else if (numero === 5) {
        dia = "Viernes";
    } else if (numero === 6) {
        dia = "Sábado";
    } else if (numero === 7) {
        dia = "Domingo";
    } else {
        dia = "Número inválido"
        document.getElementById("resultado").innerHTML= dia;
        debugger; //salir de la funcion si el número es inválido
    }

    document.getElementById("resultado").innerHTML = `Número: ${numero} <br>` +
                                                     `Día de la semana: ${dia}`;

}