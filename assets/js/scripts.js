
//Boton agregar al  Carrito
let incrementar = document.getElementById("contador");
const cantidadCarrito = document.getElementById("agregarCarrito");
let productos = 0;


function agregarCarrito() {
    productos++;
    incrementar.innerText = productos
    console.log("producto agregado"+ productos);
}


//Boton para vaciar carrito de compras
function vaciarCarrito(){
    productos = 0;
    let vaciarContador = incrementar;
        if (vaciarContador){
            vaciarContador.innerText = "0";
        }
        console.log("Carrito vaciado :D");
        
}
    


