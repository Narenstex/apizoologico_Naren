const parser = require("body-parser"); //Esta variable permite convertir los datos a formato JSON
const express = require('express');
const app = express();
const port = 3000;
const animalRoutes = require("./routes/animal");
const authRoutes = require("./routes/authentication")
const mongoose = require("mongoose"); // Aqui es donde nos conectamos a la base de datos, entonces por eso importamos a mongoose
require('dotenv').config();
app.use(parser.urlencoded({ extended: false })); //permite leer los datos que vienen en la petición
app.use(parser.json()); // transforma los datos a formato JSON
//Gestión de las rutas usando el middleware (ENDPOINTS)
app.use("/api", animalRoutes); // Aqui lo que se esta haciendo es definir una ruta general, es decir que nuestras rutas de animal,          
                               // Debajo, nombre de la peticion // Van a estar precedidas por /api, es decir, en un caso ejemplo, se veria como: http://localhost:3000/api/animalitos
app.use("/api", authRoutes); 
                                
app.use(express.json());

//Conexión a la base de datos
mongoose
    .connect(process.env.MONGODB_URI) // Aqui se esta llamando a la URI mediante la variable de entorno .env
    .then(() => console.log("Conexión exitosa"))
    .catch((error) => console.log(error));
//Conexión al puerto
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});


