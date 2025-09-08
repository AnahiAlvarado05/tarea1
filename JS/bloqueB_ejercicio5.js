// Entrdada: cita (se lee)= 0, resultado (se calcula)= "", acumulado (se calcula)= 0, costo (se calcula)= "", acumulado (se calucla)= 0
//           i (se calcula)= 0
// Proceso:
// Leer cita
//   Mientras (i < citas)
//     leer citas [i]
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
//  Finmientras
//
// Salida: 
// `Número de cita:` cita
// `Número de cita:`cita
// `Costo de cita: $` resultado  
// `Acumulado de: $ ` acumulado


function costodecitas() {
    let citas = prompt("Ingrese el número de citas").split(",").map(p => parseInt(p.trim()));
    let resultado = "";
    let i = 0;

    while (i < citas.length) {
        let cita = citas[i];
        let costo, acumulado;

        if (cita >= 1 && cita <= 3) {
            costo = "El costo de la cita (1-3) es de: $200";
            acumulado = cita * 200;
        } else if (cita >= 4 && cita <= 5) {
            costo = "El costo de la cita (4-5) es de: $150";
            acumulado = 600 + (cita - 3) * 150;
        } else if (cita >= 6 && cita <= 8) {
            costo = "El costo de la cita (6-8) es de: $100";
            acumulado = 900 + (cita - 5) * 100;
        } else {
            costo = "El costo de la cita es: $50";
            acumulado = 1200 + (cita - 8) * 50;
        }

        resultado += `Cita ${i + 1}<br>`+
                    `Número de cita: ${cita} <br>`+
                    `${costo} <br>`+
                    `Acumulado de: $ ${acumulado.toFixed(2)}<br><br>`;

        i++;
    }

    document.getElementById("resultado").innerHTML = resultado;
}
