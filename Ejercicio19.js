//MOSTRAR TABLAS DE MULTIPLICAR DE VARIOS NÚMEROS
//Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno.
//Ciclo externo: recorrer cada número.
//Ciclo interno: multiplicar del 1 al 10.

//Entrada : Definir numeros como arreglo de enteros
    //Definir numero como entero
    //Definir producto como entero
    //Definir i como entero
//Proceso : numeros = [3, 5]
    //Para j = 0 Hasta Longitud(numeros)-1 Hacer  
        //numero = numeros[j]    
        //Escribir "Tabla de multiplicar del número: ", numero  
        //Para i = 1 Hasta 10 Hacer
            //producto = numero * i
            //Escribir numero, " x ", i, " = ", producto             
        //FinPara
    //FinPara
//Salida : La tabla de multiplicar del número ingresado
//Fin   

//CÓDIGO JAVASCRIPT
function MostrarTablasMultiplicar(){
    let numeros = [3, 5];   
    let numero = 0;
    let producto = 0;
    for(let j=0; j<numeros.length; j++){
        numero = numeros[j];    
        console.log("Tabla de multiplicar del número: " + numero);      
        for(let i=1; i<=10; i++){
            producto = numero * i;
            console.log(numero + " x " + i + " = " + producto);             
        }   
    }
}
MostrarTablasMultiplicar()
