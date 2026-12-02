const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const expertSchema = new Schema({
    name: {
        type: String,
        required: true,
        minlength: 2
    },
    email: {
        type: String,
        required: true
    },
    specialty: {
        type: String,
        required: true
    },
    photo: String,
    bio: {
        type: String,
        maxlength: 300
    },
    animals: [{
        type: Schema.Types.ObjectId,
        ref: CONFIG.mongodb.collections.animal
    }],
    active: {
        type: Boolean,
        default: true
    }
});

module.exports = global.mongoConnection.model(CONFIG.mongodb.collections.expert, expertSchema);