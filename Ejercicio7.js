//CONTAR APARCIONES DE UNA VOCAL EN CADA TÍTULO
//DADO UN ARREGLO DE TÍTULOS Y UNA VOCAL ESPECÍFICA, CONTAR CUÁNTAS VECES APARECE ESA VOCAL EN CADA TÍTULO.
//Entrada : Definir títulos como arreglo de cadenas
    //Definir vocal como carácter
    //Definir contador como entero
    //Definir i como entero 
    //Definir j como entero     
    //Proceso : títulos =["Programación avanzada", "Desarrollo web", "Análisis de datos"]
    //vocal = "a"
    //Para j = 0 Hasta Longitud(títulos)-1 Hacer 
        //contador = 0
        //Para i = 0 Hasta Longitud(títulos[j])-1 Hacer 
            //Si títulos[j][i] = vocal Entonces
                //contador = contador + 1   
            //FinSi          
        //FinPara
        //Escribir "La vocal ", vocal, " aparece ", contador, " veces en el título: '", títulos[j], "'." 
    //FinPara
    //Salida : La vocal [vocal] aparece [número de apariciones] veces en el título: '[título]'.
//Fin   

//CÓDIGO JAVASCRIPT
function ContarVocalEnTitulos(){
    let titulos = ["Programación avanzada", "Desarrollo web", "Análisis de datos"]; 
    let vocal = "a";
    let contador=0;
    for(let j=0; j<titulos.length; j++){
        contador=0; 
        for(let i=0; i<titulos[j].length; i++){
            if(titulos[j][i] === vocal){
                contador++;
            }   
        }
        console.log("La vocal " + vocal + " aparece " + contador + " veces en el título: '" + titulos[j] + "'.");
    }
}
ContarVocalEnTitulos()