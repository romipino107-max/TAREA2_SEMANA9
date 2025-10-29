//BLOQUE 4: VERSIÓN CON ARREGLOS(VERSIÓN CON ARREGLOS DEL BLOQUE 3)
//PROMEDIO DE CALIFICACIONES MAYORES A 70
//DADA UNA LISTA DE CALIFICACIONES, CALCULAR EL PROMEDIO SOLO DE AQUELLAS QUE SEAN MAYORES O IGUALES A 70.
//Recorrer la lista con un ciclo for.
//Sumar y contar solo las calificaciones ≥ 70.
//Calcular el promedio correspondiente.

//Entrada : Definir calificaciones como arreglo de enteros
    //Definir suma como entero
    //Definir contador como entero  
    //Definir promedio como real
//Proceso : calificaciones = [65, 80, 90, 50, 75]       
    //suma = 0
    //contador = 0
    //Para i = 0 Hasta Longitud(calificaciones)-1 Hacer  
        //Si calificaciones[i] >= 70 Entonces       
            //suma = suma + calificaciones[i]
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
    let calificaciones = [65, 80, 90, 50, 75];
    let suma = 0;
    let contador = 0;
    let promedio = 0;   
    for(let i=0; i<calificaciones.length; i++){  
        if(calificaciones[i] >= 70){       
            suma = suma + calificaciones[i];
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
