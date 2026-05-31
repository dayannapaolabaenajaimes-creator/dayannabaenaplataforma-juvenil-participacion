const btn = document.getElementById("btnGuardarCandidato");
const mensaje = document.getElementById("mensajeGuardado");
const contenedor = document.getElementById("contenedorCandidatosGuardados");

async function cargar() {
  const res = await fetch("/api/candidatos");
  const data = await res.json();

  contenedor.innerHTML = "";

  data.forEach(c => {
    const div = document.createElement("div");
    div.classList.add("tarjeta-guardada");

    div.innerHTML = `
      <h3>${c.nombre}</h3>
      <p><strong>Rol:</strong> ${c.rol}</p>
      <p><strong>Propuesta:</strong> ${c.propuesta}</p>
      <p><strong>Estado:</strong> ${c.estado}</p>
    `;

    contenedor.appendChild(div);
  });
}

btn.addEventListener("click", async () => {
  const nombre = document.getElementById("nombreCandidato").value.trim();
  const rol = document.getElementById("rolCandidato").value.trim();
  const propuesta = document.getElementById("propuestaCandidato").value.trim();

  if (!nombre || !rol || !propuesta) {
    mensaje.textContent = "Completa todos los campos.";
    return;
  }

  await fetch("/api/candidatos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, rol, propuesta })
  });

  mensaje.textContent = "Guardado correctamente";

  document.getElementById("nombreCandidato").value = "";
  document.getElementById("rolCandidato").value = "";
  document.getElementById("propuestaCandidato").value = "";

  cargar();
});
cargar();


