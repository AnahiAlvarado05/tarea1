// Entrada: numero (se lee)= 0, dia (se calcula)= "", resultado (se calcula)= ""
// Proceso: 
// Leer numero
//   Mientras (i < numeros)
//    Leer numero = numeros [i]
//      Si (numero = 1)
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
//  Finmientras
// Salida
// `Número: ` numero 
// `Día de la semana: ` dia


function numerodias() {
    let numeros = prompt("Ingrese números del (1-7)").split(",").map(t => parseInt(t.trim()));
    let dia;
    let i = 0;
    let resultado = "";

    while (i < numeros.length){
        let numero = numeros [i];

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
            resultado += `Día correspondiente ${i + 1}: <br><br>Número inválido <br><br><br>`;
            i++;
            continue;//salta a la  siguiente interacción del ciclo
        }

        resultado += `Día de la semana: ${i + 1}<br><br>` +
                     `N° de día: ${numero}<br>` +
                     `Día: ${dia}<br><br><br>`;
        i++;   
    }

    document.getElementById("resultado").innerHTML = resultado;

}