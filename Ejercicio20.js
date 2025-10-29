//PROMEDIO DE NÚMEROS PARES E IMPARES
//Dada una lista de números, calcular el promedio de los pares y de los impares.
//Recorrer el arreglo con un ciclo for.
//Sumar y contar pares e impares por separado.
//Calcular los promedios respectivos.

//Entrada : Definir numeros como arreglo de enteros
    //Definir sumaPares como entero   
    //Definir sumaImpares como entero
    //Definir contadorPares como entero
    //Definir contadorImpares como entero   
    //Definir promedioPares como real   
    //Definir promedioImpares como real
//Proceso : numeros =  [2, 5, 8, 9, 4, 7]      
    //sumaPares = 0
    //sumaImpares = 0   
    //contadorPares = 0 
    //contadorImpares = 0       
    //Para i = 0 Hasta Longitud(numeros)-1 Hacer          
        //Si numeros[i] % 2 == 0 Entonces   
            //sumaPares = sumaPares + numeros[i]    
            //contadorPares = contadorPares + 1
        //Sino
            //sumaImpares = sumaImpares + numeros[i]    
            //contadorImpares = contadorImpares + 1
        //FinSi
    //FinPara   
    //Si contadorPares > 0 Entonces
        //promedioPares = sumaPares / contadorPares
        //Escribir "El promedio de los números pares es: ", promedioPares   
    //Sino
        //Escribir "No hay números pares."
    //FinSi
    //Si contadorImpares > 0 Entonces
        //promedioImpares = sumaImpares / contadorImpares       
        //Escribir "El promedio de los números impares es: ", promedioImpares       
    //Sino
        //Escribir "No hay números impares."
    //FinSi
//Salida : El promedio de los números pares es: [promedioPares] o No hay números pares.
//         El promedio de los números impares es: [promedioImpares] o No hay números impares.
//Fin

//CÓDIGO JAVASCRIPT
function PromedioParesImpares(){
    let numeros = [2, 5, 8, 9, 4, 7];
    let sumaPares = 0;   
    let sumaImpares = 0;   
    let contadorPares = 0; 
    let contadorImpares = 0;   
    let promedioPares = 0;   
    let promedioImpares = 0;    
    for(let i=0; i<numeros.length; i++){          
        if(numeros[i] % 2 == 0){   
            sumaPares = sumaPares + numeros[i];    
            contadorPares++;
        } else {
            sumaImpares = sumaImpares + numeros[i];    
            contadorImpares++;
        }
    }   
    if(contadorPares > 0){
        promedioPares = sumaPares / contadorPares;
        console.log("El promedio de los números pares es: " + promedioPares);   
    } else {
        console.log("No hay números pares.");
    }
    if(contadorImpares > 0){
        promedioImpares = sumaImpares / contadorImpares;       
        console.log("El promedio de los números impares es: " + promedioImpares);       
    } else {
        console.log("No hay números impares.");
    }   
}
PromedioParesImpares()
