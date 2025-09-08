// Entrada: precio (lee)= 0, resultado (se calcula) = ""
// Proceso: 
// Leer: precio
//     Si (precio > 2500)
//         resultado = `Precio del Traje: $` precio;
//                     `Descuento Aplicado: 15%`;
//                     `Precio con descuento: $` precio-(precio*0.15);    
//         Sino (precio <= 2500)
//             resultado = `Precio del Traje: $` precio;
//                         `Descuento Aplicado: 8%`;
//                         `Precio con descuento: $` precio-(precio*0.08);    
//     Finsi
// Salida: `Precio del Traje: $` precio;
//         `Descuento Aplicado: porcentaje`;
//         `Precio con descuento: $` precio-(precio * porcentaje);    


function calculardescuento(precio){
    precio=prompt("Ingrese el precio del traje");
    let resultado='';

    if(precio > 2500){
        resultado=`Precio del Traje: $ ${precio} <br>`+
                  `Descuento Aplicado: 15% <br> `+
                  `Precio con descuento: $ ${precio-(precio*0.15.toFixed(2))}`;
    }
    else if(precio <= 2500){
        resultado=`Precio del Traje: $ ${precio} <br>`+
                  `Descuento Aplicado: 8% <br> `+
                  `Precio con descuento: $ ${precio-(precio*0.08.toFixed(2))}`;    
    }

    document.getElementById("resultado").innerHTML = resultado;
    
} 