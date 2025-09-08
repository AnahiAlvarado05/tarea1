// Entrada: tarjeta (se lee)= "", credito (se leee)= 0, nuevolimite (se calcula)= 0, resultado (se calcula)= ""
// Proceso: 
// Leer tarjeta, credito
//  Mientras (i < tarjetas Y i < creditos)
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
//  Finmientras
// Salida:
// `Tarjeta: ` tarjeta
// `Límite de crédito actual: $` credito
// `Resultado: ` resultado


function nuevoslimites() {
    let tarjetas = prompt("Ingrese Tipo de tarjeta (Tipo1, Tipo2, Tipo3 u otros)").split(",").map(t => t.trim());
    let creditos = prompt("Ingrese el límite de crédito actual").split(",").map(p => parseFloat(p.trim()));
    let resultado = "";
    let i = 0;

    while (i < tarjetas.length && i < creditos.length) {
        let tarjeta = tarjetas[i];
        let credito = creditos[i];
        let nuevoLimite;

        if (tarjeta === "Tipo1" || tarjeta === "tipo1") {
            nuevoLimite = credito + (credito * 0.25);
        } else if (tarjeta === "Tipo2" || tarjeta === "tipo2") {
            nuevoLimite = credito + (credito * 0.35);
        } else if (tarjeta === "Tipo3" || tarjeta === "tipo3") {
            nuevoLimite = credito + (credito * 0.40);
        } else {
            nuevoLimite = credito + (credito * 0.50);
        }

        resultado += `Cliente ${i + 1}: <br>`+
                     `Credito actual: $${credito.toFixed(2)} <br>`+
                     `Nuevo límite de crédito: $${nuevoLimite.toFixed(2)}<br><br>`;
       
        i++;
    }

    document.getElementById("resultado").innerHTML = resultado;
}
