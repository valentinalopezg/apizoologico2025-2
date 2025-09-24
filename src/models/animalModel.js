const mongoose = require("mongoose"); // importando mongoose

// Paso 1: Definir el esquema
const animalSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  edad: {
    type: Number,
    required: true,
  },
  tipo: {
    type: String,
    required: true,
  },
  fecha: {
    type: Date,
    required: true,
  }
});

// Paso 2: Crear y exportar el modelo
module.exports = mongoose.model("Animal", animalSchema);
