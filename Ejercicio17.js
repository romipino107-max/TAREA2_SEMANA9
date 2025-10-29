//CONTAR NUMEROS NEGATIVOS EN UNA LISTA
//DADA UNA LISTA DE NÚMEROS, CONTAR CUÁNTOS SON NEGATIVOS.
//Usar un ciclo for para recorrer la lista.
//Contar los valores menores a 0.

//Entrada : Definir numeros como arreglo de enteros
    //Definir contadorNegativos como entero  
    //Definir i como entero
//Proceso : numeros =  [3, -5, 0, 7, -1, -8]
    //contadorNegativos = 0  
    //Para i = 0 Hasta Longitud(numeros)-1 Hacer  
        //Si numeros[i] < 0 Entonces    
            //contadorNegativos = contadorNegativos + 1
        //FinSi 
    //FinPara
    //Escribir "La cantidad de números negativos en la lista es: ", contadorNegativos 
//Salida : La cantidad de números negativos en la lista es: [contadorNegativos]
//Fin   

//CÓDIGO JAVASCRIPT
function ContarNegativosEnLista(){
    let numeros = [3, -5, 0, 7, -1, -8];
    let contadorNegativos = 0;  
    for(let i=0; i<numeros.length; i++){  
        if(numeros[i] < 0){    
            contadorNegativos++;
        }   
    }
    console.log("La cantidad de números negativos en la lista es: " + contadorNegativos);
}
ContarNegativosEnLista()