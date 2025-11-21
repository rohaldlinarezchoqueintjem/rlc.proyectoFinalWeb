const cuentaCarritoElement = document.getElementById("cuenta-carrito");

function agregarAlCarrito(producto){
    let memoria = JSON.parse(localStorage.getItem("helados"));
    let cantidadProductoFinal;

    if (!memoria || memoria.length ===0){
        const nuevoProducto = getNuevoProductoParaMemoria(producto)
        localStorage.setItem("helados", JSON.stringify([nuevoProducto]));
        actualizarNumeroCarrito();
        cantidadProductoFinal = 1;
    }
    else {
        const indiceProducto = memoria.findIndex(helado => helado.id === producto.id)
        const nuevoMemoria= memoria;

        if(indiceProducto === -1){
            const nuevoProducto = getNuevoProductoParaMemoria(producto);
            nuevoMemoria.push(nuevoProducto);
            cantidadProductoFinal = 1;
        }else{
                nuevoMemoria[indiceProducto].cantidad ++;
                cantidadProductoFinal = nuevoMemoria[indiceProducto].cantidad;
            }
            localStorage.setItem("helados",JSON.stringify(nuevoMemoria));
            actualizarNumeroCarrito();
            return cantidadProductoFinal;
        }
}

function restarAlCarrito(producto){
    let memoria = JSON.parse(localStorage.getItem("helados"));
    let cantidadProductofinal = 0;
    const indexProducto = memoria.findIndex(helado => helado.id === producto.id)
    let nuevaMemoria = memoria;
    nuevaMemoria[indexProducto].cantidad--;
    cantidadProductofinal = nuevaMemoria[indexProducto].cantidad;
    if(cantidadProductofinal === 0){
        nuevaMemoria.splice(indexProducto,1)
    };
    localStorage.setItem("helados",JSON.stringify(nuevaMemoria));
    actualizarNumeroCarrito();
    return cantidadProductofinal;
}

function getNuevoProductoParaMemoria(producto){
    const nuevoProducto = producto;
    nuevoProducto.cantidad = 1;
    return nuevoProducto;
}

function actualizarNumeroCarrito(){
    let cuenta = 0;
    const memoria = JSON.parse(localStorage.getItem("helados"));
    const cuentaCarritoElement = document.getElementById("cuenta-carrito");
    if(cuentaCarritoElement){
        if(memoria && memoria.length > 0){
            cuenta = memoria.reduce((acum, current) => acum + current.cantidad, 0)
            cuentaCarritoElement.innerText = cuenta;
        } else {
            cuentaCarritoElement.innerText = 0;
        }
    }
    return cuenta;
}

function reiniciarCarrito(){
    localStorage.removeItem("helados");
    actualizarNumeroCarrito();
}

actualizarNumeroCarrito();

