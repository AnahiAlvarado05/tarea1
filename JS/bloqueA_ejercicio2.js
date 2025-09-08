// Entrada: cantidad (leer) = 0, resultado (se calcula) = ""
// Proceso:
// Leer: cantidad
//     Si(cantidad >= 1000)
//         resultado=`El costo total a pagar es: $` (cantidad*0.85); 
//      Sino(cantidad < 1000)
//         resultado=`El costo total a pagar es: $` (cantidad*0.90);
//     Finsi
// Salida: "El costo total a pagar es: $ " resultado;

    function calcularelcosto(cantidad){
    cantidad = parseFloat(prompt("Ingrese la cantidad de lápices "));
    let resultado='';

    if(cantidad >= 1000){
        resultado=`El costo total a pagar es: $ ${(cantidad*0.85.toFixed(2))}`; //tofixed es para limitar los decimales
    } else if(cantidad < 1000){
        resultado=`El costo total a pagar es: $ ${(cantidad*0.90.toFixed(2))}`;
    } 

    document.getElementById("resultado").innerHTML = resultado;
}