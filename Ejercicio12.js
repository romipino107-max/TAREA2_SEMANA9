//CONTAR CUÁNTOS NÚMEROS NEGATIVOS SE INGRESAN
//INGRESAR n NÚMEROS Y CONTAR CUÁNTOS SON NEGATIVOS
//Leer n.
//Usar un ciclo for o while para pedir los números.
//Contar los valores menores a 0.

//Entrada : Definir n como entero
    //Definir numero como entero
    //Definir contadorNegativos como entero
    //Definir i como entero
    //Proceso : Mostrar "Ingrese la cantidad de números a evaluar: "
    //Leer n    
    //contadorNegativos = 0
    //Para i = 1 Hasta n Hacer  
        //Mostrar "Ingrese el número ", i, ": "
        //Leer numero
        //Si numero < 0 Entonces    
            //contadorNegativos = contadorNegativos + 1
        //FinSi 
    //FinPara
    //Escribir "La cantidad de números negativos ingresados es: ", contadorNegativos 
//Salida : La cantidad de números negativos ingresados es: [contadorNegativos]
//Fin

//CÓDIGO JAVASCRIPT
function ContarNumerosNegativos(){
    let n = parseInt(prompt("Ingrese la cantidad de números a evaluar:"));  
    let numero = 0;
    let contadorNegativos = 0;  
    for(let i=1; i<=n; i++){  
        numero = parseInt(prompt("Ingrese el número " + i + ":"));  
        if(numero < 0){    
            contadorNegativos++;
        }   
    }
    console.log("La cantidad de números negativos ingresados es: " + contadorNegativos);
}       
ContarNumerosNegativos()
