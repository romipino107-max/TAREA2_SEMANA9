//OBTENER INICIALES DE VARIOS CARGOS PROFESIONALES
//DADO UN ARREGLO CON NOMBRES DE CARGOS PROFESIONALES, OBTENER LAS INICIALES DE CADA UNO.
//Entrada : Definir cargos como arreglo de cadenas
    //Definir iniciales como cadena
    //Definir i como entero
    //Definir j como entero
    //Proceso : cargos =["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
    //Para j = 0 Hasta Longitud(cargos)-1 Hacer 
        //iniciales = ""    
        //Para i = 0 Hasta Longitud(cargos[j])-1 Hacer
            //Si i = 0 Entonces
                //iniciales = iniciales + cargos[j][i]
            //Sino Si cargos[j][i-1] = " " Entonces 
                //iniciales = iniciales + cargos[j][i]
            //FinSi             
        //FinPara   
        //Escribir "Las iniciales del cargo '", cargos[j], "' son: ", iniciales 
    //FinPara
    //Salida : Las iniciales del cargo '[cargo]' son: [iniciales del cargo]
//Fin

//CÓDIGO JAVASCRIPT
function ObtenerInicialesVariosCargos(){
    let cargos = ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"];
    let iniciales="";   
    for(let j=0; j<cargos.length; j++){
        iniciales="";
        for(let i=0; i<cargos[j].length; i++){
            if(i === 0){
                iniciales=  iniciales + cargos[j][i];
            }
            else if(cargos[j][i-1] === " "){
                iniciales=  iniciales + cargos[j][i];
            }   
        }
        console.log("Las iniciales del cargo '" + cargos[j] + "' son: " + iniciales);
    }   
}
ObtenerInicialesVariosCargos()
