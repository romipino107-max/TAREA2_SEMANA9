//COMPARAR NOMBRES DE CIUDADES POR LONGITUD
//Entrada : Definir ciudad1 como cadena 
    //Definir ciudad2 como cadena   
    //Definir longitud1 como entero
    //Definir longitud2 como entero
    //Proceso : Mostrar "Ingrese el nombre de la primera ciudad: "  
    //Leer ciudad1
    //Mostrar "Ingrese el nombre de la segunda ciudad: "  
    //Leer ciudad2
    //longitud1 = Longitud(ciudad1)
    //longitud2 = Longitud(ciudad2) 
    //Si longitud1 > longitud2 Entonces
        //Escribir "La ciudad ", ciudad1, " tiene un nombre más largo que ", ciudad2
    //Sino Si longitud2 > longitud1 Entonces
        //Escribir "La ciudad ", ciudad2, " tiene un nombre más largo que ", ciudad1
    //Sino      
        //Escribir "Ambas ciudades tienen nombres de igual longitud."
    //FinSi
    //Salida : [Mensaje indicando cuál ciudad tiene el nombre más largo o si son iguales]
//Fin   

//CÓDIGO JAVASCRIPT
function CompararNombresCiudades(){
    let ciudad1=prompt("Ingrese el nombre de la primera ciudad:");
    let ciudad2=prompt("Ingrese el nombre de la segunda ciudad:");
    let longitud1=ciudad1.length;
    let longitud2=ciudad2.length;   
    if(longitud1 > longitud2){
        console.log("La ciudad " + ciudad1 + " tiene un nombre más largo que " + ciudad2);
    }
    else if(longitud2 > longitud1){
        console.log("La ciudad " + ciudad2 + " tiene un nombre más largo que " + ciudad1);
    }
    else{
        console.log("Ambas ciudades tienen nombres de igual longitud.");
    }
}
CompararNombresCiudades()