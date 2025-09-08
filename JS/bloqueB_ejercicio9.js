// Entrada: edad (se lee) = 0, resultado (se callcula) = "", clasificacion (se calcula)= "", i(se calcula)= 0
// Precos:
// Leer edad
//    Mientras (i < edades)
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
//   Finmientras
// Salida:
// `Edad: ` edad
// `Clasificación: ` resultado


function clasificaredades() {
    let edades = prompt("Ingrese rango de edades").split(",").map(t => parseInt(t.trim()));

    let resultado = '';
    let i = 0;

    while (i < edades.length){
        let edad = edades [i]
        let clasificacion;

        if (edad >= 1 && edad <= 3) {
            clasificacion = "Infante";
        } else if (edad >= 4 && edad <= 13) {
            clasificacion = "Niño";
        }   else if (edad >= 14 && edad <= 17) {
            clasificacion = "Adolescente";
        } else if (edad >= 18 && edad <= 35) {
            clasificacion = "Joven";
        } else if (edad >= 36 && edad <= 64) {
            clasificacion = "Adulto";
        } else {
            clasificacion = "Adulto mayor";
        }   

        resultado += `Clasificación ${i + 1} <br>` +
                    `Edad: ${edad} <br>` +
                    `Categoría: ${clasificacion} <br><br><br>`
        i++;

    }

    document.getElementById("resultado").innerHTML = resultado;
}