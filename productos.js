let productos = [
    {
        id: 1,
        nombre: "Canción de 1:30 a 4:00 sin FLP",
        precio: 35000,
        imagen: "imagenes/Play.png",
        emoji: "🎵",
        descripcion: "Canción de 1:30 a 4:00 minutos de duración (Preguntar genero de la canción antes de comprar (FLP no incluido)).",
        oferta: true,
        disponible: true
    },
    {
        id: 2,
        nombre: "Canción de 1:30 a 4:00 con FLP",
        precio: 60000,
        imagen: "imagenes/Play-Fl.png",
        emoji: "🎵📁",
        descripcion: "Canción de 1:30 a 4:00 minutos de duración (Preguntar genero de la canción antes de comprar).",
        oferta: true,
        disponible: true
    },
    {
        id: 3,
        nombre: "Canción de 4:00 a 8:00 sin FLP",
        precio: 75000,
        imagen: "imagenes/Play.png",
        emoji: "🎵",
        descripcion: "Canción de 4:00 a 8:00 minutos de duración (Preguntar genero de la canción antes de comprar (FLP no incluido)).",
        oferta: true,
        disponible: true
    },
    {
        id: 4,
        nombre: "Canción de 4:00 a 8:00 con FLP",
        precio: 135000,
        imagen: "imagenes/Play-Fl.png",
        emoji: "🎵📁",
        descripcion: "Canción de 4:00 a 8:00 minutos de duración (Preguntar genero de la canción antes de comprar).",
        oferta: true,
        disponible: true
    }
];
function mostrarProductos() {

    let catalogo = document.getElementById("catalogo");

    if (catalogo == null) {
        console.log("[productos] No existe el elemento con id='catalogo'");
        return;
    }

    let html = "";

    for (let i = 0; i < productos.length; i++) {

        let producto = productos[i];

        // Etiqueta de oferta
        let etiqueta;
        if (producto.oferta) {
            etiqueta = `<span class="oferta">OFERTA</span>`;
        } else {
            etiqueta = `<span class="F-oferta">FUERA DE OFERTA</span>`;
        }

        // Cantidad + botón (o "No disponible")
        let compra;
        if (producto.disponible) {
            compra = `
                <div class="cantidad-producto">
                    <label for="cantidad${producto.id}">Cantidad:</label>
                    <input type="number" id="cantidad${producto.id}" value="1" min="1">
                </div>
                <button onclick="agregarAlCarrito(${producto.id})">Comprar</button>
            `;
        } else {
            compra = `<button class="N-Disponible" disabled>No disponible</button>`;
        }

        html += `
            <article class="producto">
                ${etiqueta}
                <div class="imagen-producto">
                    <img src="${producto.imagen}"
                         alt="${producto.nombre}"
                         class="producto">
                </div>
                <h3>${producto.nombre}</h3>
                ${producto.emoji}
                <p>${producto.descripcion}</p>
                <p class="precio">$${producto.precio.toLocaleString("es-CO")}</p>
                ${compra}
            </article>
        `;
    }

    // Se asigna una sola vez al final
    catalogo.innerHTML = html;

    console.log("[productos] Productos mostrados: " + productos.length);
}

// EJECUTAR LA FUNCION
mostrarProductos();
