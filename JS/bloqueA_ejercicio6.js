// Entrada: clave (se lee) = 0, materiaprima (se lee) = 0, manodeobra (se calcula) = 0, gastosdefabricacion (se calcula)= 0
//          costoproduccion (se calcula) = 0, preciodeventa (se calcula) = 0, resultado (se calcula)= "", utilidad (se calcula)= 0
// Proceso: 
// Leer clave, materiaprima
//     Si (clave = 1)
//         manodeobra = materiaprima * 0.85;
//         gastosdefabricacion = materiaprima * 0.45; 
//         utilidad = 0.55
//         Sino si (clave = 2)
//             manodeobra = materiaprima * 0.80;
//             gastosdefabricacion = materiaprima * 0.40;
//             utilidad = 0.50;
//             Sino si (clave = 3)
//                 manodeobra = materiaprima * 0.75;
//                 gastosdefabricacion = materiaprima * 0.35;
//                 utilidad = 0.45;
//                 Sino si (clave = 4)
//                     manodeobra = materiaprima * 0.70;
//                     gastosdefabricacion = materiaprima * 0.30;
//                     utilidad = 0.40;
//                     Sino si (clave = 5)
//                         manodeobra = materiaprima * 0.65;
//                         gastosdefabricacion = materiaprima * 0.25;
//                         utilidad = 0.35;
//                         Sino si (clave = 6)
//                             manodeobra = materiaprima * 0.60;
//                             gastosdefabricacion = materiaprima * 0.20;
//                             utilidad = 0.30;
//                             Sino 
//                                 resultado = "ERROR"
//                         Finsi 
//                     Finsi 
//                 Finsi 
//             Finsi 
//         Finsi 
//     Finsi 
                
//     costoproduccion = materiaprima + manodeobra + gastosdefabricacion;
//     preciodeventa = costoproduccion * (1 + utilidad);

// Salida:
// `Clave: ` clave
// `Materia Prima: $ ` materiaprima
// `Mano de obra: $` manodeobra
// `Gastos de fabricación: $ ` gastosdefabricacion
// `Utilidad: $ ` utilidad
// `Costo de producción: $ ` costoproduccion
// `Precio de venta: $ ` preciodeventa


function calcularprecio(clave, materiaprima) {
    clave = parseInt(prompt("Ingrese la clave del (1-6)"));
    materiaprima = parseFloat(prompt("Ingrese el costo de materia prima"));
    let manodeobra = 0, gastosdefabricacion = 0, costoproduccion = 0, preciodeventa = 0;
    let resultado = ""; utilidad = 0             

    if (clave === 1){
        manodeobra = materiaprima * 0.85;
        gastosdefabricacion = materiaprima * 0.45; 
        utilidad = 0.55;
    } else if (clave === 2){
        manodeobra = materiaprima * 0.80;
        gastosdefabricacion = materiaprima * 0.40;
        utilidad = 0.50;
    } else if (clave === 3){
        manodeobra = materiaprima * 0.75;
        gastosdefabricacion = materiaprima * 0.35;
        utilidad = 0.45;
    } else if (clave === 4 ){
        manodeobra = materiaprima * 0.70;
        gastosdefabricacion = materiaprima * 0.30;
        utilidad = 0.40;
    } else if (clave === 5){
        manodeobra = materiaprima * 0.65;
        gastosdefabricacion = materiaprima * 0.25;
        utilidad = 0.35;
    } else if (clave === 6){
        manodeobra = materiaprima * 0.60;
        gastosdefabricacion = materiaprima * 0.20;
        utilidad = 0.30;
    } else {
        resultado = "ERROR";
        document.getElementById("resultado").innerHTML= resultado;
        debugger; //Salir de la función si la clave es erronea
    }

    costoproduccion = materiaprima + manodeobra + gastosdefabricacion;
    preciodeventa = costoproduccion * (1 + utilidad);

    document.getElementById("resultado").innerHTML = `Clave: ${clave} <br>` +
                                                     `Materia Prima: $ ${materiaprima} <br>` +
                                                     `Mano de obra: $ ${manodeobra} <br>` +
                                                     `Gastos de fabricación: $ ${gastosdefabricacion} <br>` +
                                                     `Utilidad: $ ${utilidad} <br>` +
                                                     `Costo de producción: $ ${costoproduccion} <br>` +
                                                     `Precio de venta: $ ${preciodeventa}`;

}