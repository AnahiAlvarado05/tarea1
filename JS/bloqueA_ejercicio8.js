// Entrada: zona (se lee)= 0, peso (se lee)= 0, precioxdistancia (se calcula)= 0, precioxpeso (se calcula)= 0
//          costo (se calcula)= 0
// Proceso:
// Leer zona, peso
//     Si (zona = 1)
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
    
//     Si (peso <= 5)
//        precioxpeso = peso
//         Sino 
//            resultado = "El peso máximo permitido es de 5 kg"
//     Finsi

// costo = precioxdistancia * precioxpeso;
          
// Salida: 
// `Zona:` zona 
// `Peso del paquete:` peso `kg` 
// `Precio por zona: $ ` precioxdistancia
// `El costo total del envío es de: $ ` costo 

function calcularcosto(zona, peso) {
    zona=parseFloat(prompt(`Ingrese la zona de destino (1-5) \n` +
                            `1: América del Norte \n` +
                            `2: América Central \n` +
                            `3: América del Sur \n` +
                            `4: Europa \n` +
                            `5: Asia \n`));
    peso=parseFloat(prompt("Ingrese el peso del paquete"));
    let precioxdistancia;
    let precioxpeso;
    let respuesta= "";
   
    if (zona === 1) { // América del Norte
        precioxdistancia = 30;
    } else if (zona === 2) { // América Central
        precioxdistancia = 40;
    } else if (zona === 3) { // América del Sur
        precioxdistancia = 50;
    } else if (zona === 4) { // Europa
        precioxdistancia = 60;  
    } else if (zona === 5){ // Asia
        precioxdistancia = 70;  
    } else {
        respuesta = "Zona inválida";
        document.getElementById("respuesta").innerHTML=respuesta;
        debugger; //Salir de la función si la zona es inválida
    }
    

    if (peso <= 5) {
        precioxpeso = peso;
    } else {
        respuesta = "El peso máximo permitido es de 5 kg.";
        document.getElementById("resultado").innerHTML = respuesta;
        debugger; // Salir de la función si el peso es inválido
    }
    
    let costo = precioxdistancia * precioxpeso;
   
    document.getElementById("resultado").innerHTML = `Zona: ${zona} <br>` +
                                                     `Peso del paquete: ${peso} kg <br>` +
                                                     `Precio por zona: $ ${precioxdistancia} <br>` +
                                                     `El costo total del envío es de: $ ${costo}`;  

}
