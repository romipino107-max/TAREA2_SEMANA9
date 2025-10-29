//PROMEDIO DE NÚMERO PARES E IMPARES
//INGRESAR n NÚMEROS Y CALCULAR EL PROMEDIO DE LOS PARES Y DE LOS IMPARES POR SEPARADO
//Ingresar n.
//Leer cada número dentro de un ciclo for.
//Acumular por separado los pares (n % 2 == 0) y los impares (n % 2 != 0).
//Calcular los promedios respectivos.

//Entrada : Definir n como entero
    //Definir numero como entero
    //Definir sumaPares como entero   
    //Definir sumaImpares como entero   
    //Definir contadorPares como entero
    //Definir contadorImpares como entero   
    //Definir promedioPares como real   
    //Definir promedioImpares como real
//Proceso : Mostrar "Ingrese la cantidad de números a evaluar: "     
    //Leer n    
    //sumaPares = 0
    //sumaImpares = 0   
    //contadorPares = 0 
    //contadorImpares = 0
    //Para i = 1 Hasta n Hacer        
        //Mostrar "Ingrese el número ", i, ": "
        //Leer numero
        //Si numero % 2 == 0 Entonces   
            //sumaPares = sumaPares + numero
            //contadorPares = contadorPares + 1
        //Sino
            //sumaImpares = sumaImpares + numero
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
    let n = parseInt(prompt("Ingrese la cantidad de números a evaluar:"));  
    let numero = 0;
    let sumaPares = 0;   
    let sumaImpares = 0;   
    let contadorPares = 0; 
    let contadorImpares = 0;   
    let promedioPares = 0;   
    let promedioImpares = 0;
    for(let i=1; i<=n; i++){        
        numero = parseInt(prompt("Ingrese el número " + i + ":"));  
        if(numero % 2 == 0){   
            sumaPares= sumaPares + numero;
            contadorPares++;
        } else {
            sumaImpares= sumaImpares + numero;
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
