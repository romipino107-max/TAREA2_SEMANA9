//BLOQUE 2 (VERSIÓN CON ARREGLOS DEL BLOQUE 1)
//CONTAR CARÁCTERES DE VARIAS FRASES PUBLICITARIAS
//DADO UN ARREGLO CON FRASES PUBLICITARIAS, CONTAR CUÁNTOS CARÁCTERES TIENE CADA UNA.
//Entrada : Definir frases como arreglo de cadenas
    //Definir longitud como entero
    //Definir i como entero 
    //Proceso : frases =["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
    //Para i = 0 Hasta Longitud(frases)-1 Hacer 
        //longitud = Longitud(frases[i])    
        //Escribir "La frase: '", frases[i], "' tiene ", longitud, " carácteres." 
    //FinPara
    //Salida : La frase: '[frase]' tiene [número de caracteres] carácteres.
//Fin   

//CÓDIGO JAVASCRIPT
function ContarCaracteresVariasFrases(){
    let frases = ["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"];
    let cadena= "", cc=1;
    for(let j=0; j<frases.length; j++){
        cadena = frases[j];
        cc=1;
        for(let i=0; i<cadena.length; i++){
            cc++;
        }   
        console.log("La frase: '" + frases[j] + "' tiene " + cc + " carácteres.");
    }   
}
ContarCaracteresVariasFrases()

        