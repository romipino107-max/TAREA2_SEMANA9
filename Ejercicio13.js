//PROMEDIO DE EDADES: MAYORES VS MENORES DE EDAD
//DADAS LAS EDADES DE UN GRUPO DE PERSONAS, OBTENER EL PROMEDIO DE LOS MAYORES DE EDAD(>=18) Y EL PROMEDIO DE LOS MENORES DE EDAD(<18).
//Ingresar el número de personas n.
//Leer las edades una por una con un ciclo.
//Mantener contadores y acumuladores separados para mayores y menores.
//Calcular los promedios respectivos.
//Entrada : Definir n como entero
    //Definir edad como entero
    //Definir sumaMayores como entero   
    //Definir sumaMenores como entero
    //Definir contadorMayores como entero
    //Definir contadorMenores como entero   
    //Definir promedioMayores como real
    //Definir promedioMenores como real
//Proceso : Mostrar "Ingrese la cantidad de personas: "     
    //Leer n    
    //sumaMayores = 0
    //sumaMenores = 0   
    //contadorMayores = 0
    //contadorMenores = 0   
    //Para i = 1 Hasta n Hacer          
        //Mostrar "Ingrese la edad de la persona ", i, ": "
        //Leer edad
        //Si edad >= 18 Entonces    
            //sumaMayores = sumaMayores + edad
            //contadorMayores = contadorMayores + 1
        //Sino  
            //sumaMenores = sumaMenores + edad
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
    let n = parseInt(prompt("Ingrese la cantidad de personas:")); 
    let edad = 0;                                                                                                               
    let sumaMayores = 0;   
    let sumaMenores = 0;
    let contadorMayores = 0;
    let contadorMenores = 0;   
    let promedioMayores = 0;
    let promedioMenores = 0;
    for(let i=1; i<=n; i++){          
        edad = parseInt(prompt("Ingrese la edad de la persona " + i + ":"));    
        if(edad >= 18){    
            sumaMayores = sumaMayores + edad;
            contadorMayores++;
        } else {  
            sumaMenores= sumaMenores + edad;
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
