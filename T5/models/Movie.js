const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'El título es obligatorio'],
        minlength: [2, 'El título debe tener al menos 2 caracteres'],
        trim: true
    },
    director: {
        type: String,
        required: [true, 'El director es obligatorio'],
        trim: true
    },
    year: {
        type: Number,
        min: [1888, 'El primer cortometraje es de 1888'],
        max: [new Date().getFullYear(), 'El año no puede ser en el futuro']
    },
    genre: {
        type: String,
        enum: {
            values: ['action', 'comedy', 'drama', 'horror', 'scifi'],
            message: '{VALUE} no es un género válido'
        }
    },
    copies: {
        type: Number,
        default: 5,
        min: [0, 'Las copias no pueden ser negativas']
    },
    availableCopies: {
        type: Number,
        min: [0, 'Las copias disponibles no pueden ser negativas']
    },
    timesRented: {
        type: Number,
        default: 0,
        min: [0, 'El número de alquileres no puede ser negativo']
    },
    cover: {
        type: String,
        default: null
    },
    rating: { // BONUS: Campo rating
        type: Number,
        min: [0, 'La puntuación mínima es 0'],
        max: [10, 'La puntuación máxima es 10'],
        default: null
    }
}, {
    timestamps: true
});

// Middleware para asegurar que availableCopies = copies al crearse si no se provee availableCopies
movieSchema.pre('save', function (next) {
    if (this.isNew && this.availableCopies === undefined) {
        this.availableCopies = this.copies;
    }
    next();
});

module.exports = mongoose.model('Movie', movieSchema);
