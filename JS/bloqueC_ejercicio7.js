// Entrada: tarjeta (se lee)= "", credito (se leee)= 0, nuevolimite (se calcula)= 0, resultado (se calcula)= ""
// Proceso: 
// Leer tarjeta, credito
//  para (let c = 0; c < clientes.length; c++)
//    Leer tarjeta = tarjetas [i]
//    Leer credito = creditod [i]
//     Si (tarjeta = tipo 1 o Tipo 1)
//        nuevolimite = credito + (credito * 0.25);
//        resultado = "Nuevo límite de crédito: $" nuevolimite;
//       Sino si (tarjeta = tipo 2 o Tipo 2)
//            nuevolimite = credito + (credito * 0.35);
//            resultado = "Nuevo límite de crédito: $" nuevolimite;
//         Sino si (tarjeta = tipo 3 o Tipo 3)
//             nuevolimite = credito + (credito * 0.40);
//             resultado = "Nuevo límite de crédito: $" nuevolimite;
//           Sino 
//              nuevolimite = credito + (credito * 0.50);
//              resultado = "Nuevo límite de crédito: $" nuevolimite;
//           Finsi
//       Finsi
//     Finsi
//  Finpara
// Salida:
//  resultadosDiv = "Cliente" {c + 1}: 
// "Nuevo crédito" nuevoCredito          


function clientesBanco() {
    let n = parseInt(prompt("¿Cuántos clientes desea ingresar?")); // Preguntar número de clientes
    let clientes = []; // Arreglo vacío

    for (let i = 0; i < n; i++) { // Ingreso de datos
        let tipo = parseInt(prompt(`Ingrese el tipo de tarjeta del cliente ${i+1} (1, 2 o 3):`));
        let credito = parseFloat(prompt(`Ingrese el crédito actual del cliente ${i+1}:`));
        clientes.push([tipo, credito]); // Guardamos los datos en el arreglo
    }

    let resultadosDiv = document.getElementById('resultados'); // Div de resultados
    resultadosDiv.innerHTML = ''; // Limpiar anteriores

    for (let c = 0; c < clientes.length; c++) { // Recorrer clientes
        let tipo = clientes[c][0];
        let credito = clientes[c][1];
        let nuevoCredito = 0;

        // Condiciones según tipo de tarjeta
        if (tipo === 1) {
            nuevoCredito = credito * 1.2;  // 20% más
        } else if (tipo === 2) {
            nuevoCredito = credito * 1.35; // 35% más
        } else if (tipo === 3) {
            nuevoCredito = credito * 1.4;  // 40% más
        } else {
            resultadosDiv.innerHTML += `<p>Cliente ${c + 1}: Tipo de tarjeta no válido</p>`;
            continue;
        }

        // Mostrar resultado
        resultadosDiv.innerHTML += `<p>Cliente ${c + 1}: Nuevo crédito $${nuevoCredito.toFixed(2)}</p>`;
    }
}

// Evento click en el botón
document.getElementById('clasificarBtn').addEventListener('click', clientesBanco);
