// Entrada: tarjeta (se lee)= "", credito (se leee)= 0, nuevolimite (se calcula)= 0, resultado (se calcula)= ""
// Proceso: 
// Leer tarjeta, credito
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
// Salida:
// `Tarjeta: ` tarjeta
// `Límite de crédito actual: $` credito
// `Resultado: ` resultado

function nuevolimite(tarjeta, credito) {
    tarjeta=prompt("Ingrese el tipo de tarjeta (Tipo1, Tipo2, Tipo3 u otro)");
    credito=parseFloat(prompt("Ingrese el límite de crédito actual")); 
    let nuevoLimite;
    let resultado = '';

    if (tarjeta === "Tipo1" || tarjeta === "tipo1") { //Acepta mayusculas y minusculas
        nuevoLimite = credito + (credito * 0.25); // Aumento del 25%
        resultado = `Nuevo límite de crédito: $ ${nuevoLimite}`;
    } else if (tarjeta === "Tipo2" || tarjeta === "tipo2") { 
        nuevoLimite = credito + (credito * 0.35); // Aumento del 35%
        resultado = `Nuevo límite de crédito: $ ${nuevoLimite}`; 
    }   else if (tarjeta === "Tipo3" || tarjeta === "tipo3") {                
        nuevoLimite = credito + (credito * 0.40); // Aumento del 40%    
        resultado = `Nuevo límite de crédito: $ ${nuevoLimite}`;
    } else {
        nuevoLimite = credito + (credito * 0.50); // Aumento del 50%    
        resultado = `Nuevo límite de crédito: $ ${nuevoLimite}`;    
    }

    document.getElementById("resultado").innerHTML = `Tarjeta: ${tarjeta} <br>` +
                                                     `Límite de crédito actual: $ ${credito} <br>` +
                                                     `${resultado}`;
}
