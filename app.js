const contenedor = document.getElementById("lista-productos");
const busqueda = document.getElementById("busqueda");

let productos = [];

// Obtener productos desde DummyJSON
fetch("https://dummyjson.com/products?limit=50")
    .then(res => res.json())
    .then(data => {
        productos = data.products;
        mostrarProductos(productos);
    });

function mostrarProductos(lista) {
    contenedor.innerHTML = "";

    lista.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${producto.thumbnail}">
            <h3>${producto.title}</h3>
            <p>Precio: $${producto.price}</p>
            <p>Categoría: ${producto.category}</p>
            <p>Rating: ${producto.rating}</p>
        `;

        // Al dar click se va a la página detalle
        card.addEventListener("click", () => {
            window.location.href = `detalle.html?id=${producto.id}`;
        });

        contenedor.appendChild(card);
    });
}

// Buscar productos
busqueda.addEventListener("input", () => {
    const texto = busqueda.value.toLowerCase();
    const filtrados = productos.filter(p =>
        p.title.toLowerCase().includes(texto)
    );
    mostrarProductos(filtrados);
});
