//BLOQUEO 3: EJERCICIOS INDIVIDUALES CON CICLOS
//PROMEDIO DE CALIFICACIONES MAYORES A 70
//DADAS n CALIFIACIONES DE ESTUDIANTES, CALCULAR EL PROMEDIO SOLO DE AQUELLAS QUE SEAN MAYORES O IGUALES A 70.
//Ingresar la cantidad de calificaciones n.
//Leer n notas dentro de un ciclo for.
//Acumular y contar solo las notas ≥ 70.
//Calcular el promedio correspondiente.
//Entrada : Definir n como entero
    //Definir calificacion como entero
    //Definir suma como entero
    //Definir contador como entero
    //Definir promedio como real
    //Proceso : Mostrar "Ingrese la cantidad de calificaciones: "
    //Leer n    
    //suma = 0
    //contador = 0
    //Para i = 1 Hasta n Hacer  
        //Mostrar "Ingrese la calificación ", i, ": "
        //Leer calificacion
        //Si calificacion >= 70 Entonces    
            //suma = suma + calificacion
            //contador = contador + 1
        //FinSi 
    //FinPara
    //Si contador > 0 Entonces
        //promedio = suma / contador
        //Escribir "El promedio de las calificaciones mayores o iguales a 70 es: ", promedio        
    //Sino
        //Escribir "No hay calificaciones mayores o iguales a 70."
    //FinSi
//Salida : El promedio de las calificaciones mayores o iguales a 70 es: [promedio] o No hay calificaciones mayores o iguales a 70.
//Fin       

//CÓDIGO JAVASCRIPT
function PromedioCalificaciones(){
    let n = parseInt(prompt("Ingrese la cantidad de calificaciones:")); 
    let calificacion = 0;
    let suma = 0;
    let contador = 0;
    let promedio = 0;       
    for(let i=1; i<=n; i++){  
        calificacion = parseInt(prompt("Ingrese la calificación " + i + ":"));  
        if(calificacion >= 70){    
            suma += calificacion;
            contador++;
        }
    }
    if(contador > 0){
        promedio = suma / contador;
        console.log("El promedio de las calificaciones mayores o iguales a 70 es: " + promedio);        
    } else {
        console.log("No hay calificaciones mayores o iguales a 70.");
    }
}
PromedioCalificaciones()
