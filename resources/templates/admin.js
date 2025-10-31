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

// Ejecutar al cargar la página
cargarSugerencias();
