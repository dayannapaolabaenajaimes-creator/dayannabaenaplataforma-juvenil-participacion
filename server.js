const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

const rutaCandidatos = path.join(__dirname, "data", "candidatos.json");

function leerCandidatos() {
  const data = fs.readFileSync(rutaCandidatos, "utf8");
  return JSON.parse(data);
}

function guardarCandidatos(candidatos) {
  fs.writeFileSync(rutaCandidatos, JSON.stringify(candidatos, null, 2));
}

app.get("/api/candidatos", (req, res) => {
  res.json(leerCandidatos());
});

app.post("/api/candidatos", (req, res) => {
  const { nombre, rol, propuesta } = req.body;

  if (!nombre || !rol || !propuesta) {
    return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
  }

  const nuevos = leerCandidatos();

  const nuevoCandidato = {
    id: Date.now(),
    nombre,
    rol,
    propuesta,
    estado: "Perfil de práctica académica"
  };

  nuevos.push(nuevoCandidato);
  guardarCandidatos(nuevos);

  res.status(201).json({
    mensaje: "Perfil guardado correctamente",
    candidato: nuevoCandidato
  });
});

app.listen(PORT, () => {
  console.log("Servidor funcionando en http://localhost:" + PORT);
});