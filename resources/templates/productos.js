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
            <h5 class="card-title text-success fw-bold">${p.nombre}</h5>
            <p class="card-text text-muted">${p.descripcion}</p>
            <p class="fw-semibold">Precio: S/ ${p.precio.toFixed(2)}</p>
          </div>
        </div>
      </div>
    `).join("");
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
}
cargarProductos();
