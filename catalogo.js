document.addEventListener('DOMContentLoaded', function() {
    const contenedorTarjetas = document.getElementById("productos-container");
    
    if (!contenedorTarjetas) {
        return;
    }

    function crearTarjetasProductosInicio(productos){
        productos.forEach(producto => {
            const nuevoProducto = document.createElement("div");
            nuevoProducto.classList = "tarjeta-producto";

            nuevoProducto.innerHTML = `
                <img src="${producto.img}" alt="${producto.nombre}">
                <div class="producto-info">
                    <h3>${producto.nombre}</h3>
                    <span class="precio">$${producto.precio}</span>
                </div>
                <button>Agregar</button>
            `;

            contenedorTarjetas.appendChild(nuevoProducto);
            
            nuevoProducto.getElementsByTagName("button")[0].addEventListener("click", () => agregarAlCarrito(producto));
        });
    }

    crearTarjetasProductosInicio(Helados);
});

function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem("helados")) || [];
    const productoExistente = carrito.find(p => p.id === producto.id);
    
    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({...producto, cantidad: 1});
    }
    
    localStorage.setItem("helados", JSON.stringify(carrito));
    actualizarNumeroCarrito();
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
}
    function mostrarNotificacion(mensaje) {
        console.log(mensaje);
    }

function actualizarNumeroCarrito() {
    const cuentaCarrito = document.getElementById('cuenta-carrito');
    const productos = JSON.parse(localStorage.getItem("helados")) || [];
    let total = 0;
    
    productos.forEach(producto => {
        total += producto.cantidad;
    });
    
    if (cuentaCarrito) {
        cuentaCarrito.innerText = total;
    }
}