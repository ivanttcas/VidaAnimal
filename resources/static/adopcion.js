// Llamar al backend de Spring Boot
fetch("http://localhost:8080/api/mascotas")
    .then(response => response.json())
    .then(mascotas => {
        const contenedor = document.getElementById("listaMascotas");
        mascotas.forEach(mascota => {
            const card = document.createElement("div");
            card.className = "col";

            card.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${mascota.imagen}" class="card-img-top" alt="${mascota.nombre}">
          <div class="card-body">
            <h5 class="card-title text-success fw-bold">${mascota.nombre}</h5>
            <p class="card-text"><strong>Edad:</strong> ${mascota.edad}</p>
            <p class="card-text"><strong>Raza:</strong> ${mascota.raza}</p>
            <p class="card-text">${mascota.descripcion}</p>
          </div>
          <div class="card-footer text-center">
            <button class="btn btn-sm btn-success">Adoptar</button>
          </div>
        </div>
      `;

            contenedor.appendChild(card);
        });
    })
    .catch(error => console.error("Error cargando mascotas:", error));
