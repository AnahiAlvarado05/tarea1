// Entrada: clave (se lee) = 0, materiaprima (se lee) = 0, manodeobra (se calcula) = 0, gastosdefabricacion (se calcula)= 0
//          costoproduccion (se calcula) = 0, preciodeventa (se calcula) = 0, resultado (se calcula)= "", utilidad (se calcula)= 0
//          i (se calcula)= 0
// Proceso: 
// Leer clave, materiaprima
//   para (i < claves Y i < materiaprimas)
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
//   Finpara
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
    let n = parseInt(prompt("¿Cuántos artículos desea ingresar?")); // Número de artículos
    let articulos = []; // Arreglo vacío

    for (let i = 0; i < n; i++) { // Bucle de ingreso
        let clave = parseInt(prompt(`Ingrese la clave (1 a 6) del artículo ${i+1}:`));
        let materiaprima = parseFloat(prompt(`Ingrese el costo de la materia prima del artículo ${i+1}:`));
        articulos.push([clave, materiaprima]); // Guardar en el arreglo
    }

    let resultado = ""; // Texto acumulado

    for (let i = 0; i < articulos.length; i++) { // Recorrer artículos
        let clave = articulos[i][0];
        let materiaprima = articulos[i][1];
        let utilidad, manodeobra, gastosdefabricacion, costoproduccion, preciodeventa;

        // Condiciones según clave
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
            resultado += `Artículo ${i + 1}: ERROR<br>`;
            continue;
        }

        // Cálculo de costos
        costoproduccion = materiaprima + manodeobra + gastosdefabricacion;
        preciodeventa = costoproduccion * (1 + utilidad);

        // Guardar resultado
        resultado += `Artículo ${i + 1}: PV = $${preciodeventa.toFixed(0)}<br>`;
    }

    document.getElementById("resultado").innerHTML = resultado; // Mostrar resultados
}

// Evento del botón
document.getElementById('calcularBtn').addEventListener('click', calcularpreciodeventa);
