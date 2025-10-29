//PROMEDIO DE EDADES DE MAYORES Y MENORES DE EDAD
//Dada una lista con edades de personas, obtener el promedio de los mayores de edad (≥ 18) y de los menores de edad (< 18).
//Recorrer la lista con un ciclo for.
//Mantener contadores y acumuladores separados para mayores y menores.
//Calcular los promedios respectivos.

//Entrada : Definir edades como arreglo de enteros
    //Definir sumaMayores como entero   
    //Definir sumaMenores como entero   
    //Definir contadorMayores como entero
    //Definir contadorMenores como entero   
    //Definir promedioMayores como real 
    //Definir promedioMenores como real
//Proceso : edades =  [17, 20, 35, 15, 18]
    //sumaMayores = 0
    //sumaMenores = 0
    //contadorMayores = 0
    //contadorMenores = 0
    //Para i = 0 Hasta Longitud(edades)-1 Hacer          
        //Si edades[i] >= 18 Entonces    
            //sumaMayores = sumaMayores + edades[i] 
            //contadorMayores = contadorMayores + 1
        //Sino  
            //sumaMenores = sumaMenores + edades[i]
            //contadorMenores = contadorMenores + 1 
        //FinSi
    //FinPara
    //Si contadorMayores > 0 Entonces
        //promedioMayores = sumaMayores / contadorMayores   
        //Escribir "El promedio de edades de los mayores de edad es: ", promedioMayores        
    //Sino  
        //Escribir "No hay mayores de edad."
    //FinSi
    //Si contadorMenores > 0 Entonces
        //promedioMenores = sumaMenores / contadorMenores   
        //Escribir "El promedio de edades de los menores de edad es: ", promedioMenores        
    //Sino  
        //Escribir "No hay menores de edad."    
    //FinSi
//Salida : El promedio de edades de los mayores de edad es: [promedioMayores] o No hay mayores de edad.
//         El promedio de edades de los menores de edad es: [promedioMenores] o No hay menores de edad.
//Fin

//CÓDIGO JAVASCRIPT
function PromedioEdades(){
    let edades = [17, 20, 35, 15, 18];
    let sumaMayores = 0;
    let sumaMenores = 0;
    let contadorMayores = 0;
    let contadorMenores = 0;   
    let promedioMayores = 0;
    let promedioMenores = 0;    
    for(let i=0; i<edades.length; i++){          
        if(edades[i] >= 18){    
            sumaMayores = sumaMayores + edades[i];
            contadorMayores++;
        } else {  
            sumaMenores = sumaMenores + edades[i];
            contadorMenores++;
        }   
    }
    if(contadorMayores > 0){
        promedioMayores = sumaMayores / contadorMayores;   
        console.log("El promedio de edades de los mayores de edad es: " + promedioMayores);        
    } else {  
        console.log("No hay mayores de edad.");
    }
    if(contadorMenores > 0){
        promedioMenores = sumaMenores / contadorMenores;   
        console.log("El promedio de edades de los menores de edad es: " + promedioMenores);        
    } else {  
        console.log("No hay menores de edad.");    
    }
}
PromedioEdades()