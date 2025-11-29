const mongoose = require('mongoose');

const categarySchema = new mongoose.Schema({
    name: String,
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    }
}, { timestamps: true })

const Categary = mongoose.model('Categary', categarySchema);

module.exports = Categary