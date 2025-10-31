fetch("http://localhost:8080/api/mascotas")
    .then(res => res.json())
    .then(data => {
        let contenedor = document.getElementById("listaMascotas");
        contenedor.innerHTML = "";
        data.forEach(m => {
            contenedor.innerHTML += `
                <div class="col">
                    <div class="card h-100 shadow-sm">
                        <img src="${m.imagen}" class="card-img-top" alt="${m.nombre}">
                        <div class="card-body text-center">
                            <h5 class="card-title">${m.nombre}</h5>
                            <p class="card-text text-muted">${m.tipo} - ${m.raza}</p>
                            <button class="btn btn-success w-100">Adóptame</button>
                        </div>
                    </div>
                </div>
            `;
        });
    })
    .catch(err => console.error("Error al cargar mascotas:", err));
