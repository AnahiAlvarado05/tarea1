// Entrada: zona (se lee)= 0, peso (se lee)= 0, precioxdistancia (se calcula)= 0, precioxpeso (se calcula)= 0
//          costo (se calcula)= 0
// Proceso:
// Leer zona, peso
//   Mientras (i < zonas Y i < pesos)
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
//  Finmientras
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
// `Zona:` zona 
// `Peso del paquete:` peso `kg` 
// `Precio por zona: $ ` precioxdistancia
// `El costo total del envío es de: $ ` costo 


function calcularloscostos (){
    let zonas = prompt(`Ingrese la zona de destino (1-5) \n` +
                            `1: América del Norte \n` +
                            `2: América Central \n` +
                            `3: América del Sur \n` +
                            `4: Europa \n` +
                            `5: Asia \n`).split(",").map(t => parseInt(t.trim()));
    let pesos = prompt("Ingrese el peso del paquete").split(",").map(p => parseFloat(p.trim()));
    let precioxpeso;
    let resultado = "";
    let i = 0;
   
    while (i < zonas.length && i < pesos.length){
        let zona = zonas[i]; 
        let peso = pesos[i];
        let precioxdistancia;
   
        if (zona === 1) { // América del Norte
            precioxdistancia = 30;
        } else if (zona === 2) { // América Central
            precioxdistancia = 40;
        } else if (zona === 3) { // América del Sur
            precioxdistancia = 50;
        } else if (zona === 4) { // Europa
            precioxdistancia = 60;  
        } else if (zona === 5) { // Asia
            precioxdistancia = 70;  
        } else {
            resultado += `Envío ${i + 1}: Zona inválida<br><br>`;
            i++;
            debugger
        }
        
        if (peso <= 5) {
            precioxpeso = peso;
        } else {
            resultado += `Envío ${i + 1}:<br> El peso máximo es de 5 kg.<br><br>`;
            i++;
            debugger; // Salir de la función si el peso es inválido
        }

        let costo = precioxdistancia * precioxpeso;

        resultado += `Envío ${i + 1}: <br><br>` +
                    `Zona: ${zona} <br>` +
                    `Peso: ${peso} kg <br>` +
                    `Costo por zona: $ ${precioxdistancia} <br>` +
                    `Costo total del envío: $ ${costo.toFixed(2)} <br><br><br>`;
        i++;
  
    }
   
    document.getElementById("resultado").innerHTML = resultado;  

}