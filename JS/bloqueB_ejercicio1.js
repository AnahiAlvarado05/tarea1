// Entrada: numeros (se lee)= "", numero (se calcula)= 0, resultado (se calcula)= ""
// Proceso:
// Leer numeros
//     Mientras (i < numeros)
//         Leer numeros [i]
//         Si (numero > 0)
//            resultado = numero es positivo
//            Sino si (numero = 0)
//                 resultado = numero es neutro 
//                 Sino
//                     resultado = numero es negativo
//             Finsi 
//         Finsi
//         i = i + 1
//     Finmientras
// Salida:
// `Resultado: ` resultado

function identificarnumeros() {
    let entrada = prompt("Ingrese N números separados por comas");
    let numeros = entrada.split(",").map(n => parseInt(n.trim())); 
    //n.trim() -> elimina espacios en blanco al inicio y al final de una cadena
    //.map -> para recorrer cada elemento del arreglo y crear un nuevo arreglo
    //.split -> para dividir un texto sting en partes usando coma
    // n -> representa cada elemento de la entrada
    let resultado = "";
    let i = 0;

    while (i < numeros.length) {
        let numero = numeros[i];

        if (numero > 0) {
            resultado += `${numero} es positivo <br>`;
        } else if (numero === 0) {
            resultado += `${numero} es neutro <br>`;
        } else {
            resultado += `${numero} es negativo <br>`;
        }
        i++;
    }

    document.getElementById("resultado").innerHTML = resultado;
}