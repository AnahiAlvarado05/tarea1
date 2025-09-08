// Entrada: predidos(se lee)= 0, cantidades (se lee)= 0, i (se calcula)= 0, cantidad (se calcula)= 0
//          costoxuni (se calcula)= 0, costoTotal (se calcula)= 0, resultado (se calcula)= ""
// Proceso: 
// Leer pedidos, cantidades
//     Mientras (i < pedidos y i < cantidades)
//         Leer cantidad
//         Si (cantidad >= 1000)
//             costoxuni = 0.85
//             Sino 
//                costoxuni = 0.90
//         Finsi
//        i = i + 1
//     Finmientras
// Salida:   costoTotal = cantidad * costoxuni 

function calcularelcosto() {
    let pedidos=parseInt(prompt("Ingrese el número de pedidos"));
    let cantidades=prompt("Ingrese la cantidad de lapices para cada pedido").split(",").map(n => parseInt(n.trim()));
    
    // .split -> sirve para dividir una cadena en un arreglo, en este caso se divide por comas  
    // .map -> sirve para recorrer cada elemento de un arreglo y aplicar una función a cada uno
    // n -> representa cada elemento del arreglo
    // .trim() -> elimina espacios en blanco al inicio y al final de una cadena

    let resultado = "";
    let i = 0;

    while (i < pedidos && i < cantidades.length) {
        let cantidad = cantidades[i]; //cantidad[i] -> sirve para obtener la cantidad de lápices del pedido i
        let costoxuni;
       
        if (cantidad >= 1000) {
            costoxuni = 0.85;
        } else {
            costoxuni= 0.90;
        }

        let costoTotal = cantidad * costoxuni;
        
        resultado += `Pedido ${i + 1}: $${costoTotal.toFixed(2)} <br>`;  
            // \n -> salto de línea
            // += -> sirve para concatenar cadenas
            // {i + 1} -> se usa para mostrar el número del pedido 
        i++;
    }

    document.getElementById("resultado").innerHTML = resultado;
}
