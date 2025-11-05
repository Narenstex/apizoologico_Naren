const mongoose = require("mongoose"); // importando el componente mogoose
const animalSchema = mongoose.Schema({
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
        required: false,
    }
});
// Aqui se esta creando la coleccion de ANIMAL, en MONGODB
module.exports = mongoose.model("Animal", animalSchema);
