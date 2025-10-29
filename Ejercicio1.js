//BLOQUE 1: EJERCICIO CON CADENAS
//CONTAR CARÁCTERES DE UNA FRASE PUBLICITARIA
//Entrada : Definir frase como cadena 
    //Definir longitud como entero
    //Proceso : Mostrar "Ingrese una Frase: "
    //Leer frase
    //longitud = Longitud(frase)
    //Escribir "La longitud de la frase es: ", longitud 
    //Salida : La longitud de la frase es: [número de caracteres]
//Fin

//CÓDIGO JAVASCRIPT
function ContarCaracteres(){
    let frase=prompt("Ingrese la frase:");
    let longitud=frase.length
    console.log("La frase tiene " + longitud + " carácteres.");
}
ContarCaracteres()