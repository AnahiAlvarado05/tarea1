// Entrada: tipo (se lee)= "", distancia (se lee)= 0, personas (se lee)= 0, precio (se lee)= 0, personastotales (se calcula)= 0
//          costo (se calcula)= 0, costoPorPersona (se calcula)= 0
// Proceso:
// Leer tipo, distancia, personas
//     Si (tipo = A o a)
//         precio = 2.0;
//       Sino si (tipo = B o b)
//            precio = 2.5;
//            Sino si (tipo = C o c)
//                 precio = 3.0;
//                 Sino
//                     Escribir "Tipo de autobús inválido"
//             Finsi
//         Finsi
//     Finsi

//     Si (personas < 20)
//         personastotales = 20;
//       Sino (personas >= 20)
//          personastotales = personas;
//     Finsi

//     costo = precio * distancia * personastotales
//     costoPorPersona = costo / personas // Costo por persona
// Salida:
// `Tipo de autobús:` tipo
// `Distancia a recorrer:` distancia ,`km` 
// `Cantidad de personas:` personas
// `Costo total: $` costo
// `Costo por persona: $` zostoPorPersona


function calcularcosto(tipo, distancia, personas) {    
    tipo=prompt("Ingrese el tipo de autobús (A, B O C)");
    distancia=parseFloat(prompt("Ingrese la distancia a recorrer"));
    personas=parseInt(prompt("Ingrese la cantidad de personas"));

    let precio=0, personastotales=0

    if (tipo === "A" || tipo === "a") {
        precio = 2.0;
    } else if (tipo === "B" || tipo === "b") {
        precio = 2.5;
    } else if (tipo === "C" || tipo === "c") {
        precio = 3.0;
    } else {
        document.getElementById("resultado").innerHTML = "Tipo de autobús inválido"; 
        debugger; // Salir de la función si el tipo es inválido
    }

    //Si hay menos de 20 personas, se cobra como si fueran 20
    if (personas < 20) {
        personastotales = 20;
    } else {
        personastotales = personas;
    }

    let costo = precio * distancia * personastotales; 
    let costoPorPersona = costo / personas; // Costo por persona

    document.getElementById("resultado").innerHTML = `Tipo de autobús: ${tipo} <br>` +
                                                     `Distancia a recorrer: ${distancia} km <br>` +
                                                     `Cantidad de personas: ${personas} <br>` +
                                                     `Costo total: $ ${costo} <br>`+
                                                     `Costo por persona: $ ${costoPorPersona.toFixed(2)}`;
}