// Entrada: precio (lee)= 0, resultado (se calcula) = "", precios (se lee)= "", totaldescuento (se calcula)= 0
//            descuento (se calcula)= 0, i (se calcula)= 0, total (se calcula)= 0
// Proceso: 
// Leer: precio
//     Mientras (i < pedidos) 
//        Leer precios [i]
//          Si (precio > 2500)
//              resultado = `Precio del Traje: $` precio;
//                     `Descuento Aplicado: 15%`;
//                     `Precio con descuento: $` precio-(precio*0.15);    
//              Sino (precio <= 2500)
//                    resultado = `Precio del Traje: $` precio;
//                                `Descuento Aplicado: 8%`;
//                                `Precio con descuento: $` precio-(precio*0.08);    
//         Finsi
//         i = i + 1
//    Finmientras
// Salida: `Precio del Traje: $` precio;
//         `Descuento Aplicado: porcentaje`;
//         `Precio con descuento: $` precio-(precio * porcentaje);  

function calculareldescuento() {
    let pedidos= parseInt(prompt("Ingrese la cantidad de pedidos"));
    let precios = prompt("Ingrese los precios de los trajes").split(",").map(n => parseFloat(n.trim()));
    // .split -> sirve para dividir una cadena en un arreglo, en este caso se divide por comas  
    // .map -> sirve para recorrer cada elemento de un arreglo y aplicar una función a cada uno
    // n -> representa cada elemento del arreglo
    // .trim() -> elimina espacios en blanco al inicio y al final de una cadena

    let resultado = "";
    let i = 0;

    while (i < pedidos) {
        let precio = precios[i]; //cantidad[i] -> sirve para obtener la cantidad de trajes del pedido i;
        let totaldescuento, descuento;
       
        if(precio > 2500){
            descuento = 0.15 // 15% de descuento
        }
        else{
            descuento = 0.08 // 8% de descuento
        }
        
        totaldescuento= precio - (precio * descuento);
        
        let total = `Precio del Traje: $ ${precio} <br>` +
                    `Descuento Aplicado: ${descuento*100}% <br>` +
                    `Precio con descuento: $ ${totaldescuento}`
        
        resultado += `Pedido ${i + 1}:<br> ${total} <br><br>`;  
            // \n -> salto de línea
            // += -> sirve para concatenar cadenas
            // {i + 1} -> se usa para mostrar el número del pedido 
        i++;
    }

    document.getElementById("resultado").innerHTML = resultado;

}   