// Entrdada: cita (se lee)= 0, resultado (se calcula)= "", acumulado (se calcula)= 0
// Proceso:
// Leer cita
//     Si (cita >= 1 y cita <= 3)
//         resultado = "De la (1-3) es de: $200"
//         acumulado = cita * 200
//       Sino si (cita >= 4 y cita <= 5)
//            resultado = "De la (4-5) es de: $150"
//            acumulado = 600 + (cita - 3) * 150
//         Sino si (cita >= 6 y cita <= 8)
//               resultado = "De la (6-8) es de: $100"
//               acumulado = 900 + (cita - 5) * 100
//             Sino 
//                 resultado = "El costo es de: $50"
//                 acumulado = 1200 + (cita - 8) * 50
//             Finsi 
//         Finsi
//     Finsi
// Salida: 
// `Número de cita:` cita
// `Costo de cita: $` resultado  
// `Acumulado de: $ ` acumulado

function costodecitas(cita) {
    cita=parseInt(prompt("Ingrese el número de citas que ha tenido"));
    let resultado = '';
    let acumulado = 0;

    if (cita >= 1 && cita <= 3) {
        resultado = "De la (1-3) es de: $200";
        acumulado = cita * 200; // 200 por cada una de las primeras tres citas
    } else if (cita >= 4 && cita <= 5) {
        resultado = "De la (4-5) es de: $150";
        acumulado = 600 + (cita - 3) * 150; // 600 por las primeras tres citas + 150 por cada una de las siguientes dos
    } else if (cita >= 6 && cita <= 8) {
        resultado = "De la (6-8) es de: $100";
        acumulado = 900 + (cita - 5) * 100; // 900 por las primeras cinco citas + 100 por cada una de las siguientes tres
    } else {
        resultado = "El costo es de: $50";
        acumulado = 1200 + (cita - 8) * 50; // 1200 por las primeras ocho citas + 50 por cada una adicional
    }

    document.getElementById("resultado").innerHTML = `Número de cita: ${cita} <br>`+ 
                                                     `Costo de cita: $ ${resultado} <br>` +  
                                                    `Acumulado de: $ ${acumulado}`;
}