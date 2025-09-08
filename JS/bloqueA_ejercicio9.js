// Entrada: edad (se lee) = 0, resultado (se callcula) = ""
// Precos:
// Leer edad
//     Si (edad >= 1 y edad <= 3)
//        resultado = "Infante"
//        Sino si (edad >= 4 y edad <= 13)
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
// Salida:
// `Edad: ` edad
// `Clasificación: ` resultado

function clasificaredad(edad) {
    edad = parseInt(prompt("Ingrese la edad a clasificar"));
    let resultado = '';

    if (edad >= 1 && edad <= 3) {
        resultado = "Infante";
    } else if (edad >= 4 && edad <= 13) {
        resultado = "Niño";
    }   else if (edad >= 14 && edad <= 17) {
        resultado = "Adolescente";
    } else if (edad >= 18 && edad <= 35) {
        resultado = "Joven";
    } else if (edad >= 36 && edad <= 64) {
        resultado = "Adulto";
    } else {
        resultado = "Adulto mayor";
    }   

    document.getElementById("resultado").innerHTML = `Edad: ${edad} <br>`+
                                                    `Clasificación: ${resultado}`
}