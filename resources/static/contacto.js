document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const email = document.getElementById("email").value.trim();
    const mascota = document.getElementById("mascota").value.trim();
    const asunto = document.getElementById("asunto").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !telefono || !email || !asunto || !mensaje) {
      alert("Por favor completa todos los campos obligatorios.");
      return;
    }

    const data = { nombre, telefono, email, mascota, asunto, mensaje };

    try {
      const response = await fetch("http://localhost:8080/api/mensajes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error al enviar el mensaje. Intenta nuevamente.");
      }

      const result = await response.json();

      alert(
        "Tu mensaje ha sido enviado correctamente. ¡Gracias por contactarnos!"
      );

      form.reset();
    } catch (error) {
      console.error("Error:", error);
      alert("Ocurrió un error al enviar el mensaje. Intenta más tarde.");
    }
  });
});
console.log("contacto.js cargado correctamente ✅");
