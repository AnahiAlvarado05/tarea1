// Entrada: precio (lee)= 0, resultado (se calcula) = "", precios (se lee)= "", totaldescuento (se calcula)= 0
//            descuento (se calcula)= 0, i (se calcula)= 0, total (se calcula)= 0
// Proceso: 
// Leer: precio
//     para (let c = 0; c < precios.length; c++) 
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
//    Finpara
// Salida: precioFinal = precio - descuento 


function precioTrajes() {
    let n = parseInt(prompt("¿Cuántos trajes deseas ingresar?")); // Preguntar cuántos trajes
    let precios = []; // Arreglo vacío para guardar precios

    for (let i = 0; i < n; i++) { // Bucle hasta n
        let precio = parseFloat(prompt(`Ingrese el precio del traje ${i+1}:`)); // Pedir precio
        precios.push(precio); // Guardar en el arreglo
    }

    resultadosDiv.innerHTML = ''; // Limpiar resultados anteriores

    for (let c = 0; c < precios.length; c++) { // Recorremos el arreglo
        let precio = precios[c]; // Tomamos el precio actual
        let descuento = 0; // Inicializamos el descuento

        if (precio > 2500) { // Si el precio es mayor a 2500
            descuento = precio * 0.15; // 15% de descuento
        } else { 
            descuento = precio * 0.12; // Si es menor o igual, 12% de descuento
        }

        let precioFinal = precio - descuento; // Precio final calculado

        console.log(`Traje ${c + 1}: $${precioFinal.toFixed(2)}`); // Mostrar en consola
        resultadosDiv.innerHTML += `<p>Traje ${c + 1}: $${precioFinal.toFixed(2)}</p>`; // Mostrar en página
    }
}

let resultadosDiv = document.getElementById('resultados'); // Guardamos el div resultados
document.getElementById('clasificarBtn').addEventListener('click', precioTrajes); // Asociamos la función al botón
