// Entrada: numeros (se lee)=0, c (se calcula)= 0, numeroActual (se calcula)= 0, resultadoDiv (se calcula)= 0
// Progreso:
// Leer numeros
//     para (let c = 0; c < numeros.length; c++)
//       leer numeroActual = numeros [c]
//       Si (numeroActual > 0)
//         resultadoDiv = El número "" es positivo
//         Sino si (numeroActual < 0)
//           resultadoDiv = El número "" es negativo
//           Sino 
//             resultadoDiv = El número "" es Cero 
//      FinSI 
//     Finpara
// Salida:
// resultado = El número "" es positivo/negativo/neutro

function clasificarNumero() {
    let n = parseInt(prompt("¿Cuántos números deseas ingresar?")); // Preguntar cuántos números quiere el usuario
    let numeros = []; // Creamos un arreglo vacío

    for (let i = 0; i < n; i++) { // Bucle hasta n
        let valor = parseInt(prompt(`Ingrese el número ${i+1}:`)); // Pedimos cada número
        numeros.push(valor); // Lo agregamos al arreglo
    }

    document.getElementById('arreglo').textContent = numeros.join(', '); // Mostramos el arreglo en HTML

    let resultadosDiv = document.getElementById('resultados'); // Guardamos el div resultados
    resultadosDiv.innerHTML = ''; // Limpiamos resultados anteriores

    for (let c = 0; c < numeros.length; c++) { // Recorremos el arreglo
        let numeroActual = numeros[c]; // Tomamos el número actual

        if (numeroActual > 0) { // Condición si es positivo
            resultadosDiv.innerHTML += `<p>El número ${numeroActual} es positivo</p>`; // Mostrar positivo
        } else if (numeroActual < 0) { // Condición si es negativo
            resultadosDiv.innerHTML += `<p>El número ${numeroActual} es negativo</p>`; // Mostrar negativo
        } else { // Si no es positivo ni negativo
            resultadosDiv.innerHTML += `<p>El número ${numeroActual} es cero</p>`; // Mostrar cero
        }
    }
}

// Asociamos la función al botón
document.getElementById('clasificarBtn').addEventListener('click', clasificarNumero);
