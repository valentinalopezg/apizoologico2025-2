const express = require("express"); 
const router = express.Router(); // Crea un "enrutador" de Express, que sirve para definir rutas aparte del index.js principal

const animalSchema = require("../models/animalModel"); 
// Importa el modelo de Mongoose (el que definiste en animalModel.js con mongoose.Schema).
// Este modelo representa la colección "animals" en MongoDB.


// Ruta POST para crear un nuevo animal
router.post("/animals", (req, res) => {
    // Crea un nuevo objeto de tipo Animal con los datos que llegan en el cuerpo de la petición (req.body).
    const animal = animalSchema(req.body);

    // Guarda el nuevo documento en MongoDB
    animal
        .save()
        .then((data) => res.json(data)) 
        // Si se guarda con éxito, responde al cliente con el JSON del animal creado.
        .catch((error) => res.json({ message: error }));
        // Si hay error, responde con un objeto JSON que contiene el mensaje del error.
});

module.exports = router; 
// Exporta este "router" para que lo pueda usar el archivo principal (index.js),
// donde normalmente se hace algo como: app.use("/api", router);
