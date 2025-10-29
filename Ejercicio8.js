//INVERTIR NOMBRES DE VARIOS PRODUCTOS
//DADO UN ARREGLO CON NOMBRES DE PRODUCTOS, MOSTRAR CADA UNO INVERTIDO.
//Entrada : Definir productos como arreglo de cadenas
    //Definir productoInvertido como cadena
    //Definir i como entero     
    //Definir j como entero
    //Proceso : productos =["Laptop", "Celular", "Tablet"]
    //Para j = 0 Hasta Longitud(productos)-1 Hacer 
        //productoInvertido = ""                            
        //Para i = Longitud(productos[j])-1 Hasta 0 Paso -1 Hacer   
            //productoInvertido = productoInvertido + productos[j][i]          
        //FinPara
        //Escribir "El nombre del producto invertido es: ", productoInvertido 
    //FinPara
    //Salida : El nombre del producto invertido es: [nombre invertido].
//Fin   

//CÓDIGO JAVASCRIPT
function InvertirNombresProductos(){
    let productos = ["Laptop", "Celular", "Tablet"];
    let productoInvertido="";   
    for(let j=0; j<productos.length; j++){
        productoInvertido="";
        for(let i=productos[j].length-1; i>=0; i--){
            productoInvertido= productoInvertido+productos[j][i];
        }   
        console.log("El nombre del producto invertido es: " + productoInvertido);
    }   
}
InvertirNombresProductos()
