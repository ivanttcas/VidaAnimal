const tabla = document.getElementById("tablaSugerencias");

async function cargarSugerencias() {
  try {
    const res = await fetch("http://localhost:8080/api/sugerencias");
    if (!res.ok) throw new Error("Error al obtener sugerencias");

    const sugerencias = await res.json();

    if (sugerencias.length === 0) {
      tabla.innerHTML = `<tr><td colspan="4" class="text-center">No hay sugerencias registradas.</td></tr>`;
      return;
    }

    tabla.innerHTML = "";
    sugerencias.forEach((s, index) => {
      tabla.innerHTML += `
        <tr>
          <td>${index + 1}</td>
          <td>${s.nombre}</td>
          <td>${s.email}</td>
          <td>${s.mensaje}</td>
        </tr>
      `;
    });
  } catch (err) {
    tabla.innerHTML = `<tr><td colspan="4" class="text-center text-danger">Error al cargar sugerencias.</td></tr>`;
  }
}

async function cargarMensajes() {
  try {
    const res = await fetch("http://localhost:8080/api/mensajes");
    if (!res.ok) throw new Error("Error al obtener mensajes");

    const mensajes = await res.json();

    if (!mensajes.length) {
      tablaMensajes.innerHTML = `
        <tr><td colspan="7" class="text-center">No hay mensajes registrados.</td></tr>
      `;
      return;
    }

    tablaMensajes.innerHTML = mensajes
      .map(
        (m, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${m.nombre}</td>
        <td>${m.telefono}</td>
        <td>${m.email}</td>
        <td>${m.mascota}</td>
        <td>${m.asunto}</td>
        <td>${m.mensaje}</td>
      </tr>
    `
      )
      .join("");
  } catch (err) {
    console.error(err);
    tablaMensajes.innerHTML = `
      <tr><td colspan="7" class="text-center text-danger">
      Error al cargar mensajes.
      </td></tr>`;
  }
}

// Ejecutar al cargar la página
cargarSugerencias();
cargarMensajes();
