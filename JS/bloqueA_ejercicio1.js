// Entrada: numero (leer)="", resultado (se calcula)=""
// Proceso:
// Leer: numero
//     si (numero > 0) 
//         resultado = `El número` numero "" `es positivo`;
//        sino si (numero === 0) {
//             resultado = `El número` numero "" `es neutro`;
//          sino 
//               resultado = `El número` numero "" `es negativo`;
//          Finsi
//        Finsi
//      Finsi
// Salida: El número "" es positivo/negativo/neutro

function PositivoNegativo(numero) {
    numero = prompt("Ingrese un número:");
    let resultado = '';

    if (numero > 0) {
        resultado = `El número ${numero} es positivo`;
    } else if (numero === 0) {
        resultado = `El número ${numero} es neutro`;
    } else {
        resultado = `El número ${numero} es negativo`;
    }

    document.getElementById("resultado").innerHTML = resultado;
}


