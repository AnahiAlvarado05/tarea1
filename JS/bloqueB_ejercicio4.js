// Entrada: tipo(se lee) = "", distancia(se lee) =0, personas(se lee) =0, precio (se calcula)= 0, personastotales(se calcula)=0, i (se calcula)= 0
//          costo(se calcula)= 0, persona(se lee)= 0
// Proceso:
// Leer tipo, distancia, personas
//    Mientras (i < tipos Y i < distancias Y i < personas)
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
//     Finmientras

//     Si (personas < 20)
//         personastotales = 20;
//       Sino (personas >= 20)
//          personastotales = persona;
//     Finsi

//     costo = precio * distancia * personastotales
//     costoPorPersona = costo / personas // Costo por persona
// Salida:
// `Tipo de autobús:` tipo
// `Distancia a recorrer:` distancia ,`km` 
// `Cantidad de personas:` personas
// `Costo total: $` costo
// `Costo por persona: $` zostoPorPersona


function calcularcostoviaje(){
    let tipos = prompt("Tipos de autobuses para cada viaje (A, B o C)").split(",").map(n =>n.trim());
    let distancias = prompt("Ingrese las distancias a recorrer").split(",").map(n => parseFloat(n.trim()));
    let personas = prompt("Ingrese el número de pasajeros para cada viaje").split(",").map(n => parseInt(n.trim()));
    let resultado = "";
    let i = 0;

    while (i < tipos.length && i < distancias.length && i < personas.length) { //.length -> sirve para obtener la longitud de un arreglo 
        let tipo = tipos[i]; //tipo[i] -> sirve para obtener el tipo de autobús del viaje i 
        let distancia = distancias[i];
        let persona = personas[i];
        let precio, personastotales;

        if (tipo === "A" || tipo === "a") { // toma la opción de mayúscula o minúscula
            precio = 2.0;
        } else if (tipo === "B" || tipo === "b") {
            precio = 2.5;
        } else if (tipo === "C" || tipo === "c") {
            precio = 3.0;
        } else {
            resultado += `Viaje ${i + 1}: Tipo de autobús inválido<br><br>`;  
            debugger; // Salir de la función si el tipo es inválido
        }

        //Si hay menos de 20 personas, se cobra como si fueran 20
        if (persona < 20) {
            personastotales = 20;
        } else {
            personastotales = persona;
        }

        let costo = precio * distancia * personastotales; 
        let costoPorPersona = costo / persona; // Costo por persona

        resultado += `Viaje ${i + 1}<br>` +
                     `Tipo de bus: ${tipo}<br>` +
                     `Distancia a recorrer: ${distancia} km <br>` +
                     `Pasajeros: ${persona} <br>` +
                     `Costo total: $ ${costo.toFixed(2)} <br>`+
                     ` Costo por persona: $ ${costoPorPersona.toFixed(2)}<br><br>`;
        // += -> sirve para concatenar cadenas
        // {i + 1} -> se usa para mostrar el número del pedido 
        
        i++;
    }

    document.getElementById("resultado").innerHTML = resultado;
}