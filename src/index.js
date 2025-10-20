// Importa body-parser para interpretar los datos del cuerpo de las peticiones HTTP
const parser = require("body-parser");     

// Importa Express, el framework principal
const express = require('express');

// Crea una instancia de la aplicación Express
const app = express();

// Define el puerto en el que se ejecutará la aplicación
const port = 3000;

// Importa las rutas de animales definidas en routes/animal.js
const animalRoutes = require("./routes/animal");

// Importa las rutas de autenticaciòn definidas en routes/authentication.js
const authRoutes = require("./routes/authentication")

// Importa mongoose para conectarse a MongoDB
const mongoose = require("mongoose");

// Importa dotenv para manejar variables de entorno (como la URI de conexión a MongoDB)
require('dotenv').config();


// Middleware para interpretar datos de formularios (x-www-form-urlencoded)
app.use(parser.urlencoded({ extended: false }));

// Middleware para interpretar datos en formato JSON
app.use(parser.json());


// Gestión de las rutas usando el middleware
// Todas las rutas definidas en animalRoutes se usarán con el prefijo /api
// Ejemplo: /animals → /api/animals
app.use("/api", animalRoutes);

app.use("/api", authRoutes);
// Middleware integrado en Express para interpretar JSON (similar a parser.json())
app.use(express.json());


// Conexión a la base de datos MongoDB usando la URI del archivo .env
mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("Conexión exitosa")) // Mensaje en consola si se conecta
    .catch((error) => console.log(error));       // Mensaje en consola si falla


// Inicia el servidor en el puerto definido
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});
