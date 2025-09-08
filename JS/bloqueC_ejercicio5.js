// Entrdada: cita (se lee)= 0, resultado (se calcula)= "", acumulado (se calcula)= 0, costo (se calcula)= "", acumulado (se calucla)= 0
//           i (se calcula)= 0
// Proceso:
// Leer cita
//   para (let c = 0; c < citas.length; c++)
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
//  Finpara
//
// Salida: 
// resultadosDivc= Cita "numeroCita": Costo "costoCita", Acumulado "acumulado"`


function calcularCitas() {
    let numCitas = parseInt(prompt("¿Cuántas citas deseas calcular?"));    // Pedimos cuántas citas
    if (isNaN(numCitas) || numCitas <= 0) {                                // Validamos que sea un número válido
        alert("Por favor ingresa un número válido de citas.");
        return;
    }

    // Creamos un arreglo con los números de las citas (1, 2, 3, ..., numCitas)
    let citas = [];
    for (let i = 1; i <= numCitas; i++) {
        citas.push(i);
    }

    let acumulado = 0;                                                     // Inicializamos el acumulado
    let resultadosDiv = document.getElementById('resultados');             // Div donde se mostrarán resultados
    resultadosDiv.innerHTML = '';                                          // Limpiar resultados anteriores

    // Recorremos el arreglo de citas
    for (let c = 0; c < citas.length; c++) {
        let numeroCita = citas[c];                                         // Número de cita actual
        let costoCita = 0;

        // Determinar costo según la tabla
        if (numeroCita >= 1 && numeroCita <= 3) {
            costoCita = 200;
        } else if (numeroCita >= 4 && numeroCita <= 5) {
            costoCita = 150;
        } else if (numeroCita >= 6 && numeroCita <= 8) {
            costoCita = 100;
        } else {
            costoCita = 50;
        }

        acumulado += costoCita;                                            // Sumamos el costo al acumulado

        // Mostrar en consola y en la página
        console.log(`Cita ${numeroCita}: Costo $${costoCita}, Acumulado $${acumulado}`);
        resultadosDiv.innerHTML += `<p>Cita ${numeroCita}: Costo $${costoCita}, Acumulado $${acumulado}</p>`;
    }
}

document.getElementById('clasificarBtn').addEventListener('click', calcularCitas);   // Botón que ejecuta la función