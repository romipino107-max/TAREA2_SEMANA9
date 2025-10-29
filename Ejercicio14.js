//MOSTRAR LA TABLA DE MULTIPLICAR DE UN NÚMERO INGRESADO POR EL USUARIO
//DADO UN SOLO NÚMERO, MOSTRAR SU TABLA DE MULTIPLICAR DEL 1 AL 10
//Ingresar el número.
//Usar un ciclo for desde 1 hasta 10.
//Mostrar el producto en cada iteración.

//Entrada : Definir numero como entero
    //Definir producto como entero
    //Definir i como entero 
//Proceso : Mostrar "Ingrese un número para mostrar su tabla de multiplicar: "
    //Leer numero    
    //Para i = 1 Hasta 10 Hacer 
        //producto = numero * i
        //Escribir numero, " x ", i, " = ", producto             
    //FinPara
//Salida : La tabla de multiplicar del número ingresado
//Fin   

//CÓDIGO JAVASCRIPT
function MostrarTablaMultiplicar(){
    let numero = parseInt(prompt("Ingrese un número para mostrar su tabla de multiplicar:"));   
    let producto = 0;  
    for(let i=1; i<=10; i++){
        producto = numero * i;
        console.log(numero + " x " + i + " = " + producto);             
    }
}
MostrarTablaMultiplicar()
