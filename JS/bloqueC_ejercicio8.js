// Entrada: zona (se lee)= 0, peso (se lee)= 0, precioxdistancia (se calcula)= 0, precioxpeso (se calcula)= 0
//          costo (se calcula)= 0
// Proceso:
// Leer zona, peso
//   para (let c = 0; c < paquetes.length; c++)
//     leer zona = zonas [i]
//     leer peso = pesos [i]
//       Si (zona = 1)
//         precioxdistancia = 30 
//       Sino si (zona = 2)
//           precioxdistancia = 40
//         Sino si (zona = 3)
//            precioxdistancia = 50
//             Sino si (zona = 4)
//                precioxdistancia = 60
//                 Sino si (zona = 5)
//                     precioxdistancia = 70
//                     Sino 
//                        resultado = "Zona inválida"
//                     Finsi 
//                 Finsi 
//             Finsi 
//         Finsi 
//       Finsi
//     Finsi 
//  Finpara
//    
//     Si (peso <= 5)
//        precioxpeso = peso
//         Sino 
//            resultado = "El peso máximo permitido es de 5 kg"
//     Finsi
//
// costo = precioxdistancia * precioxpeso;
//          
// Salida: 
// Costo de envío= costo

function paquetes() {
    let resultadosDiv = document.getElementById('resultados');
    resultadosDiv.innerHTML = ''; // limpiar resultados anteriores

    let numPaquetes = parseInt(prompt("¿Cuántos paquetes deseas ingresar?")); // cantidad de paquetes
    if (isNaN(numPaquetes) || numPaquetes <= 0) {
        resultadosDiv.innerHTML = "<p>Error: Debes ingresar un número válido de paquetes.</p>";
        return;
    }

    let paquetes = []; // arreglo para guardar los paquetes

    // Ingresar datos de cada paquete
    for (let i = 0; i < numPaquetes; i++) {
        let peso = parseFloat(prompt(`Ingrese el peso del paquete ${i + 1} (kg):`));
        let zona = prompt(`Ingrese la zona del paquete ${i + 1} (Europa, Asia o America):`);

        // Normalizar zona
        zona = zona.charAt(0).toUpperCase() + zona.slice(1).toLowerCase();

        paquetes.push([peso, zona]); // guardar como [peso, zona]
    }

    // Procesar cada paquete
    for (let c = 0; c < paquetes.length; c++) {
        let peso = paquetes[c][0];
        let zona = paquetes[c][1];
        let tarifa = 0;

        // Asignar tarifa según zona
        if (zona === "Europa") {
            tarifa = 60;
        } else if (zona === "Asia") {
            tarifa = 70;
        } else if (zona === "America") {
            resultadosDiv.innerHTML += `<p>Paquete ${c + 1}: Error, zona inválida.</p>`;
            continue;
        }

        // Validar peso
        if (isNaN(peso) || peso <= 0) {
            resultadosDiv.innerHTML += `<p>Paquete ${c + 1}: Error, peso inválido.</p>`;
            continue;
        }

        if (peso <= 5) {
            let costo = peso * tarifa;
            resultadosDiv.innerHTML += `<p>Paquete ${c + 1}: Costo envío: $${costo}</p>`;
        } else {
            resultadosDiv.innerHTML += `<p>Paquete ${c + 1}: Error, excede 5 kg</p>`;
        }
    }
}

// Evento click en el botón
document.getElementById('clasificarBtn').addEventListener('click', paquetes);