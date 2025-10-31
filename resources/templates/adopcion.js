// Data sintética de mascotas en adopción
const mascotas = [
  {
    nombre: "Luna",
    edad: "2 años",
    raza: "Mestiza",
    descripcion: "Cariñosa, juguetona y se lleva bien con niños.",
    imagen: "imagenes/mascotas/luna.jpg"
  },
  {
    nombre: "Max",
    edad: "3 años",
    raza: "Labrador",
    descripcion: "Energético, ideal para familias activas.",
    imagen: "imagenes/mascotas/max.jpg"
  },
  {
    nombre: "Michi",
    edad: "1 año",
    raza: "Gato Siames",
    descripcion: "Tranquilo, le encanta dormir y acurrucarse.",
    imagen: "imagenes/mascotas/michi.jpg"
  },
  {
    nombre: "Rocky",
    edad: "4 años",
    raza: "Pitbull",
    descripcion: "Protector, fiel y necesita espacio para ejercitarse.",
    imagen: "imagenes/mascotas/rocky.jpg"
  },
  {
    nombre: "Nala",
    edad: "5 meses",
    raza: "Mestiza",
    descripcion: "Muy tierna, perfecta para un primer hogar.",
    imagen: "imagenes/mascotas/nala.jpg"
  },
  {
    nombre: "Toby",
    edad: "6 años",
    raza: "Beagle",
    descripcion: "Curioso, ama pasear y oler todo a su paso.",
    imagen: "imagenes/mascotas/toby.jpg"
  },
];

// Renderizar dinámicamente las tarjetas en el contenedor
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
