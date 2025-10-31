async function cargarProductos() {
  try {
    const response = await fetch("http://localhost:8080/api/productos");
    const productos = await response.json();
    const contenedor = document.getElementById("listaProductos");
    contenedor.innerHTML = productos.map(p => `
      <div class="col">
        <div class="card h-100 shadow-sm">
          <img src="${p.imagen}" class="card-img-top" alt="${p.nombre}">
          <div class="card-body">
            <h5 class="card-title">${p.nombre}</h5>
            <p class="card-text text-muted">${p.descripcion}</p>
            <p class="fw-bold text-success">Precio: S/ ${p.precio.toFixed(2)}</p>
          </div>
          <div class="card-footer text-center">
            <button class="btn btn-success w-100">Comprar</button>
          </div>
        </div>
      </div>
    `).join("");
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
}
cargarProductos();
