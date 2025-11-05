const express = require("express");
const router = express.Router(); //manejador de rutas de express
const animalSchema = require("../models/animalModel");

//Nuevo animal
// Aqui ya se podra realizar una peticion de insertar en la API
// RUTA                 // FUNCION FLECHA PARA PODER HACER PETICIONES
router.post("/animals", (req, res) => {
    const animal = animalSchema(req.body); // Aqui se esta consultando en el body y se esta llevando
    // como los datos, el contenido de animalModel (nombre, tipo, edad, fecha)

    animal // ahora con ese modelo esta usando:
        .save() // Funcion save

        // Luego Imaginese un try catch, para la siguiente estructura
        // Aqui abajo transforma los datos que jalo de la peticion para botar la informacion de animalModel
        .then((data) => res.json(data))
        .catch((error) => res.json({ message: error }));
});

//Consultar todos los animales
router.get("/animals", (req, res) => {
    animalSchema.find()
        .then((data) => res.json(data))
        .catch((error) => res.json({ message: error }));
});


//Modificar el nombre de un animal por su id
router.put("/animals/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, edad, tipo, fecha } = req.body;
    animalSchema
        .updateOne({ _id: id }, {
            $set: { nombre, edad, tipo, fecha }
        })
        .then((data) => res.json(data))
        .catch((error) => res.json({ message: error }));
});





// APUNTES ADICIONALES //

// A lo siguiente tambien se le llama ENDPOINTS


// Fijese en el siguiente ejemplo:
/*Funcion flecha*/
router.post("/ruta", (/*Requ, Rest*/) => {

});


// Request --> Peticion (Es como una pagina HTML, Imaginese una cabecera o informacion general
// de la peticion y un body o contenido de la peticion (datos) )


// Response --> Respuesta

// FIN APUNTES ADICIONALES //


// El siguiente exports es para permitir que usted pueda llamar el archivo desde otro
// Trate de que siempre quede al final de la peticion, despues del "";""

// Si se quita esta linea saldra un error, entonces siempre dejela al final

module.exports = router;


