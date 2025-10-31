document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:8080/api/servicios")
    .then(response => response.json())
    .then(servicios => {
      const contenedor = document.getElementById("listaServicios");
      contenedor.classList.add("g-4"); // Asegúrate que el contenedor tenga 'g-4'

      servicios.forEach(servicio => {
        // Si no tienes el icono en la base de datos, puedes definirlo manualmente por nombre:
        let icono = "fa-paw"; // valor por defecto
        switch (servicio.nombre) {
          case "Consulta Veterinaria":
            icono = "fa-stethoscope";
            break;
          case "Vacunación":
            icono = "fa-syringe";
            break;
          case "Estética y Baño":
            icono = "fa-cut";
            break;
          case "Cirugías":
            icono = "fa-user-md";
            break;
          case "Guardería":
            icono = "fa-home";
            break;
          case "Alimentos y Accesorios":
            icono = "fa-bone";
            break;
        }

        const col = document.createElement("div");
        col.className = "col-md-4";

        col.innerHTML = `
          <div class="servicio text-center p-4 border rounded-4 h-100 shadow-sm">
            <i class="fas ${icono} fa-3x text-success mb-3"></i>
            <h5 class="fw-semibold">${servicio.nombre}</h5>
            <p class="text-muted">${servicio.descripcion}</p>
            <p class="text-success fw-bold">S/ ${servicio.precio === 0 ? "Gratis" : servicio.precio.toFixed(2)}</p>
          </div>
        `;

        contenedor.appendChild(col);
      });
    })
    .catch(error => console.error("Error al cargar servicios:", error));
});
