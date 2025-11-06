// script.js

const botonModoOscuro = document.getElementById("modoOscuroBtn");
const formContacto = document.getElementById("form-contacto");

// Aplicar modo oscuro guardado
if (localStorage.getItem("modoOscuro") === "true") {
  document.body.classList.add("modo-oscuro");
  botonModoOscuro.textContent = "Modo Claro";
}

// Alternar modo oscuro y guardar preferencia
botonModoOscuro.addEventListener("click", () => {
  document.body.classList.toggle("modo-oscuro");
  const modoOscuroActivo = document.body.classList.contains("modo-oscuro");
  localStorage.setItem("modoOscuro", modoOscuroActivo);
  botonModoOscuro.textContent = modoOscuroActivo ? "Modo Claro" : "Modo Oscuro";
});

// Manejar envío del formulario
formContacto.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("¡Gracias! Tu mensaje ha sido recibido (simulado).");
  formContacto.reset();
});
