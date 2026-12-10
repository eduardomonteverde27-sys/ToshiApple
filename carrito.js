// Arreglo para guardar las compras
let carrito = [];


// AGREGAR UN PRODUCTO AL CARRITO

function agregarAlCarrito(id) {

    // Buscar el producto
    let producto;

    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id == id) {
            producto = productos[i];
            break;
        }
    }

    if (producto == undefined) {
        console.log("[carrito] No existe un producto con id " + id);
        return;
    }

    // Obtener cantidad
    let campoCantidad = document.getElementById("cantidad" + id);
    let cantidad = parseInt(campoCantidad.value);

    // Validar cantidad
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingrese una cantidad valida");
        return;
    }

    // Buscar si el producto ya esta en el carrito
    let existe = false;

    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].id == id) {
            carrito[i].cantidad += cantidad;
            existe = true;
            break;
        }
    }

    // Si no existe, agregarlo
    if (existe == false) {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad
        });
    }

    console.log("[carrito] Agregado: " + cantidad + " x " + producto.nombre);

    // Dejar la cantidad otra vez en 1
    campoCantidad.value = 1;

    mostrarCarrito();
    animarContador();
}


// MOSTRAR EL CARRITO (tabla, total y contador)

function mostrarCarrito() {

    let detalle = document.getElementById("detalleCarrito");

    let filas = "";
    let total = 0;
    let cantidadTotal = 0;

    for (let i = 0; i < carrito.length; i++) {

        let producto = carrito[i];

        let subtotal = producto.precio * producto.cantidad;

        total = total + subtotal;
        cantidadTotal = cantidadTotal + producto.cantidad;

        filas += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${formatoMoneda(producto.precio)}</td>
                <td>${producto.cantidad}</td>
                <td>${formatoMoneda(subtotal)}</td>
                <td>
                    <button class="carrito-eliminar" onclick="eliminarProducto(${i})" aria-label="Eliminar">
                        🗑
                    </button>
                </td>
            </tr>
        `;
    }

    detalle.innerHTML = filas;

    document.getElementById("total").innerHTML = "Total: " + formatoMoneda(total);

    // Mensaje de carrito vacío
    let vacio = document.getElementById("carritoVacio");
    if (carrito.length == 0) {
        vacio.style.display = "block";
    } else {
        vacio.style.display = "none";
    }

    // Burbuja del botón carrito
    let contador = document.getElementById("contadorCarrito");
    contador.innerHTML = cantidadTotal;
    if (cantidadTotal > 0) {
        contador.style.display = "flex";
    } else {
        contador.style.display = "none";
    }
}


function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    mostrarCarrito();
}


function formatoMoneda(valor) {

    return "$" + valor.toLocaleString("es-CO");
}


// ABRIR / CERRAR EL PANEL DEL CARRITO

function abrirCarrito() {

    document.getElementById("panelCarrito").classList.toggle("abierto");
}

function cerrarCarrito() {

    document.getElementById("panelCarrito").classList.remove("abierto");
}


function animarContador() {

    let contador = document.getElementById("contadorCarrito");
    contador.classList.remove("rebote");
    void contador.offsetWidth; // reinicia la animación
    contador.classList.add("rebote");
}


// FACTURA

function imprimirFactura() {

    window.print();
}

function cerrarFactura() {

    document.getElementById("factura").classList.remove("visible");
}

function generarFactura() {

    // Obtener datos del cliente
    let nombre = document.getElementById("nombre").value.trim();
    let documento = document.getElementById("documento").value.trim();
    let correo = document.getElementById("correo").value.trim();

    // Validar información
    if (carrito.length == 0) {
        alert("El carrito está vacío");
        return;
    }

    if (nombre == "" || documento == "" || correo == "") {
        alert("Complete los datos del cliente");
        return;
    }

    // Generar numero y fecha
    let numeroFactura = Math.floor(Math.random() * 90000) + 10000;

    let fecha = new Date().toLocaleDateString("es-CO");

    let total = 0;

    let detalle = "";

    // Recorrer los productos del carrito
    for (let i = 0; i < carrito.length; i++) {

        let producto = carrito[i];

        let subtotal = producto.precio * producto.cantidad;

        total = total + subtotal;

        detalle += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>${formatoMoneda(producto.precio)}</td>
                <td>${formatoMoneda(subtotal)}</td>
            </tr>
        `;
    }

    // Mostrar factura
    let factura = document.getElementById("factura");

    factura.innerHTML = `
        <div class="factura">

            <h2>FACTURA DE VENTA</h2>
            <h3>ToshiApple</h3>

            <p>Factura No: ${numeroFactura}</p>
            <p>Fecha: ${fecha}</p>

            <hr>

            <h3>Datos del cliente</h3>
            <p>Nombre: ${nombre}</p>
            <p>Documento: ${documento}</p>
            <p>Correo: ${correo}</p>

            <hr>

            <h3>Detalle de la compra</h3>

            <table>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Cantidad</th>
                        <th>Precio</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${detalle}
                </tbody>
            </table>

            <h2>TOTAL: ${formatoMoneda(total)}</h2>

            <p class="factura-gracias">¡Gracias por su compra!</p>

            <div class="factura-botones">
                <button onclick="imprimirFactura()">Imprimir factura</button>
                <button onclick="cerrarFactura()">Cerrar</button>
            </div>

        </div>
    `;

    factura.classList.add("visible");
    cerrarCarrito();

    console.log("[carrito] Factura " + numeroFactura + " generada. Total: " + total);

    // Vaciar carrito y formulario después de comprar
    carrito = [];
    document.getElementById("nombre").value = "";
    document.getElementById("documento").value = "";
    document.getElementById("correo").value = "";
    mostrarCarrito();
}


// Estado inicial (carrito vacío)
mostrarCarrito();
