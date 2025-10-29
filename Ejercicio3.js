//INVERTIR UN NOMBRE DE PRODUCTO
//Entrada : Definir producto como cadena 
    //Definir productoInvertido como cadena
    //Definir i como entero
    //Proceso : Mostrar "Ingrese un Nombre de Producto: "
    //Leer producto
    //productoInvertido = ""                            
    //Para i = Longitud(producto)-1 Hasta 0 Paso -1 Hacer
        //productoInvertido = productoInvertido + producto[i]             
    //FinPara
    //Escribir "El nombre del producto invertido es: ", productoInvertido 
    //Salida : El nombre del producto invertido es: [nombre invertido]
//Fin

//CÓDIGO JAVASCRIPT
function InvertirNombreProducto(){
    let producto=prompt("Ingrese un nombre de producto:");
    let productoInvertido="";   
    for(let i=producto.length-1; i>=0; i--){
        productoInvertido += producto[i];
    }
    console.log("El nombre del producto invertido es: " + productoInvertido);
}
InvertirNombreProducto()
