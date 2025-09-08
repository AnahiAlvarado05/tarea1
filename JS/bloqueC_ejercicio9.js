// Entrada: edad (se lee) = 0, resultado (se callcula) = "", clasificacion (se calcula)= "", i(se calcula)= 0
// Precos:
// Leer edad
//    para (let c = 0; c < edades.length; c++)
//      Leer edad = edades [i]
//       Si (edad >= 1 y edad <= 3)
//        resultado = "Infante"
//         Sino si (edad >= 4 y edad <= 13)
//             resultado = "Niño"
//             Sino si (edad >= 14 y edad <= 17)
//                 resultado = "Adolescente"
//                 Sino si (edad >= 18 y edad <= 35)
//                      resultado = "Joven"
//                     Sino si (edad >= 26 y edad <= 64)
//                         resultado = "Adulto"
//                         Sino
//                             resultado = "Adulto mayor"
//                     Finsi 
//                 Finsi 
//             Finsi 
//         Finsi 
//     Finsi 
//   finpara
// Salida:
// `Edad: ` edad
// `Clasificación: ` resultado


function clasificacionEdad() {
    let resultadosDiv = document.getElementById('resultados'); // Obtener el div donde se mostrarán los resultados
    resultadosDiv.innerHTML = ''; // Limpiar resultados anteriores

    let numEdades = parseInt(prompt("¿Cuántas edades quieres ingresar?")); // Preguntar cuántas edades se van a ingresar

    if (isNaN(numEdades) || numEdades <= 0) { // Validar que sea un número positivo
        alert("Número de edades inválido"); // Mostrar alerta si no es válido
        return; // Salir de la función
    }

    for (let i = 0; i < numEdades; i++) { // Bucle para cada edad
        let edad = parseInt(prompt(`Ingrese la edad ${i + 1}:`)); // Pedir al usuario la edad actual
        let categoria; // Variable para guardar la categoría

        if (isNaN(edad) || edad < 0) { // Validar que la edad sea un número no negativo
            resultadosDiv.innerHTML += `<p>Edad ${i + 1}: Edad no válida</p>`; // Mostrar mensaje de error
            continue; // Pasar a la siguiente edad
        }

        // Clasificación según rangos de edad
        if (edad >= 0 && edad <= 2) {
            categoria = "Infante";
        } else if (edad >= 3 && edad <= 12) {
            categoria = "Niño";
        } else if (edad >= 13 && edad <= 17) {
            categoria = "Adolescente";
        } else if (edad >= 18 && edad <= 30) {
            categoria = "Joven";
        } else if (edad >= 31 && edad <= 59) {
            categoria = "Adulto";
        } else if (edad >= 60) {
            categoria = "Adulto mayor";
        }

        console.log(`La edad ${edad} es de la categoría: ${categoria}`); // Mostrar resultado en consola
        resultadosDiv.innerHTML += `<p>La edad ${edad} es de la categoría: ${categoria}</p>`; // Mostrar resultado en la página
    }
}

// Asociar la función al botón para que se ejecute al hacer clic
document.getElementById('clasificarBtn').addEventListener('click', clasificacionEdad);
