const form = document.getElementById("formSugerencia");
const respuesta = document.getElementById("respuesta");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Limpia mensaje anterior
  respuesta.className = "d-none";
  respuesta.textContent = "";

  const data = {
    nombre: document.getElementById("nombre").value,
    email: document.getElementById("email").value,
    mensaje: document.getElementById("mensaje").value,
  };

  try {
    const res = await fetch("http://localhost:8080/api/sugerencias", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      respuesta.className = "alert alert-success mt-3";
      respuesta.textContent = "🎉 ¡Gracias por tu sugerencia! La hemos recibido.";
      form.reset();
    } else {
      throw new Error("Error al enviar");
    }
  } catch (err) {
    respuesta.className = "alert alert-danger mt-3";
    respuesta.textContent = "⚠️ Hubo un error al enviar tu mensaje. Inténtalo más tarde.";
  }
});
