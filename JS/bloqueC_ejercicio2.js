// Entrada: predidos(se lee)= 0, cantidades (se lee)= 0, i (se calcula)= 0, cantidad (se calcula)= 0
//          costoxuni (se calcula)= 0, costoTotal (se calcula)= 0, resultado (se calcula)= ""
// Proceso: 
// Leer pedidos, cantidades
//     para (let c = 0; c < pedidos.length; c++)
//         Leer cantidad
//         Si (cantidad >= 1000)
//             costoxuni = 0.85
//             Sino 
//                costoxuni = 0.90
//         Finsi
//        i = i + 1
//     Finpara
// Salida:   costoTotal = cantidad * costoxuni 


function pedidoLapices() {
    let n = parseInt(prompt("¿Cuántos pedidos deseas ingresar?")); // Preguntamos cuántos pedidos
    let pedidos = []; // Arreglo vacío para guardar cada pedido
    let precioUnitario = 0; // Variable para guardar el precio unitario

    for (let i = 0; i < n; i++) { // Bucle hasta n
        let cantidad = parseInt(prompt(`Ingrese la cantidad de lápices para el pedido ${i+1}:`)); // Pedir cantidad
        pedidos.push(cantidad); // Agregar al arreglo
    }

    resultadosDiv.innerHTML = ''; // Limpiar resultados anteriores

    for (let c = 0; c < pedidos.length; c++) { // Recorrer los pedidos
        let cantidad = pedidos[c]; // Tomar la cantidad actual

        if (cantidad >= 1000) { // Si son 1000 o más → precio 0.85
            precioUnitario = 0.85;
        } else { // Si son menos de 1000 → precio 0.90
            precioUnitario = 0.90;
        }

        let total = cantidad * precioUnitario; // Calcular costo total
        console.log(`Pedido ${c + 1}: $${total.toFixed(2)}`); // Mostrar en consola
        resultadosDiv.innerHTML += `<p>Pedido ${c + 1}: $${total.toFixed(2)}</p>`; // Mostrar en página
    }
}

let resultadosDiv = document.getElementById('resultados'); // Guardamos el div resultados
document.getElementById('calcularBtn').addEventListener('click', pedidoLapices); // Asociamos la función al botón
