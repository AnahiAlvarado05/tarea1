// Entrada: numero (se lee)= 0, dia (se calcula)= "", resultado (se calcula)= ""
// Proceso: 
// Leer numero
//   para (let c = 0; c < numeros.length; c++)
//    Leer numero = numeros [i]
//      Si (numero = 1)
//        dia = "Lunes"
//        Sino si (numero = 2)
//            dia = "Martes"
//            Sino si (numero = 3)
//                dia = "Miercoles"
//                Sino si (numero = 4)
//                     dia = "Jueves"
//                     Sino si (numero = 5)
//                          dia = "Viernes"
//                         Sino si (numero = 6)
//                               dia = "Sábado"
//                               Sino si (numero = 7)
//                                    dia = _"Domingo"
//                                    Sino 
//                                       dia = "Número inválido"
//                             Finsi 
//                         Finsi 
//                     Finsi 
//                 Finsi 
//             Finsi 
//         Finsi 
//     Finsi 
//  Finpara
// Salida
// `Número: ` numero 
// `Día de la semana: ` dia


function diaSemana9() {  
    let dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"]; // Arreglo con los nombres de los días
    let resultadosDiv = document.getElementById('resultados'); // Seleccionamos el div donde mostraremos los resultados
    resultadosDiv.innerHTML = ''; // Limpiamos resultados anteriores

    let numDias = parseInt(prompt("¿Cuántos números de días quieres ingresar?")); // Pedimos cuántos números de días ingresará el usuario

    if (isNaN(numDias) || numDias <= 0) { // Validamos que sea un número positivo
        alert("Número inválido"); // Si no es válido, mostramos alerta
        return; // Salimos de la función
    }

    for (let i = 0; i < numDias; i++) { // Bucle para cada número ingresado
        let num = parseInt(prompt(`Ingrese el número del día ${i + 1} (1-7):`)); // Pedimos al usuario el número del día

        if (isNaN(num) || num < 1 || num > 7) { // Validamos que el número esté entre 1 y 7
            resultadosDiv.innerHTML += `<p>Día ${i + 1}: Número inválido</p>`; // Mostramos mensaje de error
            continue; // Pasamos al siguiente número
        }

        // Mostramos el número y su día correspondiente
        resultadosDiv.innerHTML += `<p>${num} → ${dias[num - 1]}</p>`; // Restamos 1 porque los índices empiezan en 0
    }
}

// Asociamos la función al botón para que se ejecute al hacer clic
document.getElementById('mostrarBtn').addEventListener('click', diaSemana9);
