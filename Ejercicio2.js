//CONTAR APARCIONES DE UNA VOCAL EN UN TÍTULO 
//Entrada : Definir título como cadena 
    //Definir vocal como carácter
    //Definir contador como entero
    //Proceso : Mostrar "Ingrese un Título: "
    //Leer título
    //Mostrar "Ingrese una Vocal a buscar: "            
    //Leer vocal
    //contador = 0
    //Para i = 0 Hasta Longitud(título)-1 Hacer 
        //Si título[i] = vocal Entonces
            //contador = contador + 1
        //FinSi             
    //FinPara
    //Escribir "La vocal ", vocal, " aparece ", contador, " veces en el título." 
    //Salida : La vocal [vocal] aparece [número de apariciones] veces en el título.
//Fin   

//CÓDIGO JAVASCRIPT
function ContarVocal(){
    let titulo=prompt("Ingrese un título:");
    let vocal=prompt("Ingrese una vocal a buscar:");
    let contador=0; 
    for(let i=0; i<titulo.length; i++){
        if(titulo[i] === vocal){
            contador++;
        }   
    }
    console.log("La vocal " + vocal + " aparece " + contador + " veces en el título.");
}
ContarVocal()