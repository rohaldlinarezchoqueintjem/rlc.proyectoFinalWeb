const contenedorTarjetas = document.getElementById("cart-container");
const cantidadElement = document.getElementById("cantidad");
const precioElement = document.getElementById("precio");
const carritoVacioElement = document.getElementById("carrito-vacio");
const totalesContainer = document.getElementById("totales");

function crearTarjetasProductosCarrito() {
    console.log("Ejecutando crearTarjetasProductosCarrito");
    
    if (!contenedorTarjetas) {
        console.error("No se encontró cart-container");
        return;
    }
    
    contenedorTarjetas.innerHTML = "";
    const productos = JSON.parse(localStorage.getItem("helados"));
    console.log("Productos:", productos);
    
    if (productos && productos.length > 0) {
        productos.forEach((producto) => {
            const nuevoHelado = document.createElement("div");
            nuevoHelado.classList = "tarjeta-producto";
            nuevoHelado.innerHTML = `
                <img src="${producto.img}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <span>$${producto.precio}</span>
                <div>
                    <button>-</button>
                    <span class="cantidad">${producto.cantidad}</span>
                    <button>+</button>
                </div>
            `;
            contenedorTarjetas.appendChild(nuevoHelado);
            
            nuevoHelado.getElementsByTagName("button")[0].addEventListener("click", () => {
                restarAlCarrito(producto);
                crearTarjetasProductosCarrito();
            });
            
            nuevoHelado.getElementsByTagName("button")[1].addEventListener("click", () => {
                agregarAlCarrito(producto);
                crearTarjetasProductosCarrito();
            });
        });
    }
    revisarMensajeVacio();
    actualizarTotales();
}

function actualizarTotales() {
    const productos = JSON.parse(localStorage.getItem("helados"));
    let cantidad = 0;
    let precio = 0;
    if (productos && productos.length > 0) {
        productos.forEach((producto) => {
            cantidad += producto.cantidad;
            precio += producto.precio * producto.cantidad;
        });
    }
    if(cantidadElement) cantidadElement.innerText = cantidad;
    if(precioElement) precioElement.innerText = precio;
}

function revisarMensajeVacio() {
    const productos = JSON.parse(localStorage.getItem("helados"));
    const tieneProductos = productos && productos.length > 0;
    if(carritoVacioElement) carritoVacioElement.classList.toggle("escondido", tieneProductos);
    if(totalesContainer) totalesContainer.classList.toggle("escondido", !tieneProductos);
}

// ========== AGREGAR ESTAS FUNCIONES ==========
function agregarAlCarrito(producto){
    let memoria = JSON.parse(localStorage.getItem("helados"));
    if (!memoria || memoria.length === 0){
        const nuevoProducto = {...producto, cantidad: 1};
        localStorage.setItem("helados", JSON.stringify([nuevoProducto]));
    } else {
        const indiceProducto = memoria.findIndex(helado => helado.id === producto.id);
        if(indiceProducto === -1){
            memoria.push({...producto, cantidad: 1});
        } else {
            memoria[indiceProducto].cantidad++;
        }
        localStorage.setItem("helados",JSON.stringify(memoria));
    }
    actualizarNumeroCarrito();
}

function restarAlCarrito(producto){
    let memoria = JSON.parse(localStorage.getItem("helados"));
    const indexProducto = memoria.findIndex(helado => helado.id === producto.id);
    if(indexProducto !== -1){
        memoria[indexProducto].cantidad--;
        if(memoria[indexProducto].cantidad === 0){
            memoria.splice(indexProducto,1);
        }
        localStorage.setItem("helados",JSON.stringify(memoria));
    }
    actualizarNumeroCarrito();
}

function actualizarNumeroCarrito(){
    const memoria = JSON.parse(localStorage.getItem("helados"));
    const cuentaCarritoElement = document.getElementById("cuenta-carrito");
    let cuenta = 0;
    if(memoria && memoria.length > 0){
        cuenta = memoria.reduce((acum, current) => acum + current.cantidad, 0);
    }
    if(cuentaCarritoElement){
        cuentaCarritoElement.innerText = cuenta;
    }
}

function reiniciarCarrito(){
    localStorage.removeItem("helados");
    actualizarNumeroCarrito();
    crearTarjetasProductosCarrito();
}
// ========== FIN FUNCIONES ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM cargado - inicializando carrito");
    crearTarjetasProductosCarrito();
    
    const reiniciarBtn = document.getElementById("reiniciar");
    if(reiniciarBtn) {
        reiniciarBtn.addEventListener("click", reiniciarCarrito);
    }
});