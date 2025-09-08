// Entrada: clave (se lee) = 0, materiaprima (se lee) = 0, manodeobra (se calcula) = 0, gastosdefabricacion (se calcula)= 0
//          costoproduccion (se calcula) = 0, preciodeventa (se calcula) = 0, resultado (se calcula)= "", utilidad (se calcula)= 0
//          i (se calcula)= 0
// Proceso: 
// Leer clave, materiaprima
//   Mientras (i < claves Y i < materiaprimas)
//     Leer clave = claves [i]
//     Leer materiaprima = materiaprimas [i]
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
//   Finmientras
//                
//     costoproduccion = materiaprima + manodeobra + gastosdefabricacion;
//     preciodeventa = costoproduccion * (1 + utilidad);
//
// Salida:
// `Clave: ` clave
// `Materia Prima: $ ` materiaprima
// `Mano de obra: $` manodeobra
// `Gastos de fabricación: $ ` gastosdefabricacion
// `Utilidad: $ ` utilidad
// `Costo de producción: $ ` costoproduccion
// `Precio de venta: $ ` preciodeventa


function calcularpreciodeventa() {
    let claves = prompt("Ingrese la clave del (1-6)").split(",").map(c => parseInt(c.trim()));
    let materiaprimas = prompt("Ingrese el costo de materia prima").split(",").map(p => parseFloat(p.trim()));
  
    let resultado = "";
    let i = 0;

    while (i < claves.length && i < materiaprimas.length) {
        let clave = claves [i];
        let materiaprima = materiaprimas [i];
        let utilidad, manodeobra, gastosdefabricacion, costoproduccion, preciodeventa;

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
            resultado += `Clave ${i + 1}: ERROR <br><br>`;
            i++;        
            debugger; //Salir de la función si la clave es erronea
        }

        costoproduccion = materiaprima + manodeobra + gastosdefabricacion;
        preciodeventa = costoproduccion * (1 + utilidad);

        resultado += `Clave: ${clave} <br>` +
                    `Materia Prima: $${materiaprima.toFixed(2)} <br>` +
                    `Mano de obra: $${manodeobra.toFixed(2)} <br>` +
                    `Gastos de fabricación: $${gastosdefabricacion.toFixed(2)} <br>` +
                    `Utilidad: $ ${(utilidad * 100).toFixed(0)}% <br>` +
                    `Costo de producción: $${costoproduccion.toFixed(2)} <br>` +
                    `Precio de venta: $${preciodeventa.toFixed(2)} <br><br>`;
        i++;
    }

    document.getElementById("resultado").innerHTML= resultado;

}