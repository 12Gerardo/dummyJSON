const contenedor = document.getElementById("detalle-producto");

// Obtener el ID desde la URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Consultar producto específico
fetch(`https://dummyjson.com/products/${id}`)
    .then(res => res.json())
    .then(producto => {
        contenedor.innerHTML = `
            <h1>${producto.title}</h1>
            <img src="${producto.thumbnail}" style="width:300px">
            <p><strong>Descripción:</strong> ${producto.description}</p>
            <p><strong>Precio:</strong> $${producto.price}</p>
            <p><strong>Marca:</strong> ${producto.brand}</p>
            <p><strong>Rating:</strong>  ${producto.rating}</p>
            <h3>Opiniones:</h3>
            <ul>
                ${producto.reviews.map(r => `
                    <li>${r.comment} -  ${r.rating}</li>
                `).join("")}
            </ul>

            <br>
            <a href="index.html">⬅ Volver</a>
        `;
    });
