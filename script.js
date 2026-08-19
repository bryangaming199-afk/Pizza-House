let carrito = [];


// AGREGAR PRODUCTO AL CARRITO
function agregarCarrito(nombre, precio, cantidad) {

    cantidad = Number(cantidad);

    if (cantidad <= 0) {
        mostrarMensaje("La cantidad debe ser mayor que 0.", "error");
        return;
    }

    let productoExistente = carrito.find(
        producto => producto.nombre === nombre
    );

    if (productoExistente) {

        productoExistente.cantidad += cantidad;

    } else {

        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: cantidad
        });

    }

    mostrarCarrito();

    mostrarMensaje(
        nombre + " agregado al carrito 🛒",
        "exito"
    );
}


// MOSTRAR CARRITO
function mostrarCarrito() {

    const carritoDiv =
        document.getElementById("carrito");

    const totalDiv =
        document.getElementById("total");

    if (carrito.length === 0) {

        carritoDiv.innerHTML =
            "<p>No hay productos agregados.</p>";

        totalDiv.textContent =
            "Total: $0.00";

        return;
    }

    let total = 0;

    carritoDiv.innerHTML = "";

    carrito.forEach((producto, index) => {

        let subtotal =
            producto.precio * producto.cantidad;

        total += subtotal;

        carritoDiv.innerHTML += `

            <div class="carrito-producto">

                <div class="carrito-producto-info">

                    <strong>
                        ${producto.nombre}
                    </strong>
,, 
                    <small>
                        Precio: $${producto.precio.toFixed(2)}
                    </small>

                    <small>
                        Cantidad: ${producto.cantidad}
                    </small>

                    <small>
                        Subtotal: $${subtotal.toFixed(2)}
                    </small>

                </div>

                <button
                    class="btn-eliminar"
                    onclick="eliminarProducto(${index})">

                    Eliminar

                </button>

            </div>
        `;
    });

    totalDiv.textContent =
        "Total: $" + total.toFixed(2);
}


// ELIMINAR PRODUCTO
function eliminarProducto(index) {

    carrito.splice(index, 1);

    mostrarCarrito();

    mostrarMensaje(
        "Producto eliminado del carrito.",
        "exito"
    );
}


// VACIAR CARRITO
function vaciarCarrito() {

    carrito = [];

    mostrarCarrito();

    mostrarMensaje(
        "Carrito vaciado.",
        "exito"
    );
}


// ENVIAR PEDIDO POR WHATSAPP
function enviarPedido() {

    const nombre =
        document.getElementById("nombre").value.trim();

    const telefono =
        document.getElementById("telefono").value.trim();

    const direccion =
        document.getElementById("direccion").value.trim();

    const observacion =
        document.getElementById("observacion").value.trim();


    if (
        nombre === "" ||
        telefono === "" ||
        direccion === ""
    ) {

        mostrarMensaje(
            "Completa todos los datos.",
            "error"
        );

        return;
    }


    if (carrito.length === 0) {

        mostrarMensaje(
            "Primero agrega productos al carrito.",
            "error"
        );

        return;
    }


    let mensaje =
        "🍕 PEDIDO - PIZZA HOUSE\n\n";


    mensaje +=
        "👤 Nombre: " + nombre + "\n";

    mensaje +=
        "📱 Teléfono: " + telefono + "\n";

    mensaje +=
        "📍 Dirección: " + direccion + "\n\n";


    mensaje +=
        "🛒 PRODUCTOS:\n";


    let total = 0;


    carrito.forEach(producto => {

        let subtotal =
            producto.precio *
            producto.cantidad;

        total += subtotal;


        mensaje +=
            "• " +
            producto.nombre +
            " x" +
            producto.cantidad +
            " = $" +
            subtotal.toFixed(2) +
            "\n";
    });


    mensaje +=
        "\n💰 TOTAL: $" +
        total.toFixed(2);


    if (observacion !== "") {

        mensaje +=
            "\n\n📝 Observación: " +
            observacion;
    }


    // NÚMERO DE WHATSAPP
    const numeroWhatsApp =
        "50370260849";


    const enlace =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        encodeURIComponent(mensaje);


    window.open(
        enlace,
        "_blank"
    );
}


// MENSAJES EN PANTALLA
function mostrarMensaje(texto, tipo) {

    const mensaje =
        document.createElement("div");


    mensaje.className =
        "mensaje-web " + tipo;


    mensaje.textContent =
        texto;


    document.body.appendChild(
        mensaje
    );


    setTimeout(() => {

        mensaje.remove();

    }, 3000);
}


// INICIAR CARRITO
mostrarCarrito();