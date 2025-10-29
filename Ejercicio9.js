//COMPARAR LONGITUDES DE NOMBRES DE CIUDADES
//DADO UN ARREGLO CON NOMBRES DE CIUDADES, IDENTIFICAR CUAL TIENE MÁS LETRAS
//Entrada : Definir ciudades como arreglo de cadenas
    //Definir longitudMayor como entero
    //Definir ciudadMayor como cadena
    //Definir longitudActual como entero
    //Definir i como entero
    //longitudMayor = 0
//Proceso : ciudades =["Milagro", "Guayaquil", "Quito", "Cuenca"]
    //Para i = 0 Hasta Longitud(ciudades)-1 Hacer
        //longitudActual = Longitud(ciudades[i])
        //Si longitudActual > longitudMayor Entonces
            //longitudMayor = longitudActual    
            //ciudadMayor = ciudades[i]
        //FinSi
    //FinPara
    //Escribir "La ciudad con más letras es: ", ciudadMayor, " con ", longitudMayor, " letras."
//Salida : La ciudad con más letras es: [nombre de la ciudad] con [número de letras] letras.
//Fin

//CÓDIGO JAVASCRIPT
function CiudadConMasLetras(){
    let ciudades = ["Milagro", "Guayaquil", "Quito", "Cuenca"];
    let longitudMayor = 0;
    let ciudadMayor = "";
    let longitudActual = 0;
    for(let i=0; i<ciudades.length; i++){
        longitudActual = ciudades[i].length;
        if(longitudActual > longitudMayor){
            longitudMayor = longitudActual;
            ciudadMayor = ciudades[i];
        }
    }
    console.log("La ciudad con más letras es: " + ciudadMayor + " con " + longitudMayor + " letras.");
}
CiudadConMasLetras()