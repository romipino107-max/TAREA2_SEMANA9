//OBTENER INICIALES DE UN CARGO PROFESIONAL
//Entrada : Definir cargo como cadena 
    //Definir iniciales como cadena     
    //Definir i como entero
    //Proceso : Mostrar "Ingrese un Cargo Profesional: "
    //Leer cargo
    //iniciales = ""    
    //Para i = 0 Hasta Longitud(cargo)-1 Hacer 
        //Si i = 0 Entonces
            //iniciales = iniciales + cargo[i]
        //Sino Si cargo[i-1] = " " Entonces
            //iniciales = iniciales + cargo[i]
        //FinSi             
    //FinPara
    //Escribir "Las iniciales del cargo son: ", iniciales 
    //Salida : Las iniciales del cargo son: [iniciales del cargo]
//Fin

//CÓDIGO JAVASCRIPT
function ObtenerInicialesCargo(){
    let cargo=prompt("Ingrese un cargo profesional:");  
    let iniciales="";
    for(let i=0; i<cargo.length; i++){
        if(i === 0){
            iniciales=  iniciales + cargo[i];
        }
        else if(cargo[i-1] === " "){
            iniciales=  iniciales + cargo[i];
        }
    }
    console.log("Las iniciales del cargo son: " + iniciales);
}
ObtenerInicialesCargo()