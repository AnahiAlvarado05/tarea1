// Entrada: tipo(se lee) = "", distancia(se lee) =0, personas(se lee) =0, precio (se calcula)= 0, personastotales(se calcula)=0, i (se calcula)= 0
//          costo(se calcula)= 0, persona(se lee)= 0
// Proceso:
// Leer tipo, distancia, personas
//    para (let c = 0; c < viajes.length; c++)
//     Leer tipos [i]
//     Leer distancias [i]
//     Leer personas [i]
//         Si (tipo = A o a)
//             precio = 2.0;
//         Sino si (tipo = B o b)
//             precio = 2.5;
//             Sino si (tipo = C o c)
//                     precio = 3.0;
//                     Sino
//                         Escribir "Tipo de autobús inválido"
//                 Finsi
//             Finsi
//         Finsi
//     Finpara

//     Si (personas < 20)
//         personastotales = 20;
//       Sino (personas >= 20)
//          personastotales = persona;
//     Finsi

//     costo = precio * distancia * personastotales
//     costoPorPersona = costo / personas // Costo por persona
// Salida:
// costoTotal = costoPorKilometro * distancia * personasFacturadas        
// costoPorPersona = costoTotal / cantidadDePersonas


function costoViajes() {
    let n = parseInt(prompt("¿Cuántos viajes deseas ingresar?")); // Número de viajes
    let viajes = []; // Tipos de autobuses
    let Km = []; // Distancias
    let personas = []; // Personas

    for (let i = 0; i < n; i++) { // Bucle para pedir datos
        let tipo = prompt(`Ingrese el tipo de autobús para el viaje ${i+1} (A, B o C):`);
        let distancia = parseFloat(prompt(`Ingrese la distancia en km del viaje ${i+1}:`));
        let cantidad = parseInt(prompt(`Ingrese la cantidad de personas para el viaje ${i+1}:`));

        viajes.push(tipo);
        Km.push(distancia);
        personas.push(cantidad);
    }

    let resultadosDiv = document.getElementById('resultados'); // Div resultados
    resultadosDiv.innerHTML = ''; // Limpiar

    for (let c = 0; c < viajes.length; c++) { // Recorrer viajes
        let tipoDeAutobus = viajes[c];
        let distancia = Km[c];
        let cantidadDePersonas = personas[c];
        let costoPorKilometro = 0;

        if (tipoDeAutobus === "A") {
            costoPorKilometro = 2.00;
        } else if (tipoDeAutobus === "B") {
            costoPorKilometro = 2.50;
        } else if (tipoDeAutobus === "C") {
            costoPorKilometro = 3.00;
        }

        let personasFacturadas = cantidadDePersonas;
        if (cantidadDePersonas < 20) {
            personasFacturadas = 20;
        }

        let costoTotal = costoPorKilometro * distancia * personasFacturadas;
        let costoPorPersona = costoTotal / cantidadDePersonas;

        console.log(`Viaje ${c + 1}: Tipo ${tipoDeAutobus}, Distancia ${distancia} km, Personas ${cantidadDePersonas}`);
        console.log(`Costo total: $${costoTotal.toFixed(2)} - Costo por persona: $${costoPorPersona.toFixed(2)}`);

        resultadosDiv.innerHTML += `<p>Viaje ${c + 1}: Tipo ${tipoDeAutobus}, Distancia ${distancia} km, Personas ${cantidadDePersonas} → Costo total $${costoTotal.toFixed(2)}, Costo por persona $${costoPorPersona.toFixed(2)}</p>`;
    }
}

document.getElementById('clasificarBtn').addEventListener('click', costoViajes); // Evento botón
